/* The management of the campus (#/manage/…) [core]: drawn inside the screens of maslul/app.js, loaded only for who manages.

     #/manage                 the courses: for an admin all of them, for who is responsible for a course their own
     #/manage/course/<id>     one course: its learners (who asks for access first; invite by email, up to 200 at once;
                              remove), who is responsible for it, and for an admin its settings: who gets it (open, locked
                              with a request, hidden) and its kind (a first acquaintance, or one subject in depth)
     #/manage/people          an admin: accounts that wait for approval, every account with its roles, who gets into
                              the campus (the registration: open, by approval, by invitation), approval ahead by email,
                              another admin, and who was invited and has not signed in yet
     #/manage/inbox           an admin: what was written to the team (a message, the request for a new course), the
                              answer to the sender, and opening a planned course from a request
     #/manage/team            a commander of the campus: their own people (added by email, up to 200 at once), each with
                              the progress in the digital courses. An account that is only a commander gets this screen
                              at #/manage as well
     #/manage/team/<email>    an admin: the people of one commander (the same screen, for that commander)

   Who may do what is decided by the database (docs/campus-roles.md): every call here is an RPC that checks the caller,
   so these screens only show what the answer holds. Nothing is drawn again without an action of the user: the data is
   read when the screens open, and after each action only what it changed.
   The kit (given by app.js): esc, ic, hint, rpc, errText, dateOf, acct, courseName, courseIds, day, days, ago, built, kind, waiting. */
(function () {
  'use strict';
  var K = null, EL = null, ST = null, SURE = null;

  function fresh() {
    return { st: 'load', err: '', admin: false, courses: [], people: null, perr: '', inbox: null, ierr: '', forms: null,
      cid: '', cp: null, cst: '', cerr: '', note: null, keep: false, res: null, q: '', top: STEP, f: 'open', add: false, adds: false, qc: 0,
      cmd: false, tkey: null, team: null, tst: '', terr: '', mode: '', typed: {} };      /* typed: the answers of the inbox that were written and not saved yet, by inquiry */
  }
  function esc(v) { return K.esc(v == null ? '' : String(v)); }
  function alive(tok) { return EL === tok && tok.isConnected; }
  function where() {
    var h = location.hash, m;
    if ((m = /^#\/manage\/course\/([a-z0-9][a-z0-9_-]*)$/.exec(h))) return { tab: 'course', id: m[1] };
    if (h === '#/manage/people') return { tab: 'people' };
    if (h === '#/manage/inbox') return { tab: 'inbox' };
    if (h === '#/manage/team') return { tab: 'team', mail: '' };
    if ((m = /^#\/manage\/team\/([^\/]+)$/.exec(h))) { try { m = decodeURIComponent(m[1]).trim().toLowerCase(); } catch (e) { m = ''; } return { tab: 'team', mail: m }; }
    return home() === 'team' ? { tab: 'team', mail: '' } : { tab: 'courses' };
  }
  /* what #/manage itself shows: the courses, and for an account that is only a commander its people */
  function home() {
    var h = K.hint() || {};
    if (ST.st === 'ok') return !ST.admin && !ST.courses.length && ST.cmd ? 'team' : 'courses';
    return !h.a && !h.o && h.cm ? 'team' : 'courses';
  }
  function plural(n, one, many) { return n === 1 ? one : n + ' ' + many; }
  /* what people see and type: an address, or the user name of an account that signs in with one (campus/auth.js) */
  function ml(e) { var A = window.CampusAuth; return A && A.mail ? A.mail(e) : e || ''; }
  function ad(v) { var A = window.CampusAuth; return A && A.addr ? A.addr(v) : String(v || '').trim().toLowerCase(); }
  function emails(text) {
    var seen = {}, out = [];
    String(text || '').split(/[\s,;]+/).forEach(function (x) { x = ad(x); if (x && !seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }
  function courseOf(id) { for (var i = 0; i < ST.courses.length; i++) if (ST.courses[i].course_id === id) return ST.courses[i]; return null; }
  function nameOf(id) { var c = courseOf(id); return (c && c.title) || K.courseName(id) || id; }
  function planned(c) { return !!(c && c.settings && c.settings.stage === 'planned') && !K.built(c.course_id) && !(+c.topics > 0); }
  function waitingAccounts() { return (ST.people ? ST.people.people : []).filter(function (p) { return p.status === 'pending' && p.registered; }); }
  function newInquiries() { return ST.inbox && ST.inbox.counts ? +ST.inbox.counts['new'] || 0 : 0; }

  /* ---------- reading ---------- */
  function readPeople() {
    return K.rpc('manage_people').then(function (r) {
      /* commanders: a list when the database holds the commanders of the campus (null before that layer is installed) */
      ST.people = { people: (r && r.people) || [], invited: (r && r.invited) || [], commanders: r && Array.isArray(r.commanders) ? r.commanders : null }; ST.perr = '';
      ST.people.people.forEach(function (p) { if (p.me && ST.people.commanders) ST.cmd = !!p.commander; });
    },
      function (e) { ST.people = null; ST.perr = K.errText(e); });
  }
  function readInbox() {
    return K.rpc('admin_inquiries', { p_status: null }).then(function (r) { ST.inbox = { counts: (r && r.counts) || {}, inquiries: (r && r.inquiries) || [] }; ST.ierr = ''; },
      function (e) { ST.inbox = null; ST.ierr = K.errText(e); });
  }
  function readCourses() { return K.rpc('manage_courses').then(function (r) { ST.courses = (r && r.courses) || []; ST.admin = !!(r && r.is_admin); }); }
  function readCourse(id) {
    var tok = EL;
    ST.cid = id; ST.cp = null; ST.cst = 'load'; ST.cerr = '';
    return K.rpc('course_people', { p_course: id }).then(function (r) { if (alive(tok) && ST.cid === id) { ST.cp = r; ST.cst = 'ok'; } },
      function (e) { if (alive(tok) && ST.cid === id) { ST.cst = 'err'; ST.cerr = K.errText(e); } });
  }
  function readTeam(mail) {
    var tok = EL;
    ST.tkey = mail; ST.team = null; ST.tst = 'load'; ST.terr = '';
    return K.rpc('my_team', { p_commander: mail || null }).then(function (r) { if (alive(tok) && ST.tkey === mail) { ST.team = r || {}; ST.tst = 'ok'; } },
      function (e) { if (alive(tok) && ST.tkey === mail) { ST.tst = e && e.code === 'PGRST202' ? 'soon' : 'err'; ST.terr = K.errText(e); } });
  }
  function load() {
    var tok = EL, ahead = (K.hint() || {}).a ? [readPeople(), readInbox()] : null;     /* an admin: the three answers together */
    ST.st = 'load';
    readCourses().then(function () {
      if (!alive(tok)) return;
      return ST.admin ? Promise.all(ahead || [readPeople(), readInbox()]) : null;
    }).then(function () {
      if (!alive(tok)) return;
      /* the account as the database sees it now: the forms of the inquiries (an admin), and whether it is a commander */
      if (K.acct) return K.acct(false).then(function (m) {
        ST.forms = (m && m.forms) || null;
        ST.mode = (m && m.registration_mode) || '';                 /* who gets in: open, approval or invite */
        if (!(ST.people && ST.people.commanders)) ST.cmd = !!(m && m.campus && m.campus.commander);
      }, function () {});
    }).then(function () {
      if (!alive(tok)) return;
      ST.st = 'ok'; counted(); show();
    }, function (e) {
      if (!alive(tok)) return;
      ST.st = e && e.code === 'PGRST202' ? 'soon' : 'err'; ST.err = K.errText(e); draw();
    });
  }
  /* the number that waits for an answer (new inquiries, accounts to approve, requests for a course), as the rows of the navigation show it */
  function counted() { if (K.waiting && (ST.admin ? ST.people && ST.inbox : ST.courses.length)) K.waiting((ST.admin ? newInquiries() + waitingAccounts().length : 0) + requests()); }
  /* the levels of access live in the database (docs/campus-roles.md). Until it has them a request for a course is not counted for
     the menu, and hiding a course only takes it off the screens */
  function leveled() { return !!((K.hint() || {}).cz || {}).s; }
  function requests() { return leveled() ? ST.courses.reduce(function (n, c) { return n + (+c.waiting || 0); }, 0) : 0; }

  /* ---------- the screen of the address ---------- */
  function show() {
    var w = where(), tok = EL;
    if (ST.st !== 'ok') { draw(); return; }
    if ((w.tab === 'people' || w.tab === 'inbox') && !ST.admin) { location.replace('#/manage'); return; }
    if (w.tab === 'team' && (w.mail ? !ST.admin : !ST.cmd)) { location.replace('#/manage'); return; }
    if (w.tab === 'course') {
      if (ST.cid !== w.id || ST.cst === 'err') { readCourse(w.id).then(function () { if (alive(tok)) draw(); }); }
    } else { ST.cid = ''; ST.cp = null; ST.cst = ''; }
    if (w.tab === 'team') {
      if (ST.tkey !== w.mail || ST.tst === 'err') { readTeam(w.mail).then(function () { if (alive(tok)) draw(); }); }
    } else { ST.tkey = null; ST.team = null; ST.tst = ''; }
    draw();
  }
  function say(text, tone) { ST.note = text ? { t: text, tone: tone || 'ok' } : null; }
  function noteHtml() { return ST.note ? '<p class="f-msg mng-note ' + ST.note.tone + '" role="status">' + esc(ST.note.t) + '</p>' : ''; }
  /* the tabs this account has: the courses (an admin, who is responsible for a course), its own people (a commander),
     people and permissions and the inquiries (an admin). One tab alone is not drawn. */
  function tabs(tab) {
    var out = [];
    function t(href, key, label, n, what) {
      var on = key === tab || (key === 'courses' && tab === 'course');
      out.push('<a class="mng-tab' + (on ? ' on' : '') + '" href="' + href + '"' + (on ? ' aria-current="true"' : '') + '>' + label +
        (n ? '<span class="badge" aria-label="' + esc(n + ' ' + what) + '">' + n + '</span>' : '') + '</a>');
    }
    if (ST.admin || ST.courses.length) t('#/manage', 'courses', 'קורסים', requests(), 'מבקשים גישה');
    if (ST.cmd) t(out.length ? '#/manage/team' : '#/manage', 'team', 'האנשים שלי', 0, '');
    if (ST.admin) { t('#/manage/people', 'people', 'אנשים והרשאות', waitingAccounts().length, 'מחכים לאישור'); t('#/manage/inbox', 'inbox', 'פניות', newInquiries(), 'פניות חדשות'); }
    return out.length > 1 ? '<nav class="mng-tabs" aria-label="מסכי הניהול">' + out.join('') + '</nav>' : '';
  }
  function draw() {
    if (!EL) return;
    var w = where(), body;
    SURE = null;
    if (ST.st === 'load') body = '<p class="app-load">טוען את נתוני הניהול…</p>';
    else if (ST.st === 'soon') body = '<section class="card mng-msg"><b>מסכי הניהול ייפתחו בקרוב</b><p class="rv-dim">שכבת ההרשאות של הקמפוס עוד לא הותקנה בבסיס הנתונים. אחרי ההתקנה המסכים האלה נפתחים כאן, בלי שינוי נוסף.</p><a class="btn ghost sm" href="#/">לקורסים שלי</a></section>';
    else if (ST.st === 'err') body = '<section class="card mng-msg"><b>נתוני הניהול לא נטענו</b><p class="rv-dim">' + esc(ST.err) + '</p><button class="btn ghost sm" type="button" data-act="reload">לנסות שוב</button></section>';
    else body = tabs(w.tab === 'team' && w.mail ? 'people' : w.tab) + noteHtml() + (w.tab === 'course' ? coursePage(w.id) : w.tab === 'people' ? peoplePage() : w.tab === 'inbox' ? inboxPage() : w.tab === 'team' ? teamPage(w.mail) : coursesPage());
    var admin = ST.st === 'ok' ? ST.admin : !!(K.hint() || {}).a, team = !admin && w.tab === 'team';
    EL.innerHTML = '<div class="hello"><h1>' + (admin ? 'ניהול הקמפוס' : team ? 'האנשים שלי' : 'הקורסים שבאחריותי') + '</h1><p>' +
      (admin ? 'הקורסים, האנשים וההרשאות שלהם, והפניות שהגיעו לצוות.' : team ? 'ההתקדמות של האנשים שלך בקורסים הדיגיטליים של הקמפוס.' : 'הלומדים של כל קורס, והזמנה של לומדים חדשים.') + '</p></div>' + body;
    filter();
    /* four tabs are wider than a phone: the marked one is brought into sight */
    var nav = EL.querySelector('.mng-tabs'), on = nav && nav.querySelector('.on');
    if (on) { var a = nav.getBoundingClientRect(), b = on.getBoundingClientRect(); if (b.left < a.left || b.right > a.right) nav.scrollLeft += b.left + b.width / 2 - a.left - a.width / 2; }
  }

  /* ---------- the courses ---------- */
  /* Who gets a course, one choice out of three (the user, 2026-12-24). In the database it is two fields, status and enroll_mode;
     "staff", by invitation with no way to ask, is from before these levels and is offered only where it is set already */
  var LEVELS = {
    open: ['פתוח', 'פתוח לכולם', 'ok', 'כל מי שרשום לקמפוס לומד אותו.', { status: 'active', enroll_mode: 'open' }],
    request: ['נעול', 'נעול, עם בקשת גישה', 'sun', 'כולם רואים שהקורס קיים. לומד בו רק מי שביקש ואושר, או שהוזמן.', { status: 'active', enroll_mode: 'request' }],
    staff: ['בהזמנה', 'נעול, בהזמנה בלבד', 'vio', 'כולם רואים שהקורס קיים. לומד בו רק מי שהוזמן, ואי אפשר לבקש.', { status: 'active', enroll_mode: 'staff' }],
    hidden: ['מוסתר', 'מוסתר', 'mng-off', 'רק מי שמנהל/ת מערכת נתן לו גישה יודע שהקורס קיים.', { status: 'hidden' }]
  };
  var KINDS = { base: ['בסיס', 'קורסי בסיס', 'היכרות ראשונה עם תחום שלם.'], deep: ['העמקה', 'קורסי העמקה', 'הכול על נושא אחד, מקצה לקצה.'] };
  function levelOf(c) { return c.status !== 'active' ? 'hidden' : LEVELS[c.enroll_mode] ? c.enroll_mode : 'staff'; }
  function kindOf(c) { var k = c.settings && c.settings.level; return KINDS[k] ? k : K.kind(c.course_id); }
  function chips(c, all) {
    var l = LEVELS[levelOf(c)], w = +c.waiting || 0;
    return (w ? '<span class="chip sun">' + K.ic('users') + plural(w, 'בקשת גישה אחת', 'בקשות גישה') + '</span>' : '') + (planned(c) ? '<span class="chip sun">בהקמה</span>' : '') +
      '<span class="chip ' + l[2] + '">' + l[1] + '</span>' + (all ? '<span class="chip">' + KINDS[kindOf(c)][1].replace('קורסי', 'קורס') + '</span>' : '');
  }
  function coursesPage() {
    function row(c) {
      var own = (c.owners || []).map(function (o) { return o.name || ml(o.email); });
      return '<a class="card mng-c" href="#/manage/course/' + esc(c.course_id) + '" data-course="' + esc(c.course_id) + '">' + K.win(c.course_id) + '<span class="grow"><b>' + esc(c.title || K.courseName(c.course_id) || c.course_id) + '</b>' +
        (c.subtitle ? '<small>' + esc(c.subtitle) + '</small>' : '') + '<span class="mng-chips">' + chips(c) + '</span>' +
        '<small class="mng-own">' + (own.length ? 'אחראים: ' + esc(own.join(', ')) : 'עוד אין אחראי/ת לקורס') + '</small></span>' +
        '<span class="mng-nums"><span><b class="num">' + (+c.learners || 0) + '</b>לומדים</span><span><b class="num">' + (+c.invited || 0) + '</b>הוזמנו</span></span>' + K.ic('chev') + '</a>';
    }
    /* the two kinds apart, when there are both */
    var by = Object.keys(KINDS).map(function (k) { return [KINDS[k][1], ST.courses.filter(function (c) { return kindOf(c) === k; })]; }).filter(function (g) { return g[1].length; });
    var rows = by.map(function (g) { return (by.length > 1 ? '<h2 class="mng-k">' + g[0] + '</h2>' : '') + '<div class="mng-list">' + g[1].map(row).join('') + '</div>'; }).join('');
    var none = ST.admin ? 'עוד אין קורסים ברשימה.' : 'עוד לא מונית כאחראי/ת של קורס או כמפקד/ת בקמפוס. המינוי נעשה על ידי מנהל/ת המערכת.';
    return (rows || '<section class="card mng-msg"><b>אין כאן קורסים</b><p class="rv-dim">' + none + '</p></section>') +
      (ST.admin ? (ST.add ? newCourseForm(null) : '<div class="mng-acts"><button class="btn ghost sm" type="button" data-act="add-course">' + K.ic('plus') + 'קורס חדש בהקמה</button></div>') : '');
  }
  /* a planned course: a row that waits for its content. From a request (q) the name, the field and the unit come filled */
  function newCourseForm(q) {
    var d = (q && q.details) || {};
    function row(key, label, v, more, help) {
      return '<div class="f-row" data-f="' + key + '"><label for="nc-' + key + '">' + label + '</label><input class="in" id="nc-' + key + '" name="' + key + '" value="' + esc(v || '') + '"' + (more || '') + '>' +
        (help ? '<small class="f-help">' + help + '</small>' : '') + '</div>';
    }
    return '<form class="card cf mng-form" data-form="new-course"' + (q ? ' data-q="' + (+q.id || 0) + '"' : '') + ' novalidate><div class="card-h"><h2>קורס חדש בהקמה</h2></div>' +
      row('id', 'מזהה הקורס <span class="req" aria-hidden="true">*</span>', '', ' dir="ltr" maxlength="40" autocomplete="off" autocapitalize="none" spellcheck="false" aria-required="true"', 'אות קטנה באנגלית ואחריה אותיות קטנות או ספרות, בלי רווחים. למשל satcom. התוכן של הקורס יקבל את אותו מזהה.') +
      row('title', 'שם הקורס <span class="req" aria-hidden="true">*</span>', d.title, ' maxlength="200" aria-required="true"') +
      row('subtitle', 'שורת משנה', '', ' maxlength="200"') +
      '<div class="f-row" data-f="level"><label for="nc-level">סוג הקורס</label><span class="fsel"><select class="in" id="nc-level" name="level">' + Object.keys(KINDS).map(function (k) { return '<option value="' + k + '">' + KINDS[k][0] + ': ' + KINDS[k][2] + '</option>'; }).join('') + '</select>' + K.ic('chev') + '</span></div>' +
      row('field', 'תחום', d.field, ' maxlength="120"') + row('unit', 'היחידה או הגוף', d.unit, ' maxlength="120"') +
      '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn pri sm" type="submit">לפתוח את הקורס</button><button class="btn ghost sm" type="button" data-act="' + (q ? 'q-course-x' : 'add-course-x') + '">ביטול</button></div>' +
      '<p class="rv-dim">הקורס נפתח מוסתר. אפשר כבר למנות לו אחראי/ת ולהזמין אליו לומדים, והוא יוצג בקמפוס כשהתוכן שלו ייבנה.</p></form>';
  }

  /* ---------- the progress others are shown ----------
     The summary every learner's own browser keeps in the account (campus:dig:sum, written by app.js): per course the
     lessons done and the chapters completed, the last learning days, the streak. It is written by the learner's device,
     so nothing in it is trusted: numbers are read as numbers, days as days, and only the courses of this campus are shown. */
  function int(v) { v = Math.floor(+v); return isFinite(v) && v > 0 ? Math.min(v, 99999) : 0; }
  function pair(v) { var of = Array.isArray(v) ? int(v[1]) : 0, n = Array.isArray(v) ? int(v[0]) : 0; return [of ? Math.min(n, of) : n, of]; }
  function dayStr(v) { return typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) && isFinite(Date.parse(v + 'T12:00:00')) ? v : ''; }
  function inCourse(x) { return x && typeof x === 'object' ? { l: pair(x.l), ch: pair(x.ch), at: dayStr(x.at) } : null; }
  function daysAgo(day) { return Math.round((Date.parse(K.day(Date.now()) + 'T12:00:00') - Date.parse(day + 'T12:00:00')) / 86400000); }
  function sumOf(s) {
    var out = { rows: [], day: '', ago: -1, streak: 0, week: 0 }, seen = {};
    if (!s || typeof s !== 'object') return out;
    var c = s.c && typeof s.c === 'object' ? s.c : {};
    K.courseIds().forEach(function (id) { var x = Object.prototype.hasOwnProperty.call(c, id) ? inCourse(c[id]) : null; if (x && (x.l[1] || x.ch[1])) { x.id = id; out.rows.push(x); } });
    out.day = dayStr(s.day);
    if (out.day) { out.ago = daysAgo(out.day); if (out.ago < 0) { out.day = ''; out.ago = -1; } }      /* a day that has not come yet is not shown */
    if (out.day && out.ago <= 1) out.streak = int(s.streak);                                          /* a streak that ended earlier is over */
    (Array.isArray(s.days) ? s.days.slice(-31) : []).forEach(function (d) { d = dayStr(d); if (d && !seen[d]) { seen[d] = 1; var a = daysAgo(d); if (a >= 0 && a < 7) out.week++; } });
    return out;
  }
  function agoText(ago, day) { return ago < 7 ? K.ago(ago) : 'ב-' + K.dateOf(day + 'T12:00:00'); }
  function inCourseText(x) {
    return (x.l[1] ? x.l[0] + ' מתוך ' + x.l[1] + ' נושאים' : '') + (x.l[1] && x.ch[1] ? ', ' : '') + (x.ch[1] ? x.ch[0] + ' מתוך ' + x.ch[1] + ' פרקים' : '');
  }

  /* ---------- one course ---------- */
  var LSTATE = { active: ['לומד/ת', 'ok'], completed: ['סיים/ה את הקורס', 'teal'],  invited: ['הוזמן/ה, עוד לא נכנס/ה', 'vio'] };
  function resultLine(res, words) {
    var n = {}, bad = [];
    (res || []).forEach(function (r) { n[r.result] = (n[r.result] || 0) + 1; if (r.result === 'invalid' || r.result === 'blocked') bad.push(r); });
    var parts = Object.keys(words).filter(function (k) { return n[k]; }).map(function (k) { return n[k] + ' ' + words[k]; });
    return '<div class="mng-res" role="status"><b>' + esc(parts.join(', ') || 'לא נשלחו כתובות') + '</b>' + (bad.length ? '<ul>' + bad.map(function (r) {
      return '<li><bdi>' + esc(ml(r.email)) + '</bdi>, ' + (r.result === 'blocked' ? 'החשבון חסום' : window.CampusAuth && window.CampusAuth.isUser && window.CampusAuth.isUser(r.email) ? 'אין חשבון עם שם המשתמש הזה' : 'כתובת לא תקינה') + '</li>'; }).join('') + '</ul>' : '') + '</div>';
  }
  /* the list is what the screen is for, so adding to it waits behind one button. With nobody on it yet the form is open, and
     it stays open for who opened it (what was wrong with an address, the next one) */
  function adder(say, none, form) { return '<details class="mng-add"' + (none || ST.adds ? ' open' : '') + '><summary class="btn ghost sm">' + K.ic('plus') + esc(say) + '</summary>' + form + '</details>'; }
  function onToggle(e) { if (e.target.classList && e.target.classList.contains('mng-add')) ST.adds = e.target.open; }
  function coursePage(id) {
    var back = '<a class="back" href="#/manage">' + K.ic('chev', 'flip') + 'לכל הקורסים</a>';
    if (ST.cst === 'load' || (!ST.cp && ST.cst !== 'err')) return back + '<p class="app-load">טוען את הקורס…</p>';
    if (ST.cst === 'err') return back + '<section class="card mng-msg"><b>הקורס לא נטען</b><p class="rv-dim">' + esc(ST.cerr) + '</p><button class="btn ghost sm" type="button" data-act="course-again">לנסות שוב</button></section>';
    var p = ST.cp, c = p.course || {}, L = p.learners || [], O = p.owners || [], adm = !!p.can_admin;
    var ask = L.filter(function (l) { return l.state === 'requested'; }), out = L.filter(function (l) { return l.state === 'removed'; }), lv = levelOf(c);
    L = L.filter(function (l) { return l.state !== 'requested' && l.state !== 'removed'; });
    var give = adm || lv !== 'hidden' || !leveled();      /* to a hidden course only an admin adds people */
    var inv = L.filter(function (l) { return l.state === 'invited'; }).length, act = L.length - inv, anyProg = +c.topics > 0 && L.some(function (l) { return +l.topics_started || +l.topics_read || +l.topics_passed; });
    var anyDig = false;
    var head = '<div class="mng-ch">' + K.win(id) + '<div><h2>' + esc(c.title || K.courseName(id) || id) + '</h2>' + (c.subtitle ? '<p class="rv-dim">' + esc(c.subtitle) + '</p>' : '') + '<span class="mng-chips">' + chips(c, true) + '</span></div></div>';
    /* asked for access and waits, or has none any more: a name and the two answers */
    function plain(l, yes, no) {
      var who = l.name || ml(l.email);
      return '<li class="mng-p"><span class="av" aria-hidden="true">' + esc(K.first(who) || '·') + '</span><span class="grow"><b>' + esc(who) + '</b><small><bdi>' + esc(l.name ? ml(l.email) : '') + '</bdi></small></span>' +
        '<button class="btn ghost sm" type="button" data-act="let-in" data-mail="' + esc(l.email) + '">' + yes + '</button>' + (no ? '<button class="mng-x" type="button" data-act="no-in" data-mail="' + esc(l.email) + '" data-sure="לא לאשר?">' + no + '</button>' : '') + '</li>';
    }
    var asked = !ask.length ? '' : '<section class="card" id="mngAsk"><div class="card-h"><h2>מבקשים גישה</h2><small class="num">' + ask.length + '</small></div><ul class="mng-pl">' + ask.map(function (l) { return plain(l, 'לאשר', 'לא לאשר'); }).join('') + '</ul></section>';
    var past = !out.length || !give ? '' : '<details class="mng-out"><summary>בלי גישה (' + out.length + ')</summary><p class="rv-dim">מי שהוסר מהקורס או שבקשתו לא אושרה.</p><ul class="mng-pl">' + out.map(function (l) { return plain(l, 'לתת גישה'); }).join('') + '</ul></details>';
    var rows = L.map(function (l) {
      var st = LSTATE[l.state] || [l.state, ''], who = l.name || ml(l.email), prog = anyProg && l.state !== 'invited' ? (+l.topics_passed || 0) + ' מתוך ' + c.topics + ' נושאים הושלמו' : '';
      /* the learner's own summary for this course, kept in their account (a digital course) */
      var dg = l.state === 'invited' ? null : inCourse(l.dig), dgAgo = dg && dg.at ? daysAgo(dg.at) : -1;
      var dgLine = '';
      if (dg && (dg.l[1] || dg.ch[1])) { anyDig = true; prog = ''; dgLine = '<small class="tm-act">' + esc(inCourseText(dg) + (dgAgo >= 0 ? ', למידה אחרונה ' + agoText(dgAgo, dg.at) : '')) + '</small>'; }
      var when = l.state === 'invited' ? '' : [l.started_at && 'בקורס מ-' + K.dateOf(l.started_at), l.last_activity_at && 'פעילות אחרונה ' + K.dateOf(l.last_activity_at), prog].filter(Boolean).join(', ');
      return '<li class="mng-p" data-s="' + esc((who + ' ' + l.email).toLowerCase()) + '"><span class="av" aria-hidden="true">' + esc(K.first(who) || '·') + '</span><span class="grow"><b>' + esc(who) + '</b>' +
        '<small><bdi>' + esc(l.name ? ml(l.email) : '') + '</bdi>' + esc((l.name && when ? ', ' : '') + when) + '</small>' + dgLine + '</span><span class="chip ' + st[1] + '">' + esc(st[0]) + '</span>' +
        '<button class="mng-x" type="button" data-act="rm-learner" data-mail="' + esc(l.email) + '" data-sure="' + (l.state === 'invited' ? 'לבטל את ההזמנה?' : 'להסיר מהקורס?') + '">' + (l.state === 'invited' ? 'ביטול ההזמנה' : 'הסרה') + '</button></li>';
    }).join('');
    var learners = '<section class="card" id="mngLearners"><div class="card-h"><h2>לומדים</h2><small class="num">' + esc(plural(act, 'לומד/ת אחד/ת', 'לומדים') + (inv ? ', ' + inv + ' הוזמנו ועוד לא נכנסו' : '')) + '</small></div>' +
      (!give ? '<p class="rv-dim">הקורס מוסתר, ורק מנהלי המערכת נותנים אליו גישה.</p>' : adder(lv === 'open' ? 'להזמין לומדים' : 'לתת גישה', !L.length && !ask.length, '<form class="cf mng-inv" data-form="invite" novalidate><div class="f-row"><label for="mngInv">הזמנת לומדים לפי מייל או שם משתמש</label>' +
      '<textarea class="in" id="mngInv" name="emails" rows="3" dir="ltr" spellcheck="false" placeholder="name@example.com" aria-describedby="mngInvH"></textarea>' +
      '<small class="f-help" id="mngInvH">כתובת בכל שורה, או מופרדות בפסיק. עד 200 בפעם אחת. מי שכבר רשום לאתר מצורף מיד; מי שעוד לא, מצורף בכניסה הראשונה שלו עם Google, והחשבון שלו מאושר.</small></div>' +
      '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn pri sm" type="submit">להזמין לקורס</button></div></form>')) +
      (ST.res && ST.res.k === 'invite' ? resultLine(ST.res.r, { enrolled: 'צורפו לקורס', invited: 'הוזמנו ויצורפו בכניסה הראשונה', blocked: 'חסומים', invalid: 'לא תקינות' }) : '') +
      (L.length > 8 ? '<input class="in mng-q" id="mngQ" type="search" placeholder="חיפוש לפי שם או מייל" aria-label="חיפוש לומד/ת" value="' + esc(ST.q) + '">' : '') +
      (rows ? '<ul class="mng-pl">' + rows + '</ul>' : '<p class="rv-dim">עוד אין לומדים בקורס הזה.</p>') +
      (anyProg || anyDig || !act ? '' : '<p class="rv-dim">ההתקדמות מופיעה כאן אחרי שלומדים בקורס כשמחוברים לחשבון.</p>') + past + '</section>';
    var owners = '<section class="card" id="mngOwners"><div class="card-h"><h2>אחראי הקורס</h2></div>' +
      (O.length ? '<ul class="mng-pl">' + O.map(function (o) {
        var who = o.name || ml(o.email);
        return '<li class="mng-p"><span class="av" aria-hidden="true">' + esc(K.first(who) || '·') + '</span><span class="grow"><b>' + esc(who) + '</b><small><bdi>' + esc(o.name ? ml(o.email) : '') + '</bdi></small></span>' +
          (o.joined ? '' : '<span class="chip vio">עוד לא נכנס/ה</span>') + (adm ? '<button class="mng-x" type="button" data-act="rm-owner" data-mail="' + esc(o.email) + '" data-sure="להסיר את האחריות?">הסרה</button>' : '') + '</li>';
      }).join('') + '</ul>' : '<p class="rv-dim">עוד אין אחראי/ת לקורס הזה.</p>') +
      (adm ? '<form class="mng-row" data-form="owner" novalidate><label class="grow"><span class="mng-lb">מינוי אחראי/ת לפי מייל או שם משתמש</span><input class="in" name="email" type="text" inputmode="email" autocapitalize="none" spellcheck="false" dir="ltr" autocomplete="off" placeholder="name@example.com"></label><button class="btn ghost sm" type="submit">למנות</button></form><p class="f-msg" role="status" hidden></p>' +
        '<p class="rv-dim">אחראי/ת רואה את הלומדים של הקורס הזה, מזמין ומסיר אותם. אפשר למנות גם מי שעוד לא נכנס לאתר.</p>'
        : '<p class="rv-dim">מינוי אחראים נעשה על ידי מנהל/ת המערכת.</p>') + '</section>';
    function seg(act, cur, of, title, tell) {
      return '<div class="set-l"><span class="grow"><b>' + title + '</b><small>' + tell + '</small></span><div class="seg" role="group" aria-label="' + title + '">' + Object.keys(of).filter(function (k) { return k !== 'staff' || cur === k; }).map(function (k) {
        return '<button type="button" data-act="' + act + '" data-v="' + k + '" aria-pressed="' + (cur === k) + '">' + of[k][0] + '</button>'; }).join('') + '</div></div>';
    }
    var plan = planned(c), kd = kindOf(c);
    var settings = !adm ? '' : '<section class="card" id="mngSet"><div class="card-h"><h2>הגדרות הקורס</h2></div>' +
      seg('set-level', lv, LEVELS, 'מי מקבל את הקורס', LEVELS[lv][3]) + seg('set-kind', kd, KINDS, 'סוג הקורס', KINDS[kd][2]) +
      (plan ? '<form class="cf mng-form" data-form="rename" novalidate><div class="f-row"><label for="mngT">שם הקורס</label><input class="in" id="mngT" name="title" maxlength="200" value="' + esc(c.title || '') + '"></div>' +
        '<div class="f-row"><label for="mngS">שורת משנה</label><input class="in" id="mngS" name="subtitle" maxlength="200" value="' + esc(c.subtitle || '') + '"></div>' +
        '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn ghost sm" type="submit">לשמור את השם</button>' +
        '<button class="mng-x" type="button" data-act="del-course" data-sure="למחוק את הקורס?">מחיקת הקורס</button></div></form>' +
        '<p class="rv-dim">הקורס בהקמה: התוכן שלו עוד לא באתר, ולכן הלומדים עוד לא רואים אותו. כשהתוכן ייבנה, השם יגיע מקובצי התוכן.</p>' : '') +
      '<p class="rv-dim">' + (leveled() ? 'מי שכבר לומד/ת בקורס נשאר/ת בו גם אחרי נעילה או הסתרה, עד שמסירים אותו/ה מהרשימה.' : 'הסתרה ונעילה קובעות כרגע מה מוצג בקמפוס. קובצי התוכן עוד פתוחים לכל חשבון רשום.') + '</p></section>';
    return back + head + '<div class="cols mng-cols"><div class="col-main">' + asked + learners + '</div><div class="col-side">' + owners + settings + '</div></div>';
  }

  /* ---------- people and permissions ---------- */
  var SYS_W = { trainee: 'חניך/ה', lecturer: 'מרצה', commander: 'מפקד/ת', lead: 'סגל בכיר', senior: 'סגל בכיר', admin: 'ניהול' };
  function person(p) {
    var who = p.name || ml(p.email), tags = '';
    if (p.me) tags += '<span class="chip mng-off">זה החשבון שלך</span>';
    if (p.status === 'blocked') tags += '<span class="chip coral">חסום</span>';
    else if (p.status === 'pending') tags += '<span class="chip sun">' + (p.registered ? 'מחכה לאישור' : 'עוד לא נרשם/ה') + '</span>';
    if (p.role === 'admin') tags += '<span class="chip sun">מנהל/ת מערכת</span>';
    (p.owner_of || []).forEach(function (id) { tags += '<span class="chip pri">אחראי/ת: ' + esc(nameOf(id)) + '</span>'; });
    if (p.commander) tags += '<span class="chip vio">' + esc('מפקד/ת בקמפוס, ' + plural(+p.team || 0, 'אדם אחד', 'אנשים')) + '</span>';
    (p.commanders || []).forEach(function (e) { tags += '<span class="chip mng-off">' + esc('אצל המפקד/ת ' + cmdName(e)) + '</span>'; });
    (p.systems || []).forEach(function (s) { tags += '<span class="chip teal">' + esc(s.cohort + ', ' + (SYS_W[s.role] || s.role)) + '</span>'; });
    var n = (p.courses || []).length, acts = '';
    function b(act, label, sure, v) { return '<button class="btn ghost sm" type="button" data-act="' + act + '" data-id="' + esc(p.id) + '" data-mail="' + esc(p.email) + '"' + (v ? ' data-v="' + v + '"' : '') + (sure ? ' data-sure="' + esc(sure) + '"' : '') + '>' + label + '</button>'; }
    if (ST.people.commanders && p.status === 'active') acts += p.commander ? b('cmd-off', 'להסיר את המינוי כמפקד/ת', cmdSure(+p.team || 0)) : b('cmd-on', 'למנות למפקד/ת בקמפוס', '');
    if (!p.me) {
      if (p.status === 'pending' && p.registered) acts += b('user-status', 'לאשר את החשבון', '', 'active');
      if (p.status === 'blocked') acts += b('user-status', 'לבטל את החסימה', '', 'active');
      else acts += b('user-status', 'לחסום', 'לחסום את החשבון?', 'blocked');
      if (window.CampusAuth && window.CampusAuth.isUser && window.CampusAuth.isUser(p.email)) acts += b('pw-reset', 'לאפס סיסמה', 'לאפס את הסיסמה?');
      if (p.status === 'active') acts += p.role === 'admin' ? b('user-role', 'להסיר ניהול מערכת', 'להסיר את הניהול?', 'student') : b('user-role', 'למנות למנהל/ת מערכת', 'למנות למנהל/ת מערכת?', 'admin');
    }
    return '<li class="mng-p" data-s="' + esc((who + ' ' + p.email).toLowerCase()) + '" data-person="' + esc(p.id) + '"><span class="av" aria-hidden="true">' + esc(K.first(who) || '·') + '</span>' +
      '<span class="grow"><b>' + esc(who) + '</b><small><bdi>' + esc(p.name ? ml(p.email) : '') + '</bdi>' + esc((p.name ? ', ' : '') + 'נרשם/ה ב-' + K.dateOf(p.created_at) + (n ? ', ' + plural(n, 'קורס אחד', 'קורסים') : '')) + '</small>' +
      (tags ? '<span class="mng-chips">' + tags + '</span>' : '') + '</span>' +
      (acts ? '<details class="mng-more"><summary aria-label="' + esc('פעולות על החשבון של ' + who) + '">פעולות</summary><div class="mng-more-b">' + acts + '</div></details>' : '') + '</li>';
  }
  function cmdName(mail) {
    var L = (ST.people && ST.people.commanders) || [];
    for (var i = 0; i < L.length; i++) if (L[i].email === mail) return L[i].name || ml(mail);
    return ml(mail);
  }
  function cmdSure(n) { return n ? 'להסיר את המינוי ואת רשימת האנשים (' + n + ')?' : 'להסיר את המינוי?'; }
  /* the commanders of the campus: who they are, how many people each has, the way to each list, and the appointment by email */
  function commandersCard() {
    var C = ST.people.commanders;
    if (!C) return '';
    return '<section class="card" id="mngCmds"><div class="card-h"><h2>מפקדים בקמפוס</h2>' + (C.length ? '<small class="num">' + C.length + '</small>' : '') + '</div>' +
      (C.length ? '<ul class="mng-pl">' + C.map(function (c) {
        var who = c.name || ml(c.email), n = +c.people || 0;
        return '<li class="mng-p" data-cmd="' + esc(c.email) + '"><span class="av" aria-hidden="true">' + esc(K.first(who) || '·') + '</span><span class="grow"><b>' + esc(who) + '</b><small><bdi>' + esc(c.name ? ml(c.email) : '') + '</bdi>' +
          esc((c.name ? ', ' : '') + (n ? plural(n, 'אדם אחד', 'אנשים') : 'עוד בלי אנשים') + (c.joined ? '' : ', עוד לא נכנס/ה לאתר')) + '</small></span>' +
          '<a class="link mng-go" href="#/manage/team/' + encodeURIComponent(c.email) + '" aria-label="' + esc('האנשים של ' + who) + '">לרשימה</a>' +
          '<button class="mng-x" type="button" data-act="cmd-off" data-mail="' + esc(c.email) + '" data-sure="' + esc(cmdSure(n)) + '">הסרה</button></li>';
      }).join('') + '</ul>' : '<p class="rv-dim">עוד לא מונו מפקדים.</p>') +
      '<form class="mng-row" data-form="commander" novalidate><label class="grow"><span class="mng-lb">מינוי מפקד/ת לפי מייל או שם משתמש</span><input class="in" name="email" type="text" inputmode="email" autocapitalize="none" spellcheck="false" dir="ltr" autocomplete="off" placeholder="name@example.com"></label><button class="btn ghost sm" type="submit">למנות</button></form><p class="f-msg" role="status" hidden></p>' +
      '<p class="rv-dim">מפקד/ת מוסיף/ה את האנשים שלו/ה לפי מייל, ורואה את ההתקדמות שלהם בקורסים הדיגיטליים: נושאים ופרקים, ימי הלימוד האחרונים והרצף. אפשר למנות גם מי שעוד לא נכנס לאתר.</p></section>';
  }
  /* Who gets into the campus: the one setting of the registration (campus.settings registration_mode), for an admin.
     Open since 2026-12-21 by the user's decision. A change is asked twice, as every step here that is hard to take back. */
  var REG = { open: ['פתוחה', 'כל מי שנרשם נכנס מיד לקמפוס, בלי אישור.', 'לפתוח לכולם?', 'ההרשמה פתוחה: מי שנרשם נכנס מיד.'],
    approval: ['באישור', 'מי שנרשם מחכה עד שמנהל/ת מערכת מאשר/ת את החשבון. מי שאושר מראש לפי מייל נכנס מיד.', 'להעביר לאישור?', 'ההרשמה באישור: מי שנרשם מחכה לאישור כאן.'],
    invite: ['בהזמנה', 'נרשם רק מי שאושר או הוזמן מראש לפי מייל.', 'רק בהזמנה?', 'ההרשמה בהזמנה בלבד.'] };
  function regCard() {
    var cur = REG[ST.mode];
    if (!cur) return '';                                          /* the account did not say: nothing to show, nothing to press */
    return '<section class="card" id="mngReg"><div class="card-h"><h2>ההרשמה לקמפוס</h2></div>' +
      '<div class="set-l"><span class="grow"><b>מי נכנס לקמפוס</b><small>' + esc(cur[1]) + '</small></span><div class="seg" role="group" aria-label="מי נכנס לקמפוס">' +
      ['open', 'approval', 'invite'].map(function (k) {
        return '<button type="button" data-act="set-reg" data-v="' + k + '" aria-pressed="' + (k === ST.mode) + '"' + (k === ST.mode ? '' : ' data-sure="' + esc(REG[k][2]) + '"') + '>' + esc(REG[k][0]) + '</button>';
      }).join('') + '</div></div>' +
      '<p class="rv-dim">ההגדרה קובעת מי נכנס לקמפוס ולקורסים הדיגיטליים. לקורס פרונטלי מצטרפים בבקשה נפרדת, וסגל הקורס מאשר אותה.</p></section>';
  }
  function peoplePage() {
    if (!ST.people) return '<section class="card mng-msg"><b>רשימת האנשים לא נטענה</b><p class="rv-dim">' + esc(ST.perr) + '</p><button class="btn ghost sm" type="button" data-act="people-again">לנסות שוב</button></section>';
    var P = ST.people.people, I = ST.people.invited, wait = waitingAccounts();
    var waitCard = wait.length ? '<section class="card mng-wait" id="mngWait"><div class="card-h"><h2>מחכים לאישור</h2><small class="num">' + wait.length + '</small></div><ul class="mng-pl">' + wait.map(function (p) {
      var who = p.name || ml(p.email);
      return '<li class="mng-p" data-person="' + esc(p.id) + '"><span class="av" aria-hidden="true">' + esc(K.first(who) || '·') + '</span><span class="grow"><b>' + esc(who) + '</b><small><bdi>' + esc(ml(p.email)) + '</bdi>' + esc(', נרשם/ה ב-' + K.dateOf(p.created_at)) + '</small></span>' +
        '<button class="btn pri sm" type="button" data-act="user-status" data-id="' + esc(p.id) + '" data-v="active">לאשר</button>' +
        '<button class="mng-x" type="button" data-act="user-status" data-id="' + esc(p.id) + '" data-v="blocked" data-sure="לחסום את החשבון?">לחסום</button></li>';
    }).join('') + '</ul>' + (ST.mode === 'open' ? '<p class="rv-dim">ההרשמה פתוחה עכשיו. מי שנרשם לפני כן נכנס בלחיצה אחת מדף החשבון שלו, ואפשר גם לאשר כאן.</p>' : '') + '</section>' : '';
    var ahead = '<section class="card" id="mngAhead"><div class="card-h"><h2>אישור מראש לפי מייל</h2></div>' +
      '<form class="cf" data-form="ahead" novalidate><div class="f-row"><label for="mngAh">כתובות מייל</label><textarea class="in" id="mngAh" name="emails" rows="3" dir="ltr" spellcheck="false" placeholder="name@example.com" aria-describedby="mngAhH"></textarea>' +
      '<small class="f-help" id="mngAhH">כתובת בכל שורה, או מופרדות בפסיק. עד 200 בפעם אחת. ' + (ST.mode === 'open' ? 'כל עוד ההרשמה פתוחה אין בזה צורך: כל מי שנרשם נכנס מיד.' : 'מי שברשימה נכנס ומאושר מיד, בלי לחכות.') + '</small></div>' +
      '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn pri sm" type="submit">לאשר מראש</button></div></form>' +
      (ST.res && ST.res.k === 'ahead' ? resultLine(ST.res.r, { active: 'אושרו עכשיו', invited: 'יאושרו בכניסה הראשונה', blocked: 'חסומים', invalid: 'לא תקינות' }) : '') +
      '<form class="mng-row" data-form="admin" novalidate><label class="grow"><span class="mng-lb">מנהל/ת מערכת נוסף/ת, לפי מייל או שם משתמש</span><input class="in" name="email" type="text" inputmode="email" autocapitalize="none" spellcheck="false" dir="ltr" autocomplete="off" placeholder="name@example.com"></label><button class="btn ghost sm" type="submit" data-sure="למנות למנהל/ת מערכת?">למנות</button></form><p class="f-msg" role="status" hidden></p>' +
      '<p class="rv-dim">מנהל/ת מערכת רואה ומנהל/ת הכל: חשבונות, קורסים, הרשאות ופניות.</p></section>';
    var all = '<section class="card" id="mngAll"><div class="card-h"><h2>כל החשבונות</h2><small class="num">' + P.length + '</small></div>' +
      '<input class="in mng-q" id="mngQ" type="search" placeholder="חיפוש לפי שם או מייל" aria-label="חיפוש חשבון" value="' + esc(ST.q) + '">' +
      '<ul class="mng-pl">' + P.map(person).join('') + '</ul><p class="rv-dim mng-none" hidden>אין חשבון שמתאים לחיפוש.</p></section>';
    var inv = I.length ? '<section class="card" id="mngInvited"><div class="card-h"><h2>הוזמנו ועוד לא נכנסו</h2><small class="num">' + I.length + '</small></div><ul class="mng-pl">' + I.map(function (w) {
      var what = [];
      if (w.role === 'admin') what.push('מנהל/ת מערכת');
      (w.owner_of || []).forEach(function (id) { what.push('אחראי/ת: ' + nameOf(id)); });
      if (w.commander) what.push('מפקד/ת בקמפוס');
      (w.team_of || []).forEach(function (e) { what.push('אצל המפקד/ת ' + cmdName(e)); });
      (w.courses || []).forEach(function (id) { what.push('לומד/ת: ' + nameOf(id)); });
      if (!what.length || w.system) what.push('אישור מראש');
      return '<li class="mng-p"><span class="av" aria-hidden="true">' + K.ic('mail') + '</span><span class="grow"><b><bdi>' + esc(ml(w.email)) + '</bdi></b><small>' + esc(what.join(', ') + (w.created_at ? ', מ-' + K.dateOf(w.created_at) : '')) + '</small></span>' +
        '<button class="mng-x" type="button" data-act="cancel-invite" data-mail="' + esc(w.email) + '" data-sure="לבטל את כל מה שמחכה לכתובת?">ביטול</button></li>';
    }).join('') + '</ul></section>' : '';
    return '<div class="cols mng-cols"><div class="col-main">' + waitCard + all + '</div><div class="col-side">' + regCard() + ahead + commandersCard() + inv + '</div></div>';
  }

  /* ---------- the people of a commander ---------- */
  var TSTATE = { invited: ['הוזמן/ה, עוד לא נכנס/ה', 'vio'], pending: ['החשבון מחכה לאישור', 'sun'], blocked: ['החשבון חסום', 'coral'] };
  function teamRow(p) {
    var who = p.name || ml(p.email), st = TSTATE[p.state], S = p.state === 'active' ? sumOf(p.sum) : null, prog = '';
    if (S) {
      prog = S.rows.map(function (r) {
        var pct = r.l[1] ? Math.round(r.l[0] / r.l[1] * 100) : r.ch[1] ? Math.round(r.ch[0] / r.ch[1] * 100) : 0, name = K.courseName(r.id) || r.id;
        return '<div class="tm-c"><span class="tm-n">' + esc(name) + '</span><span class="meter" role="img" aria-label="' + esc(name + ': ' + pct + ' אחוז') + '"><i style="width:' + pct + '%"></i></span>' +
          '<span class="tm-v num">' + esc(inCourseText(r)) + '</span></div>';
      }).join('');
      var act = [];
      if (S.day) act.push('למידה אחרונה ' + agoText(S.ago, S.day));
      if (S.streak > 1) act.push('רצף של ' + K.days(S.streak));
      if (S.week) act.push(S.week === 1 ? 'יום למידה אחד בשבוע האחרון' : S.week + ' ימי למידה בשבוע האחרון');
      var actT = act.join(', ') || (prog ? '' : 'עוד אין התקדמות שמורה בחשבון');
      prog = (prog ? '<div class="tm-cs">' + prog + '</div>' : '') + (actT ? '<small class="tm-act">' + esc(actT) + '</small>' : '');
    }
    return '<li class="mng-p tm-p" data-s="' + esc((who + ' ' + p.email).toLowerCase()) + '" data-member="' + esc(p.email) + '"><span class="av" aria-hidden="true">' + esc(K.first(who) || '·') + '</span>' +
      '<span class="grow"><b>' + esc(who) + '</b><small><bdi>' + esc(p.name ? ml(p.email) : '') + '</bdi></small></span>' + (st ? '<span class="chip ' + st[1] + '">' + esc(st[0]) + '</span>' : '') +
      '<button class="mng-x" type="button" data-act="rm-team" data-mail="' + esc(p.email) + '" data-sure="להסיר מהרשימה?">הסרה</button>' +
      (prog ? '<div class="tm-b">' + prog + '</div>' : '') + '</li>';
  }
  function teamPage(mail) {
    var back = mail ? '<a class="back" href="#/manage/people">' + K.ic('chev', 'flip') + 'לאנשים והרשאות</a>' : '';
    if (ST.tst === 'soon') return back + '<section class="card mng-msg"><b>המסך הזה ייפתח בקרוב</b><p class="rv-dim">שכבת המפקדים של הקמפוס עוד לא הותקנה בבסיס הנתונים. אחרי ההתקנה הרשימה נפתחת כאן, בלי שינוי נוסף.</p></section>';
    if (ST.tst === 'err') return back + '<section class="card mng-msg"><b>רשימת האנשים לא נטענה</b><p class="rv-dim">' + esc(ST.terr) + '</p><button class="btn ghost sm" type="button" data-act="team-again">לנסות שוב</button></section>';
    if (ST.tst !== 'ok' || !ST.team) return back + '<p class="app-load">טוען את האנשים…</p>';
    var T = ST.team, P = T.people || [], cm = T.commander || {}, mine = !!T.mine, who = cm.name || ml(cm.email) || ml(mail);
    var inv = P.filter(function (p) { return p.state === 'invited'; }).length, n = P.length - inv;
    var head = mine ? '' : '<div class="mng-ch"><div><h2>' + esc('האנשים של ' + who) + '</h2><p class="rv-dim"><bdi>' + esc(cm.name ? ml(cm.email) : '') + '</bdi>' + (cm.joined ? '' : esc((cm.name ? ', ' : '') + 'עוד לא נכנס/ה לאתר')) + '</p></div></div>';
    var list = '<section class="card" id="mngTeam"><div class="card-h"><h2>' + (mine ? 'האנשים שלי' : 'האנשים') + '</h2><small class="num">' + esc((n ? plural(n, 'אדם אחד', 'אנשים') : '') + (n && inv ? ', ' : '') + (inv ? inv + ' הוזמנו ועוד לא נכנסו' : '')) + '</small></div>' +
      adder('להוסיף אנשים', !P.length, '<form class="cf mng-inv" data-form="team" novalidate><div class="f-row"><label for="mngTm">הוספת אנשים לפי מייל או שם משתמש</label>' +
      '<textarea class="in" id="mngTm" name="emails" rows="3" dir="ltr" spellcheck="false" placeholder="name@example.com" aria-describedby="mngTmH"></textarea>' +
      '<small class="f-help" id="mngTmH">כתובת בכל שורה, או מופרדות בפסיק. עד 200 בפעם אחת. מי שכבר רשום לאתר מצורף מיד; מי שעוד לא, מצורף בכניסה הראשונה שלו עם Google, והחשבון שלו מאושר.</small></div>' +
      '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn pri sm" type="submit">להוסיף לרשימה</button></div></form>') +
      (ST.res && ST.res.k === 'team' ? resultLine(ST.res.r, { added: 'צורפו לרשימה', invited: 'הוזמנו ויצורפו בכניסה הראשונה', self: 'היא הכתובת של המפקד/ת, ולא צורפה', blocked: 'חסומים', invalid: 'לא תקינות' }) : '') +
      (P.length > 8 ? '<input class="in mng-q" id="mngQ" type="search" placeholder="חיפוש לפי שם או מייל" aria-label="חיפוש ברשימה" value="' + esc(ST.q) + '">' : '') +
      (P.length ? '<ul class="mng-pl">' + P.map(teamRow).join('') + '</ul><p class="rv-dim mng-none" hidden>אין ברשימה מי שמתאים לחיפוש.</p>' : '<p class="rv-dim">' + (mine ? 'עוד לא הוספת אנשים. מוסיפים לפי כתובת המייל שאיתה נכנסים לאתר.' : 'עוד אין אנשים ברשימה הזו.') + '</p>') + '</section>';
    var about = '<section class="card" id="mngTeamAbout"><div class="card-h"><h2>מה רואים כאן</h2></div>' +
      '<p class="rv-dim">לכל אחד ואחת: שם, מייל, כמה נושאים ופרקים הושלמו בכל קורס דיגיטלי, מתי למדו לאחרונה והרצף. לא רואים תשובות, תוצאות של מבחנים או פרטים אישיים אחרים.</p>' +
      '<p class="rv-dim">ההתקדמות מתעדכנת כשלומדים מחוברים לחשבון. מי שנוסף לרשימה רואה במסך "ההתקדמות שלי" מי המפקד/ת שלו בקמפוס, ומה מוצג.</p>' +
      '<p class="rv-dim">הרשימה הזו שייכת לקמפוס הדיגיטלי. מפקדי קורס פרונטלי מנהלים את המחזור שלהם במערכת של הקורס.</p></section>';
    return back + head + '<div class="cols mng-cols"><div class="col-main">' + list + '</div><div class="col-side">' + about + '</div></div>';
  }

  /* ---------- the inbox ---------- */
  var QST = { 'new': ['חדשה', 'sun'], in_work: ['בטיפול', 'pri'], done: ['טופלה', 'ok'] };
  var QKEYS = { topic: 'נושא', text: 'הפנייה', title: 'שם הקורס', field: 'תחום', unit: 'היחידה או הגוף', audience: 'מי הלומדים', learners: 'כמה לומדים בשנה', format: 'איך הקורס מתקיים היום',
    goal: 'מה צריך לדעת בסוף הקורס', materials: 'חומרים קיימים', when: 'מתי צריך', note: 'משהו נוסף' };
  function labelOf(kind, key) {
    var defs = (ST.forms && ST.forms[kind === 'course' ? 'course_request' : 'contact']) || [];
    for (var i = 0; i < defs.length; i++) if (defs[i].key === key) return defs[i].label;
    return QKEYS[key] || key;
  }
  function inquiry(q) {
    var d = q.details || {}, st = QST[q.status] || [q.status, ''], f = q.from || {}, course = q.kind === 'course', open = q.status !== 'done', typed = ST.typed[q.id] || q;
    var title = course ? String(d.title || 'בקשה לקורס חדש') : String(d.topic || 'פנייה');
    var defs = (ST.forms && ST.forms[course ? 'course_request' : 'contact']) || [], keys = defs.map(function (x) { return x.key; });
    Object.keys(d).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); });
    var kv = keys.filter(function (k) { return d[k] != null && d[k] !== '' && !(course ? k === 'title' : k === 'topic'); }).map(function (k) {
      return '<dt>' + esc(labelOf(q.kind, k)) + '</dt><dd>' + esc(d[k]) + '</dd>'; }).join('');
    var from = '<small class="mng-from">' + esc('מאת ' + (f.name || 'חשבון בלי שם')) + ', <bdi>' + esc(ml(f.email)) + '</bdi>' + (f.phone ? ', <bdi>' + esc(f.phone) + '</bdi>' : '') +
      esc(', ' + K.dateOf(q.created_at)) + (f.status && f.status !== 'active' ? ', <span class="chip sun">' + (f.status === 'blocked' ? 'חשבון חסום' : 'החשבון מחכה לאישור') + '</span>' : '') + '</small>';
    var linked = q.course_id ? '<a class="link" href="#/manage/course/' + esc(q.course_id) + '">לקורס שנפתח: ' + esc(nameOf(q.course_id)) + '</a>' : '';
    if (!open) {
      return '<article class="card mng-inq done" data-q="' + (+q.id || 0) + '"><div class="row"><span class="chip ' + (course ? 'vio' : 'teal') + '">' + (course ? 'בקשה לקורס' : 'פנייה') + '</span><b class="grow">' + esc(title) + '</b><span class="chip ' + st[1] + '">' + esc(st[0]) + '</span></div>' + from +
        (q.reply ? '<p class="inq-r"><b>התשובה שנשלחה: </b>' + esc(q.reply) + '</p>' : '') + (linked ? '<div>' + linked + '</div>' : '') +
        '<div class="mng-acts"><button class="btn ghost sm" type="button" data-act="q-reopen" data-id="' + (+q.id || 0) + '">לפתוח מחדש</button></div></article>';
    }
    return '<article class="card mng-inq" data-q="' + (+q.id || 0) + '"><div class="row"><span class="chip ' + (course ? 'vio' : 'teal') + '">' + (course ? 'בקשה לקורס' : 'פנייה') + '</span><b class="grow">' + esc(title) + '</b><span class="chip ' + st[1] + '">' + esc(st[0]) + '</span></div>' + from +
      (kv ? '<dl class="mng-kv">' + kv + '</dl>' : '') +
      (course ? (linked ? '<div>' + linked + '</div>' : ST.qc === q.id ? newCourseForm(q) : '<div class="mng-acts"><button class="btn ghost sm" type="button" data-act="q-course" data-id="' + (+q.id || 0) + '">' + K.ic('plus') + 'לפתוח קורס בהקמה מהבקשה</button></div>') : '') +
      '<form class="cf mng-ans" data-form="answer" data-id="' + (+q.id || 0) + '" novalidate><div class="f-row"><label for="mngR' + (+q.id || 0) + '">תשובה לפונה</label>' +
      '<textarea class="in" id="mngR' + (+q.id || 0) + '" name="reply" rows="3" maxlength="2000">' + esc(typed.reply || '') + '</textarea><small class="f-help">הפונה רואה את התשובה בעמוד שממנו שלח/ה.</small></div>' +
      '<div class="f-row"><label for="mngN' + (+q.id || 0) + '">הערה לצוות</label><input class="in" id="mngN' + (+q.id || 0) + '" name="note" maxlength="2000" value="' + esc(typed.note || '') + '"><small class="f-help">רק מנהלי הקמפוס רואים אותה.</small></div>' +
      '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn pri sm" type="submit" name="st" value="done">לשמור ולסמן כטופלה</button><button class="btn ghost sm" type="submit" name="st" value="in_work">לשמור, עדיין בטיפול</button></div></form></article>';
  }
  function inboxPage() {
    if (!ST.inbox) return '<section class="card mng-msg"><b>הפניות לא נטענו</b><p class="rv-dim">' + esc(ST.ierr) + '</p><button class="btn ghost sm" type="button" data-act="inbox-again">לנסות שוב</button></section>';
    var all = ST.inbox.inquiries, n = { open: 0, done: 0 };
    all.forEach(function (q) { n[q.status === 'done' ? 'done' : 'open']++; });
    var list = all.filter(function (q) { return (q.status === 'done') === (ST.f === 'done'); });
    return '<div class="seg mng-f" role="group" aria-label="אילו פניות להציג"><button type="button" data-act="q-filter" data-v="open" aria-pressed="' + (ST.f !== 'done') + '">פתוחות (' + n.open + ')</button>' +
      '<button type="button" data-act="q-filter" data-v="done" aria-pressed="' + (ST.f === 'done') + '">טופלו (' + n.done + ')</button></div>' +
      (list.length ? '<div class="mng-list">' + list.map(inquiry).join('') + '</div>'
        : '<section class="card mng-msg"><b>' + (ST.f === 'done' ? 'עוד אין פניות שטופלו' : 'אין פניות פתוחות') + '</b><p class="rv-dim">' + (ST.f === 'done' ? 'פנייה שסומנה כטופלה תופיע כאן.' : 'פנייה חדשה מ"יצירת קשר" או מ"בקשה לקורס חדש" תופיע כאן.') + '</p></section>') +
      '<p class="rv-dim">עוד אין הודעה במייל על פנייה חדשה: המספר ליד "ניהול הקמפוס" בתפריט מראה כמה מחכות.</p>';
  }

  /* ---------- actions ---------- */
  function formSay(f, text, tone) {
    var n = f.querySelector('.f-msg') || (f.nextElementSibling && /f-msg/.test(f.nextElementSibling.className) ? f.nextElementSibling : null);
    if (n) { n.hidden = !text; n.textContent = text || ''; n.className = 'f-msg' + (tone ? ' ' + tone : ''); }
  }
  function busy(scope, on) { [].forEach.call((scope || EL).querySelectorAll('button'), function (b) { b.disabled = !!on; }); }
  /* one action: the call, then what to read again, then the screen with a line that says what happened */
  function run(scope, fn, args, after, done) {
    var tok = EL;
    busy(scope, true);
    return K.rpc(fn, args).then(function (r) {
      if (!alive(tok)) return;
      return Promise.resolve(after ? after(r) : null).then(function () { if (!alive(tok)) return; if (done) done(r); counted(); draw(); });
    }, function (e) {
      if (!alive(tok)) return;
      busy(scope, false);
      if (scope && scope.tagName === 'FORM') formSay(scope, K.errText(e), 'bad'); else { say(K.errText(e), 'bad'); draw(); }
    });
  }
  function reCourse() { return Promise.all([readCourse(ST.cid), readCourses().catch(function () {})]); }
  /* the list of a commander changed: for an admin also the accounts, whose numbers and tags count it */
  function reTeam() { return Promise.all([readTeam(ST.tkey || ''), ST.admin && ST.people ? readPeople() : null]); }
  /* the appointment of a commander changed: the list of people, and when it was this account, what the rest of the app knows of it */
  function reCmd(mail) {
    mail = String(mail || '').toLowerCase();
    return rePeople().then(function () {
      var mine = ST.people && ST.people.people.some(function (p) { return p.me && String(p.email || '').toLowerCase() === mail; });
      if (mine && K.acct) return K.acct(true).catch(function () {});
    });
  }
  function rePeople() { return Promise.all([readPeople(), readCourses().catch(function () {})]); }
  function unsure() { if (SURE) { SURE.textContent = SURE.getAttribute('data-label') || SURE.textContent; SURE.classList.remove('warn'); SURE = null; } }
  /* The long list of a screen: what the search lets through, and of that only the first ones. Hundreds of
     accounts are ninety screens on a phone, with everything else of the page under them. */
  var STEP = 30;
  function filter() {
    var q = ST.q.trim().toLowerCase(), box = document.getElementById('mngQ'), list = box && box.parentNode.querySelector('.mng-pl'), fit = 0;
    if (!list) return;
    [].forEach.call(list.children, function (li) {
      var ok = !q || (li.getAttribute('data-s') || '').indexOf(q) >= 0;
      if (ok) fit++;
      li.hidden = !ok || fit > ST.top;
    });
    var none = box.parentNode.querySelector('.mng-none'); if (none) none.hidden = fit > 0;
    var more = box.parentNode.querySelector('.mng-next'), left = fit - ST.top;
    if (left <= 0) { if (more) more.remove(); return; }
    if (!more) {
      more = document.createElement('button');
      more.type = 'button'; more.className = 'btn ghost sm mng-next'; more.setAttribute('data-act', 'more-rows');
      list.insertAdjacentElement('afterend', more);
    }
    more.textContent = 'להציג עוד (' + left + ')';
  }
  function moreRows(b) {
    var from = ST.top, list = b.previousElementSibling;
    ST.top += STEP; filter();
    /* the button may be gone now: the reader goes on from the first row that was added */
    var next = [].filter.call(list.children, function (li) { return !li.hidden; })[from];
    if (next && !b.isConnected) { next.tabIndex = -1; next.focus({ preventScroll: true }); }
  }
  function onInput(e) {
    var f = e.target && e.target.form;
    if (e.target && e.target.id === 'mngQ') { ST.q = e.target.value; ST.top = STEP; filter(); }
    else if (f && f.getAttribute('data-form') === 'answer') ST.typed[f.getAttribute('data-id')] = { reply: f.elements.reply.value, note: f.elements.note.value };
  }
  function onClick(e) {
    var b = e.target.closest && e.target.closest('[data-act]'), t = e.target.closest && e.target.closest('[data-act],[data-sure]');
    if (SURE && SURE !== t) unsure();           /* a press anywhere else takes the question back */
    if (!b || b.disabled) return;
    if (b.hasAttribute('data-sure') && SURE !== b) { SURE = b; b.setAttribute('data-label', b.textContent); b.textContent = b.getAttribute('data-sure'); b.classList.add('warn'); return; }
    SURE = null;
    var act = b.getAttribute('data-act'), v = b.getAttribute('data-v'), id = b.getAttribute('data-id'), mail = b.getAttribute('data-mail'), row = b.closest('li,article,section') || EL;
    say('');
    if (act === 'reload') { ST = fresh(); draw(); load(); }
    else if (act === 'course-again') show();
    else if (act === 'team-again') show();
    else if (act === 'more-rows') moreRows(b);
    else if (act === 'rm-team') run(row, 'team_remove', { p_email: mail, p_commander: ST.tkey || null }, reTeam, function () { ST.res = null; say('הוסר/ה מהרשימה. החשבון וההתקדמות שלו/ה לא השתנו.'); });
    else if (act === 'cmd-on') run(row, 'admin_set_commander', { p_email: mail, p_on: true }, function () { return reCmd(mail); }, function () { say('מונה/תה למפקד/ת בקמפוס. עכשיו אפשר להוסיף אנשים לרשימה שלו/ה.'); });
    else if (act === 'cmd-off') run(row, 'admin_set_commander', { p_email: mail, p_on: false }, function () { return reCmd(mail); }, function () { say('המינוי הוסר, והרשימה נמחקה. החשבונות של האנשים לא השתנו.'); });
    else if (act === 'people-again') { busy(row, true); readPeople().then(function () { counted(); draw(); }); }
    else if (act === 'inbox-again') { busy(row, true); readInbox().then(function () { counted(); draw(); }); }
    else if (act === 'add-course' || act === 'add-course-x') { ST.add = act === 'add-course'; draw(); if (ST.add) focusIn('[data-form="new-course"] .in'); }
    else if (act === 'q-course' || act === 'q-course-x') { ST.qc = act === 'q-course' ? +id : 0; draw(); if (ST.qc) focusIn('[data-form="new-course"] .in'); }
    else if (act === 'q-filter') { ST.f = v; ST.qc = 0; draw(); }
    else if (act === 'q-reopen') run(row, 'admin_set_inquiry', { p_id: +id, p_patch: { status: 'in_work' } }, readInbox, function () { ST.f = 'open'; say('הפנייה נפתחה מחדש.'); });
    else if (act === 'rm-learner') run(row, 'course_remove_learner', { p_course: ST.cid, p_email: mail }, reCourse, function () { ST.res = null; say('הוסר/ה מהקורס. החשבון עצמו לא השתנה.'); });
    else if (act === 'rm-owner') run(row, 'admin_set_course_owner', { p_course: ST.cid, p_email: mail, p_on: false }, reCourse, function () { say('האחריות על הקורס הוסרה.'); });
    else if (act === 'let-in') run(row, 'course_invite', { p_course: ST.cid, p_emails: [mail] }, reCourse, function () { ST.res = null; say('הגישה לקורס נפתחה.'); });
    else if (act === 'no-in') run(row, 'course_remove_learner', { p_course: ST.cid, p_email: mail }, reCourse, function () { ST.res = null; say('הבקשה לא אושרה.'); });
    else if (act === 'set-level' || act === 'set-kind') {
      if (b.getAttribute('aria-pressed') === 'true') return;
      /* the screens of the campus read it from the account, so the account is read again with it */
      run(document.getElementById('mngSet'), 'admin_save_course', { p_course: ST.cid, p: act === 'set-kind' ? { settings: { level: v } } : LEVELS[v][4] },
        function () { return Promise.all([reCourse(), K.acct ? K.acct(true).catch(function () {}) : null]); }, function () { say(act === 'set-kind' ? 'סוג הקורס נשמר.' : LEVELS[v][1] + '. ' + LEVELS[v][3]); });
    }
    else if (act === 'set-reg') {
      if (b.getAttribute('aria-pressed') === 'true' || !REG[v]) return;
      /* the rest of the app reads the mode from the account, so the account is read again with it */
      run(document.getElementById('mngReg'), 'admin_set_setting', { p_key: 'registration_mode', p_value: v }, function () {
        ST.mode = v;
        return Promise.all([readPeople(), K.acct ? K.acct(true).catch(function () {}) : null]);
      }, function () { say(REG[v][3]); });
    }
    else if (act === 'del-course') run(document.getElementById('mngSet'), 'admin_delete_course', { p_course: ST.cid }, function () { return Promise.all([readCourses(), readInbox()]); }, function () { say('הקורס נמחק.'); ST.keep = true; location.hash = '#/manage'; });
    else if (act === 'user-status') run(row, 'admin_set_user', { p_user: id, p_status: v }, rePeople, function () { say(v === 'blocked' ? 'החשבון נחסם.' : 'החשבון מאושר.'); });
    else if (act === 'user-role') run(row, 'admin_set_user', { p_user: id, p_role: v }, rePeople, function () { say(v === 'admin' ? 'מונה/תה למנהל/ת מערכת.' : 'ניהול המערכת הוסר מהחשבון.'); });
    /* there is no mail to send a link to: the admin gets a temporary password once, on this screen only, and passes it on */
    else if (act === 'pw-reset') {
      var tok = EL; busy(row, true);
      window.CampusAuth.resetPassword(id).then(function (r) { if (alive(tok)) say('הסיסמה של ' + r.username + ' אופסה. אחרי הכניסה מחליפים אותה בהגדרות, ב"הפרטים שלי". הסיסמה הזמנית, שמוצגת רק עכשיו: ' + r.password); },
        function (er) { if (alive(tok)) say(K.errText(er), 'bad'); }).then(function () { if (!alive(tok)) return; draw(); var nt = EL.querySelector('.mng-note'); if (nt) nt.scrollIntoView({ block: 'center' }); });
    }
    else if (act === 'cancel-invite') run(row, 'admin_cancel_invite', { p_email: mail }, rePeople, function () { say('ההזמנה בוטלה.'); });
  }
  function focusIn(sel) { var n = EL.querySelector(sel); if (n) try { n.focus(); } catch (e) {} }
  function onSubmit(e) {
    var f = e.target, kind = f.getAttribute && f.getAttribute('data-form');
    if (!kind) return;
    e.preventDefault();
    var sub = e.submitter, list, mail;
    if (SURE && SURE !== sub) unsure();
    formSay(f, '');
    if (kind === 'invite' || kind === 'ahead' || kind === 'team') {
      list = emails(f.elements.emails.value);
      if (!list.length) { formSay(f, 'צריך לפחות כתובת מייל או שם משתמש אחד.', 'bad'); f.elements.emails.focus(); return; }
      if (list.length > 200) { formSay(f, 'עד 200 כתובות בפעם אחת. יש כאן ' + list.length + '.', 'bad'); return; }
      if (kind === 'team') run(f, 'team_add', { p_emails: list, p_commander: ST.tkey || null }, function (r) { ST.res = { k: 'team', r: (r && r.results) || [] }; return reTeam(); }, null);
      else if (kind === 'invite') run(f, 'course_invite', { p_course: ST.cid, p_emails: list }, function (r) { ST.res = { k: 'invite', r: (r && r.results) || [] }; return reCourse(); }, null);
      else run(f, 'admin_invite', { p_emails: list }, function (r) { ST.res = { k: 'ahead', r: (r && r.results) || [] }; return readPeople(); }, null);
    } else if (kind === 'owner' || kind === 'admin' || kind === 'commander') {
      mail = ad(f.elements.email.value);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { formSay(f, 'צריך כתובת מייל מלאה או שם משתמש.', 'bad'); f.elements.email.focus(); return; }
      if (kind === 'admin') {
        if (sub && sub.hasAttribute('data-sure') && SURE !== sub) { SURE = sub; sub.setAttribute('data-label', sub.textContent); sub.textContent = sub.getAttribute('data-sure'); sub.classList.add('warn'); return; }
        SURE = null;
        run(f, 'admin_add_admin', { p_email: mail }, readPeople, function (r) { say(r && r.invited ? 'הכתובת תקבל ניהול מערכת בכניסה הראשונה שלה.' : 'מונה/תה למנהל/ת מערכת.'); });
      } else if (kind === 'commander') run(f, 'admin_set_commander', { p_email: mail, p_on: true }, function () { return reCmd(mail); }, function (r) { say(r && r.invited ? 'מונה/תה. המינוי ייכנס לתוקף בכניסה הראשונה לאתר, וכבר אפשר להוסיף אנשים לרשימה.' : 'מונה/תה למפקד/ת בקמפוס. עכשיו אפשר להוסיף אנשים לרשימה שלו/ה.'); });
      else run(f, 'admin_set_course_owner', { p_course: ST.cid, p_email: mail, p_on: true }, reCourse, function (r) { say(r && r.invited ? 'מונה/תה. האחריות תיכנס לתוקף בכניסה הראשונה לאתר.' : 'מונה/תה לאחראי/ת של הקורס.'); });
    } else if (kind === 'rename') {
      var t = String(f.elements.title.value || '').trim();
      if (!t) { formSay(f, 'צריך שם לקורס.', 'bad'); f.elements.title.focus(); return; }
      run(f, 'admin_save_course', { p_course: ST.cid, p: { title: t, subtitle: String(f.elements.subtitle.value || '').trim() } }, reCourse, function () { say('השם נשמר.'); });
    } else if (kind === 'new-course') {
      var id = String(f.elements.id.value || '').trim().toLowerCase(), title = String(f.elements.title.value || '').trim(), qid = +f.getAttribute('data-q') || 0, set = {};
      if (!/^[a-z][a-z0-9]{1,39}$/.test(id)) { formSay(f, 'המזהה: אות קטנה באנגלית ואחריה אותיות קטנות או ספרות, בלי רווחים.', 'bad'); f.elements.id.focus(); return; }
      if (courseOf(id) || K.built(id)) { formSay(f, 'כבר יש קורס עם המזהה הזה.', 'bad'); f.elements.id.focus(); return; }
      if (!title) { formSay(f, 'צריך שם לקורס.', 'bad'); f.elements.title.focus(); return; }
      ['field', 'unit'].forEach(function (k) { var x = String(f.elements[k].value || '').trim(); if (x) set[k] = x; });
      set.level = KINDS[f.elements.level.value] ? f.elements.level.value : 'base';
      run(f, 'admin_save_course', { p_course: id, p: { title: title, subtitle: String(f.elements.subtitle.value || '').trim(), status: 'hidden', settings: set } }, function () {
        var link = qid ? K.rpc('admin_set_inquiry', { p_id: qid, p_patch: { course_id: id, status: 'in_work' } }).catch(function () {}) : null;
        return Promise.resolve(link).then(function () { return Promise.all([readCourses(), qid ? readInbox() : null]); });
      }, function () { ST.add = false; ST.qc = 0; say('הקורס נפתח, מוסתר. עכשיו אפשר למנות לו אחראי/ת ולהזמין לומדים.'); ST.keep = true; location.hash = '#/manage/course/' + id; });
    } else if (kind === 'answer') {
      var st = sub && sub.value === 'in_work' ? 'in_work' : 'done';
      run(f, 'admin_set_inquiry', { p_id: +f.getAttribute('data-id'), p_patch: { status: st, reply: String(f.elements.reply.value || '').trim(), note: String(f.elements.note.value || '').trim() } }, readInbox,
        function () { delete ST.typed[f.getAttribute('data-id')]; say(st === 'done' ? 'נשמר. הפנייה סומנה כטופלה, והתשובה מוצגת לפונה.' : 'נשמר. הפנייה בטיפול.'); });
    }
  }
  function onHash() {
    if (!EL || !EL.isConnected) { window.removeEventListener('hashchange', onHash); return; }
    if (!/^#\/manage(\/|$)/.test(location.hash)) return;
    var keep = ST.note && ST.keep; ST.keep = false;
    if (!keep) ST.note = null;
    ST.res = null; ST.q = ''; ST.top = STEP; ST.add = ST.adds = false; ST.qc = 0;
    show(); window.scrollTo(0, 0);
  }
  function mount(el, kit) {
    K = kit; EL = el; ST = fresh();
    el.addEventListener('click', onClick); el.addEventListener('submit', onSubmit); el.addEventListener('input', onInput); el.addEventListener('toggle', onToggle, true);
    window.removeEventListener('hashchange', onHash); window.addEventListener('hashchange', onHash);
    draw(); load();
  }
  window.CampusManage = { mount: mount };
})();
