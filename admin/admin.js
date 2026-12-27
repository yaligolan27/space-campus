// לוח הבקרה של מערכת קורס אפולו, מחובר למערכת ההרשאות של הקמפוס ולמערכת המפקדים.
//
// מי רואה מה נקבע בבסיס הנתונים, לפי אותם תפקידים של מערכת המפקדים:
//   מנהל       סקירת שימוש, סטטיסטיקת הקורס (כל הלומדים או מחזור אחד), תקינות ויומן התקלות.
//   סגל בכיר   סטטיסטיקת הקורס של המחזור שלו.
//   מפקד אישי  סטטיסטיקת הקורס של החניכים שהוצמדו אליו בלבד.
// הפרטים על חניך יחיד (ציונים, התקדמות, נוכחות, הערות) נמצאים במערכת המפקדים, והלוח מקשר לשם.
//
// הכניסה היא הכניסה המשותפת של האתר (assets/campus-auth.js): אותו חשבון Google, אותה כניסה.
// הנתונים: campus.admin_dashboard ו-campus.admin_health (מנהל בלבד), campus.staff_course_stats (לפי הרשאה).
// מבנה הקורס (חלקים, פרקים, שמות) נקרא מקובצי הקורס: courses/courses.json ו-courses/<id>/course.json.
// כל טקסט שמגיע מהנתונים נכנס לדף כטקסט בלבד (textContent), אף פעם לא כ-HTML.
(function () {
  'use strict';

  // The same dashboard inside the new screens (maslul/#/sys/admin, under the old / new switch): app.js sets window.ADMIN_CFG
  // {base, site, staff} and calls AdminDash.mount(el), and the screens of the dashboard live under base (#/sys/admin/course ...).
  // Without ADMIN_CFG this is the page /admin/, as it always was. [Apollo adaptation]
  var MNT = window.ADMIN_CFG || null, root = null, wired = false;
  var P = (MNT && MNT.base) || '#', P0 = P.replace(/\/$/, '');
  function L(x) { return P + x; }
  function rest() { var x = location.hash; return x.indexOf(P) === 0 ? x.slice(P.length) : ''; }
  function here() { return !MNT || (!!root && root.isConnected && (location.hash === P0 || location.hash.indexOf(P) === 0)); }

  var A = window.CampusAuth || null;
  var CFG = window.CAMPUS_BACKEND || {};
  var QS = new URLSearchParams(location.search);
  var DEMO = QS.has('demo') || !A || !A.ref;
  var TZ = 'Asia/Jerusalem';
  var DB_LIMIT = 500 * 1048576;          // מגבלת הנפח בתוכנית החינמית של Supabase
  var REFRESH_MS = 5 * 60 * 1000;
  var PASS = 0.7;                        // הרף למעבר במבחני התרגול, כמו במנוע הפרקים
  // המבחנים באתר הם לתרגול (החלטה מ-14.12.2026): התוצאה מחושבת בדפדפן של החניך ומסונכרנת כמו שהיא.
  // לכן הלוח קורא לה "תוצאה" ולא "ציון", ואומר במסך הקורס שאין כאן ציון רשמי.
  var PRACTICE_NOTE = 'אלה תוצאות של מבחני תרגול, לא ציונים רשמיים. עונים עליהם במכשיר האישי, בלי השגחה ובלי בדיקה בשרת.';
  // when some exams of the course are checked on the server (docs/practice-exams.md), their rows come with checked: 'server'
  function practiceNote(M) {
    var all = [].concat.apply([], Object.keys(M.byExam || {}).map(function (k) { return M.byExam[k]; }));
    var srv = all.filter(function (r) { return r.checked === 'server'; }).length;
    if (!srv) return PRACTICE_NOTE;
    if (srv === all.length) return 'אלה תוצאות של מבחני תרגול, לא ציונים רשמיים. הן מחושבות בשרת, אבל עונים במכשיר האישי ובלי השגחה.';
    return 'אלה תוצאות של מבחני תרגול, לא ציונים רשמיים. חלקן מחושבות בשרת וחלקן נשמרות מהמכשיר, ובכל מקרה עונים בלי השגחה.';
  }
  var TITLES = { overview: 'סקירה', course: 'קורס', health: 'תקינות', backend: 'מבנה הבאקאנד' };
  var LIVE_MS = 10 * 1000;               // מסך המבנה במצב חי: כל כמה זמן שואלים שוב את בסיס הנתונים
  var REPO = 'yaligolan27/space-campus'; // הריפו: ממנו יודעים מה בתהליך בנייה ומה נבנה לאחרונה. עדכוני המבנה מגיעים מהבנייה (repo.json), כך שהם עובדים גם אם GitHub לא עונה
  var REPO_URL = 'https://github.com/' + REPO;
  var SITE = (MNT && MNT.site) || '../';                   // הלוח יושב ב-/admin/, רמה אחת מתחת לשורש האתר (וכך גם המסכים החדשים, ב-/maslul/)
  var STAFF = SITE + 'apollo-system/staff/index.html';     // מערכת המפקדים
  function staffAt(x) { return MNT && MNT.staff ? MNT.staff + x : STAFF + '#' + x; }   // מסך במערכת המפקדים (במסכים החדשים: #/sys/staff/<מסך>)
  var LS_SCOPE = 'campus-dash-scope', LS_STAFF_COHORT = 'campus-staff-cohort';   // השני: המחזור שנבחר במערכת המפקדים

  var state = {
    tab: null, data: null, structure: undefined, checks: {}, demo: null, loading: false,
    me: null, admin: false, scope: 'all', courseId: null, open: {}, moreInsights: false,
    backend: null, backendBusy: false, live: lsGet('campus-dash-live') !== '0', liveTimer: null
  };
  var $ = function (id) { return root ? root.querySelector('#' + (id === 'app' ? 'adm-app' : id)) : document.getElementById(id); };
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }

  // ---------------------------------------------------------------- עזרים
  function h(tag, attrs) {
    var el = document.createElement(tag);
    build(el, attrs, arguments);
    return el;
  }
  function s(tag, attrs) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    build(el, attrs, arguments);
    return el;
  }
  function build(el, attrs, args) {
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.setAttribute('class', v);
      else if (k === 'on') Object.keys(v).forEach(function (ev) { el.addEventListener(ev, v[ev]); });
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < args.length; i++) add(el, args[i]);
  }
  function add(el, kid) {
    if (kid === null || kid === undefined || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { add(el, k); }); return; }
    el.appendChild(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  var nf = new Intl.NumberFormat('he-IL');
  function n(v) { return v === null || v === undefined ? '–' : nf.format(v); }
  function pct(v) { return v === null || v === undefined || isNaN(v) ? '–' : Math.round(v * 100) + '%'; }
  function grade(v) { return v === null || v === undefined || isNaN(v) ? '–' : String(Math.round(v * 100)); }   // ציון 0 עד 100
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function ltr(t) { return '⁦' + t + '⁩'; }   // מבודד טקסט לטיני או מספרי בתוך שורה עברית
  function bytes(b) { return b === null || b === undefined ? '–' : ltr(b >= 1048576 ? (b / 1048576).toFixed(b >= 10485760 ? 0 : 1) + ' MB' : Math.round(b / 1024) + ' KB'); }
  function dShort(iso) { var p = String(iso).slice(0, 10).split('-'); return +p[2] + '.' + +p[1]; }
  function parts(iso, opt) {
    var o = {};
    new Intl.DateTimeFormat('en-GB', Object.assign({ timeZone: TZ, hour12: false }, opt)).formatToParts(new Date(iso)).forEach(function (x) { o[x.type] = x.value; });
    return o;
  }
  function dTime(iso) {
    if (!iso) return '–';
    var o = parts(iso, { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
    return ltr(o.day + '.' + o.month + ' ' + o.hour + ':' + o.minute);
  }
  function hm(iso) { var o = parts(iso, { hour: '2-digit', minute: '2-digit' }); return ltr(o.hour + ':' + o.minute); }
  function ago(iso) {
    if (!iso) return 'אף פעם';
    var m = Math.max(0, (Date.now() - new Date(iso).getTime()) / 60000);
    if (m < 2) return 'עכשיו';
    if (m < 60) return 'לפני ' + Math.round(m) + ' דקות';
    if (m < 120) return 'לפני שעה';
    if (m < 1440) return 'לפני ' + Math.round(m / 60) + ' שעות';
    if (m < 2880) return 'אתמול';
    var d = Math.round(m / 1440);
    return d === 2 ? 'לפני יומיים' : 'לפני ' + d + ' ימים';
  }
  function daysSince(iso) { return iso ? (Date.now() - new Date(iso).getTime()) / 86400000 : Infinity; }
  function addDays(day, k) { var d = new Date(day + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + k); return d.toISOString().slice(0, 10); }
  function plural(count, one, many) { return count === 1 ? one : n(count) + ' ' + many; }
  // זמן לימוד: דקות עד שעה, ומשם שעות
  function studyTime(min) { return min === null || min === undefined ? ['–', null] : min < 60 ? [n(Math.round(min)), 'דקות'] : [nf.format(Math.round(min / 6) / 10), 'שעות']; }
  function timeWords(min) { var t = studyTime(min); return !t[1] ? t[0] : t[0] === '1' ? (t[1] === 'שעות' ? 'שעה אחת' : 'דקה אחת') : t[0] + ' ' + t[1]; }
  // יומן הפעולות במילים. פעולה חדשה בבסיס הנתונים (campus_private.audit) מקבלת כאן שם, אחרת היא מופיעה כאן בקוד שלה
  var AUDIT = {
    signup_pending: 'נפתח חשבון חדש', registered: 'הרשמה לקמפוס', password_reset: 'אופסה סיסמה', user_deleted: 'נמחק חשבון', profile_access_changed: 'שונתה הרשאה',
    invite_created: 'נוספה הזמנה', invite_updated: 'עודכנה הזמנה', invite_deleted: 'נמחקה הזמנה', invite_cancelled: 'בוטלה הזמנה', invite_accepted: 'הזמנה מומשה', role_raised_by_invite: 'הזמנה העלתה תפקיד',
    enrollment_requested: 'בקשה להצטרף לקורס', enrollment_withdrawn: 'בקשת הצטרפות בוטלה', enrollment_approved: 'בקשת הצטרפות אושרה', enrollment_rejected: 'בקשת הצטרפות נדחתה', request_role_changed: 'שונה התפקיד בבקשת הצטרפות', staff_request_approved: 'בקשה להצטרף לסגל אושרה',
    enrollment_removed: 'חניך/ה הוסר/ה מהמחזור', enrollment_restored: 'חניך/ה הוחזר/ה למחזור', enrollment_edited: 'עודכנו פרטים של חניך/ה', commander_assigned: 'נקבע מפקד/ת אישי/ת',
    staff_set: 'תוספת או שינוי בסגל', staff_removed: 'הסרה מהסגל', attendance_marked: 'סומנה נוכחות', note_added: 'נוספה הערה על חניך/ה', note_edited: 'נערכה הערה על חניך/ה', note_archived: 'הערה הועברה לארכיון', note_restored: 'הערה הוחזרה מהארכיון',
    exam_window_set: 'נקבע מתי מבחן פתוח', exam_window_closed: 'מבחן נסגר', exam_retake_granted: 'ניתן מועד ב', exam_retake_revoked: 'בוטל מועד ב',
    cohort_saved: 'עודכנו הגדרות המחזור', area_set: 'הוגדר אזור הבסיס', area_cleared: 'נמחק אזור הבסיס', setting_changed: 'שונתה הגדרה', trainee_state_viewed: 'נצפתה ההתקדמות של חניך/ה', location_consent: 'עודכנה הסכמה לבדיקת מיקום',
    course_created: 'נוצר קורס', course_changed: 'עודכנו פרטי קורס', course_deleted: 'נמחק קורס', course_enrollment_set: 'שונתה הגישה לקורס', course_media_set: 'הועלה תוצר לפרק', course_media_deleted: 'נמחק תוצר של פרק',
    course_owner_added: 'נוסף/ה אחראי/ת קורס', course_owner_removed: 'הוסר/ה אחראי/ת קורס', course_invited: 'הזמנה לקורס דיגיטלי', course_invite_accepted: 'הזמנה לקורס מומשה', course_invite_failed: 'הזמנה לקורס נכשלה', course_learner_removed: 'הסרה מקורס דיגיטלי', approved_by_course: 'חשבון אושר דרך הזמנה לקורס',
    commander_added: 'נוסף/ה מנהל/ת בקמפוס', commander_removed: 'הוסר/ה מנהל/ת בקמפוס', team_added: 'צירוף לאנשים של מנהל/ת', team_removed: 'הסרה מהאנשים של מנהל/ת', team_course_given: 'מנהל/ת נתן/ה גישה לקורס', team_course_taken: 'מנהל/ת הסיר/ה גישה לקורס', manager_courses_set: 'עודכנו הקורסים שמנהל/ת יכול/ה לתת',
    link_created: 'נוצר קישור הזמנה', link_ended: 'נסגר קישור הזמנה', link_joined: 'כניסה דרך קישור הזמנה', goal_set: 'נקבע יעד', goal_removed: 'הוסר יעד', message_sent: 'נשלחה הודעה', message_deleted: 'נמחקה הודעה', inquiry_sent: 'התקבלה פנייה', inquiry_changed: 'עודכנה פנייה',
    backup_restored: 'שוחזרו נתונים מגיבוי'
  };

  // ---------------------------------------------------------------- חלון מידע צף
  var tip = MNT ? null : $('tip');     // in the new screens it is made on the first mount, at the end of the page
  document.addEventListener('pointermove', function (e) {
    if (!tip) return;
    var t = e.target.closest ? e.target.closest('[data-tip]') : null;
    if (!t) { tip.hidden = true; return; }
    tip.textContent = t.getAttribute('data-tip');
    tip.hidden = false;
    var w = tip.offsetWidth, hh = tip.offsetHeight;
    var x = Math.min(window.innerWidth - w - 8, Math.max(8, e.clientX + 14));
    var y = e.clientY + 18 + hh > window.innerHeight ? e.clientY - hh - 12 : e.clientY + 18;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  });
  document.addEventListener('pointerleave', function () { if (tip) tip.hidden = true; });
  window.addEventListener('scroll', function () { if (tip) tip.hidden = true; }, true);

  // ---------------------------------------------------------------- אבני בניין
  // The dashboard speaks the language of the campus management (maslul/manage.js): its names (.mng-*, .card-h, .fold) and their
  // look are in maslul/app.css. A thin line above a thing, the size of the letter for order, a red circle only beside what waits,
  // one main number and one chart in a screen. The page /admin/ has the few it uses at the end of admin.css. [Apollo adaptation]
  function chev(back) {
    return s('svg', { class: 'ic' + (back ? ' flip' : ''), viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, s('path', { d: 'm14.5 6-6 6 6 6' }));
  }
  function dim(text) { return h('p', { class: 'rv-dim' }, text); }
  function headOf(title, side) { return h('div', { class: 'card-h' }, h('h2', null, title), !side ? null : side.nodeType ? side : h('small', { class: 'num' }, side)); }
  function card(title, side) {
    var c = h('section', { class: 'card' }, headOf(title, side));
    for (var i = 2; i < arguments.length; i++) add(c, arguments[i]);
    return c;
  }
  function ul(rows, cls) { return h('ul', { class: 'mng-pl' + (cls ? ' ' + cls : '') }, rows); }
  function kpi(label, value, sub) { return h('div', { class: 'kpi' }, h('dt', null, label), h('dd', { class: 'num' }, value), sub ? h('dd', { class: 'sub' }, sub) : null); }
  // השבוע מול השבוע שלפניו, במילים: אנשים במספר, זמן באחוזים
  function than(cur, prev) {
    var d = cur - prev;
    return !cur && !prev ? '' : !d ? 'כמו בשבוע שלפניו' : n(Math.abs(d)) + (d > 0 ? ' יותר' : ' פחות') + ' מבשבוע שלפניו';
  }
  function thanTime(cur, prev) {      // אחרי שבוע כמעט ריק האחוזים קופצים למאות ולא אומרים דבר, ואז מוצג הזמן עצמו
    if (!prev) return '';
    var d = Math.round((cur - prev) / prev * 100);
    if (prev < 60 || d > 100) return 'לעומת ' + timeWords(prev) + ' בשבוע שלפניו';
    return !d ? 'כמו בשבוע שלפניו' : Math.abs(d) + '% ' + (d > 0 ? 'יותר' : 'פחות') + ' מבשבוע שלפניו';
  }
  function seg(cls, label, items) {      // items: [[שם, נבחר, מה עושים בלחיצה]]
    return h('div', { class: 'seg' + (cls ? ' ' + cls : ''), role: 'group', 'aria-label': label }, items.map(function (x) {
      return h('button', { type: 'button', 'aria-pressed': String(x[1]), 'data-k': label + x[0], on: { click: x[2] } }, x[0]);
    }));
  }
  // What was opened stays open when the screen is drawn again: by itself every few minutes, and the backend every few seconds
  function fold(id, name, side, body, cls) {
    var d = h('details', { class: 'fold' + (cls ? ' ' + cls : ''), open: !!state.open[id] },
      h('summary', { 'data-k': id }, h('b', { dir: cls ? 'auto' : null }, name), h('span', { class: 'num' }, side), chev()),
      h('div', { class: 'fold-in' }, body));
    d.addEventListener('toggle', function () { state.open[id] = d.open; });
    return d;
  }
  // מה מחכה לך: [{n, text, href, cls}]. כל שורה מובילה למסך שבו מטפלים בזה
  function waits(rows) {
    rows = rows.filter(Boolean);
    return !rows.length ? null : h('ul', { class: 'mng-asks', 'aria-label': 'מחכה לך' }, rows.map(function (x) {
      return h('li', { class: x.cls || null }, h('a', { href: x.href }, h('span', { class: 'badge', 'aria-hidden': 'true' }, x.n), h('span', { class: 'grow' }, x.text), chev()));
    }));
  }
  // The one chart of a screen, a bar for a day. rows: [{date, v, say}]. `read` is the small text in the head of the card: it says
  // the day that is pointed at (a finger too), and `rest` when none is. A day without anything has no bar
  function dayBars(rows, label, read, rest) {
    var top = Math.max.apply(null, rows.map(function (r) { return r.v; }).concat([1]));
    function on(e) { var b = e.target.closest ? e.target.closest('[data-bar]') : null; read.textContent = b ? b.getAttribute('data-bar') : rest; }
    return h('div', { class: 'chart' },
      h('div', { class: 'mng-bars', dir: 'ltr', role: 'img', 'aria-label': label + ' ' + rows.filter(function (r) { return r.v; }).map(function (r) { return dShort(r.date) + ': ' + r.v; }).join(', '),
        on: { pointermove: on, pointerdown: on, pointerleave: function () { read.textContent = rest; } } },
        rows.map(function (r) { return h('span', { 'data-bar': dShort(r.date) + ': ' + r.say }, r.v ? h('i', { style: 'height:' + Math.max(3, 100 * r.v / top).toFixed(1) + '%' }) : null); })),
      h('div', { class: 'mng-ax', dir: 'ltr', 'aria-hidden': 'true' }, h('span', null, dShort(rows[0].date)), h('span', null, 'היום')));
  }
  // תובנה: כותרת, ואם צריך שורת הסבר (טקסט או רשימת צמתים) וקישור למסך שבו מטפלים בזה
  function insightRow(i) {
    return h('li', { class: 'ins ' + i.tone }, h('b', null, i.title),
      i.text || i.href ? h('span', null, i.text, i.href ? [i.text ? ' ' : '', h('a', { href: i.href }, i.link || 'לפתיחה')] : null) : null);
  }
  // בדיקה: מה נבדק, מה המצב במילים, ומספר אחד. מה שלא תקין אומר זאת גם בצבע של המילים
  function check(level, title, text, value) {
    var tone = level === 'warn' || level === 'bad' ? level : null;
    return h('li', { class: 'mng-kvl chk ' + level }, h('span', { class: 'grow' }, h('b', null, title), text ? h('small', { class: tone }, text) : null),
      value && value !== '–' ? h('b', { class: 'num cv' }, value) : null);
  }
  function table(head, rows) { return h('div', { class: 'tbl-wrap' }, h('table', null, head ? h('thead', null, h('tr', null, head)) : null, h('tbody', null, rows))); }
  function num(text) { return h('td', { class: 'num' }, text); }
  function thNum(text) { return h('th', { class: 'num' }, text); }
  // קישור לכרטיס של חניך במערכת המפקדים. למי שאינו במחזור אין כרטיס, ולכן אין קישור.
  function personLink(p) {
    var name = p.name || '(בלי שם)';
    return p.enrollment_id && !DEMO ? h('a', { href: staffAt('t/' + p.enrollment_id) }, name) : name;
  }

  // ---------------------------------------------------------------- מבנה הקורס וציוני המבחנים
  // הופך את קובצי הקורס לרשימה פשוטה: קורס > חלקים > פרקים.
  function normCourses(st) {
    if (!st) return [];
    return (st.list || []).map(function (c) {
      var def = st.byId[c.id];
      if (!def || !def.parts || !def.chapters) return null;
      var bySlug = {};
      def.chapters.forEach(function (ch) { bySlug[ch.slug] = ch; });
      return {
        id: c.id, name: def.name || c.name || c.id, add: def.add || c.add || '',
        parts: def.parts.map(function (p) {
          var bits = String(p.title || '').split(' · ');
          return {
            id: p.id, label: bits[0], name: bits.slice(1).join(' · '),
            examId: (p.exam && (p.exam.id || (typeof p.exam === 'string' ? p.exam : null))) || null,
            guessId: c.id + '-' + p.id,
            chapters: (p.chapters || []).map(function (slug) { var ch = bySlug[slug]; return ch ? { id: ch.id, n: ch.n, title: ch.title, slug: ch.slug } : null; }).filter(Boolean)
          };
        })
      };
    }).filter(Boolean);
  }
  function getJson(url) { return fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function fetchStructure() {
    var base = CFG.coursesPath || '../courses/';
    return getJson(base + 'courses.json').then(function (j) {
      var list = j.courses || [];
      return Promise.all(list.map(function (c) { return getJson(base + c.id + '/course.json').catch(function () { return null; }); })).then(function (defs) {
        var byId = {};
        list.forEach(function (c, i) { if (defs[i]) byId[c.id] = defs[i]; });
        return { list: list, byId: byId };
      });
    }).catch(function () { return null; });
  }
  // הנוסח של שאלות הבדיקה שבתוך הפרקים (נבנה עם האתר: <course>/checks.json). בלעדיו מוצג מזהה השאלה.
  function fetchChecks(courseId) {
    if (state.checks[courseId] !== undefined) return Promise.resolve();
    return getJson(SITE + courseId + '/checks.json').then(function (j) { state.checks[courseId] = j || null; }, function () { state.checks[courseId] = null; });
  }
  // הציון של אדם אחד בחלק אחד. אם לחלק יש מבחן מסכם משלו, זה הציון בו.
  // אם עוד אין, זה ממוצע מבחני הפרקים של החלק שהוא כבר עשה.
  function partScore(res, part) {
    if (part.examId) {
      var r = res[part.examId];
      return r ? { score: r.best, passed: r.passed || r.best >= PASS, taken: 1, of: 1, day: r.day } : null;
    }
    var got = part.chapters.map(function (ch) { return res[ch.id]; }).filter(Boolean);
    if (!got.length) return null;
    var avg = mean(got.map(function (x) { return x.best; }));
    return { score: avg, passed: got.length === part.chapters.length && avg >= PASS, taken: got.length, of: part.chapters.length };
  }
  // stats: מה ש-campus.staff_course_stats החזיר לטווח אחד (כל הלומדים, מחזור, או החניכים של מפקד)
  function buildModel(stats, structure) {
    var courses = normCourses(structure), people = (stats && stats.people) || [];
    var byUser = {}, byExam = {}, seen = {};
    people.forEach(function (p) {
      var m = byUser[p.user_id] = {};
      (p.exams || []).forEach(function (r) { seen[r.exam_id] = 1; m[r.exam_id] = r; (byExam[r.exam_id] || (byExam[r.exam_id] = [])).push(r); });
    });
    // חלק שעוד לא הצהיר על מבחן בקובץ הקורס, אבל כבר יש תוצאות במזהה המוסכם (apollo-p1): משתמשים בהן
    courses.forEach(function (c) { c.parts.forEach(function (p) { if (!p.examId && seen[p.guessId]) p.examId = p.guessId; }); });
    var want = state.courseId || (stats && stats.course_id);
    var course = courses.filter(function (c) { return c.id === want; })[0] || courses[0] || null;
    var allParts = course ? course.parts : [];
    // מי שעוד לא עשה את המבחן של החלק נספר לפי מבחני הפרקים שכן עשה, אחרת הלוח אומר "עוד לא ניסו" כשכבר ניסו
    function userAvg(res) {
      var sc = allParts.length
        ? allParts.map(function (p) { return partScore(res, p) || partScore(res, { chapters: p.chapters }); }).filter(Boolean).map(function (x) { return x.score; })
        : Object.keys(res).map(function (k) { return res[k].best; });
      return mean(sc);
    }
    var avgs = people.map(function (p) { return userAvg(byUser[p.user_id] || {}); }).filter(function (v) { return v !== null; });
    return {
      courses: courses, course: course, people: people, byExam: byExam,
      overall: { avg: mean(avgs), count: avgs.length },
      partStats: function (part) {
        var sc = people.map(function (p) { return partScore(byUser[p.user_id] || {}, part); }).filter(Boolean);
        return { takers: sc.length, avg: mean(sc.map(function (x) { return x.score; })), passed: sc.filter(function (x) { return x.passed; }).length };
      },
      chapterStats: function (ch) {
        var rows = byExam[ch.id] || [];
        var started = people.filter(function (p) { return (p.summary && p.summary.ch && p.summary.ch[ch.id]) || (byUser[p.user_id] || {})[ch.id]; }).length;
        return { started: started, takers: rows.length, avg: mean(rows.map(function (r) { return r.best; })), passed: rows.filter(function (r) { return r.passed; }).length };
      }
    };
  }

  // ---------------------------------------------------------------- ניתוח: בריאות ותובנות
  // חניכים במחזור שלא למדו שבוע ומעלה (ושהצטרפו לפני יותר משבוע)
  function dormantOf(stats) {
    if (!stats) return [];
    var cut = addDays(stats.today, -7);
    return stats.people.filter(function (p) {
      return p.enrollment_id && daysSince(p.joined_at) > 7 && !(p.summary && p.summary.last && p.summary.last >= cut);
    });
  }
  function consistencyIssues(c) {
    var out = [];
    if (c.users_without_profile > 0) out.push(['bad', 'משתמשים בלי פרופיל', plural(c.users_without_profile, 'משתמש אחד נרשם', 'משתמשים נרשמו') + ' בלי שנוצר להם פרופיל. הם לא יוכלו ללמוד.']);
    if (c.reviews_in_future > 0) out.push(['warn', 'תשובות עם תאריך עתידי', n(c.reviews_in_future) + ' שורות ביומן התרגול. כנראה שעון שגוי במכשיר או באג.']);
    if (c.passed_without_date > 0) out.push(['warn', 'נושאים שעברו מבחן תרגול בלי תאריך', n(c.passed_without_date) + ' שורות. בלי תאריך, שעון החזרות של הנושא לא מתחיל.']);
    return out;
  }
  // גיבוי: עותק יומי בתוך בסיס הנתונים (אמור להיות טרי מ-36 שעות), וגיבוי מוצפן מחוץ ל-Supabase (אם הוגדר).
  var OFFSITE_STALE = 3 * 86400000;
  function backupIssues(B) {
    var out = [];
    if (!B) return out;
    if (!B.last_at) out.push(['bad', 'אין גיבוי של בסיס הנתונים', 'עוד לא נלקח אף עותק. מחיקה בטעות לא תהיה ניתנת להחזרה.']);
    else if (!B.fresh) out.push(['bad', 'הגיבוי היומי לא רץ', 'העותק האחרון נלקח ' + ago(B.last_at) + '. אמור להילקח עותק כל לילה.']);
    else if (B.last_run && B.last_run.status === 'failed') out.push(['warn', 'הגיבוי הלילי האחרון נכשל', 'העותק האחרון שהצליח נלקח ' + ago(B.last_at) + '.']);
    else if (!B.scheduled) out.push(['warn', 'הגיבוי היומי לא מתוזמן', 'יש עותק טרי, אבל המשימה הלילית שלוקחת את הבא לא פעילה.']);
    if (B.offsite_last_at && Date.now() - new Date(B.offsite_last_at).getTime() > OFFSITE_STALE) out.push(['warn', 'הגיבוי שמחוץ ל-Supabase הפסיק לרוץ', 'הקובץ האחרון נשמר ' + ago(B.offsite_last_at) + '. אמור להישמר קובץ כל לילה.']);
    return out;
  }
  function evalHealth(data) {
    var H = data.health, P = data.ping || {}, issues = [];
    function push(tone, title, text) { issues.push({ tone: tone, title: title, text: text }); }
    if (!H) { push('bad', 'אין תשובה מהבאקאנד', 'לא התקבלו נתוני תקינות. ייתכן שהשרת מושהה או שאין חיבור.'); return { level: 'bad', issues: issues }; }
    var e = H.errors || {}, db = H.database, conn = H.connections;
    if (P.auth_ok === false) push('bad', 'שירות ההתחברות לא עונה', 'לומדים לא יוכלו להיכנס עד שהשירות יחזור.');
    if (P.rpc_ms > 3000) push('warn', 'הבאקאנד עונה לאט', 'התשובה האחרונה לקחה ' + (P.rpc_ms / 1000).toFixed(1) + ' שניות.');
    if (e.last_1h >= 10) push('bad', n(e.last_1h) + ' תקלות בשעה האחרונה', 'זה קצב חריג. כדאי לפתוח את רשימת התקלות עכשיו.');
    else if (e.last_24h >= 5 && e.last_24h >= 2 * (e.prev_24h || 0)) push('warn', 'קפיצה בתקלות: ' + n(e.last_24h) + ' ביממה האחרונה', 'ביממה שלפניה היו ' + n(e.prev_24h || 0) + '. נפגעו ' + plural(e.users_affected_24h || 0, 'משתמש אחד', 'משתמשים') + '.');
    if (db && db.size_bytes > DB_LIMIT * 0.85) push('bad', 'בסיס הנתונים כמעט מלא', bytes(db.size_bytes) + ' מתוך ' + ltr('500 MB') + ' בתוכנית החינמית.');
    else if (db && db.size_bytes > DB_LIMIT * 0.7) push('warn', 'בסיס הנתונים מתמלא', bytes(db.size_bytes) + ' מתוך ' + ltr('500 MB') + ' בתוכנית החינמית.');
    if (conn && conn.max && conn.total / conn.max > 0.8) push('warn', 'כמעט כל החיבורים תפוסים', n(conn.total) + ' מתוך ' + n(conn.max) + ' חיבורים לבסיס הנתונים.');
    if (conn && conn.waiting_on_lock > 0) push('warn', 'שאילתות ממתינות לנעילה', plural(conn.waiting_on_lock, 'שאילתה אחת תקועה', 'שאילתות תקועות') + ' כרגע.');
    consistencyIssues(H.checks || {}).forEach(function (i) { push(i[0], i[1], i[2]); });
    backupIssues(data.backup).forEach(function (i) { push(i[0], i[1], i[2]); });
    return { level: issues.some(function (i) { return i.tone === 'bad'; }) ? 'bad' : issues.length ? 'warn' : 'ok', issues: issues };
  }
  // מה בולט עכשיו (מסך הסקירה, מנהל). M: המודל של כל הלומדים. מה שמחכה לתשובה (בקשות, חשבונות, תקלות) עומד מעל, ב-waits
  function buildInsights(data, M) {
    var t = data.dashboard.totals, out = [], today = data.all.today, ks = data.all.cohorts || [];
    function push(tone, title, text, href, link) { out.push({ tone: tone, title: title, text: text, href: DEMO ? null : href, link: link }); }
    // Before the first day of a course nobody is late, and in its first week nobody has been away for a week
    function begun(days) { return !ks.length || ks.some(function (k) { return k.starts_on && addDays(k.starts_on, days) <= today; }); }
    var dorm = begun(7) ? dormantOf(data.all) : [];
    if (dorm.length) {
      var names = [];
      dorm.slice(0, 3).forEach(function (p, i) { if (i) names.push(', '); names.push(personLink(p)); });
      push(dorm.length >= t.trainees * 0.25 ? 'warn' : 'info', plural(dorm.length, 'חניך/ה אחד/ת לא למד/ה', 'חניכים לא למדו') + ' יותר משבוע',
        names.concat([dorm.length > 3 ? ' ועוד ' + (dorm.length - 3) + '.' : '.']), staffAt('trainees'), 'לרשימת החניכים');
    }
    var fresh = begun(0) ? data.all.people.filter(function (p) { return p.enrollment_id && dorm.indexOf(p) < 0 && !(p.summary && p.summary.last); }) : [];
    if (fresh.length) push('info', plural(fresh.length, 'חניך/ה אחד/ת עוד לא התחיל/ה', 'חניכים עוד לא התחילו') + ' ללמוד', null, staffAt('trainees'), 'לרשימת החניכים');
    if (M.course) {
      var weak = M.course.parts.map(function (p) { return { p: p, st: M.partStats(p) }; }).filter(function (x) { return x.st.takers >= 3; }).sort(function (a, b) { return a.st.avg - b.st.avg; })[0];
      if (weak && weak.st.avg < PASS + 0.05) push(weak.st.avg < PASS ? 'warn' : 'info', 'התוצאות ב' + weak.p.label + (weak.st.avg < PASS ? ' נמוכות מרף המעבר' : ' קרובות לרף המעבר'),
        'ממוצע של ' + grade(weak.st.avg) + ' אצל ' + n(weak.st.takers) + ' שניסו את מבחן התרגול. עוברים מ-' + grade(PASS) + '.', L('course'), 'לתוצאות');
    }
    var hard = (data.all.hard_items || []).filter(function (i) { return i.score < 0.5 && i.learners >= 5; });
    if (hard.length) push('warn', hard.length === 1 ? 'שאלה אחת שרוב הלומדים טועים בה' : n(hard.length) + ' שאלות שרוב הלומדים טועים בהן',
      'בניסיון הראשון. כדאי לבדוק אם הניסוח ברור.', L('course'), hard.length === 1 ? 'לשאלה' : 'לשאלות');
    if (t.active_prev_7d >= 3) {
      var ret = t.retained_7d / t.active_prev_7d;
      push(ret >= 0.8 ? 'good' : ret < 0.6 ? 'warn' : 'info', pct(ret) + ' ממי שלמדו בשבוע שעבר למדו גם השבוע', n(t.retained_7d) + ' מתוך ' + n(t.active_prev_7d) + '.' + (ret < 0.6 ? ' כדאי לבדוק מה עצר את האחרים.' : ''));
    }
    if (t.active_7d >= 3) push('info', 'מי שלמדו השבוע למדו בממוצע ' + timeWords(t.minutes_7d / t.active_7d));
    var order = { bad: 0, warn: 1, good: 2, info: 3 };
    return out.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return order[a.x.tone] - order[b.x.tone] || a.i - b.i; }).map(function (o) { return o.x; });
  }

  // ---------------------------------------------------------------- מסך: סקירה (מנהל)
  // קודם מה שמחכה, אחר כך השבוע במספר אחד גדול, ומתחת הימים ומה שבולט
  function renderOverview(data, health) {
    var d = data.dashboard, t = d.totals, M = buildModel(data.all, data.structure);
    var learned = d.daily.some(function (r) { return r.active_users; }) || M.overall.count || data.all.people.some(function (p) { return p.summary && p.summary.last; });
    var ins = learned ? buildInsights(data, M) : [];
    var iss = health.issues.slice().sort(function (a, b) { return (a.tone === 'bad' ? 0 : 1) - (b.tone === 'bad' ? 0 : 1); }), left = iss.length - 1;
    var asks = waits([
      iss.length ? { n: iss.length, cls: 'status ' + health.level, href: L('health'), text: iss[0].title + (!left ? '' : left === 1 ? ', ועוד דבר אחד' : ', ועוד ' + left + ' דברים') } : null,
      t.pending ? { n: t.pending, href: DEMO ? null : staffAt('users'), text: plural(t.pending, 'חשבון אחד מחכה לאישור', 'חשבונות מחכים לאישור') } : null,
      t.requests ? { n: t.requests, href: DEMO ? null : staffAt('requests'), text: plural(t.requests, 'בקשת הצטרפות אחת מחכה לתשובה', 'בקשות הצטרפות מחכות לתשובה') } : null
    ]);
    var tm = studyTime(t.minutes_7d), cmp = than(+t.active_7d || 0, +t.active_prev_7d || 0);
    var hero = !learned
      ? h('section', { class: 'mng-hero' }, h('p', { class: 'mng-big' }, h('span', null, 'עוד לא למדו במערכת', h('small', null, 'המספרים והגרף יופיעו כאן אחרי הלמידה הראשונה.'))))
      : h('section', { class: 'mng-hero' },
        h('p', { class: 'mng-big kpi' }, h('b', { class: 'num' }, n(t.active_7d)), h('span', null, 'למדו השבוע', cmp ? h('small', null, cmp) : null)),
        h('dl', { class: 'mng-kpi' },
          kpi('למדו היום', n(t.active_today)),
          kpi(tm[1] + ' למידה השבוע', tm[0], thanTime(t.minutes_7d, t.minutes_prev_7d)),
          M.overall.count ? kpi('ממוצע במבחני התרגול', grade(M.overall.avg), plural(M.overall.count, 'לומד/ת אחד/ת ניסה', 'לומדים ניסו')) : null,
          t.trainees ? kpi('חניכים', n(t.trainees)) : null));
    var days = d.daily.map(function (r) { return { date: r.date, v: r.active_users, say: !r.active_users ? 'לא למדו' : (r.active_users === 1 ? 'למד/ה אדם אחד' : 'למדו ' + n(r.active_users)) + ', יחד ' + timeWords(r.minutes) }; });
    var top = Math.max.apply(null, days.map(function (x) { return x.v; }).concat([0])), rest = 'הכי הרבה ביום: ' + n(top), read = h('small', { class: 'num' }, rest);
    var chart = !top ? null : card('כמה למדו בכל יום', read, dayBars(days, 'כמה למדו בכל אחד מ-' + days.length + ' הימים האחרונים.', read, rest),
      dim(['כאן נספרת רק הלמידה במערכת אפולו.', MNT ? [' הקורסים הדיגיטליים נמצאים ב', h('a', { href: '#/manage' }, 'ניהול הקמפוס'), '.'] : null]));
    var shown = state.moreInsights ? ins : ins.slice(0, 3), more = ins.length - 3;
    var side = [
      shown.length ? card('מה בולט עכשיו', null, ul(shown.map(insightRow)),
        more > 0 ? h('button', { class: 'more', type: 'button', 'data-k': 'more', on: { click: function () { state.moreInsights = !state.moreInsights; render(); } } }, state.moreInsights ? 'להציג פחות' : 'עוד ' + more) : null) : null,
      health.level !== 'ok' ? null : card('המערכת', null, ul(h('li', { class: 'mng-kvl status ok' }, h('span', { class: 'grow' }, h('b', null, 'הכול תקין'), h('small', null, 'השרת עונה, אין תקלות חריגות והנתונים נשמרים.')), h('a', { href: L('health') }, 'לפירוט'))))
    ].filter(Boolean);
    return [asks, hero, chart || side.length ? h('div', { class: 'cols mng-cols' }, chart ? h('div', { class: 'col-main' }, chart) : null, side.length ? h('div', { class: 'col-side' }, side) : null) : null];
  }

  // ---------------------------------------------------------------- מסך: קורס (לפי הרשאה)
  function partName(p) { return p.label + (p.name ? ': ' + p.name : ''); }
  // חלק אחד של הקורס: השם, התוצאה הממוצעת, ומתחתיה כמה ניסו וכמה עברו
  function partRow(p, st) {
    if (!st.takers) return h('li', { class: 'mng-cr part none' }, h('span', { class: 'grow' }, partName(p)), h('span', { class: 'none-yet' }, 'עוד לא ניסו'));
    var v = Math.round(st.avg * 100);
    var txt = !p.examId ? 'לפי מבחני התרגול של הפרקים, ' + plural(st.takers, 'לומד/ת אחד/ת', 'לומדים')
      : st.takers === 1 ? 'לומד/ת אחד/ת ניסה' + (st.passed ? ' ועבר/ה' : ', ועוד לא עבר/ה') : n(st.takers) + ' ניסו, ' + pct(st.passed / st.takers) + ' עברו';
    return h('li', { class: 'mng-cr part' }, h('span', { class: 'grow' }, partName(p)), h('b', { class: 'num val' }, v),
      h('span', { class: 'meter', role: 'img', 'aria-label': 'תוצאה ממוצעת: ' + v }, h('i', { style: 'width:' + v + '%' })), h('small', { class: 'num' }, txt));
  }
  function hardItemsCard(stats, M) {
    // מוצגות רק שאלות שפחות מ-60% הצליחו בהן בניסיון הראשון, עד חמש. שאלה שכמעט כולם מצליחים בה אינה סיבה לבדיקה.
    var all = stats.hard_items || [], items = all.filter(function (i) { return i.score < 0.6; }).slice(0, 5), bank = state.checks[stats.course_id] || {};
    var chById = {};
    if (M.course) M.course.parts.forEach(function (p) { p.chapters.forEach(function (ch) { chById[ch.id] = ch; }); });
    return card('שאלות שכדאי לבדוק', null, items.length ? [
      ul(items.map(function (i) {
        var q = (bank[i.chapter_id] || {})[i.item_id], ch = chById[i.chapter_id];
        var where = (ch ? 'פרק ' + ch.n : i.chapter_id) + (q && q.t ? ': ' + q.t : '');
        var href = q && ch && ch.slug && !DEMO && !MNT ? SITE + stats.course_id + '/' + ch.slug + '/index.html' + (q.a ? '#' + q.a : '') : null;
        return h('li', { class: 'mng-kvl q-cell' }, h('span', { class: 'grow' }, q ? h('b', { class: 'q-text', dir: 'auto' }, q.p) : h('code', null, i.item_id),
          h('small', null, pct(i.score) + ' הצליחו בניסיון הראשון, מתוך ' + n(i.learners) + ' שענו'),
          h('small', null, href ? h('a', { href: href, target: '_blank', rel: 'noopener' }, where) : where)));
      })),
      dim('אלה השאלות שבתוך הפרקים שהכי הרבה טעו בהן. לרוב זה סימן לניסוח לא ברור, ולא לחומר קשה.')
    ] : dim(all.length ? 'אין כרגע שאלה שרוב הלומדים טועים בה בניסיון הראשון.' : 'עוד אין שאלה שלפחות שלושה ענו עליה.'));
  }
  // מי בטווח שמוצג עכשיו, במשפט אחד
  function scopeLine(stats) {
    var k = stats.people.length, name = stats.cohort ? stats.cohort.name : '';
    if (!stats.cohort) return 'כל הלומדים המחוברים בקורס, מכל המחזורים וגם מי שלומד בלי מחזור: ' + n(k) + '. סגל ומנהלים לא נספרים.';
    if (stats.role === 'commander') return k ? 'מוצגים רק ' + plural(k, 'החניך שהוצמד אליך', 'החניכים שהוצמדו אליך') + ' ב' + name + '.' : 'עוד לא הוצמדו אליך חניכים ב' + name + '. אחרי ההצמדה במערכת המפקדים יופיעו כאן הנתונים שלהם.';
    return 'כל חניכי ' + name + ': ' + n(k) + '.';
  }
  function scopeOptions(data) {
    var cohorts = (data.stats && data.stats.cohorts) || (data.all && data.all.cohorts) || [];
    var opts = cohorts.map(function (c) { return { id: c.id, label: c.name }; });
    if (state.admin) opts.unshift({ id: 'all', label: 'כל הלומדים' });
    return opts;
  }
  // The courses to choose from. In the system of the in-person course: its own, and any other that has a cohort. The digital
  // courses keep a record of their own, which these numbers do not read, and are looked after in the management of the campus
  function coursesHere(M, stats) {
    return !MNT ? M.courses : M.courses.filter(function (x) { return x.id === stats.course_id || (stats.cohorts || []).some(function (k) { return k.course_id === x.id; }); });
  }
  function renderCourse(data) {
    var stats = data.stats, M = buildModel(stats, data.structure), c = M.course, opts = scopeOptions(data), courses = coursesHere(M, stats);
    var head = h('div', { class: 'adm-scope' },
      opts.length > 1 ? seg('scope', 'אילו לומדים להציג', opts.map(function (o) { return [o.label, o.id === state.scope, function () { setScope(o.id); }]; })) : null,
      c && courses.length > 1 && !stats.cohort ? seg('', 'קורס', courses.map(function (x) { return [x.name, x.id === c.id, function () { state.courseId = x.id; load(); }]; })) : null,
      h('p', { class: 'scope-line' }, scopeLine(stats), stats.cohort ? [' ', h('a', { href: DEMO ? null : staffAt('trainees'), on: { click: function () { lsSet(LS_STAFF_COHORT, stats.cohort.id); } } }, 'לרשימת החניכים')] : null));
    if (!c) {
      // מבנה הקורס לא נטען (הדף לא מוגש לצד תיקיית courses). מציגים את המבחנים לפי המזהה שלהם.
      var ids = Object.keys(M.byExam).sort();
      return [head,
        card('תוצאה ממוצעת בכל מבחן תרגול', null, dim('קובצי הקורס לא נטענו, ולכן מבחני התרגול מוצגים לפי המזהה שלהם. ' + practiceNote(M)),
          ids.length ? table([h('th', null, 'מבחן תרגול'), thNum('ניסו'), thNum('עברו'), thNum('תוצאה ממוצעת')], ids.map(function (id) {
            var rows = M.byExam[id];
            return h('tr', null, h('td', null, h('code', null, id)), num(n(rows.length)), num(pct(rows.filter(function (r) { return r.passed; }).length / rows.length)), num(grade(mean(rows.map(function (r) { return r.best; })))));
          })) : dim('עוד אין תוצאות של מבחני תרגול.')),
        hardItemsCard(stats, M)];
    }
    var pst = c.parts.map(M.partStats), tried = pst.some(function (x) { return x.takers; }), rows = [], any = false;
    // what the numbers are, once in the screen: under the first of them
    var words = dim(practiceNote(M) + ' עוברים מ-' + grade(PASS) + ', ולכל אחד/ת נספרת התוצאה הטובה ביותר.' + (tried && c.parts.some(function (p) { return !p.examId; }) ? ' בחלק שאין לו מבחן תרגול משלו מוצג הממוצע של מבחני הפרקים.' : ''));
    c.parts.forEach(function (p) {
      var sts = p.chapters.map(M.chapterStats);
      if (!sts.some(function (x) { return x.started; })) {      // חלק שעוד לא התחילו בו: שורה אחת, ולא פרק אחרי פרק של אפסים
        rows.push(h('tr', { class: 'group none' }, h('td', null, partName(p)), h('td', { colspan: '3', class: 'num none' }, 'עוד לא התחילו')));
        return;
      }
      any = true;
      rows.push(h('tr', { class: 'group' }, h('td', { colspan: '4' }, partName(p))));
      p.chapters.forEach(function (ch, i) {
        var st = sts[i];
        rows.push(h('tr', { class: st.started ? null : 'none' }, h('td', { class: 'ch-title' }, h('span', { class: 'ch-n' }, ch.n), ch.title),
          !st.started ? h('td', { colspan: '3', class: 'num none' }, 'עוד לא התחילו')
            : [num(n(st.started)), !st.takers ? h('td', { colspan: '2', class: 'num none' }, 'עוד לא ניסו') : [num([n(st.passed), h('small', { class: 'of' }, ' מתוך ' + n(st.takers))]), num(grade(st.avg))]]));
      });
    });
    return [head, h('div', { class: 'cols mng-cols' },
      h('div', { class: 'col-main' },
        tried ? card('התוצאה הממוצעת בכל חלק', null, ul(c.parts.map(function (p, i) { return partRow(p, pst[i]); })), words) : null,
        card('התקדמות לפי פרק', null, any ? table([h('th', null, 'פרק'), thNum('התחילו'), thNum('עברו מבחן תרגול'), thNum('תוצאה ממוצעת')], rows) : dim('עוד לא התחילו ללמוד את הקורס.'),
          any && !tried ? words : null)),
      h('div', { class: 'col-side' }, hardItemsCard(stats, M)))];
  }

  // ---------------------------------------------------------------- מסך: תקינות (מנהל)
  // קודם מה שדורש טיפול, במילים, ורק אחריו הבדיקות, התקלות והפרטים הטכניים
  function renderHealth(data, health) {
    var H = data.health, P = data.ping || {}, t = data.dashboard.totals;
    var top = health.level === 'ok'
      ? h('p', { class: 'calm status ok' }, h('b', null, 'הכול תקין.'), ' השרת עונה, אין תקלות חריגות והנתונים שלמים.')
      : h('section', { class: 'card mng-wait status ' + health.level }, headOf('מה דורש טיפול'), ul(health.issues.map(function (i) { return h('li', { class: 'mng-kvl' }, h('span', { class: 'grow' }, h('b', null, i.title), h('small', null, i.text))); })));
    if (!H) return [top];
    var e = H.errors, db = H.database, conn = H.connections, ref = CFG.ref || (A && A.ref);
    var cons = consistencyIssues(H.checks || {});
    var B = data.backup, bi = backupIssues(B).filter(function (i) { return !/מחוץ/.test(i[1]); })[0];
    var offStale = B && B.offsite_last_at && Date.now() - new Date(B.offsite_last_at).getTime() > OFFSITE_STALE;
    var share = db ? db.size_bytes / DB_LIMIT : 0;
    var checks = [
      check(P.rpc_ms === undefined ? 'na' : P.rpc_ms > 3000 ? 'warn' : 'ok', 'בסיס הנתונים עונה', 'זמן התשובה לבקשה של הלוח הזה', P.rpc_ms === undefined ? '–' : ltr(n(P.rpc_ms) + ' ms')),
      check(P.auth_ok === undefined ? 'na' : P.auth_ok ? 'ok' : 'bad', 'שירות ההתחברות', P.auth_ok === false ? 'לא עונה. לומדים לא יוכלו להיכנס.' : H.auth ? plural(H.auth.signed_in_24h, 'כניסה אחת', 'כניסות') + ' ביממה האחרונה. הכניסה האחרונה: ' + ago(H.auth.last_sign_in) : 'עונה', P.auth_ms === undefined ? '' : ltr(n(P.auth_ms) + ' ms')),
      check(e.last_1h >= 10 ? 'bad' : e.last_24h >= 5 && e.last_24h >= 2 * (e.prev_24h || 0) ? 'warn' : 'ok', 'תקלות ביממה האחרונה', 'ביממה שלפניה: ' + n(e.prev_24h) + '. נפגעו ' + plural(e.users_affected_24h || 0, 'משתמש אחד', 'משתמשים'), n(e.last_24h)),
      check(cons.some(function (i) { return i[0] === 'bad'; }) ? 'bad' : cons.length ? 'warn' : !t.synced_users ? 'na' : 'ok', 'סנכרון ההתקדמות לחשבונות',
        cons.length ? cons.map(function (i) { return i[1]; }).join('. ') : t.synced_users ? 'התקדמות של ' + plural(t.synced_users, 'לומד אחד', 'לומדים') + ' שמורה. עדכון אחרון: ' + ago(t.last_sync) : 'עוד אין התקדמות שמורה מלומדים', t.synced_users ? n(t.synced_users) : '–'),
      check(!db ? 'na' : share > 0.85 ? 'bad' : share > 0.7 ? 'warn' : 'ok', 'מקום בבסיס הנתונים', db ? bytes(db.size_bytes) + ' מתוך ' + ltr('500 MB') + ' בתוכנית החינמית' : 'לא זמין', db ? pct(share) : '–'),
      check(!conn ? 'na' : conn.total / conn.max > 0.8 || conn.waiting_on_lock > 0 ? 'warn' : 'ok', 'חיבורים לבסיס הנתונים', conn ? (conn.waiting_on_lock > 0 ? n(conn.waiting_on_lock) + ' ממתינים לנעילה' : 'אין שאילתות תקועות') : 'לא זמין', conn ? ltr(n(conn.total) + ' / ' + n(conn.max)) : '–'),
      check(!B ? 'na' : bi ? bi[0] : 'ok', 'גיבוי יומי בבסיס הנתונים',
        !B ? 'לא זמין' : bi ? bi[2] : 'העותק האחרון נלקח ' + ago(B.last_at) + '. ' + plural(B.count, 'עותק אחד שמור', 'עותקים שמורים'),
        B && B.last_at ? bytes(B.stored_bytes) : '–'),
      check(!B || !B.offsite_last_at ? 'na' : offStale ? 'warn' : 'ok', 'גיבוי מחוץ ל-Supabase',
        !B ? 'לא זמין' : !B.offsite_last_at ? 'עוד לא הוגדר. בלעדיו, אם הפרויקט ב-Supabase יאבד כולו, אין ממה לשחזר.'
          : 'קובץ מוצפן אחרון נשמר ' + ago(B.offsite_last_at),
        B && B.offsite_last_at ? n(B.offsite_count) : '–')
    ];
    var hasErr = e.daily && e.daily.some(function (r) { return r.errors; });
    var rest = e.last_7d ? plural(e.last_7d, 'תקלה אחת', 'תקלות') + ' בשבוע האחרון' : 'אין תקלות בשבוע האחרון', read = h('small', { class: 'num' }, rest);
    function detailOf(g) {
      var r = (e.recent || []).filter(function (x) { return x.message && x.message.slice(0, 200) === g.message && x.source === g.source; })[0];
      if (!r) return null;
      return [r.page ? 'page: ' + r.page : null, r.app_version ? 'version: ' + r.app_version : null, r.user_agent ? 'browser: ' + r.user_agent : null, r.context ? 'context: ' + JSON.stringify(r.context) : null, r.stack ? '\n' + r.stack : null].filter(Boolean).join('\n') || null;
    }
    // תקלה אחת: ההודעה שלה וכמה פעמים קרתה. לחיצה פותחת את מי שנפגע, מתי, והפרטים הטכניים
    function fault(g) {
      var more = detailOf(g);
      return fold('err:' + g.source + ':' + g.message, g.message, plural(g.count, 'פעם אחת', 'פעמים'), [
        h('dl', { class: 'mng-kv' }, h('dt', null, 'סוג'), h('dd', null, g.level === 'warn' ? 'אזהרה' : 'תקלה'), h('dt', null, 'משתמשים שנפגעו'), h('dd', { class: 'num' }, n(g.users)), h('dt', null, 'נראתה לאחרונה'), h('dd', null, ago(g.last_seen) + ', ', dTime(g.last_seen))),
        more ? h('div', { class: 'stack' }, more) : null], 'flt');
    }
    function link(label, path) { return h('a', { href: 'https://supabase.com/dashboard/project/' + ref + path, target: '_blank', rel: 'noopener' }, label); }
    function small(title, body) { return h('section', null, h('h3', null, title), body); }
    return [
      top,
      card('בדיקות', null, ul(checks, 'checks two')),
      card('תקלות שהאתר דיווח עליהן', read,
        hasErr ? dayBars(e.daily.map(function (r) { return { date: r.date, v: r.errors, say: r.errors ? plural(r.errors, 'תקלה אחת', 'תקלות') : 'אין תקלות' }; }), 'תקלות בכל יום.', read, rest) : null,
        e.groups.length ? h('div', { class: 'folds' }, e.groups.map(fault)) : dim('האתר מדווח לכאן לבד על תקלה שמשתמש/ת מחובר/ת נתקל/ה בה.')),
      h('div', { class: 'folds' },
        fold('audit', 'יומן הפעולות', data.dashboard.audit.length ? 'האחרונה ' + ago(data.dashboard.audit[0].at) : null, data.dashboard.audit.length ? table(null, data.dashboard.audit.slice(0, 8).map(function (a) {
          var mail = (a.details && a.details.email) || '', whom = a.target_name || (A && A.mail ? A.mail(mail) : mail);
          return h('tr', null, h('td', null, AUDIT[a.action] || a.action, whom ? h('div', { class: 'sm', dir: 'auto' }, whom) : null), h('td', null, a.actor_name || 'המערכת'), h('td', { class: 'when' }, dTime(a.at)));
        })) : dim('עוד לא נרשמו פעולות.')),
        fold('tech', 'פרטים טכניים למפתחים', null, [
          h('div', { class: 'grid g-2e' },
            small('נפח לפי טבלה', table([h('th', null, 'טבלה'), thNum('שורות'), thNum('נפח')],
              (H.tables || []).slice().sort(function (a, b) { return b.size_bytes - a.size_bytes; }).map(function (tb) { return h('tr', null, h('td', null, h('code', null, tb.table)), num(n(tb.rows)), num(bytes(tb.size_bytes))); }))),
            h('div', { class: 'grid' },
              small('עדכוני מבנה אחרונים', H.migrations && H.migrations.length ? table(null, H.migrations.map(function (m) { return h('tr', null, h('td', null, h('code', null, m.name)), h('td', { class: 'when' }, dTime(m.applied_at))); })) : dim('לא זמין.')),
              small('השאילתות האיטיות', H.slow_queries && H.slow_queries.length ? table([h('th', null, 'שאילתה'), thNum('קריאות'), thNum('ממוצע')],
                H.slow_queries.map(function (q) { return h('tr', null, h('td', null, h('code', null, q.query)), num(n(q.calls)), num(ltr(q.mean_ms + ' ms'))); })) : dim('אין נתונים זמינים.')))),
          ref ? h('p', { class: 'links' }, H.postgres_version ? h('span', null, 'Postgres ' + H.postgres_version) : null, link('יומן ה-API', '/logs/edge-logs'), link('יומן בסיס הנתונים', '/logs/postgres-logs'), link('יומן ההתחברות', '/logs/auth-logs'),
            h('a', { href: 'https://status.supabase.com', target: '_blank', rel: 'noopener' }, 'מצב השירות של Supabase')) : null
        ]))
    ];
  }

  // ---------------------------------------------------------------- מסך: מבנה הבאקאנד (מנהל), חי
  // המסך לא כתוב ביד: בכל עדכון הוא נבנה מחדש ממה שבסיס הנתונים מדווח על עצמו (campus.admin_structure)
  // וממה שקורה בריפו (בקשות מיזוג פתוחות = בתהליך בנייה). טבלה או פונקציה חדשה מופיעות לבד.
  var AREAS = [
    { name: 'חשבונות והרשאות', what: 'מי רשום ומה התפקיד שלו, שמות משתמש, הזמנות, הגדרות ויומן הפעולות', t: ['profiles', 'usernames', 'username_requests', 'invites', 'settings', 'audit_log'] },
    { name: 'ניהול הקמפוס', what: 'מנהלים ואחראי קורסים, האנשים שלהם, קישורי הזמנה, יעדים, הודעות ופניות', t: ['campus_commanders', 'campus_team', 'commander_courses', 'course_owners', 'course_invites', 'campus_links', 'campus_link_uses', 'course_goals', 'messages', 'message_to', 'inquiries'] },
    { name: 'הקורס הפרונטלי', what: 'מחזורים, בקשות הצטרפות, סגל, הערות על חניכים, ומתי כל מבחן פתוח', t: ['cohorts', 'enrollments', 'course_staff', 'trainee_notes', 'exam_windows', 'exam_retakes', 'attempt_serve'] },
    { name: 'נוכחות', what: 'סימוני "אני כאן" ואזור הבסיס. בלי מיקומים, רק בפנים או בחוץ', t: ['attendance', 'checkin_attempts', 'geofences'] },
    { name: 'קטלוג הקורסים', what: 'הקורסים, הפרקים, הנושאים, פריטי הזיכרון והמבחנים. נטען מהתוכן שבריפו', t: ['courses', 'course_units', 'course_topics', 'course_atoms', 'course_assessments'] },
    { name: 'למידה', what: 'ההתקדמות שכל לומד שומר בחשבון, והרשומה המשותפת שנגזרת ממנה: הרשמה לקורס, נושאים, מבחנים, חזרות ורצף', t: ['user_state', 'course_enrollments', 'topic_progress', 'assessment_attempts', 'assessment_results', 'memory_items', 'review_sessions', 'study_days', 'review_log', 'streaks', 'streak_pauses'] },
    { name: 'תוצרי הפרקים', what: 'פודקאסט, מצגת וקישור למחברת של כל פרק. הקבצים עצמם באחסון סגור', t: ['course_media'] },
    { name: 'התראה יומית', what: 'מי ביקש תזכורת לתרגול, באיזה מכשיר, ומתי היא נשלחה', t: ['notice_devices', 'notice_keys', 'notice_runs'] },
    { name: 'תקלות ועלויות', what: 'יומן התקלות מהאתר, תקלות בגזירת רשומת הלמידה ומוני השימוש של ריקי', t: ['client_errors', 'learning_errors', 'ai_usage'] }
  ];
  var FN_GROUPS = [['כל משתמש', /^(?!staff_|admin_)/], ['סגל הקורס', /^staff_/], ['מנהלים', /^admin_/]];
  function gh(path) { return fetch('https://api.github.com/repos/' + REPO + path, { headers: { accept: 'application/vnd.github+json' } }).then(function (r) { if (!r.ok) throw new Error('github ' + r.status); return r.json(); }); }
  // מה שהאתר החי נבנה ממנו: עדכוני המבנה (קובצי המיגרציה) והקומיט. נכתב בבנייה (tools/build_web.sh), אז לא תלוי ב-GitHub.
  function fetchBuilt() { return fetch(MNT ? SITE + 'admin/repo.json' : 'repo.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('repo.json ' + r.status); return r.json(); }); }
  // מה קורה בריפו: נשמר לחמש דקות, כי GitHub מגביל את מספר הפניות בלי התחברות. "לעדכן עכשיו" שואל שוב.
  // כש-GitHub לא עונה (מגבלת פניות, או אם הריפו יהיה פרטי): רשימות השינויים הן קישור ל-GitHub, ועדכוני המבנה שמחכים להתקנה עדיין נספרים.
  function fetchRepo(force) {
    if (DEMO) return Promise.resolve(state.demo.repo);
    var K = 'campus-dash-repo', c = null;
    try { c = JSON.parse(sessionStorage.getItem(K) || 'null'); } catch (e) { /* ignore */ }
    if (!force && c && Date.now() - c.at < 5 * 60 * 1000) return Promise.resolve(c);
    var soft = function (p) { return p.catch(function () { return null; }); };
    return Promise.all([soft(fetchBuilt()), soft(gh('/pulls?state=open&per_page=20')), soft(gh('/pulls?state=closed&sort=updated&direction=desc&per_page=20'))]).then(function (r) {
      var b = r[0], prs = r[1] && r[2];
      var slim = function (p) { return { n: p.number, title: p.title, draft: p.draft, url: p.html_url, at: p.merged_at || p.updated_at }; };
      var out = { at: Date.now(), github: !!prs, failed: !b && !prs,
        open: prs ? r[1].map(slim) : [],
        merged: prs ? r[2].filter(function (p) { return p.merged_at; }).sort(function (a, b) { return a.merged_at < b.merged_at ? 1 : -1; }).slice(0, 6).map(slim) : [],
        migrations: b && b.migrations ? b.migrations.filter(function (x) { return /^\d{14}_/.test(x); }) : [],
        built: b ? { at: b.at, commit: b.commit || '' } : null };
      if (!out.failed) { try { sessionStorage.setItem(K, JSON.stringify(out)); } catch (e) { /* ignore */ } }
      return out.failed && c ? c : out;
    });
  }
  function loadBackend(force) {
    if (state.backendBusy) return;
    state.backendBusy = true;
    var st = DEMO ? Promise.resolve(state.demo.structure) : A.rpc('admin_structure');
    var he = DEMO ? Promise.resolve(state.demo.health) : A.rpc('admin_health').catch(function () { return null; });
    Promise.all([st, he, fetchRepo(force), DEMO ? true : A.googleReady()]).then(function (r) {
      state.backend = { s: r[0], h: r[1], repo: r[2], google: r[3], at: Date.now(), err: null };
    }, function (err) {
      state.backend = Object.assign(state.backend || {}, { err: (err && err.text) || (err && err.message) || 'error' });
    }).then(function () { state.backendBusy = false; if (state.tab === 'backend') render(); });
  }
  // מצב חי: רק כשהמסך הזה פתוח והלשונית בדפדפן גלויה
  function liveSync() {
    var on = state.tab === 'backend' && state.live && !document.hidden && !!state.me && here();
    if (on && !state.liveTimer) { loadBackend(false); state.liveTimer = setInterval(function () { loadBackend(false); }, LIVE_MS); }
    if (!on && state.liveTimer) { clearInterval(state.liveTimer); state.liveTimer = null; }
    if (state.tab === 'backend' && !state.backend && !state.backendBusy) loadBackend(false);
  }
  setInterval(function () { var e = $('live-age'); if (e && state.backend && state.backend.at) { var sec = Math.max(0, Math.round((Date.now() - state.backend.at) / 1000)); e.textContent = sec < 2 ? 'עודכן עכשיו' : 'עודכן לפני ' + sec + ' שניות'; } }, 1000);
  function renderBackend() {
    var B = state.backend;
    var bar = h('div', { class: 'live-bar' },
      h('span', { class: 'live-pill' + (state.live ? ' on' : '') }, h('i'), state.live ? 'חי' : 'מושהה'),
      h('span', { class: 'updated', id: 'live-age' }, B && B.at ? 'עודכן עכשיו' : 'טוען…'),
      h('button', { class: 'link-btn', type: 'button', 'data-k': 'live', on: { click: function () { state.live = !state.live; lsSet('campus-dash-live', state.live ? '1' : '0'); liveSync(); render(); } } }, state.live ? 'להשהות' : 'להפעיל מצב חי'),
      h('button', { class: 'link-btn', type: 'button', id: 'backend-refresh', 'data-k': 'now', on: { click: function () { loadBackend(true); } } }, 'לעדכן עכשיו'));
    if (!B || !B.s) return [bar, dim(!B || !B.err ? 'טוען את מבנה הבאקאנד…' : /could not find|PGRST202/i.test(B.err) || /עוד בהקמה/.test(B.err) ? 'המסך הזה מחכה לעדכון של בסיס הנתונים. הוא מותקן עם המיזוג.' : 'לא התקבלו נתונים: ' + B.err)];
    var S = B.s, H = B.h || {}, R = B.repo || { open: [], merged: [], migrations: [] };
    var applied = {}; S.migrations.forEach(function (m) { applied[m.version] = 1; });
    var waiting = R.migrations.filter(function (m) { return !applied[m.slice(0, 14)]; });
    var byName = {}; S.tables.forEach(function (t) { byName[t.name] = t; });
    var known = {}; AREAS.forEach(function (a) { a.t.forEach(function (n) { known[n] = 1; }); });
    var fresh = S.tables.filter(function (t) { return !known[t.name]; });
    var areas = AREAS.concat(fresh.length ? [{ name: 'חדש', what: 'טבלאות שנוספו ועוד לא שויכו לתחום', t: fresh.map(function (t) { return t.name; }) }] : []);
    var open = S.tables.filter(function (t) { return !t.rls; });
    var api = S.functions.filter(function (f) { return f.api; });
    var last = S.migrations[0], e = H.errors || {}, conn = H.connections, auth = H.auth;
    var building = R.open.length + waiting.length;
    function change(name, text) { return h('li', { class: 'mng-kvl' }, h('span', { class: 'grow' }, h('b', null, name), h('small', null, text))); }
    function out(url, label) { return h('a', { href: url, target: '_blank', rel: 'noopener', dir: 'auto' }, label); }
    return [bar,
      B.err ? dim('העדכון האחרון נכשל (' + B.err + '). מוצג המצב הקודם.') : null,
      h('dl', { class: 'mng-kpi' },
        kpi('טבלאות', n(S.tables.length), open.length ? h('span', { class: 'bad' }, n(open.length) + ' בלי נעילה') : 'כולן נעולות'),
        kpi('פעולות שהאתר יכול לבקש', n(api.length), 'כל אחת בודקת מי מבקש'),
        kpi('עדכוני מבנה שהותקנו', n(S.migrations.length), last ? 'האחרון ' + ago(last.applied_at) : ''),
        kpi('בתהליך בנייה', n(building), R.failed ? 'אין כרגע נתונים על הריפו' : building ? 'הפירוט למטה' : R.github === false ? 'כל עדכוני המבנה מותקנים' : 'אין שינוי פתוח כרגע')),
      card('עכשיו', null, ul([
        check(B.google ? 'ok' : 'warn', 'כניסה עם Google', !B.google ? 'עוד לא הופעלה ב-Supabase' : 'פעילה' + (auth ? '. ' + plural(auth.signed_in_24h, 'כניסה אחת', 'כניסות') + ' לאתר ביממה האחרונה' : '')),
        check(conn && conn.waiting_on_lock > 0 ? 'warn' : conn ? 'ok' : 'na', 'חיבורים פתוחים לבסיס הנתונים', conn ? 'מתוך ' + n(conn.max) + ' אפשריים' : 'לא זמין', conn ? n(conn.total) : ''),
        check(e.last_1h >= 10 ? 'bad' : e.last_1h ? 'warn' : 'ok', 'תקלות בשעה האחרונה', 'ביממה האחרונה: ' + n(e.last_24h || 0), n(e.last_1h || 0)),
        check('ok', 'חשבונות', 'ההרשמה ' + ({ open: 'פתוחה', approval: 'באישור', invite: 'בהזמנה' }[S.settings.registration_mode] || S.settings.registration_mode) + '. ' + plural(S.settings.cohorts, 'מחזור אחד', 'מחזורים') + ', אזור הבסיס ' + (S.settings.areas_set ? 'הוגדר' : 'לא הוגדר'), n((byName.profiles || {}).rows || 0))
      ], 'checks two')),
      card('מה בנוי', null,
        table([h('th', null, 'תחום'), h('th', null, 'טבלאות'), thNum('שורות')], areas.map(function (a) {
          var ts = a.t.map(function (x) { return byName[x]; }).filter(Boolean);
          if (!ts.length) return null;
          return h('tr', null,
            h('td', null, h('b', { class: 'name' }, a.name), ts.every(function (t) { return t.rls; }) ? null : [' ', h('span', { class: 'chip bad' }, 'יש טבלה בלי נעילה')], h('div', { class: 'sm area-what' }, a.what)),
            h('td', null, ts.map(function (t, i) { return [i ? ' ' : null, h('code', { 'data-tip': (t.about || t.name) + '\n' + n(t.rows) + ' שורות, ' + bytes(t.size_bytes) }, t.name)]; })),
            num(n(ts.reduce(function (x, t) { return x + t.rows; }, 0))));
        })),
        dim('נקרא מבסיס הנתונים עצמו, כך שטבלה חדשה מופיעה כאן לבד. פעולות לפי מי שמורשה: ' + FN_GROUPS.map(function (g) { return g[0] + ' ' + api.filter(function (f) { return g[1].test(f.name); }).length; }).join(', ') + '.')),
      h('div', { class: 'grid g-2e' },
        card('בתהליך בנייה', null,
          R.failed ? dim('אין כרגע נתונים על הריפו. "לעדכן עכשיו" מנסה שוב.')
            : building || R.github === false ? [
              building ? ul(waiting.map(function (m) { return change(h('code', null, m.slice(15)), 'מחכה להתקנה'); })
                .concat(R.open.map(function (p) { return change(out(p.url, p.title), (p.draft ? 'טיוטה' : 'בבדיקה') + ', ' + ago(p.at)); }))) : null,
              // GitHub לא ענה: קישור לרשימה עצמה
              R.github === false ? dim(['GitHub לא ענה עכשיו. השינויים הפתוחים בקוד נמצאים ', h('a', { href: REPO_URL + '/pulls', target: '_blank', rel: 'noopener' }, 'ברשימה שם'), '.']) : null]
            : dim('אין כרגע שינוי פתוח. כל מה שנבנה כבר באתר החי.')),
        card('נבנה לאחרונה', null,
          R.merged.length ? ul(R.merged.map(function (p) { return change(out(p.url, p.title.replace(/\s*\(#\d+\)$/, '')), ago(p.at)); }))
            : R.built ? dim(['האתר החי נבנה ' + ago(R.built.at) + (R.built.commit ? ' מקומיט ' : ''),
              R.built.commit ? h('a', { href: REPO_URL + '/commit/' + R.built.commit, target: '_blank', rel: 'noopener', dir: 'ltr' }, h('code', null, R.built.commit.slice(0, 7))) : null,
              '. ', h('a', { href: REPO_URL + '/pulls?q=is%3Apr+is%3Amerged', target: '_blank', rel: 'noopener' }, 'כל השינויים שעלו'), '.'])
            : dim('אין נתונים מ-GitHub.')))
    ];
  }

  // ---------------------------------------------------------------- ציור וניווט
  function allowedTabs() { return state.admin ? ['overview', 'course', 'health', 'backend'] : ['course']; }
  // What held the focus holds it again after the screen is drawn anew: a switch that was pressed, a row that was opened
  function keep(draw) {
    var v = $('view'), a = document.activeElement, k = a && v.contains(a) ? a.getAttribute('data-k') : null;
    draw();
    if (k) Array.prototype.some.call(v.querySelectorAll('[data-k]'), function (x) { return x.getAttribute('data-k') === k && (x.focus({ preventScroll: true }), true); });
  }
  function render() {
    var view = $('view');
    view.classList.toggle('loading', state.loading && !!state.data);
    if (!state.data) {      // the new screens show their head at once, and this line until the numbers are here
      if (MNT && !view.firstChild) add(view, h('p', { class: 'app-load' }, 'טוען את הנתונים…'));
      return;
    }
    var data = state.data, health = state.admin ? evalHealth(data) : null;
    var badge = $('health-badge'), count = health ? health.issues.length : 0;
    if (badge) { badge.hidden = !count; badge.textContent = count; badge.setAttribute('aria-label', plural(count, 'דבר אחד דורש טיפול', 'דברים דורשים טיפול')); }
    var body = { overview: renderOverview, course: renderCourse, health: renderHealth, backend: renderBackend }[state.tab](data, health);
    var title = TITLES[state.tab], course = state.tab === 'course';
    if (course) {
      var cs = normCourses(data.structure), want = state.courseId || (data.stats && data.stats.course_id);
      var c = cs.filter(function (x) { return x.id === want; })[0] || cs[0];
      if (c) title = c.name + (c.add ? ': ' + c.add : '');
    }
    keep(function () {
      view.textContent = '';
      // in the new screens the marked word above says which screen this is, so only the name of the course is written again
      add(view, h(MNT ? 'h2' : 'h1', { class: 'page-title' + (MNT && !course ? ' sr' : '') }, title));
      add(view, body);
    });
    $('updated').textContent = 'עודכן ב-' + hm((data.dashboard || data.stats).generated_at);
  }
  function route() {
    var raw = rest().split('/')[0], ok = allowedTabs();
    var tab = ok.indexOf(raw) >= 0 ? raw : ok[0];
    var moved = tab !== state.tab;
    state.tab = tab;
    Array.prototype.forEach.call($('tabs').querySelectorAll('[data-tab]'), function (b) {
      b.hidden = ok.indexOf(b.dataset.tab) < 0;
      if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    var upd = MNT ? root.querySelector('.adm-upd') : null;
    if (upd) upd.hidden = tab === 'backend';      // that screen has a line of its own for this
    seeTab();
    render();
    liveSync();
    if (moved) window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------- טעינת נתונים
  function timed(promise) { var t0 = performance.now(); return promise.then(function (v) { return { v: v, ms: Math.round(performance.now() - t0) }; }); }
  function statsCall(scope) {
    if (DEMO) return Promise.resolve(state.demo.stats(scope));
    var args = scope === 'all' ? {} : { p_cohort: scope };
    if (scope === 'all' && state.courseId) args.p_course = state.courseId;
    return A.rpc('staff_course_stats', args);
  }
  // הטווח שנבחר כבר לא זמין (המחזור נמחק, או שהתפקיד השתנה): חוזרים לטווח הראשון שמותר
  function fallbackScope() {
    var mine = ((state.me && state.me.staff) || []).map(function (x) { return x.cohort_id; }).filter(function (id) { return id !== state.scope; });
    return state.admin ? 'all' : mine[0] || null;
  }
  function scopedStats() {
    return statsCall(state.scope).catch(function (err) {
      var next = fallbackScope();
      if (!next || next === state.scope || !(err && (err.code === '42501' || err.code === '22023'))) throw err;
      state.scope = next; lsSet(LS_SCOPE, next);
      return statsCall(next);
    });
  }
  function fetchAll() {
    var structure = state.structure ? Promise.resolve(state.structure) : DEMO ? Promise.resolve(state.demo.courses) : fetchStructure();
    if (!state.admin) {
      return Promise.all([scopedStats(), structure]).then(function (res) { return { stats: res[0], structure: res[1] }; });
    }
    var dash = DEMO ? Promise.resolve({ v: state.demo.dashboard, ms: state.demo.ping.rpc_ms }) : timed(A.rpc('admin_dashboard', { p_days: 30 }));
    var health = DEMO ? Promise.resolve(state.demo.health) : A.rpc('admin_health').catch(function () { return null; });
    var auth = DEMO ? Promise.resolve({ v: { ok: state.demo.ping.auth_ok }, ms: state.demo.ping.auth_ms })
      : timed(fetch(CFG.url + '/auth/v1/health', { headers: { apikey: CFG.key } }).then(function (r) { return { ok: r.ok }; }).catch(function () { return { ok: false }; }));
    // מצב הגיבוי (campus.admin_backup_status). null = אין תשובה, ואז הבדיקה מוצגת כ"לא זמין" ולא כתקלה.
    var backup = DEMO ? Promise.resolve(state.demo.backup) : A.rpc('admin_backup_status').catch(function () { return null; });
    return Promise.all([dash, health, auth, statsCall('all'), state.scope === 'all' ? null : scopedStats(), structure, backup]).then(function (res) {
      return { dashboard: res[0].v, health: res[1], backup: res[6] || null, ping: { rpc_ms: res[0].ms, auth_ms: res[2].ms, auth_ok: res[2].v.ok }, all: res[3], stats: state.scope === 'all' ? res[3] : res[4], structure: res[5] };
    });
  }
  // quiet: a refresh that nobody pressed. What is on the screen stays as it is until the new numbers are here
  function load(quiet) {
    if (!quiet) { state.loading = true; render(); }
    return fetchAll().then(function (data) {
      state.structure = data.structure;
      return (DEMO ? Promise.resolve() : fetchChecks(data.stats.course_id)).then(function () {
        state.data = data; state.loading = false;
        $('gate').hidden = true; $('app').hidden = false;
        render();
      });
    }).catch(function (err) {
      state.loading = false;
      showError(err);
    });
  }
  function setScope(id) {
    if (id === state.scope) return;
    state.scope = id; lsSet(LS_SCOPE, id);
    if (id !== 'all') lsSet(LS_STAFF_COHORT, id);      // מערכת המפקדים תיפתח על אותו מחזור
    if (id === 'all' && state.data && state.data.all) { state.data.stats = state.data.all; return render(); }
    state.loading = true; render();
    scopedStats().then(function (st) { state.data.stats = st; state.loading = false; render(); })
      .catch(function (err) { state.loading = false; showError(err); });
  }
  // the line that stood here until it was known who is asking
  function waited() { var w = $('adm-wait'); if (w) w.remove(); }
  function gate(title, text, actions, fine) {
    waited();
    $('app').hidden = true; $('gate').hidden = false;
    $('gate-title').textContent = title; $('gate-text').textContent = text;
    var a = $('gate-actions'); a.textContent = ''; add(a, actions);
    $('gate-fine').textContent = fine || '';
  }
  function btn(label, cls, fn) { return h('button', { class: cls, type: 'button', on: { click: fn } }, label); }
  function retryBtn() { return btn('ניסיון נוסף', 'btn', function () { location.reload(); }); }
  function otherAccount() { return btn('כניסה עם חשבון אחר', 'btn ghost', function () { A.signIn({ other: true }).catch(signInFailed); }); }
  function signInFailed(e) { $('gate-fine').textContent = (e && e.text) || (A && A.explain(e)) || 'ההתחברות נכשלה.'; }
  function showError(err) {
    var code = err && err.code, msg = (err && err.message) || String(err);
    if (code === '42501' || /admin only|staff only|not allowed|permission denied/i.test(msg))
      return gate('אין הרשאה', 'החשבון ' + ((state.me && state.me.email) || '') + ' לא מוגדר כמנהל או כסגל של הקורס. ההרשאות נקבעות במערכת המפקדים.', [otherAccount(), h('a', { class: 'btn ghost', href: SITE + 'account/index.html' }, 'לחשבון שלי')]);
    if (code === 'PGRST106' || /schema must be one of/i.test(msg))
      return gate('נדרשת הגדרה', 'הסכמה campus עוד לא נחשפה ל-API של Supabase. צריך להוסיף אותה תחת Project Settings ← Data API ← Exposed schemas.', retryBtn(), msg);
    if (code === 'PGRST202' || /could not find the function/i.test(msg))
      return gate('נדרש עדכון', 'הפונקציות של לוח הבקרה עוד לא הותקנו בבסיס הנתונים. הן מותקנות אוטומטית כשהשינוי ממוזג.', retryBtn(), msg);
    if (state.data) { render(); $('updated').textContent = 'הרענון נכשל: ' + ((err && err.text) || msg); return; }
    gate('אין חיבור', 'לא הצלחנו לקבל נתונים מהבאקאנד. ייתכן שאין רשת, או שהפרויקט ב-Supabase מושהה.', retryBtn(), msg);
  }

  // ---------------------------------------------------------------- אתחול
  // m: מה ש-campus.me() החזיר (או נתוני ההדגמה). קובע מה מותר לראות ומאיזה טווח להתחיל.
  function enter(m) {
    state.me = m; state.admin = !!m.is_admin;
    if (MNT) { head(); $('app').hidden = false; waited(); }
    var toMedia = $('to-media'); if (toMedia) toMedia.hidden = !state.admin || DEMO;     // מסך ההעלאה של תוצרי הפרקים: למנהלים בלבד
    var mine = (m.staff || []).map(function (x) { return x.cohort_id; });
    var saved = lsGet(LS_SCOPE), fromStaff = lsGet(LS_STAFF_COHORT);
    if (state.admin) state.scope = saved || 'all';
    else state.scope = mine.indexOf(saved) >= 0 ? saved : mine.indexOf(fromStaff) >= 0 ? fromStaff : mine[0];
    var p = m.profile || {};
    /* the account button at the end of the bar (campus/auth.js) shows who is signed in, their areas and the way out */
    if (!(A && A.menu) && $('who')) $('who').textContent = String(p.full_name || p.display_name || m.email || '').trim();
    $('refresh').addEventListener('click', function () { if (state.tab === 'backend') loadBackend(true); else load(); });
    state.entered = true;
    if (!wired) {          /* once, also when the new screens mount the dashboard again: it only answers while it is on the screen */
      wired = true;
      window.addEventListener('hashchange', function () { if (here()) route(); else liveSync(); });
      document.addEventListener('visibilitychange', liveSync);
      setInterval(function () { if (!document.hidden && state.data && here()) load(true); }, REFRESH_MS);
    }
    route();
    return load(!!state.data);
  }
  function start() {
    if (DEMO) {
      state.demo = window.CAMPUS_DEMO(QS.get('demo'));
      $('demo-banner').hidden = false;
      $('app').hidden = false;
      enter(state.demo.me);
      if ($('who')) $('who').textContent = 'מצב הדגמה, ' + ({ admin: 'מנהל', lead: 'סגל בכיר', commander: 'מפקד אישי' })[state.demo.role];
      return;
    }
    if ($('signout')) {
      $('signout').hidden = !!(A && A.menu);
      $('signout').addEventListener('click', function () { A.signOut(); });
    }
    A.me().then(function (m) {
      if (!m) {
        var fine = location.protocol === 'file:' ? 'התחברות עם Google עובדת רק כשהדף מוגש מכתובת אינטרנט, לא מקובץ מקומי.' : 'זו אותה כניסה של האתר ושל מערכת המפקדים. ההרשאה נבדקת בשרת: מי שאינו מנהל או סגל לא מקבל שום נתון.';
        return gate('לוח בקרה', 'הכניסה למנהלים ולסגל הקורס בלבד.', [
          btn('כניסה עם Google', 'btn', function () { A.signIn().catch(signInFailed); })], fine);
      }
      state.me = m;
      if (m.profile && m.profile.status === 'blocked') return gate('הגישה נחסמה', 'הגישה של החשבון ' + m.email + ' נחסמה. לשאלות אפשר לפנות למנהלי הקורס.', [otherAccount()]);
      if (!m.is_admin && !(m.staff || []).length) return showError({ code: '42501', message: 'staff only' });
      return enter(m);
    }).catch(showError);
  }
  // ---------------------------------------------------------------- בתוך המסכים החדשים
  // The frame of the page (its name, the row of screens, the time of the data, the gate) drawn inside el; the top bar, the account
  // and the way out are the new screens' own. A second mount (back from another screen) shows the data it has and refreshes.
  var TABS = [['overview', 'סקירה'], ['course', 'קורס'], ['health', 'תקינות'], ['backend', 'מבנה']];
  function frame() {
    root.textContent = '';
    add(root, [
      h('p', { class: 'app-load', id: 'adm-wait' }, 'טוען את לוח הבקרה…'),
      h('div', { class: 'gate', id: 'gate', hidden: true }, h('div', { class: 'gate-card' },
        h('p', { class: 'gate-kicker' }, 'ניהול אפולו'), h('h1', { id: 'gate-title' }, 'לוח בקרה'), h('p', { id: 'gate-text' }),
        h('div', { class: 'gate-actions', id: 'gate-actions' }), h('p', { class: 'gate-fine', id: 'gate-fine' }))),
      h('div', { id: 'adm-app', hidden: true },
        h('div', { id: 'adm-top' }),
        h('div', { class: 'demo-banner', id: 'demo-banner', hidden: true }, h('b', null, 'נתוני הדגמה.'), ' המספרים והשמות כאן מומצאים, כדי להראות איך הלוח נראה. הנתונים האמיתיים מוצגים אחרי כניסה עם Google.'),
        h('div', { id: 'view' }))
    ]);
  }
  // The name of the place and its row of screens, as soon as it is known who is asking. An admin has the dashboard. The staff of a
  // course come for one screen, the statistics of their own trainees, so it stands in the row of the commanders' system they came
  // from (campus/staff.js leaves it in STAFF_CFG.tabs), and whoever comes straight here gets the way there
  function head() {
    var top = $('adm-top'), mine = state.admin ? null : (window.STAFF_CFG || {}).tabs;
    var upd = h('span', { class: 'adm-upd' }, h('span', { class: 'updated', id: 'updated' }), h('button', { class: 'link-btn', type: 'button', id: 'refresh' }, 'לרענן'));
    function named(t) { return h('div', { class: 'adm-head' + (state.admin ? '' : ' long') }, h('h1', null, t), upd); }
    top.textContent = '';
    if (state.admin) add(top, [named('לוח בקרה'),
      h('nav', { class: 'tb-group', id: 'tabs', 'aria-label': 'מסכי לוח הבקרה' },
        TABS.map(function (t) {
          return h('a', { class: 'tb-btn', href: L(t[0]), 'data-tab': t[0] }, t[1], t[0] === 'health' ? [' ', h('span', { class: 'badge', id: 'health-badge', hidden: true })] : null);
        }),
        h('a', { class: 'tb-link', id: 'to-staff', href: MNT.staff ? MNT.staff.replace(/\/$/, '') : STAFF }, 'מערכת המפקדים'),
        h('a', { class: 'tb-link', id: 'to-media', href: SITE + 'admin/media.html', hidden: true }, 'תוצרי הפרקים'))]);
    else if (mine && mine.length) add(top, [named('מערכת המפקדים'),
      h('nav', { class: 'tb-group', id: 'tabs', 'aria-label': 'אזורי המערכת' },
        mine.map(function (x) { return h('a', { class: 'tb-link', href: x.href }, x.label, x.n ? [' ', h('span', { class: 'badge', 'aria-label': x.n === 1 ? 'פנייה אחת מחכה לטיפול' : x.n + ' פניות מחכות לטיפול' }, x.n)] : null); }),
        h('a', { class: 'tb-btn end', href: L('course'), 'data-tab': 'course' }, 'סטטיסטיקת הקורס'))]);
    else add(top, [h('a', { class: 'back', href: staffAt('today') }, chev(true), 'למערכת המפקדים'), named('סטטיסטיקת הקורס'), h('nav', { id: 'tabs', hidden: true })]);
  }
  // on a phone the row of screens is longer than the glass: the marked one is brought into sight
  function seeTab() {
    var t = $('tabs'), c = MNT && t ? t.querySelector('[aria-current]') : null;
    if (c && t.clientWidth) t.scrollLeft += Math.min(0, c.getBoundingClientRect().left - t.getBoundingClientRect().left - 24);
  }
  function mount(el) {
    root = el;
    A = window.CampusAuth || null;
    DEMO = QS.has('demo') || !A || !A.ref;
    if (!tip) { tip = h('div', { class: 'tip adm-tip', role: 'tooltip', hidden: true }); document.body.appendChild(tip); }
    frame();
    state.tab = null;
    if (state.entered) { if (DEMO) $('demo-banner').hidden = false; return enter(state.me); }
    start();
  }
  if (MNT) window.AdminDash = { mount: mount }; else start();
})();
