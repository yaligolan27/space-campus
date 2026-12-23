#!/usr/bin/env node
/* The campus around the courses (the user, 2026-12-20): "הקורסים שלי", "סטריק", "האזור האישי", the settings gear attached to
   the user button, writing to the team (a message, the request for a new course), and the management screens with their
   three roles (system admin, responsible for a course, learner; docs/campus-roles.md).

     node tools/e2e_campus.mjs [--shots DIR]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself and opens the real screens in a browser. Nobody signs in: the account is a stand-in that
   answers what the database would (the account, its forms, the management lists) and keeps every call in window.__rpc, so
   the checks read what was asked of the database and with which arguments. The clock is fixed at Monday 14.12.2026.
   The fourth role, the commander of the campus (the user's choice, 2026-12-20), is section 11.
     1. the navigation: three rows of learning, the two ways to write to the team, the user button with the gear; the
        management row only for who manages; on a phone three tabs and the gear at the top; Riki as a locked circle at
        the corner of every screen of the campus (not on a focused screen, not in the in-person system)
     2. "הקורסים שלי": the courses, the card that asks for a new course, the in-person systems as an appendix; a course by
        invitation is shown locked, a hidden one only to who runs it
     3. "סטריק": the streak, what waits today, what waits in each course; the session runs on its own address and closes
        back to the streak
     4. "האזור האישי": the numbers, every course with its chapters, the details of the account and their editing
     5. the settings: opened by the gear, the look, the switch of the sounds, the account, the way out, what is kept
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
  const mine = CARDS.filter((c) => c.ch === ch1.id);
  if (cards === 'due') mine.forEach((c, i) => { cs[c.id] = i < 12 ? { due: NOW.getTime() - (i % 3) * 36e5, topic: ch1.id, seeded: NOW.getTime() - 2 * DAY }
    : { S: 9, D: 5, last: NOW.getTime() - 3 * DAY, due: NOW.getTime() + 6 * DAY, reps: 2, lapses: 0, g: 3, topic: ch1.id }; });
  if (cards === 'later') mine.forEach((c) => { cs[c.id] = { S: 3, D: 5, last: NOW.getTime() - 2 * DAY, due: NOW.getTime() + 3 * DAY, reps: 1, lapses: 0, g: 3, topic: ch1.id }; });
  return { 'etz7-state:solo': JSON.stringify({ v: 1, started: ago(6), course: 'apollo', cur: {}, topic: ch2.id, topics, cards: cs, evidence: [], days, sims: [], prefs: {}, saved: ago(0.1) }) };
}
const DONE1 = ch1.lessons.length + 2;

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
  commanders: [{ email: 'gal@example.org', name: 'גל שחר', joined: true, people: 6, created_at: '2026-12-09T10:00:00Z' },
    { email: 'soon@example.org', name: null, joined: false, people: 0, created_at: '2026-12-12T10:00:00Z' },
    { email: 'yoav@example.org', name: 'יואב כהן', joined: true, people: 2, created_at: '2026-12-10T10:00:00Z' }] };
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
const INBOX = [
  { id: 9, kind: 'course', status: 'new', details: { title: 'מבוא לחישה מרחוק', field: 'חלל ולוויינות', unit: 'בית הספר למודיעין', learners: 60, goal: 'לקרוא תוצרים בסיסיים' }, reply: null, note: null, course_id: null, created_at: '2026-12-13T08:00:00Z',
    from: { id: 'p3', name: 'דנה לוי', email: 'dana@example.org', phone: '0501234567', org: {}, status: 'active' } },
  { id: 8, kind: 'contact', status: 'new', details: { topic: 'חשבון והרשאות', text: 'נרשמתי אתמול ועוד לא אושרתי' }, reply: null, note: null, course_id: null, created_at: '2026-12-12T15:00:00Z',
    from: { id: 'p4', name: 'אורי בן דוד', email: 'uri@example.org', phone: '0521112233', org: {}, status: 'pending' } },
  { id: 4, kind: 'contact', status: 'done', details: { topic: 'רעיון לשיפור', text: 'מצב כהה' }, reply: 'נוסף, תודה.', note: null, course_id: null, created_at: '2026-12-05T15:00:00Z',
    from: { id: 'p2', name: 'יואב כהן', email: 'yoav@example.org', phone: '', org: {}, status: 'active' } }];

/* the stand-in for assets/campus-auth.js. It keeps a small database of its own (db), so a screen that reads again after an
   action sees what the action did; failAll: every call to the database fails with that code (PGRST202: the functions
   are not installed yet); fail: one call that fails */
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
    explain: function (e) { return (e && e.text) || 'משהו לא עבד.'; },
    fieldOf: function () { return ''; },
    door: function () { return Promise.resolve(true); },
    rpc: function (fn, a) {
      a = a || null; window.__rpc.push([fn, a]);
      if (cfg.failAll) return err('Could not find the function campus.' + fn, cfg.failAll, 'הפעולה הזאת עוד לא זמינה.');
      if (cfg.fail === fn) return err('network', '', 'אין חיבור לשרת. כדאי לבדוק את הרשת ולנסות שוב.');
      if (cfg.absent === fn) return err('Could not find the function campus.' + fn, 'PGRST202', 'הפעולה הזאת עוד לא זמינה.');
      var out = null, c, i;
      if (fn === 'my_inquiries') out = db.mine || [];
      else if (fn === 'send_inquiry') { db.mine = [{ id: 20, kind: a.p_kind, status: 'new', details: a.p_answers, reply: null, created_at: '2026-12-14T08:20:00Z' }].concat(db.mine || []); out = { id: 20, status: 'new' }; }
      else if (fn === 'register') { me.profile.full_name = a.p_full_name; me.profile.phone = a.p_phone; me.profile.org = a.p_org; out = JSON.parse(JSON.stringify(me)); delete out.email; }
      else if (fn === 'manage_courses') out = { is_admin: !!cfg.admin, courses: db.courses || [] };
      else if (fn === 'course_people') {
        c = (db.courses || []).filter(function (x) { return x.course_id === a.p_course; })[0];
        if (!c) return err('course not found', 'P0002', 'הקורס לא נמצא.');
        out = { course: c, can_admin: !!cfg.admin, owners: c.owners || [], learners: a.p_course === 'apollo' ? db.learners || [] : [] };
      }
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
        if (a.p_commander && !i) return err('not a commander', 'P0002', 'הכתובת הזו לא מונתה למפקד/ת.');
        out = { commander: i ? { email: i.email, name: i.name, joined: i.joined } : { email: c, name: me.profile.full_name, joined: true }, mine: c === me.email, can_admin: !!cfg.admin, people: (db.teams || {})[c] || [] };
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
      else if (fn === 'admin_inquiries') out = { counts: counts(), inquiries: db.inbox || [] };
      else if (fn === 'admin_set_inquiry') { db.inbox.forEach(function (q) { if (q.id === a.p_id) Object.assign(q, a.p_patch); }); out = { ok: true }; }
      return Promise.resolve(out == null ? null : JSON.parse(JSON.stringify(out)));
    }
  };
}

const browser = await chromium.launch();
const bad = [];
async function open(hash, { note = LEARNER, me, db = {}, store = partway(), width = 1440, admin = false, failAll = '', fail = '', absent = '', meFails = false, theme = 'light' } = {}) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript(([st, th]) => {
    if (!sessionStorage.getItem('e2e-seeded')) { sessionStorage.setItem('e2e-seeded', '1'); for (const k of Object.keys(st)) localStorage.setItem(k, st[k]); localStorage.setItem('campus:theme', th); }
  }, [store, theme]);
  await ctx.addInitScript(standIn, { note, me: me === undefined ? (note ? meOf(note, { admin }) : null) : me, db, admin, failAll, fail, absent, meFails });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(NOW);
  const errors = [], outside = [], missing = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== BASE) outside.push(u.origin); });
  page.on('response', (r) => { const u = new URL(r.url()); if (u.origin === BASE && r.status() === 404) missing.push(u.pathname); });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(BASE + '/maslul/#' + hash, { waitUntil: 'load' });
  await drawn(page);
  return { ctx, page, done: async (what) => {
    const side = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (errors.length || outside.length || missing.length || side > 1) bad.push(what + ': ' + JSON.stringify({ errors, outside, missing, side }));
    await ctx.close();
  } };
}
async function drawn(page) {
  await page.waitForFunction(() => { const a = document.getElementById('app'); return a && !a.hasAttribute('aria-busy') && a.children.length && !a.querySelector('.app-load'); }, null, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(120);
}
async function go(page, hash) { await page.evaluate((h) => { location.hash = h; }, hash); await drawn(page); }
const text = (page, sel) => page.locator(sel).first().innerText().catch(() => '');
const count = (page, sel) => page.locator(sel).count();
const hrefs = (page, sel) => page.$$eval(sel, (l) => l.map((a) => a.getAttribute('href')));
const rpcs = (page, fn) => page.evaluate((f) => window.__rpc.filter((x) => !f || x[0] === f), fn || '');
const lastRpc = async (page, fn) => { const l = await rpcs(page, fn); return l.length ? l[l.length - 1][1] : undefined; };
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, name + '.png'), fullPage: true }); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- 1. the navigation ---------- */
console.log('1. the navigation');
{
  const { page, done } = await open('/');
  check('the side bar of a learner: my courses, the streak, the personal area, and the two ways to write to the team', same(await hrefs(page, '#sideNav a.nav-i'), ['#/', '#/practice', '#/me', '#/contact', '#/request-course']), await hrefs(page, '#sideNav a.nav-i'));
  check('their names are the ones the user gave', /הקורסים שלי[\s\S]*סטריק[\s\S]*האזור האישי[\s\S]*יצירת קשר[\s\S]*בקשה לקורס חדש/.test(await text(page, '#sideNav')), await text(page, '#sideNav'));
  check('no row for Riki, for a single course, or for management', !/ריקי|אפולו|ניהול/.test(await text(page, '#sideNav')));
  check('"הקורסים שלי" is the marked row on the home screen', same(await hrefs(page, '#sideNav [aria-current="page"]'), ['#/']));
  check('the streak row carries the number of questions that wait', /12/.test(await text(page, '#sideNav a.nav-i[href="#/practice"] .badge')));
  check('the foot of the side bar: the user button (name and role) opens the personal area', await page.getAttribute('#sideNav .uchip-me', 'href') === '#/me' && /דנה לוי[\s\S]*לומד\/ת/.test(await text(page, '#sideNav .uchip-me')));
  check('the gear is attached to the user button, and is not one of the rows', await count(page, '#sideNav .uchip > a.uset') === 1 && await count(page, '#sideNav a.uset.nav-i') === 0 && await page.getAttribute('#sideNav a.uset', 'aria-label') === 'הגדרות');
  check('the gear has no word on it, only the icon', (await text(page, '#sideNav a.uset')).trim() === '' && await count(page, '#sideNav a.uset svg') === 1);
  await page.click('#sideNav a.uset'); await drawn(page);
  check('the gear opens the settings', await page.evaluate(() => location.hash) === '#/settings' && /הגדרות/.test(await text(page, 'main h1')));
  check('on the settings screen the gear is the marked one, and no row is', same(await hrefs(page, '#sideNav [aria-current="page"]'), ['#/settings']));
  for (const [h, row] of [['/practice', '#/practice'], ['/me', '#/me'], ['/contact', '#/contact'], ['/request-course', '#/request-course'], ['/course/apollo', '#/'], ['/in-person', '#/']]) {
    await go(page, h);
    check('the marked row on #' + h + ' is ' + row, same(await hrefs(page, '#sideNav [aria-current="page"]'), [row]), await hrefs(page, '#sideNav [aria-current="page"]'));
  }
  await done('navigation, learner');
}
/* Riki is not a row of the navigation (the user, 2026-12-20): a circle at the bottom corner of the screens of the campus,
   locked for now. A press says so in a small note; nothing else moves */
{
  const { page, done } = await open('/');
  const fab = page.locator('#rkFab .rk-fab-b');
  check('Riki: one circle at the corner, a real button that says it is locked', await count(page, '.rk-fab') === 1 && await fab.getAttribute('aria-disabled') === 'true' && /נעולה/.test(await fab.getAttribute('aria-label')) && await count(page, '#rkFab .rk-fab-l svg') === 1);
  check('Riki: the circle shows her face, round and still, with the lock on it, and no mark of a message', await page.evaluate(() => {
    const b = document.querySelector('#rkFab .rk-fab-b'), p = b.querySelector('.rk-fab-p'), r = p.getBoundingClientRect(), svg = p.querySelector('svg');
    const still = Array.from(p.querySelectorAll('*')).every((n) => getComputedStyle(n).animationName === 'none');
    return !!svg && !!svg.querySelector('.eye-white') && !!svg.querySelector('.mouth-line') && svg.getAttribute('aria-hidden') === 'true' && !b.querySelector(':scope > svg')
      && Math.abs(r.width - r.height) < 1 && r.width >= 40 && getComputedStyle(p).borderRadius === '50%' && getComputedStyle(p).overflow === 'hidden' && still
      && getComputedStyle(svg.querySelector('.star')).display === 'none';
  }));
  check('Riki: the circle is fixed at the bottom corner, away from the side bar', await page.evaluate(() => { const b = document.querySelector('#rkFab .rk-fab-b').getBoundingClientRect(), n = document.getElementById('sideNav').getBoundingClientRect();
    return getComputedStyle(document.getElementById('rkFab')).position === 'fixed' && innerHeight - b.bottom < 60 && b.left < 80 && n.left > b.right; }));
  check('Riki: its note is closed until a press', await page.locator('#rkFabNote').isHidden());
  await fab.click({ force: true });
  check('Riki: a press opens a short note, and the address stays', await page.locator('#rkFabNote').isVisible() && /ריקי עוד לא כאן/.test(await text(page, '#rkFabNote')) && await page.evaluate(() => location.hash) === '#/' && await fab.getAttribute('aria-expanded') === 'true');
  await page.keyboard.press('Escape');
  check('Riki: Escape closes the note', await page.locator('#rkFabNote').isHidden());
  for (const h of ['/practice', '/me', '/settings', '/contact', '/request-course', '/course/apollo', '/in-person']) {
    await go(page, h);
    check('Riki: the circle is on #' + h + ' too, once', await count(page, '.rk-fab') === 1);
  }
  await go(page, '/practice/go'); await page.waitForSelector('.q-t', { timeout: 8000 }).catch(() => {});
  check('Riki: no circle on a focused screen (a practice session)', await count(page, '.rk-fab') === 0 && await count(page, '.q-t') === 1);
  await done('Riki, learner');
}
{
  const { page, done } = await open('/sys/settings', { note: TRAINEE });
  check('Riki: the in-person system has its own Riki screen, so no locked circle there', await count(page, '.rk-fab') === 0 && await count(page, '#sideNav a.nav-i[href="#/sys/riki"]') === 1);
  await done('Riki, system');
}
{
  const { page, done } = await open('/', { width: 390 });
  check('Riki on a phone: the circle sits above the tab bar, a finger wide', await page.evaluate(() => { const b = document.querySelector('#rkFab .rk-fab-b').getBoundingClientRect(), t = document.querySelector('.tabbar').getBoundingClientRect();
    return b.bottom <= t.top - 4 && b.width >= 44 && b.height >= 44; }));
  await page.locator('#rkFab .rk-fab-b').click({ force: true });
  check('Riki on a phone: the note opens inside the screen', await page.evaluate(() => { const n = document.getElementById('rkFabNote').getBoundingClientRect(); return n.width > 0 && n.left >= 0 && n.right <= innerWidth; }));
  await done('Riki, phone');
}
{
  const { page, done } = await open('/', { note: ADMIN, admin: true });
  check('an admin gets one more row, "ניהול הקמפוס", with the number that waits', same(await hrefs(page, '#sideNav a.nav-i'), ['#/', '#/practice', '#/me', '#/manage', '#/contact', '#/request-course']) && /ניהול הקמפוס[\s\S]*2/.test(await text(page, '#sideNav a.nav-i[href="#/manage"]')), await text(page, '#sideNav'));
  check('the user button says "מנהל/ת מערכת"', /מנהל\/ת מערכת/.test(await text(page, '#sideNav .uchip-me')));
  await done('navigation, admin');
}
{
  const { page, done } = await open('/', { note: OWNER });
  check('who is responsible for a course gets the management row too, with no number', (await hrefs(page, '#sideNav a.nav-i')).includes('#/manage') && await count(page, '#sideNav a.nav-i[href="#/manage"] .badge') === 0);
  check('the user button says "אחראי/ת קורס"', /אחראי\/ת קורס/.test(await text(page, '#sideNav .uchip-me')));
  await done('navigation, owner');
}
{
  const { page, done } = await open('/', { width: 390 });
  check('on a phone: three tabs, my courses, the streak, the personal area', same(await hrefs(page, '.tabbar a.tab'), ['#/', '#/practice', '#/me']) && /הקורסים שלי[\s\S]*סטריק[\s\S]*האזור האישי/.test(await text(page, '.tabbar')), await hrefs(page, '.tabbar a.tab'));
  check('the gear sits beside the user button at the top', await page.locator('.cbar .upill a.uset').isVisible() && await page.getAttribute('.cbar .upill a.uset', 'href') === '#/settings' && await page.getAttribute('.cbar .upill a.av', 'href') === '#/me');
  check('the gear is large enough for a finger', await page.locator('.cbar .upill a.uset').evaluate((n) => { const r = n.getBoundingClientRect(); return r.width >= 34 && r.height >= 34; }));
  check('writing to the team is reached from the home screen', await page.locator('main a.side-link[href="#/contact"]').isVisible() && await page.locator('main a.cc.ghost[href="#/request-course"]').isVisible());
  await page.click('.cbar .upill a.uset'); await drawn(page);
  check('the gear opens the settings on a phone too', await page.evaluate(() => location.hash) === '#/settings');
  await shot(page, 'phone-settings');
  await done('navigation, phone');
}
{
  const { page, done } = await open('/', { note: ADMIN, admin: true, width: 390 });
  check('who manages gets a fourth tab on a phone', same(await hrefs(page, '.tabbar a.tab'), ['#/', '#/practice', '#/me', '#/manage']));
  await done('navigation, admin phone');
}

/* ---------- 2. my courses ---------- */
console.log('2. my courses');
{
  const { page, done } = await open('/');
  check('the screen opens on "הקורסים שלי" with the course of the learner', /הקורסים שלי/.test(await text(page, 'main .sec-h h2')) && await count(page, '#myCourses a.cc[data-course="apollo"]') === 1);
  check('the card that asks for a new course leads to the questionnaire', await count(page, 'main .courses a.cc.ghost') === 1 && await page.getAttribute('main .courses a.cc.ghost', 'href') === '#/request-course' && /חסר כאן קורס\?[\s\S]*בקשה לקורס חדש/.test(await text(page, 'main .courses a.cc.ghost')));
  check('the systems of in-person courses are an appendix under the courses', /מערכות של קורסים פרונטליים/.test(await text(page, 'main')) && await page.getAttribute('main a.side-link:not(.only-m)', 'href') === '#/in-person');
  check('the appendix comes after the courses', await page.evaluate(() => { const a = document.getElementById('myCourses'), b = document.querySelector('main a.side-link'); return !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING); }));
  check('the daily practice waits first, and its button starts the session', await page.getAttribute('main .hook a.btn', 'href') === '#/practice/go');
  await shot(page, 'home');
  await go(page, '/in-person');
  check('the in-person screen leads back to my courses and to the request for a course', await page.getAttribute('main a.back', 'href') === '#/' && await count(page, 'main a.soon-card[href="#/request-course"]') === 1);
  await done('my courses');
}
{
  /* the staff of an in-person course keep the digital course, and its system is the appendix */
  const { page, done } = await open('/', { note: STAFF });
  check('the staff of an in-person course go straight into its system from the appendix', await page.getAttribute('main a.side-link:not(.only-m)', 'href') === '#/sys' && /מערכת/.test(await text(page, 'main a.side-link:not(.only-m)')));
  check('the staff of an in-person course keep the digital course: its card and "continue" stay in the campus',
    await page.getAttribute('#myCourses a.cc[data-course="apollo"]', 'href') === '#/course/apollo' && /^#\/lesson\//.test(await page.getAttribute('main .hero a.btn', 'href')) && await count(page, '[data-away]') === 0);
  await done('my courses, staff');
}
/* A trainee of the in-person course learns its course in the course system only (the user, 2026-12-20: trainees and
   self-learners are two separate audiences, and the staff see only the record of the system). The campus's copy of that
   course leads to the system from every place; what the trainee learnt in the campus before stays as it is. */
{
  const before = partway();
  const { page, done } = await open('/', { note: TRAINEE, store: before });
  const card = '#myCourses a.cc[data-course="apollo"]';
  check('a trainee: the card of the course is the way into its system, marked as their course, with no progress of the campus on it',
    await page.getAttribute(card, 'href') === '#/sys' && /הקורס שלך/.test(await text(page, card)) && /לומדים במערכת הקורס/.test(await text(page, card)) && await count(page, card + ' .meter') === 0, await text(page, card));
  check('a trainee: "continue" is one step, to the system', await page.getAttribute('main .hero a.btn', 'href') === '#/sys' && /נלמד במערכת הקורס/.test(await text(page, 'main .hero')) && /למערכת הקורס/.test(await text(page, 'main .hero a.btn')), await text(page, 'main .hero'));
  check('a trainee: the opening line says where the course is learnt, and offers no lesson of the campus', /לומדים במערכת הקורס/.test(await text(page, 'main .hello p')) && !/שיעור אחד|שיעור ראשון/.test(await text(page, 'main .hello p')), await text(page, 'main .hello p'));
  check('a trainee: no link of the home opens the digital copy of the course', await count(page, 'main a[href="#/course/apollo"], main a[href^="#/lesson/"], main a[href^="#/exam/"]') === 0, await hrefs(page, 'main a[href^="#/course/"], main a[href^="#/lesson/"]'));
  check('a trainee: the card already is the way into the system, so the appendix does not repeat it', await count(page, 'main a.side-link:not(.only-m)') === 0 && !/מערכות של קורסים פרונטליים/.test(await text(page, 'main')));
  check('a trainee: what was learnt in the campus before still comes back in the daily review', await page.getAttribute('main .hook a.btn', 'href') === '#/practice/go');
  await shot(page, 'home-trainee');
  /* every address of the digital copy opens the same screen of the system */
  for (const [from, to] of [['/course/apollo', '#/sys/course'], ['/lesson/' + ch2.id + '/' + ch2.lessons[2].id, '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id],
    ['/lesson/' + ch1.id + '/open', '#/sys/lesson/' + ch1.id + '/open'], ['/exam/' + ch1.id, '#/sys/exam/' + ch1.id], ['/media/' + ch1.id + '/podcast', '#/sys/media/' + ch1.id + '/podcast']]) {
    await page.evaluate((x) => { location.hash = '#' + x; }, from);
    await page.waitForFunction((x) => location.hash === x, to, { timeout: 5000 }).catch(() => {});
    check('a trainee: ' + from + ' opens ' + to, await page.evaluate(() => location.hash) === to, await page.evaluate(() => location.hash));
  }
  await go(page, '/practice');
  check('a trainee: the streak screen lists what was learnt in the campus, and its row leads to the system', await page.getAttribute('main a.mini[data-stk="apollo"]', 'href') === '#/sys');
  await go(page, '/me');
  const mine = 'main .my-c[data-my="apollo"]';
  check('a trainee: the personal area says the progress of the course is in its system, and keeps what was learnt in the campus',
    await page.getAttribute(mine + ' .my-h a.btn', 'href') === '#/sys/me' && /לומדים במערכת הקורס/.test(await text(page, mine)) && await count(page, mine + ' details.my-d .my-ch') === C.chapters.length && /סגל הקורס רואה רק את מה שלומדים במערכת הקורס/.test(await page.locator(mine + ' details.my-d').evaluate((d) => { d.open = true; return d.innerText; })), await text(page, mine));
  check('a trainee: the record of the campus is not moved and not deleted', await page.evaluate(() => localStorage.getItem('etz7-state:solo')) !== null &&
    same(await page.evaluate(() => { const r = JSON.parse(localStorage.getItem('etz7-state:solo')); return [Object.keys(r.topics).sort(), Object.keys(r.cards).length]; }), (() => { const r = JSON.parse(before['etz7-state:solo']); return [Object.keys(r.topics).sort(), Object.keys(r.cards).length]; })()));
  await done('my courses, trainee');
}
{
  /* a trainee who never learnt in the campus: nothing there asks for a first lesson of the campus */
  const { page, done } = await open('/', { note: TRAINEE, store: {} });
  check('a new trainee: the home is the way to the system, with no review tile that waits for a first lesson', await page.getAttribute('main .hero a.btn', 'href') === '#/sys' && await count(page, 'main .hook, main a.tile.wide') === 0);
  await go(page, '/practice');
  check('a new trainee: the streak screen says the daily practice is in the course system, and leads there', /התרגול היומי שלך נמצא במערכת הקורס/.test(await text(page, 'main .stk-now')) && await page.getAttribute('main .stk-now a.btn', 'href') === '#/sys/practice' && await count(page, 'main a[href^="#/lesson/"]') === 0, await text(page, 'main .stk-now'));
  await go(page, '/me');
  check('a new trainee: the personal area leads to the progress in the system, and counts no lessons of the campus', await page.getAttribute('main .my-c[data-my="apollo"] .my-h a.btn', 'href') === '#/sys/me' && await count(page, 'main .my-c[data-my="apollo"] details') === 0 && /בקורסים הדיגיטליים/.test(await text(page, 'main .my-stats')), await text(page, 'main .my-stats'));
  await done('my courses, new trainee');
}
{
  /* an admin who is also on the list of trainees, and who is responsible for the digital course, keep both */
  for (const [who, note, admin] of [['an admin', { ...ADMIN, t: 1 }, true], ['who is responsible for the digital course', { n: 'נועה', r: 1, t: 1, c: true, o: true, cz: { o: ['apollo'], h: [], x: [], e: [] } }, false]]) {
    const { page, done } = await open('/', { note, admin });
    check(who + ', also a trainee: the digital course stays', await page.getAttribute('#myCourses a.cc[data-course="apollo"]', 'href') === '#/course/apollo' && await count(page, '[data-away]') === 0);
    await go(page, '/course/apollo');
    check(who + ', also a trainee: the course home of the campus opens', await page.evaluate(() => location.hash) === '#/course/apollo' && await count(page, 'main .wheel') === 1);
    await done('my courses, ' + who);
  }
}
{
  const closed = { n: 'דנה לוי', r: 1, cz: { o: [], h: [], x: ['apollo'], e: [] } };
  const { page, done } = await open('/', { note: closed, store: {} });
  check('a course by invitation is shown locked to who was not invited', await count(page, 'div.cc.lock[data-course="apollo"]') === 1 && await count(page, 'a.cc[data-course="apollo"]') === 0 && /בהזמנה/.test(await text(page, 'div.cc.lock')), await text(page, 'main'));
  await go(page, '/course/apollo');
  check('and its address leads back to my courses', await page.evaluate(() => location.hash) === '#/');
  await done('a closed course');
}
{
  const invited = { n: 'דנה לוי', r: 1, cz: { o: [], h: [], x: ['apollo'], e: ['apollo'] } };
  const { page, done } = await open('/', { note: invited, store: {} });
  check('who was invited to it opens it as usual', await count(page, 'a.cc[data-course="apollo"]') === 1 && await count(page, '.cc.lock') === 0);
  await done('a closed course, invited');
}
{
  const hid = { n: 'דנה לוי', r: 1, cz: { o: [], h: ['apollo'], x: [], e: [] } };
  const { page, done } = await open('/', { note: hid, store: {} });
  check('a hidden course is not on the list of a learner', await count(page, '[data-course="apollo"]') === 0 && await count(page, 'a.cc.ghost') === 1);
  await done('a hidden course');
  const boss = await open('/', { note: { ...ADMIN, cz: { o: [], h: ['apollo'], x: [], e: [] } }, admin: true, store: {} });
  check('an admin still sees it, marked as hidden', await count(boss.page, 'a.cc[data-course="apollo"]') === 1 && /מוסתר/.test(await text(boss.page, 'a.cc[data-course="apollo"]')), await text(boss.page, 'main'));
  await boss.done('a hidden course, admin');
}

/* ---------- 3. the streak ---------- */
console.log('3. the streak');
{
  const { page, done } = await open('/practice');
  check('"סטריק" is a screen of the campus, with the navigation around it', /סטריק/.test(await text(page, 'main h1')) && await count(page, '#sideNav') === 1 && !(await page.evaluate(() => document.body.classList.contains('in-player'))));
  check('the streak: three days in a row, and the week', /3 ימים ברצף/.test(await text(page, '.stk-c .stk-n')) && await count(page, '.stk-c .week') === 1, await text(page, '.stk-c'));
  check('what waits today: twelve questions, from every course', await page.getAttribute('.stk-now', 'data-k') === 'due' && /12 שאלות מחכות לך היום/.test(await text(page, '.stk-now h2')) && /מכל הקורסים/.test(await text(page, '.stk-now p')));
  check('what waits in each course', await count(page, 'a.mini[data-stk="apollo"]') === 1 && /12 מחכות היום/.test(await text(page, 'a.mini[data-stk="apollo"]')));
  check('how it works is explained on request: by when the material was learnt', /עומד להישכח|להישכח/.test(await page.locator('details.how').innerHTML()));
  await shot(page, 'streak');
  await page.click('.stk-now a.btn'); await drawn(page);
  check('the session runs on an address of its own, full screen', await page.evaluate(() => location.hash) === '#/practice/go' && await page.evaluate(() => document.body.classList.contains('in-player')) && await count(page, '.side') === 0);
  check('its close button leads back to the streak screen', await page.getAttribute('.ptop a.iconbtn', 'href') === '#/practice');
  await page.click('.ptop a.iconbtn'); await drawn(page);
  check('closing the session comes back to the streak', await page.evaluate(() => location.hash) === '#/practice' && /סטריק/.test(await text(page, 'main h1')), await page.evaluate(() => location.hash));
  await done('streak, due');
  const h = await open('/');
  await h.page.click('main .hook a.btn'); await drawn(h.page);
  check('a session started from the home screen closes back to it', await h.page.evaluate(() => location.hash) === '#/practice/go' && await h.page.getAttribute('.ptop a.iconbtn', 'href') === '#/');
  await h.done('streak, from home');
}
{
  const { page, done } = await open('/practice', { store: partway({ cards: 'later' }) });
  check('nothing waits today: five questions keep the streak', await page.getAttribute('.stk-now', 'data-k') === 'free' && await page.getAttribute('.stk-now a.btn', 'href') === '#/practice/more', await text(page, '.stk-now'));
  check('the course says when its next question comes back', /הבאה בעוד 3 ימים/.test(await text(page, 'a.mini[data-stk="apollo"]')), await text(page, 'a.mini[data-stk="apollo"]'));
  await go(page, '/practice/go');
  check('the address of a session with nothing waiting opens the streak screen', await page.evaluate(() => location.hash) === '#/practice');
  await done('streak, free');
}
{
  const { page, done } = await open('/practice', { store: {} });
  check('before the first lesson: the streak starts after it, with the way to the lesson', await page.getAttribute('.stk-now', 'data-k') === 'new' && /עוד אין רצף/.test(await text(page, '.stk-n')) && /^#\/lesson\//.test(await page.getAttribute('.stk-now a.btn', 'href')), await text(page, '.stk-c'));
  await go(page, '/practice/more');
  check('and no session opens yet', await page.evaluate(() => location.hash) === '#/practice');
  await done('streak, new');
}

/* ---------- 4. the personal area ---------- */
console.log('4. the personal area');
{
  const { page, done } = await open('/me');
  check('"האזור האישי": the numbers of the learner', /האזור האישי/.test(await text(page, 'main h1')) && await count(page, '.my-stats .me-st') === 4);
  const st = await page.$$eval('.my-stats .me-st b', (l) => l.map((b) => b.textContent.trim()));
  check('the streak, the lessons finished, the chapters completed, the questions in review', same(st, ['3', String(DONE1), '1', String(CARDS.filter((c) => c.ch === ch1.id).length)]), st);
  check('the lessons are counted out of all the courses of the learner', new RegExp('מתוך ' + LESSONS).test(await text(page, '.my-stats')));
  check('every course with its progress and a way to continue', await count(page, 'section.my-c[data-my="apollo"]') === 1 && /^#\/lesson\//.test(await page.getAttribute('section.my-c[data-my="apollo"] a.btn', 'href')));
  check('chapter after chapter, with the result of the practice exam', await count(page, '.my-l .my-ch') === C.chapters.length && /תוצאה במבחן התרגול: 85/.test(await text(page, '.my-l .my-ch.ok')) && !/ציון/.test((await text(page, '.my-l')).replace('ציון רשמי', '')));
  check('the details of the account: name, phone and the address, and no word about an affiliation (also not one saved in the past)', /דנה לוי[\s\S]*dana@example\.org[\s\S]*0501234567/.test(await text(page, '#myAcct')) && !/שיוך|גוף|תפקיד/.test(await text(page, '#myAcct')), await text(page, '#myAcct'));
  check('it says where the progress is kept: in the account, on every device', /נשמרים בחשבון שלך[\s\S]*בכל מכשיר/.test(await text(page, '.me-foot')));
  check('a learner on nobody\'s list is shown no commander', await count(page, '#myCmd') === 0);
  await shot(page, 'me');
  await page.click('#myAcct [data-my="edit"]');
  check('"עריכת הפרטים" opens the form in place, filled: a full name and a phone, and no other field', await page.inputValue('#myForm [name="full_name"]') === 'דנה לוי' && await page.inputValue('#myForm [name="phone"]') === '0501234567'
    && same(await page.$$eval('#myForm input, #myForm select, #myForm textarea', (l) => l.map((e) => e.name)), ['full_name', 'phone']), await page.$$eval('#myForm input, #myForm select, #myForm textarea', (l) => l.map((e) => e.name)));
  await page.fill('#myForm [name="full_name"]', '');
  await page.click('#myForm button[type="submit"]');
  check('a required field left empty is marked, and nothing is sent', /שדה חובה/.test(await text(page, '#myForm [data-f="full_name"] .f-err')) && (await rpcs(page, 'register')).length === 0);
  await page.fill('#myForm [name="full_name"]', 'דנה לוי כהן');
  await page.click('#myForm button[type="submit"]');
  await page.waitForSelector('#myAcct .f-msg.ok');
  check('saving sends the name and the phone alone (campus.register), without accepting the terms again', same(await lastRpc(page, 'register'), { p_full_name: 'דנה לוי כהן', p_phone: '0501234567', p_org: {}, p_accept: false }), await lastRpc(page, 'register'));
  check('and the card shows the new details', /הפרטים עודכנו/.test(await text(page, '#myAcct')) && /דנה לוי כהן/.test(await text(page, '#myAcct')) && await count(page, '#myForm') === 0, await text(page, '#myAcct'));
  await page.click('#myAcct [data-my="edit"]');
  await page.click('#myForm [data-my="cancel"]');
  check('"ביטול" closes the form and sends nothing more', await count(page, '#myForm') === 0 && (await rpcs(page, 'register')).length === 1);
  await page.click('#myAcct [data-my="out"]');
  check('"יציאה מהחשבון" signs out', await page.evaluate(() => window.__out) === 1);
  await done('personal area');
}
{
  /* the form is still a setting: a field an admin adds is shown and edited with the rest, and an answer to a field that is gone is not */
  const { page, done } = await open('/me', { me: meOf(LEARNER, { extra: EXTRA, profile: { org: { city: 'חיפה', about: 'לומדת בערבים', org: 'גוף ישן' } } }) });
  check('a field added to the registration form is shown in the details, and an old answer to a field that is gone is not', /עיר מגורים[\s\S]*חיפה/.test(await text(page, '#myAcct')) && !/גוף ישן/.test(await text(page, '#myAcct')), await text(page, '#myAcct'));
  await page.click('#myAcct [data-my="edit"]');
  await page.fill('#myForm [name="city"]', 'עכו');
  await page.click('#myForm button[type="submit"]');
  await page.waitForSelector('#myAcct .f-msg.ok');
  check('and it is saved with the name and the phone, without the old answer', same(await lastRpc(page, 'register'), { p_full_name: 'דנה לוי', p_phone: '0501234567', p_org: { city: 'עכו', about: 'לומדת בערבים' }, p_accept: false }), await lastRpc(page, 'register'));
  await done('personal area, a form with added fields');
}
{
  const { page, done } = await open('/me', { store: {} });
  check('before any lesson: an invitation to pick a course', /עוד לא התחלת קורס/.test(await text(page, '.my-none')) && await page.getAttribute('.my-none a.btn', 'href') === '#/');
  await done('personal area, new');
  const p2 = await open('/me', { meFails: true });
  check('when the account cannot be reached the progress still shows, and the details can be asked again', await count(p2.page, 'section.my-c') === 1 && /הפרטים לא נטענו/.test(await text(p2.page, '#myAcct')) && await count(p2.page, '#myAcct [data-my="again"]') === 1);
  await p2.done('personal area, no account');
  const p3 = await open('/me', { me: meOf(LEARNER, { profile: { status: 'pending' } }) });
  check('an account that waits for approval is told so, with no editing', /מחכה לאישור/.test(await text(p3.page, '#myAcct')) && await count(p3.page, '#myAcct [data-my="edit"]') === 0);
  await p3.done('personal area, pending');
}

/* ---------- 5. the settings ---------- */
console.log('5. the settings');
{
  const { page, done } = await open('/settings');
  check('the settings: the look, the account, writing to the team', /תצוגה[\s\S]*החשבון[\s\S]*פנייה לצוות הקמפוס/.test(await text(page, 'main')));
  await page.click('main .seg [data-theme-set="dark"]');
  check('the look changes at once and is kept', await page.evaluate(() => document.documentElement.getAttribute('data-theme')) === 'dark' && await page.evaluate(() => localStorage.getItem('campus:theme')) === 'dark');
  await shot(page, 'settings-dark');
  await page.click('main .seg [data-theme-set="light"]');
  /* the sounds of the site (maslul/fx.js) have their one switch here; a regular screen carries no sound button */
  const sw = page.locator('main button.sw[data-fx-sound]');
  check('the sounds: one switch, on at first', await sw.count() === 1 && await page.locator('[data-fx-sound]').count() === 1 && await sw.getAttribute('aria-pressed') === 'true' && /צלילים: פועלים/.test(await sw.getAttribute('aria-label')));
  await sw.click();
  check('the sounds: off is kept on the device, and the switch says so', await sw.getAttribute('aria-pressed') === 'false' && /צלילים: כבויים/.test(await sw.getAttribute('aria-label')) && await page.evaluate(() => localStorage.getItem('maslul:sound')) === '0');
  await sw.click();
  check('the sounds: on again', await sw.getAttribute('aria-pressed') === 'true' && await page.evaluate(() => localStorage.getItem('maslul:sound')) === '1');
  check('the account: the name, the address and the role', /דנה לוי/.test(await text(page, 'main .me-id')) && /dana@example\.org[\s\S]*לומד\/ת/.test(await text(page, '#setMail')), await text(page, 'main .me-id'));
  check('rows to the personal area, the in-person courses, the contact form and the request for a course', same(await hrefs(page, 'main a.rowl'), ['#/me', '#/in-person', '#/contact', '#/request-course']), await hrefs(page, 'main a.rowl'));
  check('what is kept about the learner, and who sees it', /מה נשמר עליי/.test(await text(page, 'details.how summary')) && /מנהלי הקמפוס/.test(await page.locator('details.how').innerHTML()) && /מידע מסווג/.test(await page.locator('details.how').innerHTML()));
  await page.click('main [data-set="out"]');
  check('the way out of the account', await page.evaluate(() => window.__out) === 1);
  await done('settings');
}
{
  const { page, done } = await open('/sys/settings', { note: TRAINEE, store: {} });
  check('the in-person system has the same gear and the same settings, inside its own screens', /הגדרות/.test(await text(page, 'main h1')) && await page.getAttribute('#sideNav a.uset', 'href') === '#/sys/settings' && same(await hrefs(page, '#sideNav [aria-current="page"]'), ['#/sys/settings']) && await page.getAttribute('#sideNav .uchip-me', 'href') === '#/sys/me');
  check('its rows stay inside the system', (await hrefs(page, 'main a.rowl'))[0] === '#/sys/me');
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
const DBC = () => ({ ...DB(), people: PEOPLE_C, teams: { 'gal@example.org': TEAM } });
const DBT = () => ({ ...DBC(), courses: [] });      /* an account that is only a commander is responsible for no course */
{
  const { page, done } = await open('/manage', { db: DB() });
  check('a learner who types the address gets an explanation, and no call to the database', /פתוחים למנהלי הקמפוס, לאחראי קורס ולמפקדים/.test(await text(page, 'main')) && (await rpcs(page)).filter((x) => /manage|admin/.test(x[0])).length === 0 && await count(page, '#mng') === 0);
  await done('manage, learner');
}
{
  const { page, done } = await open('/manage', { note: OWNER, db: { ...DB(), courses: COURSES.slice(0, 1) } });
  check('who is responsible for a course: "הקורסים שבאחריותי", their course only', /הקורסים שבאחריותי/.test(await text(page, '#mng h1')) && same(await hrefs(page, '#mng a.mng-c'), ['#/manage/course/apollo']));
  check('no tabs of people or inbox, and those lists are never asked for', await count(page, '.mng-tabs') === 0 && (await rpcs(page, 'manage_people')).length === 0 && (await rpcs(page, 'admin_inquiries')).length === 0);
  check('the card of the course: its name, who is responsible, how many learn and were invited', /התהליך המבצעי[\s\S]*יואב כהן/.test(await text(page, 'a.mng-c')) && /3\s*לומדים[\s\S]*1\s*הוזמנו/.test(await text(page, 'a.mng-c .mng-nums')), await text(page, 'a.mng-c'));
  check('no button for a new course', await count(page, '[data-act="add-course"]') === 0);
  await go(page, '/manage/people');
  check('the address of the people screen sends them back to their courses', await page.evaluate(() => location.hash) === '#/manage');
  await page.click('a.mng-c'); await drawn(page);
  check('the course opens: its learners, who is responsible, no settings', await page.evaluate(() => location.hash) === '#/manage/course/apollo' && await count(page, '#mngLearners') === 1 && await count(page, '#mngOwners') === 1 && await count(page, '#mngSet') === 0);
  check('who is responsible cannot name another or remove one', await count(page, '#mngOwners form') === 0 && await count(page, '#mngOwners [data-act="rm-owner"]') === 0 && /מנהל\/ת המערכת/.test(await text(page, '#mngOwners')));
  check('the management row stays marked inside a course', same(await hrefs(page, '#sideNav [aria-current="page"]'), ['#/manage']));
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
{
  const { page, done } = await open('/manage', { note: ADMIN, admin: true, db: DB() });
  check('an admin: "ניהול הקמפוס" with three tabs', /ניהול הקמפוס/.test(await text(page, '#mng h1')) && same(await hrefs(page, '.mng-tabs a'), ['#/manage', '#/manage/people', '#/manage/inbox']));
  check('the tabs carry what waits: one account to approve, two new inquiries', /1/.test(await text(page, '.mng-tabs a[href="#/manage/people"] .badge')) && /2/.test(await text(page, '.mng-tabs a[href="#/manage/inbox"] .badge')));
  check('the row of the navigation shows the same total', /3/.test(await text(page, '#sideNav a.nav-i[href="#/manage"] .badge')));
  check('every course is listed, with what it is: shown or hidden, open or by invitation, planned', same(await hrefs(page, '#mng a.mng-c'), ['#/manage/course/apollo', '#/manage/course/satcom']) && /מוצג בקמפוס[\s\S]*פתוח לכל הלומדים/.test(await text(page, 'a.mng-c[data-course="apollo"]')) && /בהקמה[\s\S]*מוסתר[\s\S]*בהזמנה בלבד/.test(await text(page, 'a.mng-c[data-course="satcom"]')), await text(page, '.mng-list'));
  await shot(page, 'manage-courses');
  await page.click('a.mng-c[data-course="apollo"]'); await drawn(page);
  check('the learners of the course, each with a state', await count(page, '#mngLearners .mng-p') === 4 && /לומד\/ת/.test(await text(page, '#mngLearners .mng-p >> nth=0')) && /הוזמן\/ה, עוד לא נכנס\/ה/.test(await text(page, '#mngLearners .mng-p >> nth=3')));
  check('before anyone learnt while signed in, it says when the progress will show', /ההתקדמות מופיעה כאן אחרי שלומדים בקורס כשמחוברים לחשבון/.test(await text(page, '#mngLearners')));
  await page.click('#mngLearners form button[type="submit"]');
  check('an empty invitation asks for an address', /לפחות כתובת מייל או שם משתמש אחד/.test(await text(page, '#mngLearners form .f-msg')) && (await rpcs(page, 'course_invite')).length === 0);
  await page.fill('#mngInv', Array.from({ length: 201 }, (_, i) => 'a' + i + '@example.org').join('\n'));
  await page.click('#mngLearners form button[type="submit"]');
  check('more than 200 addresses at once are refused before sending', /עד 200 כתובות/.test(await text(page, '#mngLearners form .f-msg')) && (await rpcs(page, 'course_invite')).length === 0);
  await page.fill('#mngInv', 'New1@Example.org, known@example.org\nnew1@example.org;  blocked@example.org\nnot!an!address');
  await page.click('#mngLearners form button[type="submit"]'); await drawn(page);
  await page.waitForSelector('.mng-res');
  check('a list of addresses, in any shape, is sent once: lower case, no doubles', same(await lastRpc(page, 'course_invite'), { p_course: 'apollo', p_emails: ['new1@example.org', 'known@example.org', 'blocked@example.org', 'not!an!address'] }), await lastRpc(page, 'course_invite'));
  check('the answer for each address: joined, invited, blocked, not valid', /1 צורפו לקורס · 1 הוזמנו[\s\S]*1 חסומים · 1 לא תקינות/.test(await text(page, '.mng-res')) && /blocked@example\.org · החשבון חסום/.test(await text(page, '.mng-res')) && /not!an!address · כתובת לא תקינה/.test(await text(page, '.mng-res')), await text(page, '.mng-res'));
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
  check('the settings of the course: shown, open', await page.getAttribute('#mngSet [data-k="status"][data-v="active"]', 'aria-pressed') === 'true' && await page.getAttribute('#mngSet [data-k="enroll_mode"][data-v="open"]', 'aria-pressed') === 'true');
  await page.click('#mngSet [data-k="enroll_mode"][data-v="staff"]'); await drawn(page);
  await page.waitForSelector('#mngSet [data-k="enroll_mode"][data-v="staff"][aria-pressed="true"]');
  check('"בהזמנה" is saved at once (campus.admin_save_course), only what changed', same(await lastRpc(page, 'admin_save_course'), { p_course: 'apollo', p: { enroll_mode: 'staff' } }) && /בהזמנה בלבד/.test(await text(page, '.mng-ch')));
  await page.click('#mngSet [data-k="status"][data-v="hidden"]'); await drawn(page);
  await page.waitForSelector('#mngSet [data-k="status"][data-v="hidden"][aria-pressed="true"]');
  check('"מוסתר" the same way', same(await lastRpc(page, 'admin_save_course'), { p_course: 'apollo', p: { status: 'hidden' } }));
  const n = (await rpcs(page, 'admin_save_course')).length;
  await page.click('#mngSet [data-k="status"][data-v="hidden"]');
  check('pressing what is already chosen sends nothing', (await rpcs(page, 'admin_save_course')).length === n);
  check('a built course has no renaming and no deleting here', await count(page, '#mngSet [data-form="rename"]') === 0 && await count(page, '[data-act="del-course"]') === 0);
  check('it says what hiding does and does not do', /קובצי התוכן של כל הקורסים פתוחים לכל חשבון רשום/.test(await text(page, '#mngSet')) && /פתוח: כל חשבון רשום/.test(await text(page, '#mngSet')));
  await page.click('#mng a.back'); await drawn(page);
  check('"לכל הקורסים" goes back to the list', await page.evaluate(() => location.hash) === '#/manage' && await count(page, 'a.mng-c') === 2);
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
  check('the planned course is opened hidden, with its field and unit', same(await lastRpc(page, 'admin_save_course'), { p_course: 'remote', p: { title: 'מבוא לחישה מרחוק', subtitle: '', status: 'hidden', settings: { unit: 'בית הספר למודיעין' } } }), await lastRpc(page, 'admin_save_course'));
  check('and its screen opens, saying what to do next', await page.evaluate(() => location.hash) === '#/manage/course/remote' && /הקורס נפתח, מוסתר/.test(await text(page, '.mng-note')) && /בהקמה/.test(await text(page, '.mng-ch')), await text(page, '#mng'));
  check('a planned course can be renamed and deleted', await count(page, '#mngSet [data-form="rename"]') === 1 && await count(page, '[data-act="del-course"]') === 1);
  await page.fill('#mngT', 'חישה מרחוק'); await page.click('#mngSet [data-form="rename"] button[type="submit"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('renaming it', same(await lastRpc(page, 'admin_save_course'), { p_course: 'remote', p: { title: 'חישה מרחוק', subtitle: '' } }) && /חישה מרחוק/.test(await text(page, '.mng-ch h2')));
  await page.click('[data-act="del-course"]'); await page.click('[data-act="del-course"]'); await drawn(page);
  await page.waitForFunction(() => location.hash === '#/manage');
  await drawn(page);
  check('deleting it, after the question, returns to the list without it', same(await lastRpc(page, 'admin_delete_course'), { p_course: 'remote' }) && same(await hrefs(page, '#mng a.mng-c'), ['#/manage/course/apollo', '#/manage/course/satcom']) && /הקורס נמחק/.test(await text(page, '.mng-note')), await text(page, '#mng'));
  await go(page, '/manage/course/nothere');
  check('a course that does not exist: a plain note and the way back', /הקורס לא נטען/.test(await text(page, '#mng')) && await count(page, '#mng a.back') === 1);
  await done('manage, a course');
}

/* ---------- 9. management of people ---------- */
console.log('9. management of people');
{
  const { page, done } = await open('/manage/people', { note: ADMIN, admin: true, db: DB() });
  check('accounts that wait for approval come first', await count(page, '#mngWait .mng-p') === 1 && /אורי בן דוד[\s\S]*uri@example\.org/.test(await text(page, '#mngWait')));
  check('every account, with its roles: admin, responsible for a course, a trainee of a system, waiting, blocked', await count(page, '#mngAll .mng-p') === 5 && /מנהל\/ת מערכת/.test(await text(page, '#mngAll [data-person="p1"]')) && /אחראי\/ת: התהליך המבצעי/.test(await text(page, '#mngAll [data-person="p2"]')) &&
    /אפולו י״ח · חניך\/ה/.test(await text(page, '#mngAll [data-person="p3"]')) && /מחכה לאישור/.test(await text(page, '#mngAll [data-person="p4"]')) && /חסום/.test(await text(page, '#mngAll [data-person="p5"]')), await text(page, '#mngAll'));
  check('no actions on the account of the admin itself', await count(page, '#mngAll [data-person="p1"] .mng-more') === 0 && /זה החשבון שלך/.test(await text(page, '#mngAll [data-person="p1"]')));
  check('before the database holds the commanders: no card for them, and no appointment among the actions', await count(page, '#mngCmds') === 0 && await count(page, '[data-act="cmd-on"],[data-act="cmd-off"]') === 0);
  await shot(page, 'manage-people');
  await page.fill('#mngQ', 'yoav');
  check('the search narrows the list as one types, by name or address', await page.$$eval('#mngAll .mng-p', (l) => l.filter((x) => !x.hidden).map((x) => x.getAttribute('data-person')).join()) === 'p2');
  await page.fill('#mngQ', 'אין כזה');
  check('and says when nothing fits', await page.locator('#mngAll .mng-none').isVisible());
  await page.fill('#mngQ', '');
  await page.click('#mngWait [data-act="user-status"][data-v="active"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('"לאשר" approves the account in one press (campus.admin_set_user)', same(await lastRpc(page, 'admin_set_user'), { p_user: 'p4', p_status: 'active' }) && /החשבון מאושר/.test(await text(page, '.mng-note')) && await count(page, '#mngWait') === 0);
  check('and the numbers that wait go down, on the tab and in the navigation', await count(page, '.mng-tabs a[href="#/manage/people"] .badge') === 0 && /2/.test(await text(page, '#sideNav a.nav-i[href="#/manage"] .badge')));
  await page.click('#mngAll [data-person="p3"] .mng-more summary');
  const blk = page.locator('#mngAll [data-person="p3"] [data-act="user-status"][data-v="blocked"]');
  await blk.click();
  check('blocking asks first', /לחסום את החשבון\?/.test(await blk.innerText()) && (await rpcs(page, 'admin_set_user')).length === 1);
  await blk.click(); await drawn(page);
  await page.waitForSelector('#mngAll [data-person="p3"] .chip.coral');
  check('and then blocks', same(await lastRpc(page, 'admin_set_user'), { p_user: 'p3', p_status: 'blocked' }));
  await page.click('#mngAll [data-person="p5"] .mng-more summary');
  await page.click('#mngAll [data-person="p5"] [data-act="user-status"][data-v="active"]'); await drawn(page);
  check('a blocked account is released in one press', same(await lastRpc(page, 'admin_set_user'), { p_user: 'p5', p_status: 'active' }));
  await page.click('#mngAll [data-person="p2"] .mng-more summary');
  const mk = page.locator('#mngAll [data-person="p2"] [data-act="user-role"]');
  await mk.click(); await mk.click(); await drawn(page);
  await page.waitForSelector('#mngAll [data-person="p2"] .chip.sun');
  check('making an account an admin asks first, then does (role only)', same(await lastRpc(page, 'admin_set_user'), { p_user: 'p2', p_role: 'admin' }));
  await page.fill('#mngAh', 'first@example.org\nsecond@example.org');
  await page.click('#mngAhead [data-form="ahead"] button[type="submit"]'); await drawn(page);
  await page.waitForSelector('#mngAhead .mng-res');
  check('approval ahead for a list of addresses (campus.admin_invite)', same(await lastRpc(page, 'admin_invite'), { p_emails: ['first@example.org', 'second@example.org'] }) && /2 יאושרו בכניסה הראשונה/.test(await text(page, '#mngAhead .mng-res')));
  await page.fill('#mngAhead [data-form="admin"] [name="email"]', 'boss@example.org');
  await page.click('#mngAhead [data-form="admin"] button[type="submit"]');
  check('another admin by email asks first', /למנות למנהל\/ת מערכת\?/.test(await text(page, '#mngAhead [data-form="admin"] button[type="submit"]')) && (await rpcs(page, 'admin_add_admin')).length === 0);
  await page.click('#mngAhead [data-form="admin"] button[type="submit"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('and then names them (campus.admin_add_admin)', same(await lastRpc(page, 'admin_add_admin'), { p_email: 'boss@example.org' }) && /בכניסה הראשונה/.test(await text(page, '.mng-note')));
  check('who was invited and has not signed in, with what waits for them', await count(page, '#mngInvited .mng-p') === 2 && /noa@example\.org[\s\S]*אחראי\/ת: יסודות תקשורת לוויינית/.test(await text(page, '#mngInvited')) && /wait@example\.org[\s\S]*לומד\/ת: התהליך המבצעי/.test(await text(page, '#mngInvited')), await text(page, '#mngInvited'));
  const cx = page.locator('#mngInvited .mng-p', { hasText: 'noa@example.org' }).locator('[data-act="cancel-invite"]');
  await cx.click(); await cx.click(); await drawn(page);
  await page.waitForFunction(() => document.querySelectorAll('#mngInvited .mng-p').length === 1);
  check('cancelling what waits for an address, after the question (campus.admin_cancel_invite)', same(await lastRpc(page, 'admin_cancel_invite'), { p_email: 'noa@example.org' }));
  await done('manage, people');
}
{
  /* who gets into the campus: the setting of the registration, read from the account and changed by an admin */
  const { page, done } = await open('/manage/people', { note: ADMIN, admin: true, db: DB() });
  const pressed = () => page.$$eval('#mngReg .seg button', (l) => l.filter((x) => x.getAttribute('aria-pressed') === 'true').map((x) => x.getAttribute('data-v')).join());
  check('the people screen says who gets into the campus, as the account reports it', await count(page, '#mngReg') === 1 && await pressed() === 'approval' && /מי שנרשם מחכה עד שמנהל\/ת מערכת מאשר\/ת/.test(await text(page, '#mngReg')), await text(page, '#mngReg'));
  check('and that joining an in-person course is a separate request', /לקורס פרונטלי מצטרפים בבקשה נפרדת/.test(await text(page, '#mngReg')));
  check('by approval: approval ahead lets an address in at once', /מאושר מיד, בלי לחכות/.test(await text(page, '#mngAhH')) && !/ההרשמה פתוחה עכשיו/.test(await text(page, '#mngWait')));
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
  check('open: who still waits from before is explained, and can still be approved here', /ההרשמה פתוחה עכשיו/.test(await text(page, '#mngWait')) && await count(page, '#mngWait [data-act="user-status"][data-v="active"]') === 1);
  check('open: approval ahead says it is not needed', /אין בזה צורך: כל מי שנרשם נכנס מיד/.test(await text(page, '#mngAhH')));
  await shot(page, 'manage-people-open');
  const inv = page.locator('#mngReg [data-act="set-reg"][data-v="invite"]');
  await inv.click(); await page.click('#mngAll h2');
  check('a press elsewhere takes the question back', /^בהזמנה$/.test((await inv.innerText()).trim()) && (await rpcs(page, 'admin_set_setting')).length === 1);
  await done('manage, registration');
  const ph = await open('/manage/people', { note: ADMIN, admin: true, db: DB(), width: 390, me: meOf(ADMIN, { admin: true, mode: 'open' }) });
  check('on a phone the three modes fit the card', await ph.page.evaluate(() => { const c = document.querySelector('#mngReg').getBoundingClientRect(), g = document.querySelector('#mngReg .seg').getBoundingClientRect(); return g.left >= c.left - 1 && g.right <= c.right + 1; }));
  await shot(ph.page, 'manage-people-open-phone');
  await ph.done('manage, registration, phone');
  const no = await open('/manage/people', { note: ADMIN, admin: true, db: DB(), meFails: true });
  check('when the account does not answer there is no setting to press', await count(no.page, '#mngReg') === 0 && await count(no.page, '#mngAll .mng-p') === 5);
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
  await page.click('.mng-inq[data-q="8"] button[value="done"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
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
  check('the course is created (campus.admin_save_course) and tied to the request', same(await lastRpc(page, 'admin_save_course'), { p_course: 'remote', p: { title: 'מבוא לחישה מרחוק', subtitle: '', status: 'hidden', settings: { field: 'חלל ולוויינות', unit: 'בית הספר למודיעין' } } }) &&
    same(await lastRpc(page, 'admin_set_inquiry'), { p_id: 9, p_patch: { course_id: 'remote', status: 'in_work' } }), [await lastRpc(page, 'admin_save_course'), await lastRpc(page, 'admin_set_inquiry')]);
  await go(page, '/manage/inbox');
  check('the request now links to its course', await page.getAttribute('.mng-inq[data-q="9"] a.link', 'href') === '#/manage/course/remote' && await count(page, '.mng-inq[data-q="9"] [data-act="q-course"]') === 0);
  await done('manage, inbox');
}

/* ---------- 11. the commanders of the campus ---------- */
console.log('11. the commanders of the campus');
const CMD_ME = { ...meOf(COMMANDER, { campus: { commander: true, team: 6 } }), email: 'gal@example.org' };
const member = (m) => '#mngTeam [data-member="' + m + '"]';
const shown = (page) => page.$$eval('#mngTeam .mng-p', (l) => l.filter((x) => !x.hidden).map((x) => x.getAttribute('data-member')).join());
{
  const { page, done } = await open('/', { note: COMMANDER, me: CMD_ME, db: DBT() });
  check('a commander gets the management row, named "האנשים שלי", with no number', same(await hrefs(page, '#sideNav a.nav-i'), ['#/', '#/practice', '#/me', '#/manage', '#/contact', '#/request-course']) && /האנשים שלי/.test(await text(page, '#sideNav a.nav-i[href="#/manage"]')) &&
    !/ניהול הקמפוס/.test(await text(page, '#sideNav a.nav-i[href="#/manage"]')) && await count(page, '#sideNav a.nav-i[href="#/manage"] .badge') === 0, await text(page, '#sideNav'));
  check('the user button says "מפקד/ת"', /מפקד\/ת/.test(await text(page, '#sideNav .uchip-me')));
  await go(page, '/me'); await page.waitForSelector('#myAcct .me-in');
  check('the personal area lists the role, with the number of people', /קמפוס חלל[\s\S]*מפקד\/ת · 6 אנשים/.test(await text(page, '#myAcct .me-in')), await text(page, '#myAcct'));
  await go(page, '/settings');
  check('"מה נשמר עליי" says what a commander of the campus is shown', /מפקד\/ת בקמפוס רואה את השם, המייל וההתקדמות בקורסים הדיגיטליים/.test(await page.locator('details.how').first().evaluate((n) => n.textContent)));
  await done('commander, navigation');
  const ph = await open('/', { note: COMMANDER, me: CMD_ME, db: DBT(), width: 390 });
  check('on a phone the fourth tab is "האנשים שלי"', same(await hrefs(ph.page, '.tabbar a.tab'), ['#/', '#/practice', '#/me', '#/manage']) && /האנשים שלי/.test(await text(ph.page, '.tabbar a.tab[href="#/manage"]')));
  await ph.done('commander, phone navigation');
}
{
  const { page, done } = await open('/manage', { note: COMMANDER, me: CMD_ME, db: DBT() });
  await page.waitForSelector('#mngTeam .mng-p');
  check('"האנשים שלי" is what the management address shows a commander, with no tabs', /האנשים שלי/.test(await text(page, '#mng h1')) && await count(page, '.mng-tabs') === 0 && await page.evaluate(() => location.hash) === '#/manage');
  check('the list is asked for the commander itself (campus.my_team), and nothing of an admin is asked', same(await lastRpc(page, 'my_team'), { p_commander: null }) && (await rpcs(page, 'manage_people')).length === 0 && (await rpcs(page, 'admin_inquiries')).length === 0);
  check('everyone on the list, and how many of them have signed in', await count(page, '#mngTeam .mng-p') === 6 && /5 אנשים · 1 הוזמנו ועוד לא נכנסו/.test(await text(page, '#mngTeam .card-h')), await text(page, '#mngTeam .card-h'));
  const dana = await text(page, member('dana@example.org')), uri = await text(page, member('uri@example.org')), trick = await text(page, member('trick@example.org'));
  check('the progress in each course: lessons and chapters, with a meter', new RegExp('12 מתוך ' + LESSONS + ' שיעורים · 1 מתוך ' + C.chapters.length + ' פרקים').test(dana) && await count(page, member('dana@example.org') + ' .tm-c .meter') === 1, dana);
  check('the last learning, the streak, the learning days of the last week', /למידה אחרונה היום · רצף של 4 ימים · 5 ימי למידה בשבוע האחרון/.test(dana), dana);
  check('a streak that ended is not shown, and an old day is a date', /למידה אחרונה ב-5\.12\.2026/.test(uri) && !/רצף|בשבוע האחרון/.test(uri), uri);
  check('no summary in the account yet: the row says so', /עוד אין התקדמות שמורה בחשבון/.test(await text(page, member('michal@example.org'))));
  check('a summary is the learner\'s own writing, so nothing in it is trusted: no markup, no unknown course, no day to come', await count(page, member('trick@example.org') + ' img') === 0 && await page.evaluate(() => window.__x) === undefined &&
    !/nosuch|<i>|<b>|2099|רצף|שיעורים/.test(trick) && /2 מתוך 2 פרקים/.test(trick) && await count(page, member('trick@example.org') + ' .tm-c') === 1, trick);
  check('an account that waits and an address that has not signed in say so, with no progress', /החשבון מחכה לאישור/.test(await text(page, member('ron@example.org'))) && /הוזמן\/ה, עוד לא נכנס\/ה/.test(await text(page, member('wait@example.org'))) &&
    await count(page, member('ron@example.org') + ' .tm-b') === 0 && await count(page, member('wait@example.org') + ' .tm-b') === 0);
  check('the screen says what is shown, what is not, and that the learner is told', /לא רואים תשובות, תוצאות של מבחנים/.test(await text(page, '#mngTeamAbout')) && /רואה באזור האישי שלו מי המפקד\/ת/.test(await text(page, '#mngTeamAbout')));
  check('the management row is the marked one', same(await hrefs(page, '#sideNav [aria-current="page"]'), ['#/manage']));
  await shot(page, 'manage-team');
  await page.click('#mngTeam form button[type="submit"]');
  check('an empty list asks for an address', /לפחות כתובת מייל או שם משתמש אחד/.test(await text(page, '#mngTeam form .f-msg')) && (await rpcs(page, 'team_add')).length === 0);
  await page.fill('#mngTm', Array.from({ length: 201 }, (_, i) => 'a' + i + '@example.org').join('\n'));
  await page.click('#mngTeam form button[type="submit"]');
  check('more than 200 addresses at once are refused before sending', /עד 200 כתובות/.test(await text(page, '#mngTeam form .f-msg')) && (await rpcs(page, 'team_add')).length === 0);
  await page.fill('#mngTm', 'Known1@Example.org, new1@example.org\nnew2@example.org;  gal@example.org\nblocked@example.org\nnot!an!address\nnew3@example.org new1@example.org');
  await page.click('#mngTeam form button[type="submit"]'); await drawn(page);
  await page.waitForSelector('#mngTeam .mng-res');
  check('a list of addresses, in any shape, is sent once: lower case, no doubles (campus.team_add)', same(await lastRpc(page, 'team_add'), { p_emails: ['known1@example.org', 'new1@example.org', 'new2@example.org', 'gal@example.org', 'blocked@example.org', 'not!an!address', 'new3@example.org'], p_commander: null }), await lastRpc(page, 'team_add'));
  check('the answer for each address: added, invited, the commander\'s own, blocked, not valid', /1 צורפו לרשימה · 3 הוזמנו ויצורפו בכניסה הראשונה · 1 היא הכתובת של המפקד\/ת, ולא צורפה · 1 חסומים · 1 לא תקינות/.test(await text(page, '#mngTeam .mng-res')) &&
    /blocked@example\.org · החשבון חסום/.test(await text(page, '#mngTeam .mng-res')), await text(page, '#mngTeam .mng-res'));
  check('the list follows, and a long list gets a search', await count(page, '#mngTeam .mng-p') === 10 && await count(page, '#mngQ') === 1);
  await page.fill('#mngQ', 'אורי');
  check('the search narrows the list by name or address', await shown(page) === 'uri@example.org', await shown(page));
  await page.fill('#mngQ', 'אין כזה');
  check('and says when nobody fits', await page.locator('#mngTeam .mng-none').isVisible());
  await page.fill('#mngQ', '');
  const rm = page.locator(member('uri@example.org') + ' [data-act="rm-team"]');
  await rm.click();
  check('removing from the list asks first, on the button itself', /להסיר מהרשימה\?/.test(await rm.innerText()) && (await rpcs(page, 'team_remove')).length === 0);
  await rm.click(); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('the second press removes (campus.team_remove), and says the account and its progress are untouched', same(await lastRpc(page, 'team_remove'), { p_email: 'uri@example.org', p_commander: null }) && /החשבון וההתקדמות שלו\/ה לא השתנו/.test(await text(page, '.mng-note')) && await count(page, member('uri@example.org')) === 0);
  await go(page, '/manage/people');
  check('the address of people and permissions sends a commander back to their people', await page.evaluate(() => location.hash) === '#/manage' && await count(page, '#mngTeam') === 1);
  await go(page, '/manage/team/yoav%40example.org');
  check('and so does the address of another commander\'s list, which is never asked for', await page.evaluate(() => location.hash) === '#/manage' && (await rpcs(page, 'my_team')).every((x) => x[1].p_commander === null));
  await done('commander, my people');
  const ph = await open('/manage', { note: COMMANDER, me: CMD_ME, db: DBT(), width: 390 });
  await ph.page.waitForSelector('#mngTeam .mng-p');
  check('on a phone every row of progress stays inside the screen', await ph.page.$$eval('#mngTeam .tm-c, #mngTeam .mng-p', (l) => l.every((n) => { const r = n.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 1; })));
  await shot(ph.page, 'phone-manage-team');
  await ph.done('commander, my people on a phone');
}
{
  /* the database does not hold the commanders yet, or cannot be reached */
  const a = await open('/manage', { note: COMMANDER, me: CMD_ME, db: DBT(), absent: 'my_team' });
  check('before the database holds the commanders the screen says it opens soon', /המסך הזה ייפתח בקרוב/.test(await text(a.page, '#mng')) && await count(a.page, '#mng .app-load') === 0, await text(a.page, '#mng'));
  await a.done('commander, not installed');
  const b = await open('/manage', { note: COMMANDER, me: CMD_ME, db: DBT(), fail: 'my_team' });
  check('a list that could not be read: the reason and "לנסות שוב"', /רשימת האנשים לא נטענה[\s\S]*אין חיבור לשרת/.test(await text(b.page, '#mng')) && await count(b.page, '[data-act="team-again"]') === 1);
  await b.done('commander, failed');
}
{
  const { page, done } = await open('/manage', { note: OWNER_CMD, me: { ...meOf(OWNER_CMD, { campus: { owner_of: ['apollo'], commander: true, team: 2 } }), email: 'yoav@example.org' },
    db: { ...DBC(), courses: COURSES.slice(0, 1), teams: { 'yoav@example.org': TEAM.slice(0, 2) } } });
  check('who is responsible for a course and also a commander: two tabs, the courses first', same(await hrefs(page, '.mng-tabs a'), ['#/manage', '#/manage/team']) && /קורסים[\s\S]*האנשים שלי/.test(await text(page, '.mng-tabs')) && await count(page, 'a.mng-c') === 1 && /הקורסים שבאחריותי/.test(await text(page, '#mng h1')));
  await page.click('.mng-tabs a[href="#/manage/team"]'); await drawn(page);
  await page.waitForSelector('#mngTeam .mng-p');
  check('the second tab is their own people', await page.evaluate(() => location.hash) === '#/manage/team' && await count(page, '#mngTeam .mng-p') === 2 && /האנשים שלי/.test(await text(page, '#mng h1')) && same(await hrefs(page, '.mng-tabs a[aria-current]'), ['#/manage/team']));
  await done('owner and commander');
}
{
  const { page, done } = await open('/manage/people', { note: ADMIN, admin: true, me: { ...meOf(ADMIN, { admin: true }), email: 'maya@example.org' }, db: DBC() });
  const cmd = (m) => '#mngCmds [data-cmd="' + m + '"]';
  const calls = async (on) => (await rpcs(page, 'admin_set_commander')).filter((x) => x[1].p_on === on).length;
  check('the commanders of the campus have a card: who they are, how many people each has, the way to each list', await count(page, '#mngCmds .mng-p') === 3 && /גל שחר[\s\S]*6 אנשים/.test(await text(page, cmd('gal@example.org'))) &&
    await page.getAttribute(cmd('gal@example.org') + ' a.mng-go', 'href') === '#/manage/team/gal%40example.org' && /עוד בלי אנשים · עוד לא נכנס\/ה לאתר/.test(await text(page, cmd('soon@example.org'))), await text(page, '#mngCmds'));
  check('on the accounts: who is a commander and of how many, and whose list an account is on', /מפקד\/ת בקמפוס · 6 אנשים/.test(await text(page, '#mngAll [data-person="p6"]')) && /אצל המפקד\/ת גל שחר/.test(await text(page, '#mngAll [data-person="p3"]')));
  check('what waits for an address includes an appointment and a place on a list', /מפקד\/ת בקמפוס/.test(await page.locator('#mngInvited .mng-p', { hasText: 'soon@example.org' }).innerText()) && /אצל המפקד\/ת גל שחר/.test(await page.locator('#mngInvited .mng-p', { hasText: 'wait@example.org' }).innerText()));
  check('an admin has three tabs until appointed a commander', same(await hrefs(page, '.mng-tabs a'), ['#/manage', '#/manage/people', '#/manage/inbox']));
  await shot(page, 'manage-people-commanders');
  await page.fill('#mngCmds [data-form="commander"] [name="email"]', 'not an address');
  await page.click('#mngCmds [data-form="commander"] button[type="submit"]');
  check('appointing a commander needs a full address', /כתובת מייל מלאה/.test(await text(page, '#mngCmds .f-msg')) && (await rpcs(page, 'admin_set_commander')).length === 0);
  await page.fill('#mngCmds [data-form="commander"] [name="email"]', 'New.Cmd@Example.org');
  await page.click('#mngCmds [data-form="commander"] button[type="submit"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('an admin appoints a commander by email, also before the first sign-in (campus.admin_set_commander)', same(await lastRpc(page, 'admin_set_commander'), { p_email: 'new.cmd@example.org', p_on: true }) && /בכניסה הראשונה/.test(await text(page, '.mng-note')) && await count(page, '#mngCmds .mng-p') === 4);
  await page.click('#mngAll [data-person="p3"] .mng-more summary');
  await page.click('#mngAll [data-person="p3"] [data-act="cmd-on"]'); await drawn(page);
  await page.waitForSelector('#mngAll [data-person="p3"] .chip.vio');
  check('or from the actions of an account, in one press', same(await lastRpc(page, 'admin_set_commander'), { p_email: 'dana@example.org', p_on: true }) && /מונה\/תה למפקד\/ת בקמפוס/.test(await text(page, '.mng-note')));
  const off = page.locator(cmd('gal@example.org') + ' [data-act="cmd-off"]');
  await off.click();
  check('removing a commander says how many people go with the list, and asks first', /להסיר את המינוי ואת רשימת האנשים \(6\)\?/.test(await off.innerText()) && await calls(false) === 0, await off.innerText());
  await page.click('#mngCmds .card-h');
  check('a press anywhere else takes the question back', /^הסרה$/.test((await off.innerText()).trim()) && await calls(false) === 0);
  await page.click(cmd('gal@example.org') + ' a.mng-go'); await drawn(page);
  await page.waitForSelector('#mngTeam .mng-p');
  check('"לרשימה" opens the people of that commander (campus.my_team with the address)', await page.evaluate(() => location.hash) === '#/manage/team/gal%40example.org' && same(await lastRpc(page, 'my_team'), { p_commander: 'gal@example.org' }) && /האנשים של גל שחר/.test(await text(page, '.mng-ch h2')) && await count(page, '#mngTeam .mng-p') === 6);
  check('the way back leads to people and permissions, whose tab stays marked', await page.getAttribute('#mng a.back', 'href') === '#/manage/people' && same(await hrefs(page, '.mng-tabs a[aria-current]'), ['#/manage/people']) && same(await hrefs(page, '#sideNav [aria-current="page"]'), ['#/manage']));
  await shot(page, 'manage-team-admin');
  await page.fill('#mngTm', 'known2@example.org');
  await page.click('#mngTeam form button[type="submit"]'); await drawn(page);
  await page.waitForSelector('#mngTeam .mng-res');
  check('an admin adds to the list of that commander', same(await lastRpc(page, 'team_add'), { p_emails: ['known2@example.org'], p_commander: 'gal@example.org' }) && await count(page, '#mngTeam .mng-p') === 7);
  const rm = page.locator(member('uri@example.org') + ' [data-act="rm-team"]');
  await rm.click(); await rm.click(); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('and removes from it', same(await lastRpc(page, 'team_remove'), { p_email: 'uri@example.org', p_commander: 'gal@example.org' }) && await count(page, '#mngTeam .mng-p') === 6);
  await go(page, '/manage/team/nobody%40example.org');
  await page.waitForSelector('[data-act="team-again"]');
  check('an address that is not a commander: the reason, and the way back', /רשימת האנשים לא נטענה[\s\S]*לא מונתה למפקד\/ת/.test(await text(page, '#mng')) && await page.getAttribute('#mng a.back', 'href') === '#/manage/people');
  await go(page, '/manage/people');
  await off.click(); await off.click(); await drawn(page);
  await page.waitForFunction(() => document.querySelectorAll('#mngCmds .mng-p').length === 4);
  check('the second press removes the appointment and the list', same(await lastRpc(page, 'admin_set_commander'), { p_email: 'gal@example.org', p_on: false }) && /המינוי הוסר, והרשימה נמחקה/.test(await text(page, '.mng-note')) && await count(page, cmd('gal@example.org')) === 0);
  const before = await page.evaluate(() => window.__me);
  await page.click('#mngAll [data-person="p1"] .mng-more summary');
  await page.click('#mngAll [data-person="p1"] [data-act="cmd-on"]'); await drawn(page);
  await page.waitForSelector('.mng-tabs a[href="#/manage/team"]');
  check('an admin may be a commander too: the tab "האנשים שלי" appears at once, and the account is read again', same(await hrefs(page, '.mng-tabs a'), ['#/manage', '#/manage/team', '#/manage/people', '#/manage/inbox']) && await page.evaluate(() => window.__me) > before);
  check('on the own account the only action is the appointment as a commander', await count(page, '#mngAll [data-person="p1"] .mng-more [data-act]') === 1 && await count(page, '#mngAll [data-person="p1"] [data-act="cmd-off"]') === 1);
  await page.click('.mng-tabs a[href="#/manage/team"]'); await drawn(page);
  await page.waitForSelector('#mngTeam');
  check('and their own list opens empty, with the way to add', /עוד לא הוספת אנשים/.test(await text(page, '#mngTeam')) && same(await lastRpc(page, 'my_team'), { p_commander: null }) && /ניהול הקמפוס/.test(await text(page, '#mng h1')));
  await done('admin, commanders');
}
{
  const a = await open('/me', { me: meOf(LEARNER, { campus: { commanders: [{ name: 'גל שחר' }] } }) });
  await a.page.waitForSelector('#myCmd');
  check('a learner is told who their commander in the campus is, and what that commander is shown', /המפקד\/ת שלי בקמפוס[\s\S]*גל שחר[\s\S]*רואה את ההתקדמות שלך בקורסים הדיגיטליים[\s\S]*לא תשובות ולא תוצאות/.test(await text(a.page, '#myCmd')), await text(a.page, '#myCmd'));
  await shot(a.page, 'me-commander');
  await a.done('personal area, one commander');
  const b = await open('/me', { me: meOf(LEARNER, { campus: { commanders: [{ name: 'גל שחר' }, { name: '<b>יואב</b> כהן' }, { name: '' }] } }) });
  await b.page.waitForSelector('#myCmd');
  check('several commanders are listed by name, as plain text', /המפקדים שלי בקמפוס[\s\S]*גל שחר, <b>יואב<\/b> כהן[\s\S]*רואים את ההתקדמות/.test(await text(b.page, '#myCmd')) && await count(b.page, '#myCmd b b') === 0, await text(b.page, '#myCmd'));
  await b.done('personal area, commanders');
}
{
  /* who is responsible for a course sees each learner's own summary for that course */
  const L2 = LEARNERS.map((l, i) => (i === 0 ? { ...l, dig: { l: [12, LESSONS], ch: [1, C.chapters.length], at: '2026-12-13' }, dig_at: '2026-12-13T18:00:00Z' } : i === 1 ? { ...l, dig: { l: ['x', '<b>'], at: 5 } } : l));
  const { page, done } = await open('/manage/course/apollo', { note: OWNER, db: { ...DB(), courses: COURSES.slice(0, 1), learners: L2 } });
  await page.waitForSelector('#mngLearners .mng-p');
  const first = await text(page, '#mngLearners .mng-p >> nth=0');
  check('the screen of a course shows the progress of each learner in it', new RegExp('12 מתוך ' + LESSONS + ' שיעורים · 1 מתוך ' + C.chapters.length + ' פרקים · למידה אחרונה אתמול').test(first) && !/ההתקדמות מופיעה כאן אחרי/.test(await text(page, '#mngLearners')), first);
  check('a summary that is not in shape shows nothing', !/שיעורים|פרקים/.test(await text(page, '#mngLearners .mng-p >> nth=1')));
  await shot(page, 'manage-course-progress');
  await done('course progress');
}

/* ---------- 12. nothing moves by itself, at every width ---------- */
console.log('12. nothing moves by itself, at every width');
const SCREENS = ['/', '/practice', '/me', '/settings', '/contact', '/request-course', '/in-person', '/manage', '/manage/course/apollo', '/manage/people', '/manage/inbox', '/manage/team', '/manage/team/gal%40example.org'];
for (const width of [360, 390, 768, 1280]) {
  for (const theme of width === 390 || width === 1280 ? ['light', 'dark'] : ['light']) {
    const { page, done } = await open('/', { note: { ...ADMIN, cm: true }, admin: true, me: { ...meOf(ADMIN, { admin: true, campus: { commander: true, team: 6, commanders: [{ name: 'גל שחר' }] } }), email: 'maya@example.org' },
      db: { ...DBC(), people: { ...PEOPLE_C, people: PEOPLE_C.people.map((p) => (p.me ? { ...p, commander: true, team: 6 } : p)), commanders: PEOPLE_C.commanders.concat([{ email: 'maya@example.org', name: 'מאיה', joined: true, people: 6, created_at: '2026-12-13T10:00:00Z' }]) },
        teams: { 'maya@example.org': TEAM, 'gal@example.org': TEAM }, mine: INQ }, width, theme });
    for (const h of SCREENS) {
      await go(page, h);
      const r = await page.evaluate(() => new Promise((ok) => {
        const app = document.getElementById('app'); let n = 0;
        const mo = new MutationObserver((l) => { n += l.filter((m) => m.type === 'childList').length; });
        mo.observe(app, { childList: true, subtree: true });
        setTimeout(() => { mo.disconnect(); ok({ n, side: document.documentElement.scrollWidth - window.innerWidth, h1: (document.querySelector('main h1') || {}).textContent || '', load: !!app.querySelector('.app-load'),
          nav: !!document.querySelector(window.innerWidth > 760 ? '#sideNav' : '.tabbar') }); }, 700);
      }));
      check(width + ' ' + theme + ' #' + h + ': drawn once, with its navigation, nothing sideways', r.n === 0 && r.side <= 1 && r.h1 && !r.load && r.nav, r);
      if (SHOTS && (width === 390 || width === 1280)) await page.screenshot({ path: join(SHOTS, 'w' + width + '-' + theme + '-' + (h.replace(/\//g, '_').replace(/^_/, '') || 'home') + '.png'), fullPage: true });
    }
    await done('width ' + width + ' ' + theme);
  }
}
{
  /* the account note arrives again (every few minutes, from any page): a form somebody is filling is not drawn again */
  const { page, done } = await open('/contact');
  await page.fill('#inqForm [name="text"]', 'באמצע כתיבה');
  await page.evaluate(() => document.dispatchEvent(new CustomEvent('campus:acct')));
  await page.waitForTimeout(150);
  check('a questionnaire in the middle is left alone when the account note arrives', await page.inputValue('#inqForm [name="text"]') === 'באמצע כתיבה');
  await go(page, '/me'); await page.click('#myAcct [data-my="edit"]'); await page.fill('#myForm [name="phone"]', '0520000000');
  await page.evaluate(() => document.dispatchEvent(new CustomEvent('campus:acct')));
  await page.waitForTimeout(150);
  check('and so is the editing of the details', await page.inputValue('#myForm [name="phone"]') === '0520000000');
  await done('forms held');
  const m = await open('/manage/people', { note: ADMIN, admin: true, db: DB() });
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
