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
  var PRACTICE_NOTE = 'אלה תוצאות של מבחני תרגול, לא ציונים רשמיים: החניכים עונים במכשיר שלהם, בלי השגחה ובלי בדיקה בשרת.';
  // when some exams of the course are checked on the server (docs/practice-exams.md), their rows come with checked: 'server'
  function practiceNote(M) {
    var all = [].concat.apply([], Object.keys(M.byExam || {}).map(function (k) { return M.byExam[k]; }));
    var srv = all.filter(function (r) { return r.checked === 'server'; }).length;
    if (!srv) return PRACTICE_NOTE;
    if (srv === all.length) return 'אלה תוצאות של מבחני תרגול, לא ציונים רשמיים. הן חושבו בשרת מהתשובות שנשלחו, אבל החניכים עונים במכשיר שלהם, בלי השגחה.';
    return 'אלה תוצאות של מבחני תרגול, לא ציונים רשמיים. חלקן חושבו בשרת מהתשובות שנשלחו, והשאר נשמרו מהמכשיר בלי בדיקה. בכל מקרה החניכים עונים בלי השגחה.';
  }
  var C = { s1: 'var(--s1)', s2: 'var(--s2)', s3: 'var(--s3)', s4: 'var(--s4)', err: 'var(--err)' };   // CSS variables, so charts follow light / dark mode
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
    me: null, admin: false, scope: 'all', courseId: null, openErr: null, moreInsights: false,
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
  function dShort(iso) { var p = String(iso).slice(0, 10).split('-'); return +p[2] + '/' + +p[1]; }
  function parts(iso, opt) {
    var o = {};
    new Intl.DateTimeFormat('en-GB', Object.assign({ timeZone: TZ, hour12: false }, opt)).formatToParts(new Date(iso)).forEach(function (x) { o[x.type] = x.value; });
    return o;
  }
  function dTime(iso) {
    if (!iso) return '–';
    var o = parts(iso, { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
    return ltr(o.day + '/' + o.month + ' ' + o.hour + ':' + o.minute);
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
  var ICON = { ok: '✓', good: '✓', warn: '!', bad: '✕', info: 'i', na: '–' };
  var AUDIT = {
    signup_pending: 'נפתח חשבון חדש', password_reset: 'אופסה סיסמה', invite_created: 'נוספה הזמנה', invite_updated: 'עודכנה הזמנה', role_raised_by_invite: 'הזמנה העלתה תפקיד', invite_deleted: 'נמחקה הזמנה', invite_accepted: 'מוזמן נכנס למערכת', profile_access_changed: 'שונתה הרשאה',
    registered: 'נרשם לקמפוס', enrollment_requested: 'ביקש להצטרף לקורס', enrollment_withdrawn: 'ביטל בקשת הצטרפות', enrollment_approved: 'בקשת הצטרפות אושרה', enrollment_rejected: 'בקשת הצטרפות נדחתה',
    enrollment_removed: 'חניך הוסר מהמחזור', enrollment_restored: 'חניך הוחזר למחזור', enrollment_edited: 'פרטי חניך עודכנו', commander_assigned: 'הוצמד מפקד אישי',
    staff_set: 'נוסף איש סגל', staff_removed: 'הוסר איש סגל', attendance_marked: 'סומנה נוכחות', note_added: 'נוספה הערה על חניך', note_edited: 'נערכה הערה על חניך', note_archived: 'הערה הועברה לארכיון', note_restored: 'הערה הוחזרה מהארכיון',
    cohort_saved: 'הגדרות מחזור עודכנו', area_set: 'הוגדר אזור הבסיס', area_cleared: 'נמחק אזור הבסיס', setting_changed: 'שונתה הגדרה', trainee_state_viewed: 'נצפתה התקדמות של חניך', location_consent: 'עודכנה הסכמה לבדיקת מיקום'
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
  function niceMax(v) {
    if (v <= 4) return 4;
    var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 4 ? 4 : m <= 5 ? 5 : m <= 8 ? 8 : 10) * p;
  }
  // הגרף היחיד בלוח: עמודות לאורך זמן, סדרה אחת. data: [{date, v, tip}]
  function barChart(data, opt) {
    var W = opt.width || 720, H = opt.height || 180, L = 36, R = 8, T = 10, B = 22, ih = H - T - B, iw = W - L - R;
    var max = niceMax(Math.max.apply(null, data.map(function (d) { return d.v; }).concat([1])));
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': opt.label });
    function y(v) { return T + ih - ih * v / max; }
    [0, max / 2, max].forEach(function (v, i) {
      svg.appendChild(s('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), class: i ? 'grid-l' : 'axis-l' }));
      svg.appendChild(s('text', { x: L - 6, y: y(v) + 4, 'text-anchor': 'end' }, n(Math.round(v))));
    });
    var slot = iw / data.length, bw = Math.max(2, Math.min(22, slot - 2)), every = Math.max(1, Math.ceil(data.length / 8));
    data.forEach(function (d, i) {
      var x = L + slot * i + (slot - bw) / 2, top = y(d.v), base = y(0), r = Math.min(4, bw / 2, base - top);
      var g = s('g', { 'data-tip': d.tip });
      g.appendChild(s('rect', { class: 'hit', x: L + slot * i, y: T, width: slot, height: ih }));
      if (d.v > 0) g.appendChild(s('path', { class: 'bar', style: 'fill:' + opt.color, d: 'M' + x + ',' + base + 'V' + (top + r) + 'q0,-' + r + ' ' + r + ',-' + r + 'h' + (bw - 2 * r) + 'q' + r + ',0 ' + r + ',' + r + 'V' + base + 'Z' }));
      svg.appendChild(g);
      if ((data.length - 1 - i) % every === 0) svg.appendChild(s('text', { x: L + slot * (i + 0.5), y: H - 6, 'text-anchor': 'middle' }, dShort(d.date)));
    });
    return h('div', { class: 'chart' }, svg);
  }
  function card(title, sub) {
    var c = h('section', { class: 'card' }, title ? h('h3', null, title) : null, sub ? h('p', { class: 'sub' }, sub) : null);
    for (var i = 2; i < arguments.length; i++) add(c, arguments[i]);
    return c;
  }
  function empty(text) { return h('div', { class: 'empty' }, text); }
  function note(text) { return h('span', { class: 'delta' }, text); }
  function kpi(label, value, unit, foot, hero) {
    return h('div', { class: 'card kpi' + (hero ? ' hero' : '') },
      h('span', { class: 'lbl' }, label),
      h('span', { class: 'val' }, value, unit ? h('small', null, unit) : null),
      foot || note(' '));
  }
  function delta(cur, prev, points) {
    if (prev === null || prev === undefined || cur === null || cur === undefined || (!prev && !cur)) return note('אין עדיין השוואה');
    var diff = points ? (cur - prev) * 100 : prev ? (cur - prev) / prev * 100 : 100;
    var up = diff > 0.5, down = diff < -0.5;
    var txt = (up ? '▲ ' : '▼ ') + Math.abs(diff).toFixed(0) + (points ? ' נק׳' : '%');
    return h('span', { class: 'delta' + (up ? ' up' : down ? ' down' : '') }, h('b', null, up || down ? txt : 'ללא שינוי'), ' מול השבוע הקודם');
  }
  function miniBar(share, color) { return h('span', { class: 'mini-bar' }, h('i', { style: 'width:' + Math.max(0, Math.min(100, share * 100)) + '%' + (color ? ';background:' + color : '') })); }
  // תובנה: כותרת, שורת הסבר (טקסט או רשימת צמתים), ואם יש לאן להמשיך, קישור למסך שבו מטפלים בזה
  function insightRow(i) {
    return h('div', { class: 'ins ' + i.tone }, h('span', { class: 'ic', 'aria-hidden': 'true' }, ICON[i.tone]),
      h('div', null, h('b', null, i.title), h('span', null, i.text, i.href ? [' ', h('a', { href: i.href }, i.link || 'לפתיחה')] : null)));
  }
  function table(head, rows) { return h('div', { class: 'tbl-wrap' }, h('table', null, head ? h('thead', null, h('tr', null, head)) : null, h('tbody', null, rows))); }
  function num(text, tipText) { return h('td', { class: 'num', 'data-tip': tipText || null }, text); }
  function thNum(text) { return h('th', { class: 'num' }, text); }
  function clickable(fn) {
    return { class: 'clickable', tabindex: '0', on: { click: fn, keydown: function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fn(); } } } };
  }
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
  // התובנות של מסך הסקירה (מנהל). M: המודל של כל הלומדים.
  function buildInsights(data, M) {
    var t = data.dashboard.totals, out = [];
    function push(tone, title, text, href, link) { out.push({ tone: tone, title: title, text: text, href: DEMO ? null : href, link: link }); }
    if (t.pending) push('warn', plural(t.pending, 'משתמש אחד ממתין', 'משתמשים ממתינים') + ' לאישור', 'הם נרשמו לקמפוס ומחכים לאישור של מנהל.', staffAt('users'), 'למסך המשתמשים');
    if (t.requests) push('warn', plural(t.requests, 'בקשת הצטרפות אחת ממתינה', 'בקשות הצטרפות ממתינות') + ' להחלטה', 'חניכים שביקשו להצטרף לקורס ועוד לא קיבלו תשובה.', staffAt('requests'), 'למסך הבקשות');
    if (!t.synced_users) {
      push('info', 'עדיין אין פעילות למידה', 'ברגע שלומדים ייכנסו עם Google וילמדו בקורס, יופיעו כאן מגמות ותובנות.');
      return out;
    }
    if (t.active_prev_7d >= 3) {
      var ch = (t.active_7d - t.active_prev_7d) / t.active_prev_7d;
      if (ch <= -0.2) push('warn', 'פחות לומדים פעילים השבוע', n(t.active_7d) + ' לומדים פעילים, לעומת ' + n(t.active_prev_7d) + ' בשבוע הקודם.');
      else if (ch >= 0.2) push('good', 'יותר לומדים פעילים השבוע', n(t.active_7d) + ' לומדים פעילים, לעומת ' + n(t.active_prev_7d) + ' בשבוע הקודם.');
    }
    var dorm = dormantOf(data.all);
    if (dorm.length) {
      var names = [];
      dorm.slice(0, 3).forEach(function (p, i) { if (i) names.push(', '); names.push(personLink(p)); });
      push(dorm.length >= t.trainees * 0.25 ? 'warn' : 'info', plural(dorm.length, 'חניך אחד לא למד', 'חניכים לא למדו') + ' יותר משבוע',
        names.concat([dorm.length > 3 ? ' ועוד ' + (dorm.length - 3) + '.' : '.']), staffAt('trainees'), 'לרשימת החניכים');
    }
    if (M.course) {
      var weak = M.course.parts.map(function (p) { return { p: p, st: M.partStats(p) }; }).filter(function (x) { return x.st.takers >= 3; }).sort(function (a, b) { return a.st.avg - b.st.avg; })[0];
      if (weak && weak.st.avg < PASS + 0.05) push(weak.st.avg < PASS ? 'warn' : 'info', 'תוצאות התרגול ב' + weak.p.label + (weak.st.avg < PASS ? ' מתחת לרף המעבר' : ' קרובות לרף המעבר'),
        'תוצאה ממוצעת ' + grade(weak.st.avg) + ' אצל ' + n(weak.st.takers) + ' חניכים שניסו. עוברים מ-' + grade(PASS) + '. לתרגול בלבד, לא ציון רשמי.', L('course'), 'למסך הקורס');
    }
    var hard = (data.all.hard_items || []).filter(function (i) { return i.score < 0.5 && i.learners >= 5; });
    if (hard.length) push('warn', hard.length === 1 ? 'שאלה אחת שרוב הלומדים טועים בה' : n(hard.length) + ' שאלות שרוב הלומדים טועים בהן',
      'בניסיון הראשון. כדאי לבדוק את ' + (hard.length === 1 ? 'הניסוח שלה.' : 'הניסוח שלהן.'), L('course'), 'לרשימה במסך הקורס');
    if (t.active_prev_7d >= 3) {
      var ret = t.retained_7d / t.active_prev_7d;
      push(ret >= 0.8 ? 'good' : ret < 0.6 ? 'warn' : 'info', pct(ret) + ' מהלומדים של השבוע שעבר חזרו גם השבוע', n(t.retained_7d) + ' מתוך ' + n(t.active_prev_7d) + '. ' + (ret < 0.6 ? 'שווה לבדוק מה עצר את האחרים.' : 'זה המדד הכי חשוב להרגל למידה.'));
    }
    if (t.active_7d >= 3) {
      var per = t.minutes_7d / t.active_7d, st = studyTime(per);
      push('info', 'לומד פעיל למד השבוע ' + st[0] + ' ' + st[1] + ' בממוצע', 'סך הכול ' + studyTime(t.minutes_7d).join(' ') + ' של לימוד אצל ' + n(t.active_7d) + ' לומדים.');
    }
    var idle = t.learners - t.synced_users;
    if (idle > 0) push('info', plural(idle, 'לומד רשום אחד עוד לא התחיל', 'לומדים רשומים עוד לא התחילו') + ' ללמוד', 'יש להם חשבון בקמפוס, אבל עוד לא נשמרה מהם התקדמות בקורס.');
    if (t.unregistered >= 2) push('info', n(t.unregistered) + ' פתחו חשבון ועוד לא נכנסו לקמפוס', 'הכניסה הראשונה שלהם נקטעה באמצע. כשההרשמה פתוחה, הכניסה הבאה תשלים אותה.');
    var order = { bad: 0, warn: 1, good: 2, info: 3 };
    return out.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return order[a.x.tone] - order[b.x.tone] || a.i - b.i; }).map(function (o) { return o.x; });
  }

  // ---------------------------------------------------------------- מסך: סקירה (מנהל)
  function statusBar(health) {
    var bad = health.issues.filter(function (i) { return i.tone === 'bad'; });
    var txt = {
      ok: ['הכול תקין', 'הבאקאנד עונה, אין תקלות חריגות והנתונים עקביים.'],
      warn: ['דורש תשומת לב', health.issues.map(function (i) { return i.title; }).join(' · ')],
      bad: ['יש תקלה', bad.map(function (i) { return i.title; }).join(' · ')]
    }[health.level];
    return h('div', { class: 'status ' + health.level }, h('span', { class: 'dot', 'aria-hidden': 'true' }, ICON[health.level]),
      h('div', null, h('b', null, 'מצב המערכת: ' + txt[0]), h('span', null, txt[1])),
      state.tab !== 'health' ? h('a', { class: 'btn ghost sm', href: L('health') }, 'לפרטים') : null);
  }
  function renderOverview(data, health) {
    var d = data.dashboard, t = d.totals, M = buildModel(data.all, data.structure);
    var ins = buildInsights(data, M);
    var shown = state.moreInsights ? ins : ins.slice(0, 3);
    var st = studyTime(t.minutes_7d);
    var hasActivity = d.daily.some(function (r) { return r.active_users; });
    return [
      statusBar(health),
      h('div', { class: 'grid g-kpi' },
        kpi('פעילים היום', n(t.active_today), 'מתוך ' + n(t.learners) + ' לומדים', null, true),
        kpi('פעילים השבוע', n(t.active_7d), null, delta(t.active_7d, t.active_prev_7d)),
        kpi('זמן לימוד השבוע', st[0], st[1], delta(t.minutes_7d, t.minutes_prev_7d)),
        kpi('ממוצע במבחני התרגול', grade(M.overall.avg), null, note(M.overall.count ? plural(M.overall.count, 'לומד אחד ניסה', 'לומדים ניסו') + ' · לא ציון רשמי' : 'עוד לא ניסו'))),
      h('div', { class: 'grid g-2' },
        card('לומדים פעילים בכל יום', '30 הימים האחרונים. פעיל הוא לומד מחובר שנרשם לו זמן לימוד באותו יום.',
          hasActivity ? barChart(d.daily.map(function (r) { return { date: r.date, v: r.active_users, tip: n(r.active_users) + ' לומדים פעילים\n' + dShort(r.date) + ' · ' + studyTime(r.minutes).join(' ') + ' של לימוד' }; }), { color: C.s1, label: 'לומדים פעילים בכל יום', height: 300 }) : empty('עדיין אין פעילות להציג.')),
        card('תובנות', 'מה שבולט בנתונים כרגע.',
          h('div', { class: 'insights' }, shown.length ? shown.map(insightRow) : empty('אין כרגע שום דבר חריג.')),
          ins.length > 3 ? h('button', { class: 'more', type: 'button', on: { click: function () { state.moreInsights = !state.moreInsights; render(); } } }, state.moreInsights ? 'פחות' : 'עוד ' + (ins.length - 3) + ' תובנות') : null))
    ];
  }

  // ---------------------------------------------------------------- מסך: קורס (לפי הרשאה)
  // כרטיס תוצאה לחלק אחד
  function partTile(part, value, foot) {
    return h('div', { class: 'card part' },
      h('span', { class: 'lbl' }, part.label), h('span', { class: 'pname' }, part.name || ' '),
      h('span', { class: 'val' }, grade(value)),
      h('div', { class: 'meter' + (value !== null && value < PASS ? ' warn' : '') }, h('i', { style: 'width:' + (value === null ? 0 : Math.round(value * 100)) + '%' })),
      note(foot));
  }
  function hardItemsCard(stats, M) {
    // מוצגות רק שאלות שפחות מ-60% הצליחו בהן בניסיון הראשון, עד חמש. שאלה שכמעט כולם מצליחים בה אינה סיבה לבדיקה.
    var all = stats.hard_items || [], items = all.filter(function (i) { return i.score < 0.6; }).slice(0, 5), bank = state.checks[stats.course_id] || {};
    var chById = {};
    if (M.course) M.course.parts.forEach(function (p) { p.chapters.forEach(function (ch) { chById[ch.id] = ch; }); });
    return card('שאלות שכדאי לבדוק', 'שאלות הבדיקה שבתוך הפרקים שהכי הרבה לומדים טעו בהן בניסיון הראשון. הצלחה נמוכה מאוד מעידה לרוב על ניסוח לא ברור, לא על חומר קשה.',
      items.length ? table(
        [h('th', null, 'שאלה'), h('th', null, 'הצליחו בניסיון ראשון'), thNum('ענו')],
        items.map(function (i) {
          var q = (bank[i.chapter_id] || {})[i.item_id], ch = chById[i.chapter_id];
          var where = (ch ? 'פרק ' + ch.n : i.chapter_id) + (q && q.t ? ' · ' + q.t : '');
          var href = q && ch && ch.slug && !DEMO && !MNT ? SITE + stats.course_id + '/' + ch.slug + '/index.html' + (q.a ? '#' + q.a : '') : null;
          return h('tr', null,
            h('td', { class: 'q-cell' }, q ? h('span', { class: 'q-text', dir: 'auto' }, q.p) : h('code', null, i.item_id),
              h('div', { class: 'sm' }, href ? h('a', { href: href, target: '_blank', rel: 'noopener' }, where) : where)),
            h('td', { style: 'white-space:nowrap' }, miniBar(i.score, i.score < 0.5 ? C.s2 : null), pct(i.score)),
            num(n(i.learners)));
        })) : empty(all.length ? 'אין כרגע שאלה שרוב הלומדים טועים בה בניסיון הראשון.' : 'אין עדיין שאלות שלפחות 3 לומדים ענו עליהן.'));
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
  function renderCourse(data) {
    var stats = data.stats, M = buildModel(stats, data.structure), c = M.course;
    var opts = scopeOptions(data);
    var head = [
      opts.length > 1 ? h('div', { class: 'seg scope', role: 'group', 'aria-label': 'אילו לומדים להציג' }, opts.map(function (o) {
        return h('button', { type: 'button', 'aria-pressed': String(o.id === state.scope), on: { click: function () { setScope(o.id); } } }, o.label);
      })) : null,
      h('p', { class: 'scope-line' }, scopeLine(stats), stats.cohort ? [' ', h('a', { href: DEMO ? null : staffAt('trainees'), on: { click: function () { lsSet(LS_STAFF_COHORT, stats.cohort.id); } } }, 'לפרטים על כל חניך: מערכת המפקדים')] : null)
    ];
    if (!c) {
      // מבנה הקורס לא נטען (הדף לא מוגש לצד תיקיית courses). מציגים את המבחנים לפי המזהה שלהם.
      var ids = Object.keys(M.byExam).sort();
      return head.concat([
        card('תוצאה ממוצעת בכל מבחן תרגול', 'קובצי הקורס לא נטענו, לכן מבחני התרגול מוצגים לפי המזהה שלהם ולא לפי חלקי הקורס. ' + practiceNote(M),
          ids.length ? table([h('th', null, 'מבחן תרגול'), thNum('ניסו'), thNum('עברו'), thNum('תוצאה ממוצעת')], ids.map(function (id) {
            var rows = M.byExam[id];
            return h('tr', null, h('td', null, h('code', null, id)), num(n(rows.length)), num(pct(rows.filter(function (r) { return r.passed; }).length / rows.length)), num(grade(mean(rows.map(function (r) { return r.best; })))));
          })) : empty('עוד אין תוצאות של מבחני תרגול.')),
        h('div', { class: 'grid', style: 'margin-top:16px' }, hardItemsCard(stats, M))
      ]);
    }
    var derived = c.parts.some(function (p) { return !p.examId; });
    var rows = [];
    c.parts.forEach(function (p) {
      rows.push(h('tr', { class: 'group' }, h('td', { colspan: '4' }, p.label + (p.name ? ' · ' + p.name : ''))));
      p.chapters.forEach(function (ch) {
        var st = M.chapterStats(ch);
        rows.push(h('tr', null,
          h('td', { class: 'ch-title' }, h('span', { class: 'ch-n' }, ch.n), ch.title),
          num(n(st.started)),
          num(st.takers ? n(st.passed) : '–', st.takers ? n(st.passed) + ' עברו מתוך ' + n(st.takers) + ' שניסו' : 'עוד לא ניסו'),
          num(grade(st.avg))));
      });
    });
    return head.concat([
      M.courses.length > 1 && !stats.cohort ? h('div', { class: 'seg', role: 'group', 'aria-label': 'קורס', style: 'width:max-content;margin-bottom:16px' }, M.courses.map(function (x) {
        return h('button', { type: 'button', 'aria-pressed': String(x.id === c.id), on: { click: function () { state.courseId = x.id; load(); } } }, x.name);
      })) : null,
      h('h2', { class: 'sec' }, c.parts.some(function (p) { return p.examId; }) ? 'תוצאה ממוצעת במבחן התרגול של כל חלק' : 'תוצאה ממוצעת בתרגול, בכל חלק של הקורס'),
      h('div', { class: 'grid g-parts' }, c.parts.map(function (p) {
        var st = M.partStats(p);
        var foot = !st.takers ? 'עוד לא ניסו' : p.examId ? n(st.takers) + ' ניסו · ' + pct(st.passed / st.takers) + ' עברו' : plural(st.takers, 'חניך אחד', 'חניכים') + ' · לפי מבחני התרגול של הפרקים';
        return partTile(p, st.avg, foot);
      })),
      h('p', { class: 'foot-note' }, practiceNote(M) + ' התוצאות בין 0 ל-100, עוברים מ-' + grade(PASS) + ', ולכל חניך נספרת התוצאה הטובה ביותר שלו.' +
        (derived ? ' לחלק שעוד אין לו מבחן תרגול משלו מוצג ממוצע מבחני התרגול של הפרקים שלו.' : '')),
      h('div', { class: 'grid' }, card('התקדמות לפי פרק', 'כמה חניכים התחילו כל פרק, כמה עברו את מבחן התרגול של הפרק, ומה התוצאה הממוצעת בו.',
        table([h('th', null, 'פרק'), thNum('התחילו'), thNum('עברו את מבחן התרגול'), thNum('תוצאה ממוצעת')], rows))),
      h('div', { class: 'grid' }, hardItemsCard(stats, M))
    ]);
  }

  // ---------------------------------------------------------------- מסך: תקינות (מנהל)
  function check(level, title, text, value) {
    return h('div', { class: 'chk ' + level }, h('span', { class: 'ic', 'aria-hidden': 'true' }, ICON[level]), h('div', null, h('b', null, title), text ? h('span', null, text) : null), h('span', { class: 'cv' }, value === undefined ? '' : value));
  }
  function renderHealth(data, health) {
    var H = data.health, P = data.ping || {}, t = data.dashboard.totals;
    if (!H) return [statusBar(health)];
    var e = H.errors, db = H.database, conn = H.connections, ref = CFG.ref || (A && A.ref);
    var cons = consistencyIssues(H.checks || {});
    var B = data.backup, bi = backupIssues(B).filter(function (i) { return !/מחוץ/.test(i[1]); })[0];
    var offStale = B && B.offsite_last_at && Date.now() - new Date(B.offsite_last_at).getTime() > OFFSITE_STALE;
    var share = db ? db.size_bytes / DB_LIMIT : 0;
    var checks = [
      check(P.rpc_ms === undefined ? 'na' : P.rpc_ms > 3000 ? 'warn' : 'ok', 'בסיס הנתונים עונה', 'זמן התשובה לבקשה של הלוח הזה', P.rpc_ms === undefined ? '–' : ltr(n(P.rpc_ms) + ' ms')),
      check(P.auth_ok === undefined ? 'na' : P.auth_ok ? 'ok' : 'bad', 'שירות ההתחברות', P.auth_ok === false ? 'לא עונה. לומדים לא יוכלו להיכנס.' : H.auth ? n(H.auth.signed_in_24h) + ' כניסות ביממה האחרונה · אחרונה ' + ago(H.auth.last_sign_in) : 'עונה', P.auth_ms === undefined ? '' : ltr(n(P.auth_ms) + ' ms')),
      check(e.last_1h >= 10 ? 'bad' : e.last_24h >= 5 && e.last_24h >= 2 * (e.prev_24h || 0) ? 'warn' : 'ok', 'תקלות ביממה האחרונה', 'ביממה שלפניה: ' + n(e.prev_24h) + ' · נפגעו ' + plural(e.users_affected_24h || 0, 'משתמש אחד', 'משתמשים'), n(e.last_24h)),
      check(cons.some(function (i) { return i[0] === 'bad'; }) ? 'bad' : cons.length ? 'warn' : !t.synced_users ? 'na' : 'ok', 'סנכרון ההתקדמות לחשבונות',
        cons.length ? cons.map(function (i) { return i[1]; }).join(' · ') : t.synced_users ? 'התקדמות של ' + plural(t.synced_users, 'לומד אחד', 'לומדים') + ' שמורה · עדכון אחרון ' + ago(t.last_sync) : 'עוד אין התקדמות שמורה מלומדים', t.synced_users ? n(t.synced_users) : '–'),
      check(!db ? 'na' : share > 0.85 ? 'bad' : share > 0.7 ? 'warn' : 'ok', 'מקום בבסיס הנתונים', db ? bytes(db.size_bytes) + ' מתוך ' + ltr('500 MB') + ' בתוכנית החינמית' : 'לא זמין', db ? pct(share) : '–'),
      check(!conn ? 'na' : conn.total / conn.max > 0.8 || conn.waiting_on_lock > 0 ? 'warn' : 'ok', 'חיבורים לבסיס הנתונים', conn ? (conn.waiting_on_lock > 0 ? n(conn.waiting_on_lock) + ' ממתינים לנעילה' : 'אין שאילתות תקועות') : 'לא זמין', conn ? ltr(n(conn.total) + ' / ' + n(conn.max)) : '–'),
      check(!B ? 'na' : bi ? bi[0] : 'ok', 'גיבוי יומי בבסיס הנתונים',
        !B ? 'לא זמין' : bi ? bi[2] : 'העותק האחרון נלקח ' + ago(B.last_at) + ' · ' + plural(B.count, 'עותק אחד שמור', 'עותקים שמורים'),
        B && B.last_at ? bytes(B.stored_bytes) : '–'),
      check(!B || !B.offsite_last_at ? 'na' : offStale ? 'warn' : 'ok', 'גיבוי מחוץ ל-Supabase',
        !B ? 'לא זמין' : !B.offsite_last_at ? 'עוד לא הוגדר. בלעדיו, אם הפרויקט ב-Supabase יאבד כולו, אין ממה לשחזר.'
          : 'קובץ מוצפן אחרון נשמר ' + ago(B.offsite_last_at),
        B && B.offsite_last_at ? n(B.offsite_count) : '–')
    ];
    var hasErr = e.daily && e.daily.some(function (r) { return r.errors; });
    function detailOf(g) {
      var r = (e.recent || []).filter(function (x) { return x.message && x.message.slice(0, 200) === g.message && x.source === g.source; })[0];
      if (!r) return 'אין פרטים נוספים.';
      return [r.page ? 'page: ' + r.page : null, r.app_version ? 'version: ' + r.app_version : null, r.user_agent ? 'browser: ' + r.user_agent : null, r.context ? 'context: ' + JSON.stringify(r.context) : null, r.stack ? '\n' + r.stack : null].filter(Boolean).join('\n') || 'אין פרטים נוספים.';
    }
    function link(label, path) { return h('a', { class: 'btn ghost sm', href: 'https://supabase.com/dashboard/project/' + ref + path, target: '_blank', rel: 'noopener' }, label + ' ↗'); }
    return [
      statusBar(health),
      h('div', { class: 'grid' }, card('בדיקות', 'נמדדו ברגע שהדף נטען.', h('div', { class: 'checks two' }, checks))),
      h('div', { class: 'grid' }, card('תקלות שהאתר דיווח עליהן', n(e.last_7d) + ' בשבוע האחרון, מכל עמודי האתר אצל משתמשים מחוברים. אותה תקלה מקובצת לשורה אחת, ולחיצה על שורה פותחת את הפרטים הטכניים.',
        hasErr ? barChart(e.daily.map(function (r) { return { date: r.date, v: r.errors, tip: n(r.errors) + ' תקלות\n' + dShort(r.date) }; }), { color: C.err, label: 'תקלות בכל יום', height: 130, width: 1040 }) : null,
        e.groups.length ? table(
          [h('th', null, 'תקלה'), thNum('פעמים'), thNum('משתמשים'), h('th', null, 'נראתה לאחרונה')],
          e.groups.map(function (g, i) {
            var open = state.openErr === i;
            var row = h('tr', Object.assign(clickable(function () { state.openErr = open ? null : i; render(); }), { 'aria-expanded': String(open) }),
              h('td', null, h('span', { class: 'chip ' + (g.level === 'warn' ? 'warn' : 'bad') }, g.level === 'warn' ? '! אזהרה' : '✕ תקלה'), ' ', h('span', { dir: 'auto' }, g.message)),
              num(n(g.count)), num(n(g.users)), h('td', { 'data-tip': dTime(g.last_seen) }, ago(g.last_seen)));
            return open ? [row, h('tr', null, h('td', { colspan: '4' }, h('div', { class: 'stack' }, detailOf(g))))] : row;
          })) : empty('לא דווחו תקלות בשבוע האחרון.'))),
      h('details', { class: 'tech' },
        h('summary', null, 'פרטים טכניים למפתחים'),
        h('div', { class: 'grid g-2e' },
          card('נפח לפי טבלה', null, table([h('th', null, 'טבלה'), thNum('שורות'), thNum('נפח')],
            (H.tables || []).slice().sort(function (a, b) { return b.size_bytes - a.size_bytes; }).map(function (tb) { return h('tr', null, h('td', null, h('code', null, tb.table)), num(n(tb.rows)), num(bytes(tb.size_bytes))); }))),
          card('עדכוני מבנה אחרונים', 'Postgres ' + (H.postgres_version || ''),
            H.migrations && H.migrations.length ? table(null, H.migrations.map(function (m) { return h('tr', null, h('td', null, h('code', null, m.name)), h('td', { style: 'white-space:nowrap' }, dTime(m.applied_at))); })) : empty('לא זמין.'))),
        h('div', { class: 'grid g-2e' },
          card('השאילתות האיטיות', null,
            H.slow_queries && H.slow_queries.length ? table([h('th', null, 'שאילתה'), thNum('קריאות'), thNum('ממוצע')],
              H.slow_queries.map(function (q) { return h('tr', null, h('td', null, h('code', null, q.query)), num(n(q.calls)), num(ltr(q.mean_ms + ' ms'))); })) : empty('אין נתונים זמינים.')),
          card('יומן הביקורת: הפעולות האחרונות', 'כל פעולה של הסגל ושל המנהלים נרשמת.',
            data.dashboard.audit.length ? table(null, data.dashboard.audit.slice(0, 8).map(function (a) {
              return h('tr', null, h('td', { style: 'white-space:nowrap' }, dTime(a.at)), h('td', null, AUDIT[a.action] || a.action, h('div', { class: 'sm' }, a.target_name || (a.details && a.details.email) || '')), h('td', null, a.actor_name || 'המערכת'));
            })) : empty('היומן ריק.'))),
        ref ? h('div', { class: 'links' }, link('יומן ה-API', '/logs/edge-logs'), link('יומן בסיס הנתונים', '/logs/postgres-logs'), link('יומן ההתחברות', '/logs/auth-logs'),
          h('a', { class: 'btn ghost sm', href: 'https://status.supabase.com', target: '_blank', rel: 'noopener' }, 'מצב השירות של Supabase ↗')) : null)
    ];
  }


  // ---------------------------------------------------------------- מסך: מבנה הבאקאנד (מנהל), חי
  // המסך לא כתוב ביד: בכל עדכון הוא נבנה מחדש ממה שבסיס הנתונים מדווח על עצמו (campus.admin_structure)
  // וממה שקורה בריפו (בקשות מיזוג פתוחות = בתהליך בנייה). טבלה או פונקציה חדשה מופיעות לבד.
  var AREAS = [
    { name: 'חשבונות והרשאות', what: 'מי רשום, מה התפקיד שלו, הזמנות, הגדרות ויומן הפעולות', t: ['profiles', 'invites', 'settings', 'audit_log'] },
    { name: 'הקורס הפרונטלי', what: 'מחזורים, בקשות הצטרפות, סגל והערות על חניכים', t: ['cohorts', 'enrollments', 'course_staff', 'trainee_notes'] },
    { name: 'נוכחות', what: 'סימוני "אני כאן" ואזור הבסיס. בלי מיקומים, רק בפנים או בחוץ', t: ['attendance', 'checkin_attempts', 'geofences'] },
    { name: 'קטלוג הקורסים', what: 'הקורסים, הפרקים, הנושאים, פריטי הזיכרון והמבחנים. נטען מהתוכן שבריפו', t: ['courses', 'course_units', 'course_topics', 'course_atoms', 'course_assessments'] },
    { name: 'למידה', what: 'ההתקדמות שכל לומד שומר בחשבון, והרשומה המשותפת שנגזרת ממנה: הרשמה לקורס, נושאים, מבחנים, חזרות ורצף', t: ['user_state', 'course_enrollments', 'topic_progress', 'assessment_attempts', 'assessment_results', 'memory_items', 'review_sessions', 'study_days', 'review_log', 'streaks', 'streak_pauses'] },
    { name: 'תוצרי הפרקים', what: 'פודקאסט, מצגת וקישור למחברת של כל פרק. הקבצים עצמם באחסון סגור', t: ['course_media'] },
    { name: 'תקלות ועלויות', what: 'יומן התקלות מהאתר, תקלות בגזירת רשומת הלמידה ומוני השימוש של ריקי', t: ['client_errors', 'learning_errors', 'ai_usage'] }
  ];
  var FN_GROUPS = [['כל משתמש', /^(?!staff_|admin_)/], ['סגל הקורס', /^staff_/], ['מנהלים', /^admin_/]];
  function gh(path) { return fetch('https://api.github.com/repos/' + REPO + path, { headers: { accept: 'application/vnd.github+json' } }).then(function (r) { if (!r.ok) throw new Error('github ' + r.status); return r.json(); }); }
  // מה שהאתר החי נבנה ממנו: עדכוני המבנה (קובצי המיגרציה) והקומיט. נכתב בבנייה (tools/build_web.sh), אז לא תלוי ב-GitHub.
  function fetchBuilt() { return fetch(MNT ? SITE + 'admin/repo.json' : 'repo.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('repo.json ' + r.status); return r.json(); }); }
  // מה קורה בריפו: נשמר לחמש דקות, כי GitHub מגביל את מספר הפניות בלי התחברות. "עדכון עכשיו" שואל שוב.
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
      h('span', { class: 'tb-spacer' }),
      h('button', { class: 'btn ghost sm', type: 'button', on: { click: function () { state.live = !state.live; lsSet('campus-dash-live', state.live ? '1' : '0'); liveSync(); render(); } } }, state.live ? 'להשהות' : 'להפעיל מצב חי'),
      h('button', { class: 'btn sm', type: 'button', id: 'backend-refresh', on: { click: function () { loadBackend(true); } } }, 'עדכון עכשיו'));
    if (!B || !B.s) return [bar, B && B.err ? empty(/could not find|PGRST202/i.test(B.err) || /עוד בהקמה/.test(B.err) ? 'המסך הזה מחכה לעדכון של בסיס הנתונים. הוא מותקן עם המיזוג.' : 'לא התקבלו נתונים: ' + B.err) : empty('טוען את מבנה הבאקאנד…')];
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
    return [bar,
      B.err ? h('p', { class: 'foot-note' }, 'העדכון האחרון נכשל (' + B.err + '). מוצג המצב הקודם.') : null,
      h('div', { class: 'grid g-kpi' },
        kpi('טבלאות', n(S.tables.length), null, note(open.length ? n(open.length) + ' בלי נעילה!' : 'כולן נעולות, גישה רק לפי הרשאה'), true),
        kpi('פעולות שהאתר יכול לבקש', n(api.length), null, note('כל אחת בודקת מי מבקש')),
        kpi('עדכוני מבנה שהותקנו', n(S.migrations.length), null, note(last ? 'האחרון ' + ago(last.applied_at) : '')),
        kpi('בתהליך בנייה', n(building), null, note(R.failed ? 'אין כרגע נתונים על הריפו' : building ? 'פירוט למטה' : R.github === false ? 'כל עדכוני המבנה מותקנים' : 'אין שינוי פתוח כרגע'))),
      h('div', { class: 'grid' }, card('עכשיו', 'נמדד מול השרת בכל עדכון.', h('div', { class: 'checks two' },
        check(B.google ? 'ok' : 'warn', 'כניסה עם Google', B.google ? 'פעילה' : 'עוד לא הופעלה ב-Supabase', auth ? n(auth.signed_in_24h) : ''),
        check(conn && conn.waiting_on_lock > 0 ? 'warn' : conn ? 'ok' : 'na', 'חיבורים פתוחים לבסיס הנתונים', conn ? 'מתוך ' + n(conn.max) + ' אפשריים' : 'לא זמין', conn ? n(conn.total) : '–'),
        check(e.last_1h >= 10 ? 'bad' : e.last_1h ? 'warn' : 'ok', 'תקלות בשעה האחרונה', 'ביממה האחרונה: ' + n(e.last_24h || 0), n(e.last_1h || 0)),
        check('ok', 'חשבונות ומחזורים', 'מצב ההרשמה: ' + ({ open: 'פתוחה', approval: 'באישור', invite: 'בהזמנה' }[S.settings.registration_mode] || S.settings.registration_mode) + ' · ' + plural(S.settings.cohorts, 'מחזור אחד', 'מחזורים') + ' · אזור בסיס ' + (S.settings.areas_set ? 'הוגדר' : 'לא הוגדר'), n((byName.profiles || {}).rows || 0))))),
      h('div', { class: 'grid' }, card('מה בנוי', 'נקרא מבסיס הנתונים עצמו. טבלה חדשה מופיעה כאן לבד.',
        table([h('th', null, 'תחום'), h('th', null, 'טבלאות'), thNum('שורות'), h('th', null, 'מצב')], areas.map(function (a) {
          var ts = a.t.map(function (x) { return byName[x]; }).filter(Boolean);
          if (!ts.length) return null;
          var locked = ts.every(function (t) { return t.rls; });
          return h('tr', null, h('td', null, h('b', { class: 'name' }, a.name), h('div', { class: 'sm area-what' }, a.what)),
            h('td', null, ts.map(function (t, i) { return [i ? ' ' : null, h('code', { 'data-tip': (t.about || t.name) + '\n' + n(t.rows) + ' שורות · ' + bytes(t.size_bytes) }, t.name)]; })),
            num(n(ts.reduce(function (x, t) { return x + t.rows; }, 0))),
            h('td', null, h('span', { class: 'chip ' + (locked ? 'ok' : 'bad') }, locked ? '✓' : '✕', h('span', { class: 'area-lock' }, locked ? ' נעול' : ' פתוח'))));
        })),
        h('p', { class: 'foot-note' }, 'פעולות לפי מי שמורשה: ' + FN_GROUPS.map(function (g) { return g[0] + ' ' + api.filter(function (f) { return g[1].test(f.name); }).length; }).join(' · ') + '.'))),
      h('div', { class: 'grid g-2e' },
        card('בתהליך בנייה', 'שינויים פתוחים בקוד, ועדכוני מבנה שעוד לא הותקנו בשרת.',
          R.failed ? empty('אין כרגע נתונים על הריפו. "עדכון עכשיו" מנסה שוב.')
            : building || R.github === false ? [building ? table(null, waiting.map(function (m) {
              return h('tr', null, h('td', null, h('span', { class: 'chip warn' }, 'מחכה להתקנה'), ' ', h('code', null, m.slice(15))));
            }).concat(R.open.map(function (p) {
              return h('tr', null, h('td', null, h('span', { class: 'chip' }, p.draft ? 'טיוטה' : 'בבדיקה'), ' ', h('a', { href: p.url, target: '_blank', rel: 'noopener', dir: 'auto' }, p.title)), h('td', { style: 'white-space:nowrap' }, ago(p.at)));
            }))) : null,
              // GitHub לא ענה: קישור לרשימה עצמה
              R.github === false ? h('p', { class: 'foot-note' }, 'GitHub לא ענה עכשיו. השינויים הפתוחים בקוד: ', h('a', { href: REPO_URL + '/pulls', target: '_blank', rel: 'noopener' }, 'לרשימה ↗')) : null]
            : empty('אין כרגע שינוי פתוח. כל מה שנבנה כבר באתר החי.')),
        card('נבנה לאחרונה', 'השינויים האחרונים שעלו לאתר החי.',
          R.merged.length ? table(null, R.merged.map(function (p) {
            return h('tr', null, h('td', null, h('a', { href: p.url, target: '_blank', rel: 'noopener', dir: 'auto' }, p.title.replace(/\s*\(#\d+\)$/, ''))), h('td', { style: 'white-space:nowrap' }, ago(p.at)));
          }))
          : R.built ? h('p', { class: 'foot-note' }, 'האתר החי נבנה ' + ago(R.built.at) + (R.built.commit ? ' מקומיט ' : ''),
              R.built.commit ? h('a', { href: REPO_URL + '/commit/' + R.built.commit, target: '_blank', rel: 'noopener', dir: 'ltr' }, h('code', null, R.built.commit.slice(0, 7))) : null,
              '. כל השינויים שעלו: ', h('a', { href: REPO_URL + '/pulls?q=is%3Apr+is%3Amerged', target: '_blank', rel: 'noopener' }, 'ב-GitHub ↗'))
          : empty('אין נתונים מ-GitHub.')))
    ];
  }

  // ---------------------------------------------------------------- ציור וניווט
  function allowedTabs() { return state.admin ? ['overview', 'course', 'health', 'backend'] : ['course']; }
  function render() {
    var view = $('view');
    view.classList.toggle('loading', state.loading);
    if (!state.data) return;
    var data = state.data, health = state.admin ? evalHealth(data) : null;
    var badge = $('health-badge'), count = health ? health.issues.length : 0;
    badge.hidden = !count; badge.textContent = count; badge.className = 'tb-badge' + (health && health.level === 'warn' ? ' warn' : '');
    var body = { overview: renderOverview, course: renderCourse, health: renderHealth, backend: renderBackend }[state.tab](data, health);
    var title = TITLES[state.tab];
    if (state.tab === 'course') {
      var cs = normCourses(data.structure), want = state.courseId || (data.stats && data.stats.course_id);
      var c = cs.filter(function (x) { return x.id === want; })[0] || cs[0];
      if (c) title = c.name + (c.add ? ' · ' + c.add : '');
    }
    view.textContent = '';
    add(view, h('h1', { class: 'page-title' }, title));
    add(view, body);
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
  function load() {
    state.loading = true; render();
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
  function gate(title, text, actions, fine) {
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
    if (state.data) { render(); $('updated').textContent = 'הרענון נכשל · ' + ((err && err.text) || msg); return; }
    gate('אין חיבור', 'לא הצלחנו לקבל נתונים מהבאקאנד. ייתכן שאין רשת, או שהפרויקט ב-Supabase מושהה.', retryBtn(), msg);
  }

  // ---------------------------------------------------------------- אתחול
  // m: מה ש-campus.me() החזיר (או נתוני ההדגמה). קובע מה מותר לראות ומאיזה טווח להתחיל.
  function enter(m) {
    state.me = m; state.admin = !!m.is_admin;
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
      setInterval(function () { if (!document.hidden && state.data && here()) load(); }, REFRESH_MS);
    }
    route();
    return load();
  }
  function start() {
    if (DEMO) {
      state.demo = window.CAMPUS_DEMO(QS.get('demo'));
      $('demo-banner').hidden = false;
      $('app').hidden = false;
      enter(state.demo.me);
      if ($('who')) $('who').textContent = 'מצב הדגמה · ' + ({ admin: 'מנהל', lead: 'סגל בכיר', commander: 'מפקד אישי' })[state.demo.role];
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
  // The frame of the page (tabs, links, the time of the data, refresh, the gate) drawn inside el; the top bar, the account
  // and the way out are the new screens' own. A second mount (back from another screen) shows the data it has and refreshes.
  var TABS = [['overview', 'סקירה'], ['course', 'קורס'], ['health', 'תקינות'], ['backend', 'מבנה']];
  function frame() {
    root.textContent = '';
    add(root, [
      h('div', { class: 'gate', id: 'gate', hidden: true }, h('div', { class: 'gate-card' },
        h('p', { class: 'gate-kicker' }, 'אפולו · ניהול'), h('h1', { id: 'gate-title' }, 'לוח בקרה'), h('p', { id: 'gate-text' }),
        h('div', { class: 'gate-actions', id: 'gate-actions' }), h('p', { class: 'gate-fine', id: 'gate-fine' }))),
      h('div', { id: 'adm-app', hidden: true },
        h('div', { class: 'adm-bar' },
          h('nav', { class: 'tb-group', id: 'tabs', 'aria-label': 'מסכי לוח הבקרה' },
            TABS.map(function (t) {
              return h('a', { class: 'tb-btn', href: L(t[0]), 'data-tab': t[0] }, t[1], t[0] === 'health' ? [' ', h('span', { class: 'tb-badge', id: 'health-badge', hidden: true })] : null);
            }),
            h('a', { class: 'tb-link', id: 'to-staff', href: MNT.staff ? MNT.staff.replace(/\/$/, '') : STAFF }, 'מערכת המפקדים'),
            h('a', { class: 'tb-link', id: 'to-media', href: SITE + 'admin/media.html', hidden: true }, 'תוצרי הפרקים')),
          h('span', { class: 'adm-upd' }, h('span', { class: 'updated', id: 'updated' }), h('button', { class: 'btn ghost sm', type: 'button', id: 'refresh' }, 'רענון'))),
        h('div', { class: 'demo-banner', id: 'demo-banner', hidden: true }, h('b', null, 'נתוני הדגמה.'), ' המספרים והשמות כאן מומצאים, כדי להראות איך הלוח נראה. הנתונים האמיתיים מוצגים אחרי כניסה עם Google.'),
        h('div', { id: 'view' }))
    ]);
  }
  function mount(el) {
    root = el;
    A = window.CampusAuth || null;
    DEMO = QS.has('demo') || !A || !A.ref;
    if (!tip) { tip = h('div', { class: 'tip adm-tip', role: 'tooltip', hidden: true }); document.body.appendChild(tip); }
    frame();
    state.tab = null;
    if (state.entered) { $('app').hidden = false; if (DEMO) $('demo-banner').hidden = false; return enter(state.me); }
    start();
  }
  if (MNT) window.AdminDash = { mount: mount }; else start();
})();
