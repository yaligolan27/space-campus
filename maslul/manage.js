/* The management of the campus (#/manage/…) [core]: drawn inside the screens of maslul/app.js, loaded only for who manages.

     #/manage                 what the account opens on: an admin the overview, who is responsible for a course the courses, a
                              manager their people
     #/manage/people          an admin: every account, who waits for approval, who was invited; one course for several people
                              at once, and the list as a table for Excel
     #/manage/person/<id>     an admin: one account, all of it: progress and results by chapter, the days it learned, its
                              access to every course, its managers, what was done to it, and the steps on it (roles, block, delete)
     #/manage/courses         the courses: for an admin all of them, for who is responsible for a course their own
     #/manage/course/<id>     one course: who asks for access, its learners, who is responsible for it, and its settings
     #/manage/access          an admin: who gets every course, the managers and what each may give, the admins, the registration
     #/manage/links           the links that invite: to courses, to the list of a manager, or both
     #/manage/messages        an admin and a manager: writing to the learners, and who read it
     #/manage/inbox           an admin: what was written to the team, the answer, and opening a planned course from a request
     #/manage/log             an admin: what was done in the campus, and by whom
     #/manage/team            a manager: their own people, their progress and results, and the courses they may give them
     #/manage/team/<email>    an admin: the same screen for one manager

   Three kinds of accounts manage: an admin of the system ("מנהל/ת מערכת"), a manager of people ("מנהל/ת", in the database
   campus_commanders) and who is responsible for a course. Who may do what is decided by the database (docs/campus-roles.md):
   every call here is an RPC that checks the caller, so these screens only show what the answer holds. The data is read when a screen
   opens, and after each action what it changed. Nothing else is drawn again without an action of the user, except that somebody new
   waits for an answer (heard()).
   The kit (given by app.js): esc, ic, hint, rpc, errText, dateOf, acct, courseName, courseIds, chapter, day, days, ago, built, kind, waiting, still, back, instead. */
(function () {
  'use strict';
  var K = null, EL = null, ST = null, SURE = null, LEFT = {};      /* LEFT: how every screen was left, by its address (comes()) */

  function fresh() {
    return { st: 'load', err: '', admin: false, courses: [], people: null, perr: '', inbox: null, ierr: '', forms: null,
      cid: '', cp: null, cst: '', cerr: '', note: null, keep: false, res: null, q: '', top: STEP, f: 'open', add: false, adds: false, qc: 0,
      cmd: false, tkey: null, team: null, tst: '', terr: '', mode: '', typed: {},
      R: {}, acts: 0, asks: false, told: null, pf: '', pick: false, sel: {}, open: {}, nl: '', wr: null, bulk: '' };      /* acts: how many actions were done here; asks, told: heard(). R: what one screen read for itself (want); pick, sel: several people at once; nl: the link that was just made;
      wr: the message that is being written (to, mails, text); bulk: what is done to the people that were picked.
      typed: the answers of the inbox that were written and not saved yet, by inquiry */
  }
  function esc(v) { return K.esc(v == null ? '' : String(v)); }
  function alive(tok) { return EL === tok && tok.isConnected; }
  function where() {
    var h = location.hash, m;
    if ((m = /^#\/manage\/course\/([a-z0-9][a-z0-9_-]*)$/.exec(h))) return { tab: 'course', id: m[1] };
    if ((m = /^#\/manage\/person\/([0-9a-z-]{1,40})$/.exec(h))) return { tab: 'person', id: m[1] };
    if ((m = /^#\/manage\/(people|courses|access|links|messages|inbox|log)$/.exec(h))) return { tab: m[1] };
    if (h === '#/manage/team') return { tab: 'team', mail: '' };
    if ((m = /^#\/manage\/team\/([^\/]+)$/.exec(h))) { try { m = decodeURIComponent(m[1]).trim().toLowerCase(); } catch (e) { m = ''; } return { tab: 'team', mail: m }; }
    m = home();
    return m === 'team' ? { tab: 'team', mail: '' } : { tab: m };
  }
  function home() {
    var h = K.hint() || {};
    if (ST.st === 'ok') return ST.admin ? 'over' : !ST.courses.length && ST.cmd ? 'team' : 'courses';
    return h.a ? 'over' : !h.o && h.cm ? 'team' : 'courses';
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
  function titleOf(c) { return c.title || nameOf(c.course_id); }
  function planned(c) { return !!(c && c.settings && c.settings.stage === 'planned') && !K.built(c.course_id) && !(+c.topics > 0); }
  function waitingAccounts() { return (ST.people ? ST.people.people : []).filter(function (p) { return p.status === 'pending' && p.registered; }); }
  function newInquiries() { return ST.inbox && ST.inbox.counts ? +ST.inbox.counts['new'] || 0 : 0; }

  /* ---------- reading ---------- */
  function askPeople() { return K.rpc('manage_people'); }
  function gotPeople(r) {
    /* commanders: the managers of the campus, a list (null when the database has no such layer) */
    ST.people = { people: (r && r.people) || [], invited: (r && r.invited) || [], commanders: r && Array.isArray(r.commanders) ? r.commanders : null }; ST.perr = '';
    ST.people.people.forEach(function (p) { if (p.me && ST.people.commanders) ST.cmd = !!p.commander; });
  }
  function readPeople() { return askPeople().then(gotPeople, function (e) { ST.people = null; ST.perr = K.errText(e); }); }
  function askInbox() { return K.rpc('admin_inquiries', { p_status: null }); }
  function gotInbox(r) { ST.inbox = { counts: (r && r.counts) || {}, inquiries: (r && r.inquiries) || [] }; ST.ierr = ''; }
  function readInbox() { return askInbox().then(gotInbox, function (e) { ST.inbox = null; ST.ierr = K.errText(e); }); }
  function askCourses() { return K.rpc('manage_courses'); }
  function gotCourses(r) { ST.courses = (r && r.courses) || []; ST.admin = !!(r && r.is_admin); }
  function readCourses() { return askCourses().then(gotCourses); }
  function askCourse(id) { return K.rpc('course_people', { p_course: id }); }
  function askTeam(mail) { return K.rpc('my_team', { p_commander: mail || null }); }
  function readCourse(id) {
    var tok = EL;
    ST.cid = id; ST.cp = null; ST.cst = 'load'; ST.cerr = '';
    return askCourse(id).then(function (r) { if (alive(tok) && ST.cid === id) { ST.cp = r; ST.cst = 'ok'; } },
      function (e) { if (alive(tok) && ST.cid === id) { ST.cst = 'err'; ST.cerr = K.errText(e); } });
  }
  function readTeam(mail) {
    var tok = EL;
    ST.tkey = mail; ST.team = null; ST.tst = 'load'; ST.terr = '';
    return askTeam(mail).then(function (r) { if (alive(tok) && ST.tkey === mail) { ST.team = r || {}; ST.tst = 'ok'; } },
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
      /* the account as the database sees it now: the forms of the inquiries (an admin), and whether it is a manager */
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
  /* the number that waits for an answer, as the rows of the navigation show it. An admin has it all here; for a manager the
     database counts it (the requests of their people), so after an action the account is asked again */
  function counted(acted) {
    if (!K.waiting) return;
    if (ST.admin) { if (ST.people && ST.inbox) K.waiting(waits()); }
    else if (ST.cmd) { if (acted && K.acct) K.acct(true).then(function () { K.waiting(+(K.hint() || {}).ib || 0); }, function () {}); }
    else if (ST.courses.length) K.waiting(waits());
  }
  function waits() { return ST.admin ? newInquiries() + waitingAccounts().length + requests() : requests(); }
  /* Somebody signs up, writes or asks for a course while this screen stands open. The account note says how many wait (n), and the clock of
     the screens asks for it again (byClock() in maslul/app.js). A number other than the one that stands here means that the lists are old. They
     are read again aside, and drawn when all of them are here, with everything the reader is in the middle of (late()) and with what they look
     at in its place (steady()). An action in between, or a hand on the screen, and it waits for the next minute */
  function heard(n) {
    var tok = EL, w, h = location.hash, acts, R;
    if (!ST || ST.st !== 'ok' || ST.asks || !alive(EL) || !(ST.admin ? ST.people && ST.inbox : ST.courses.length)) return;
    if (n === waits()) { ST.told = null; return; }
    w = where(); if (n === ST.told || (w.tab === 'course' && ST.cst !== 'ok') || (w.tab === 'team' && ST.tst !== 'ok')) return;
    ST.asks = true; acts = ST.acts;
    var was = ST.R, own; ST.R = {}; own = needs(w); R = ST.R; ST.R = was;
    Promise.all([askCourses(), ST.admin && askPeople(), ST.admin && askInbox(), w.tab === 'course' && askCourse(w.id), w.tab === 'team' && askTeam(w.mail), own]).then(function (r) {
      if (!alive(tok)) return;
      ST.asks = false;
      if (ST.acts !== acts || location.hash !== h || !K.still() || Object.keys(R).some(function (k) { return R[k].st !== 'ok'; })) return;
      gotCourses(r[0]); if (r[1]) { gotPeople(r[1]); gotInbox(r[2]); } if (r[3]) ST.cp = r[3]; if (r[4]) ST.team = r[4]; ST.R = R;
      ST.told = n === waits() ? null : n;        /* two counts that go on differing are not asked about again and again */
      counted(); steady(late);
    }, function () { if (alive(tok)) ST.asks = false; });      /* the line fell: the lists stay as they are, and the clock asks again */
  }
  /* something may be added above what the reader looks at, and that does not move: the first name under the bar that stands on the screen only once */
  function steady(draw) {
    function names() { return [].slice.call(EL.querySelectorAll('h2,b,.mng-nm')); }
    function same(list, t) { return list.filter(function (x) { return x.textContent === t; }); }
    var a = names(), at = null, y;
    if (window.pageYOffset > 8) a.some(function (x) { y = x.getBoundingClientRect().top; if (y < 90 || same(a, x.textContent).length > 1) return false; at = x.textContent; return true; });
    draw();
    a = at && same(names(), at);
    if (a && a.length === 1) window.scrollBy(0, a[0].getBoundingClientRect().top - y);
  }
  /* the levels of access live in the database (docs/campus-roles.md). Until it has them a request for a course is not counted for
     the menu, and hiding a course only takes it off the screens */
  function leveled() { return !!((K.hint() || {}).cz || {}).s; }
  function requests() { return leveled() ? ST.courses.reduce(function (n, c) { return n + (+c.waiting || 0); }, 0) : 0; }

  /* ---------- the screen of the address ---------- */
  /* An answer that came after its screen was drawn (the numbers beside the people) is not something the user did: what they
     are in the middle of stays: what they wrote or chose in a form, a question that waits for a second press, the place in
     the search and the place of the keyboard */
  function late() {
    function key(b) { return ['act', 'id', 'mail', 'v', 'c'].map(function (k) { return b.getAttribute('data-' + k); }).join('|'); }
    function name(x) { return [x.tagName, key(x), x.getAttribute('href'), x.name, x.tagName === 'INPUT' ? x.value : x.textContent].join('|'); }
    var armed = SURE && key(SURE), at = document.activeElement, id = at && EL.contains(at) && at.id, from = id && at.selectionStart, n, wrote = typed(), on = at && at !== EL && EL.contains(at) && !id && name(at);
    draw();
    typed(wrote);
    if (id && (n = document.getElementById(id))) { n.focus({ preventScroll: true }); try { n.setSelectionRange(from, from); } catch (e) { /* not a text field */ } }
    if (on) [].some.call(EL.querySelectorAll('a,button,summary,input,select,textarea'), function (x) { if (name(x) !== on) return false; x.focus({ preventScroll: true }); return true; });
    if (armed) [].some.call(EL.querySelectorAll('[data-sure]'), function (b) { if (key(b) !== armed) return false; arm(b); return true; });
  }
  /* what differs in the fields from how they were drawn: read before (no argument), put back after */
  function typed(was) {
    var now = {};
    [].forEach.call(EL.querySelectorAll('form .in, form select, form input'), function (f) {
      var up = f.closest('[data-member],section'), k = [(up && (up.getAttribute('data-member') || up.id)) || '', f.form.getAttribute('data-form'), f.form.getAttribute('data-id') || '', f.name || f.id, f.type === 'checkbox' || f.type === 'radio' ? f.value : ''].join('|'), tick = f.type === 'checkbox' || f.type === 'radio';
      if (was) { if (k in was) { if (tick) f.checked = was[k]; else f.value = was[k]; } return; }
      var first = f.tagName === 'SELECT' ? ([].filter.call(f.options, function (o) { return o.defaultSelected; })[0] || f.options[0] || {}).value : f.defaultValue;
      if (tick ? f.checked !== f.defaultChecked : f.value !== first) now[k] = tick ? f.checked : f.value;
    });
    return now;
  }
  function arm(b) { SURE = b; b.setAttribute('data-label', b.textContent); b.textContent = b.getAttribute('data-sure'); b.classList.add('warn'); }
  function show() {
    var w = where(), tok = EL;
    if (ST.st !== 'ok') { draw(); return; }
    if (/^(over|people|person|access|inbox|log)$/.test(w.tab) && !ST.admin) { K.instead('#/manage'); return; }
    var n = needs(w);
    if (n && n.then) n.then(function (ok) { if (ok !== false && alive(tok) && ST.st === 'ok' && where().tab === w.tab) late(); });
    if (w.tab === 'team' && (w.mail ? !ST.admin : !ST.cmd)) { K.instead('#/manage'); return; }
    if (w.tab === 'course') {
      if (ST.cid !== w.id || ST.cst === 'err') { readCourse(w.id).then(function () { if (alive(tok)) draw(); }); }
    } else { ST.cid = ''; ST.cp = null; ST.cst = ''; }
    if (w.tab === 'messages' && !ST.admin && !ST.cmd) { K.instead('#/manage'); return; }
    if (w.tab === 'team' || (w.tab === 'messages' && !ST.admin)) {
      if (ST.tkey !== (w.mail || '') || ST.tst === 'err') { readTeam(w.mail || '').then(function () { if (!alive(tok)) return; draw(); var p = needs(where()); if (p) p.then(function (ok) { if (ok && alive(tok)) late(); }); }); }
    } else { ST.tkey = null; ST.team = null; ST.tst = ''; }
    draw();
  }
  function say(text, tone) { ST.note = text ? { t: text, tone: tone || 'ok' } : null; }
  function noteHtml() { return ST.note ? '<p class="f-msg mng-note ' + ST.note.tone + '" role="status">' + esc(ST.note.t) + '</p>' : ''; }
  /* the tabs this account has: an admin all of them, who is responsible for a course the courses, a manager their people, and
     each of them the links. One tab alone is not drawn. */
  function tabs(tab) {
    var out = [], of = { course: 'courses', person: 'people', log: 'access' };
    function t(key, label, n, what) {
      var on = key === (of[tab] || tab), href = key === home() ? '#/manage' : '#/manage/' + key;
      out.push('<a class="mng-tab' + (on ? ' on' : '') + '" href="' + href + '"' + (on ? ' aria-current="true"' : '') + '>' + label +
        (n ? '<span class="badge" aria-label="' + esc(n + ' ' + what) + '">' + n + '</span>' : '') + '</a>');
    }
    if (ST.admin) { t('over', 'סקירה'); t('people', 'אנשים', waitingAccounts().length, 'מחכים לאישור'); }
    if (ST.cmd) t('team', 'האנשים שלי', !ST.admin && ST.tst === 'ok' ? teamAsks().length : 0, 'מבקשים גישה');
    if (ST.admin || ST.courses.length) t('courses', 'קורסים', requests(), 'מבקשים גישה');
    if (ST.admin) t('access', 'הרשאות');
    if (out.length) t('links', 'קישורי הזמנה');
    if (ST.admin || ST.cmd) t('messages', 'הודעות');
    if (ST.admin) t('inbox', 'פניות', newInquiries(), 'פניות חדשות');
    return out.length > 1 ? '<nav class="mng-tabs" aria-label="מסכי הניהול">' + out.join('') + '</nav>' : '';
  }
  var PAGES = { over: overPage, course: function (w) { return coursePage(w.id); }, courses: coursesPage, people: peoplePage, person: function (w) { return personPage(w.id); }, access: accessPage, links: linksPage, messages: messagesPage, inbox: inboxPage, log: logPage, team: function (w) { return teamPage(w.mail); } };
  /* what the reader opened or closed on a screen stays so when the screen is drawn again: read before (no argument), put back after */
  function folds(was) {
    var now = {};
    [].forEach.call(EL.querySelectorAll('details:not(.mng-add):not([data-w])'), function (d) {
      if (d.parentNode.hasAttribute('data-member')) return;      /* a person in the list of a manager: ST.open */
      var b = d.querySelector('summary b') || d.querySelector('summary'), up = d.parentNode.closest('section,[data-member],[data-msg],details'), k = [(up && (up.id || up.getAttribute('data-member') || up.getAttribute('data-msg') || up.querySelector('b,h2').textContent)) || '', b.textContent.replace(/\(\d+\)/, '')].join('|');
      if (!was) now[k] = d.open; else if (k in was) d.open = was[k];
    });
    return now;
  }
  function draw() {
    if (!EL) return;
    var w = where(), body;
    SURE = null;
    if (ST.st === 'load') body = '<p class="app-load">טוען את נתוני הניהול…</p>';
    else if (ST.st === 'soon') body = '<section class="card mng-msg"><b>מסכי הניהול ייפתחו בקרוב</b><p class="rv-dim">שכבת ההרשאות של הקמפוס עוד לא הותקנה בבסיס הנתונים. אחרי ההתקנה המסכים האלה נפתחים כאן, בלי שינוי נוסף.</p><a class="btn ghost sm" href="#/">לקורסים שלי</a></section>';
    else if (ST.st === 'err') body = '<section class="card mng-msg"><b>נתוני הניהול לא נטענו</b><p class="rv-dim">' + esc(ST.err) + '</p><button class="btn ghost sm" type="button" data-act="reload">לנסות שוב</button></section>';
    else body = tabs(w.tab === 'team' && w.mail ? 'access' : w.tab) + noteHtml() + PAGES[w.tab](w);
    var kept = Object.assign({}, ST.kept, ST.at === location.hash ? folds() : null); ST.at = location.hash;
    var admin = ST.st === 'ok' ? ST.admin : !!(K.hint() || {}).a, team = !admin && (home() === 'team');
    EL.innerHTML = '<div class="hello mng-h"><h1>' + (admin ? 'ניהול הקמפוס' : team ? 'האנשים שלי' : 'הקורסים שבאחריותי') + '</h1></div>' + body;
    folds(kept);
    filter();
    pickN();
    /* the tabs are wider than a phone: the marked one is brought into sight */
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
    var none = ST.admin ? 'עוד אין קורסים ברשימה.' : 'עוד לא מונית כאחראי/ת של קורס או כמנהל/ת. המינוי נעשה על ידי מנהל/ת המערכת.';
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

  /* ---------- what one screen reads for itself ----------
     The answers of the screens below, by key, for a minute: going between the tabs does not wait again, and every action
     (run) forgets them all, so what is shown after it is what the database says now. */
  function got(key) { return ST.R[key] || null; }
  function want(key, fn, args) {
    var tok = EL, r = ST.R[key];
    if (r && r.st === 'load') return r.p;
    if (r && r.st === 'ok' && Date.now() - r.at < 6e4) return null;
    r = ST.R[key] = { st: 'load' };
    r.p = K.rpc(fn, args).then(function (v) { r.st = 'ok'; r.v = v || {}; r.at = Date.now(); r.p = null; },
      function (e) { r.st = e && e.code === 'PGRST202' ? 'soon' : 'err'; r.err = K.errText(e); r.p = null; })
      .then(function () { return alive(tok); });
    return r.p;
  }
  function both() { var a = [].filter.call(arguments, Boolean); return a.length ? Promise.all(a).then(function (r) { return r.every(Boolean); }) : null; }
  function cmdMail() { return (ST.team && ST.team.commander && ST.team.commander.email) || ST.tkey || ''; }      /* whose list is open */
  function val(key) { var r = got(key); return r && r.st === 'ok' ? r.v : null; }
  function needs(w) {
    if (w.tab === 'over') return both(want('over', 'admin_overview', { p_days: 30 }), want('pulse:', 'manage_pulse', { p_commander: null }));
    if (w.tab === 'team') return ST.tst === 'ok' && ST.team ? want('pulse:' + cmdMail(), 'manage_pulse', { p_commander: cmdMail() }) : null;
    if (w.tab === 'course') return want('in:' + w.id, 'course_insight', { p_course: w.id });
    if (w.tab === 'messages') return both(want('sent', 'messages_sent'), ST.admin ? want('stats', 'admin_people_stats') : null);
    if (w.tab === 'people') return want('stats', 'admin_people_stats');
    if (w.tab === 'person') return both(want('p:' + w.id, 'admin_person', { p_user: w.id }), want('pm:' + w.id, 'admin_person_more', { p_user: w.id }));
    if (w.tab === 'links') return want('links', 'links_list');
    if (w.tab === 'log') return want('log', 'admin_log', { p_before: null, p_limit: 50 });
    return null;
  }
  /* '' when the answer is here, else what the screen says instead of it */
  function wait(key, what) {
    var r = got(key);
    if (!r || r.st === 'load') return '<p class="app-load">' + what + '</p>';
    if (r.st === 'soon') return '<section class="card mng-msg"><b>המסך הזה ייפתח בקרוב</b><p class="rv-dim">העדכון של בסיס הנתונים עוד לא הותקן. אחרי ההתקנה המסך נפתח כאן.</p></section>';
    if (r.st === 'err') return '<section class="card mng-msg"><b>הנתונים לא נטענו</b><p class="rv-dim">' + esc(r.err) + '</p><button class="btn ghost sm" type="button" data-act="again" data-v="' + esc(key) + '">לנסות שוב</button></section>';
    return '';
  }
  function pct(a, b) { return b > 0 ? Math.max(0, Math.min(100, Math.round(100 * a / b))) : 0; }
  function meter(p, say) { return '<span class="meter" role="img" aria-label="' + esc(say) + '"><i style="width:' + p + '%"></i></span>'; }
  function when(at) { var t = Date.parse(at); return isFinite(t) ? agoText(Math.max(0, daysAgo(K.day(t))), K.day(t)) : ''; }
  function av(who) { return '<span class="av" aria-hidden="true">' + esc(K.first(who) || '·') + '</span>'; }
  function opt(v, t, on) { return '<option value="' + esc(v) + '"' + (on ? ' selected' : '') + '>' + esc(t) + '</option>'; }
  function sel(id, name, label, opts) { return '<div class="f-row"><label for="' + id + '">' + label + '</label><span class="fsel"><select class="in" id="' + id + '" name="' + name + '">' + opts + '</select>' + K.ic('chev') + '</span></div>'; }
  function fold(name, val, body, open, id) { return '<details class="fold"' + (id ? ' id="' + id + '"' : '') + (open ? ' open' : '') + '><summary><b>' + esc(name) + '</b><span class="num">' + esc(val || '') + '</span>' + K.ic('chev') + '</summary><div class="fold-in">' + body + '</div></details>'; }
  function lives() { return ST.courses.filter(function (c) { return !planned(c); }); }

  /* ---------- the overview: what waits, who learns, how the courses do, and the system itself ---------- */
  function overPage() {
    var w = wait('over', 'טוען את הסקירה…');
    if (w || (got('pulse:') || {}).st === 'load') return w || wait('pulse:', 'טוען את הסקירה…');
    var u = val('pulse:') || {}, U = u.week || {}, o = got('over').v, P = o.people || {}, W = o.waiting || {}, S = o.system || {}, R = o.roles || {}, D = o.daily || [];
    function ask(n, one, many, href) { return +n ? '<li><a href="' + href + '"><span class="badge" aria-hidden="true">' + (+n) + '</span><span class="grow">' + (+n === 1 ? one : many) + '</span>' + K.ic('chev') + '</a></li>' : ''; }
    var asks = ask(W.accounts, 'חשבון אחד מחכה לאישור', W.accounts + ' חשבונות מחכים לאישור', '#/manage/people') +
      ask(W.courses, 'בקשת גישה אחת לקורס', W.courses + ' בקשות גישה לקורסים', '#/manage/courses') +
      ask(W.inquiries, 'פנייה חדשה אחת', W.inquiries + ' פניות חדשות', '#/manage/inbox');
    var wk = +P.week || 0, pv = +P.prev_week || 0, diff = wk - pv;
    var hero = '<section class="mng-hero" id="ovWeek"><p class="mng-big"><b class="num">' + wk + '</b><span>למדו השבוע<small>' +
      (diff ? (diff > 0 ? diff + ' יותר' : -diff + ' פחות') + ' מבשבוע שלפניו' : 'כמו בשבוע שלפניו') + '</small></span></p>' +
      '<dl class="mng-kpi"><div><dt>למדו היום</dt><dd class="num">' + (+P.today || 0) + '</dd></div>' +
      (u.week ? '<div><dt>נושאים השבוע</dt><dd class="num">' + (+U.topics || 0) + '</dd></div><div><dt>שעות למידה השבוע</dt><dd class="num">' + hours(U.minutes) + '</dd></div>' : '') +
      '<div><dt>חשבונות פעילים</dt><dd class="num">' + (+P.all || 0) + '</dd>' + (+P.new_7d ? '<dd class="sub">' + P.new_7d + ' חדשים השבוע</dd>' : '') + '</div></dl></section>' +
      '<div class="mng-acts" id="ovActs"><a class="btn ghost sm" href="#/manage/links">להזמין אנשים</a><a class="btn ghost sm" href="#/manage/messages">לכתוב ללומדים</a>' + (wk ? '<button class="btn ghost sm" type="button" data-act="go-people" data-v="week">מי למדו השבוע</button>' : '') + '</div>';
    var top = D.reduce(function (m, d) { return Math.max(m, +d.n || 0); }, 0);
    function dm(day) { var x = String(day).split('-'); return +x[2] + '.' + +x[1]; }
    var chart = !top ? '' : '<section class="card" id="ovDays"><div class="card-h"><h2>כמה למדו בכל יום</h2><small class="num" id="ovRead">' + esc('הכי הרבה ביום: ' + top) + '</small></div>' +
      '<div class="mng-bars" dir="ltr" role="img" aria-label="' + esc('כמה למדו בכל אחד מ-' + D.length + ' הימים האחרונים. ' + D.filter(function (d) { return +d.n; }).map(function (d) { return dm(d.day) + ': ' + d.n; }).join(', ')) + '">' +
      D.map(function (d) { return '<span data-bar="' + esc(dm(d.day) + ': ' + (+d.n === 1 ? 'למד/ה אדם אחד' : +d.n ? 'למדו ' + d.n : 'לא למדו')) + '"><i style="height:' + (100 * (+d.n || 0) / top).toFixed(1) + '%"></i></span>'; }).join('') + '</div>' +
      '<div class="mng-ax" dir="ltr" aria-hidden="true"><span>' + dm((D[0] || {}).day) + '</span><span>היום</span></div></section>';
    var courses = '<section class="card" id="ovCourses"><div class="card-h"><h2>הקורסים</h2></div><ul class="mng-pl">' + (o.courses || []).map(function (c) {
      var name = nameOf(c.course_id), p = Math.round(+c.progress || 0), st = +c.started || 0;
      return '<li class="mng-cr"><a class="mng-nm" href="#/manage/course/' + esc(c.course_id) + '">' + esc(name) + '</a><span class="chip ' + LEVELS[levelOf(c)][2] + '">' + LEVELS[levelOf(c)][0] + '</span>' +
        (st ? meter(p, 'התקדמות ממוצעת: ' + p + ' אחוז') + '<small class="num">' + esc([plural(st, 'לומד/ת אחד/ת', 'לומדים'), 'התקדמות ממוצעת ' + p + '%', +c.finished ? c.finished + ' סיימו' : '', c.exam != null ? 'תוצאה ממוצעת במבחני התרגול ' + Math.round(+c.exam) + '%' : ''].filter(Boolean).join(', ')) + '</small>'
          : '<small>עוד לא התחילו ללמוד אותו.</small>') + '</li>';
    }).join('') + '</ul></section>';
    var hard = !(o.hard || []).length ? '' : '<section class="card" id="ovHard"><div class="card-h"><h2>הפרקים הקשים</h2></div><ul class="mng-pl">' + o.hard.map(function (h) {
      return '<li class="mng-kvl"><span class="grow"><b>' + esc(chName(h.ch, h.title)) + '</b><small>' + esc(nameOf(h.course_id) + ', ' + h.n + ' נבחנו') + '</small></span><b class="num">' + Math.round(+h.pct) + '%</b></li>'; }).join('') +
      '</ul><p class="rv-dim">התוצאה הממוצעת במבחן התרגול, בפרקים שלפחות שלושה כבר נבחנו בהם.</p></section>';
    function line(k, v, tone) { return '<li class="mng-kvl"><span class="grow">' + k + '</span><b class="num' + (tone ? ' ' + tone : '') + '">' + v + '</b></li>'; }
    var bk = Date.parse(S.backup_at), late = !isFinite(bk) || Date.now() - bk > 36 * 36e5, mb = Math.round((+S.db_bytes || 0) / 1048576);
    var sys = '<section class="card" id="ovSys"><div class="card-h"><h2>המערכת</h2></div><ul class="mng-pl">' +
      line('תקלות ביממה האחרונה', +S.errors_24h ? S.errors_24h + ' (' + plural(+S.errors_users || 0, 'אדם אחד', 'אנשים') + ')' : 'אין', +S.errors_24h ? 'warn' : '') +
      line('גיבוי אחרון', isFinite(bk) ? esc(when(S.backup_at)) : 'אין', late ? 'warn' : '') + line('נפח הנתונים', '<span dir="ltr">' + mb + ' / ' + DB_MB + ' MB</span>', mb > 0.8 * DB_MB ? 'warn' : '') +
      line('ההרשמה לקמפוס', esc((REG[S.registration] || ['', ''])[0])) + '</ul>' +
      '<div class="mng-acts"><a class="link" href="#/sys/admin/health">פירוט התקלות</a><a class="link" href="#/manage/log">יומן הפעולות</a></div></section>';
    var roles = '<section class="card" id="ovRoles"><div class="card-h"><h2>מי מנהל</h2></div><ul class="mng-pl">' + line('מנהלי מערכת', +R.admins || 0) + line('מנהלים', +R.managers || 0) + line('אחראי קורסים', +R.owners || 0) + line('קישורי הזמנה פתוחים', +R.links || 0) +
      '</ul><div class="mng-acts"><a class="link" href="#/manage/access">להרשאות</a></div></section>';
    return (asks ? '<ul class="mng-asks" id="ovAsks" aria-label="מחכה לך">' + asks + '</ul>' : '') + hero + '<div class="cols mng-cols"><div class="col-main">' + needy(u) + chart + courses + teams(u) + '</div><div class="col-side">' + lately(u) + path(u) + hard + sys + roles + '</div></div>';
  }
  var DB_MB = 500;                                    /* the size of the database in the free plan of Supabase */
  function hours(min) { min = +min || 0; return min < 60 ? (min ? 'פחות משעה' : 0) : Math.round(min / 60); }

  /* ---------- who needs attention now, by name and by reason (campus.manage_pulse) ----------
     The most urgent reason of each person, and one press writes to all of them with a text that fits the reason. */
  var WHY = {
    late: ['התאריך של היעד עבר', 'התאריך שקבענו לסיום הקורס עבר. כמה זמן צריך כדי להשלים? אפשר להמשיך בדיוק מהמקום שבו עצרת.'],
    behind: ['בפיגור ביחס ליעד', 'כדי לסיים את הקורס עד התאריך שקבענו כדאי להגביר קצת את הקצב. גם נושא אחד ביום עוזר.'],
    exam: ['עוד לא עברו מבחן תרגול שניסו', 'כדאי לחזור על הנושאים של הפרק ולנסות שוב את מבחן התרגול. אפשר לנסות כמה פעמים שרוצים.'],
    stopped: ['לא למדו שבועיים', 'עברו שבועיים מאז הלמידה האחרונה. הקורס מחכה בדיוק במקום שבו עצרת, וגם כמה דקות ביום מספיקות.'],
    never: ['נרשמו ועוד לא התחילו', 'החשבון שלך בקמפוס חלל פתוח, ועוד לא התחלת. הנושא הראשון קצר: סרטון וכמה דקות של קריאה.'],
    invited: ['הוזמנו ועוד לא נכנסו', 'הוזמנת לקמפוס חלל, ועוד לא נכנסת. ההרשמה לוקחת דקה.']
  };
  function needRow(x) {
    var who = x.name || ml(x.email), c = x.course_id ? nameOf(x.course_id) : '', d = x.day ? K.dateOf(x.day + 'T12:00:00') : '', say = [];
    if (x.why === 'late' || x.why === 'behind') say.push(c + ', ' + (+x.done || 0) + ' מתוך ' + (+x.total || 0) + ' נושאים', (x.why === 'late' ? 'היעד היה ' : 'היעד: ') + d);
    else if (x.why === 'exam') say.push(chName(x.ch, x.title), Math.round(+x.pct) + '%, ' + when(x.day + 'T12:00:00'));
    else say.push((x.why === 'stopped' ? 'למידה אחרונה ב-' : x.why === 'never' ? 'החשבון נפתח ב-' : 'ההזמנה מ-') + d);
    if ((x.managers || []).length) say.push('אצל ' + x.managers.map(ml).join(', '));
    return '<li class="mng-kvl" data-need="' + esc(x.email) + '"><span class="grow">' + (x.id ? '<a class="mng-nm" href="#/manage/person/' + esc(x.id) + '">' + esc(who) + '</a>' : '<b><bdi>' + esc(who) + '</bdi></b>') + '<small>' + esc(say.join(', ')) + '</small></span></li>';
  }
  function needy(u) {
    var L = u.attention;
    if (!L) return '';
    var G = Object.keys(WHY).map(function (k) { return [k, L.filter(function (x) { return x.why === k; })]; }).filter(function (g) { return g[1].length; });
    return '<section class="card' + (L.length ? ' mng-wait' : '') + '" id="ovNeed"><div class="card-h"><h2>צריכים תשומת לב</h2>' + (L.length ? '<small class="num">' + plural(L.length, 'אדם אחד', 'אנשים') + '</small>' : '') + '</div>' +
      (G.length ? '<div class="folds">' + G.map(function (g, i) {
        return fold(WHY[g[0]][0], g[1].length, '<ul class="mng-pl">' + g[1].map(needRow).join('') + '</ul><div class="mng-acts"><button class="btn ghost sm" type="button" data-act="write" data-v="' + g[0] + '" data-to="' + esc(g[1].map(function (x) { return x.email; }).join(' ')) + '">' + (g[1].length === 1 ? 'לכתוב הודעה' : 'לכתוב לכולם') + '</button></div>', i === 0); }).join('') + '</div>'
        : '<p class="rv-dim">אין כרגע מי שמפגר אחרי יעד, הפסיק ללמוד או עוד לא התחיל.</p>') + '</section>';
  }
  /* what happened in the last two weeks, the newest first */
  function lately(u) {
    var L = (u.feed || []).slice(0, 6);
    return !L.length ? '' : '<section class="card" id="ovFeed"><div class="card-h"><h2>מה קרה לאחרונה</h2></div><ul class="mng-pl">' + L.map(function (x) {
      var n = +x.n || 1, c = x.course_id ? nameOf(x.course_id) : '', h = x.ch && K.chapter(x.ch), say = x.k === 'joined' ? (n === 1 ? 'הצטרף/ה לקמפוס' : n + ' אנשים הצטרפו לקמפוס') : x.k === 'topics' ? plural(n, 'נושא אחד הושלם', 'נושאים הושלמו') + ' ב' + c : n === 1 ? 'עבר/ה את מבחן התרגול של ' + (h ? 'פרק ' + h.num : x.title) + ' ב' + c + ', ' + Math.round(+x.pct) + '%' : 'עבר/ה ' + n + ' מבחני תרגול ב' + c;
      return '<li class="mng-kvl"><span class="grow">' + (x.k === 'joined' && n > 1 ? '<b>' + esc(say) + '</b><small>' + esc(when(x.day + 'T12:00:00')) + '</small>' : (x.id ? '<a class="mng-nm" href="#/manage/person/' + esc(x.id) + '">' + esc(x.name) + '</a>' : '<b>' + esc(x.name) + '</b>') + '<small>' + esc(say + ', ' + when(x.day + 'T12:00:00')) + '</small>') + '</span></li>'; }).join('') + '</ul></section>';
  }
  /* from the first sign-in to a whole course: how many reach every step */
  function path(u) {
    var p = u.path, all = p ? +p.all || 0 : 0;
    return !all ? '' : '<section class="card" id="ovPath"><div class="card-h"><h2>הדרך של הלומדים</h2></div><ul class="mng-pl">' + [['פתחו חשבון', p.all], ['התחילו ללמוד', p.started], ['עברו מבחן תרגול', p.chapter], ['סיימו קורס שלם', p.course]].map(function (r) {
      return '<li class="mng-cr"><span class="grow">' + r[0] + '</span><b class="num">' + (+r[1] || 0) + '</b>' + meter(pct(+r[1] || 0, all), r[0] + ': ' + (+r[1] || 0) + ' מתוך ' + all) + '</li>'; }).join('') + '</ul></section>';
  }
  /* the managers side by side: how the people of each one do */
  function teams(u) {
    var T = u.teams || [];
    return !T.length ? '' : '<section class="card" id="ovTeams"><div class="card-h"><h2>הצוותים</h2></div><ul class="mng-pl">' + T.map(function (t) {
      var n = +t.people || 0, p = +t.progress || 0, say = !n ? ['עוד אין אנשים ברשימה'] : [(+t.week || 0) + ' מתוך ' + n + ' למדו השבוע', t.progress == null ? '' : 'התקדמות ממוצעת ' + p + '%', t.exam == null ? '' : 'תוצאה ממוצעת ' + Math.round(+t.exam) + '%'];
      return '<li class="mng-cr"><a class="mng-nm" href="#/manage/team/' + encodeURIComponent(t.email) + '">' + esc(t.name || ml(t.email)) + '</a>' + (+t.late ? '<span class="chip sun">' + plural(+t.late, 'יעד אחד בפיגור', 'יעדים בפיגור') + '</span>' : '') +
        (n && t.progress != null ? meter(p, 'התקדמות ממוצעת: ' + p + ' אחוז') : '') + '<small class="num">' + esc(say.filter(Boolean).join(', ')) + '</small></li>'; }).join('') + '</ul></section>';
  }

  /* ---------- a goal: until when a person finishes a course ---------- */
  var GST = { ok: ['בזמן', 'ok'], behind: ['בפיגור', 'sun'], late: ['התאריך עבר', 'coral'], done: ['הושלם', 'ok'] };
  function goalRows(L, mail) {
    return (L || []).map(function (g) { var st = GST[g.state] || GST.ok;
      return '<li class="mng-kvl" data-goal="' + esc(g.course_id) + '"><span class="grow"><b>' + esc(nameOf(g.course_id)) + '</b><small class="num">' + esc('עד ' + K.dateOf(g.due + 'T12:00:00') + ', ' + (+g.done || 0) + ' מתוך ' + (+g.total || 0) + ' נושאים' + (g.by_name ? ', קבע/ה ' + g.by_name : '')) + '</small></span><span class="chip ' + st[1] + '">' + st[0] + '</span>' +
        '<button class="mng-x" type="button" data-act="goal-x" data-mail="' + esc(mail) + '" data-c="' + esc(g.course_id) + '" data-sure="להסיר את היעד?">הסרה</button></li>'; }).join('');
  }
  function goalDate(id) { var t = Date.now(); return '<label><span class="mng-lb">לסיים עד</span><input class="in" type="date" name="due"' + (id ? ' id="' + id + '"' : '') + ' min="' + K.day(t + 864e5) + '" max="' + K.day(t + 700 * 864e5) + '" value="' + K.day(t + 30 * 864e5) + '"></label>'; }
  function courseSel(list, label) { return '<label class="grow"><span class="mng-lb">' + label + '</span><span class="fsel"><select class="in" name="course">' + list.map(function (c) { return opt(c.course_id, titleOf(c)); }).join('') + '</select>' + K.ic('chev') + '</span></label>'; }
  function goalForm(mail, list) { return !list.length ? '' : '<form class="mng-row" data-form="goal" data-mail="' + esc(mail) + '" novalidate>' + courseSel(list, 'קורס') + goalDate() + '<button class="btn ghost sm" type="submit">לקבוע יעד</button></form><p class="f-msg" role="status" hidden></p>'; }
  function goalable() { return ST.admin && !(where().tab === 'team') ? lives() : ((ST.team && ST.team.give) || []).filter(function (c) { return !planned(courseOf(c.course_id)); }); }

  function chName(ch, title) { var c = K.chapter(ch), t = (c && (c.n || c.title)) || title || ch; return c && c.num ? 'פרק ' + c.num + ': ' + t : t; }

  /* ---------- one account, all of it (an admin) ---------- */
  var ESRC = { invite: 'בהזמנה', link: 'בקישור הזמנה', admin: 'מנהל/ת מערכת' };
  function personPage(id) {
    var back = '<a class="back" href="#/manage/people">' + K.ic('chev', 'flip') + 'לכל האנשים</a>', w = wait('p:' + id, 'טוען את החשבון…');
    if (w) return back + w;
    var p = got('p:' + id).v, who = p.name || ml(p.email), S = sumOf(p.sum), A = p.auth || {}, act = p.status === 'active', m = val('pm:' + id) || {}, TP = m.topics || [];
    var chips = (p.me ? '<span class="chip mng-off">החשבון שלך</span>' : '') + (p.status === 'blocked' ? '<span class="chip coral">חסום</span>' : p.status === 'pending' ? '<span class="chip sun">' + (p.registered ? 'מחכה לאישור' : 'עוד לא נרשם/ה') + '</span>' : '') +
      (p.role === 'admin' ? '<span class="chip sun">מנהל/ת מערכת</span>' : '') + (p.manager ? '<span class="chip vio">מנהל/ת, ' + esc(+p.team ? plural(+p.team, 'אדם אחד', 'אנשים') : 'עוד בלי אנשים') + '</span>' : '') +
      (p.owner_of || []).map(function (c) { return '<span class="chip pri">אחראי/ת: ' + esc(nameOf(c)) + '</span>'; }).join('');
    var head = '<div class="mng-ch">' + av(who).replace('"av"', '"av big"') + '<div><h2>' + esc(who) + '</h2><p class="rv-dim"><bdi>' + esc(ml(p.email)) + '</bdi>' + (p.phone ? ', <bdi>' + esc(p.phone) + '</bdi>' : '') + '</p>' + (chips ? '<span class="mng-chips">' + chips + '</span>' : '') + '</div></div>';
    var facts = [['נרשם/ה', K.dateOf(p.created_at)], ['כניסה אחרונה', A.last_sign_in ? when(A.last_sign_in) : ''], ['למידה אחרונה', S.day ? agoText(S.ago, S.day) : ''], ['זמן למידה', +m.minutes ? K.minutes(+m.minutes) : ''], ['כאן עכשיו', nowAt(TP)], ['רצף', S.streak > 1 ? K.days(S.streak) : ''], ['שאלות בתרגול היומי', +p.cards ? p.cards : '']]
      .concat(Object.keys(p.org && typeof p.org === 'object' ? p.org : {}).slice(0, 4).map(function (k) { return [k, typeof p.org[k] === 'object' ? '' : p.org[k]]; }))
      .filter(function (r) { return r[1] !== '' && r[1] != null; });
    head += '<dl class="mng-kpi small">' + facts.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>';
    /* the progress: a course opens to its chapters, with the results of the practice exams */
    var by = {}, order = [];
    (p.chapters || []).forEach(function (c) { if (!by[c.course_id]) { by[c.course_id] = []; order.push(c.course_id); } by[c.course_id].push(c); });
    S.rows.forEach(function (r) { if (!by[r.id]) { by[r.id] = []; order.push(r.id); } });
    var prog = order.map(function (cid, i) {
      var r = S.rows.filter(function (x) { return x.id === cid; })[0], L = by[cid];
      var g = (m.avg || {})[cid], mine = r && r.l[1] ? pct(r.l[0], r.l[1]) : null;
      var body = (g && mine != null ? '<p class="rv-dim">' + esc('הושלמו ' + mine + '% מהקורס. הממוצע של שאר הלומדים: ' + Math.round(+g.progress) + '%' + (g.exam != null ? ', ובמבחני התרגול ' + Math.round(+g.exam) + '%' : '') + '.') + '</p>' : '') +
        (L.length ? '<ul class="mng-pl">' + L.map(function (c) {
          var T = TP.filter(function (t) { return t.ch === c.ch; }), top = '<span class="grow"><b>' + esc(chName(c.ch, c.title)) + '</b><small>' + esc(+c.done ? plural(+c.done, 'נושא אחד הושלם', 'נושאים הושלמו') : 'עוד לא הושלם נושא') + '</small></span>' + result(c);
          return !T.length ? '<li class="mng-kvl">' + top + '</li>' : '<li><details class="mng-tp"><summary class="mng-kvl">' + top + K.ic('chev') + '</summary><ul class="mng-pl">' + T.map(function (t) {
            var say = [t.done ? 'הושלם ' + when(t.done + 'T12:00:00') : 'נפתח ועוד לא הושלם', +t.tries > 1 ? t.tries + ' ניסיונות בבוחן' : ''].filter(Boolean).join(', ');
            return '<li class="mng-kvl"><span class="grow">' + esc(t.n + '. ' + (t.title || 'נושא ' + t.n)) + '<small>' + esc(say) + '</small></span>' + (t.pct != null ? '<b class="num">' + Math.round(+t.pct) + '%</b>' : '') + '</li>'; }).join('') + '</ul></details></li>'; }).join('') + '</ul>' : '<p>עוד אין פירוט לפי פרקים.</p>');
      return fold(nameOf(cid), r ? inCourseText(r) : '', body, order.length === 1 || i === 0);
    }).join('');
    prog = '<section class="card" id="prProg"><div class="card-h"><h2>התקדמות ותוצאות</h2></div>' + (prog ? '<div class="folds">' + prog + '</div>' : '<p class="rv-dim">עוד אין התקדמות שמורה בחשבון.</p>') + '</section>';
    var ds = Object.keys(p.days || {}).filter(dayStr).sort(), last = [], now = Date.parse(K.day(Date.now()) + 'T12:00:00');
    for (var i = 29; i >= 0; i--) { var d = K.day(now - i * 864e5); last.push([d, Math.round(+(p.days || {})[d]) || 0]); }
    var top = last.reduce(function (m, x) { return Math.max(m, x[1]); }, 0);
    function dm(day) { var x = day.split('-'); return +x[2] + '.' + +x[1]; }
    var days = !top ? '' : '<section class="card" id="prDays"><div class="card-h"><h2>דקות למידה בכל יום</h2><small class="num" id="ovRead">' + esc(plural(ds.length, 'יום למידה אחד', 'ימי למידה') + ' בסך הכול') + '</small></div>' +
      '<div class="mng-bars" dir="ltr" role="img" aria-label="' + esc('דקות למידה ב-30 הימים האחרונים. ' + last.filter(function (x) { return x[1]; }).map(function (x) { return dm(x[0]) + ': ' + x[1]; }).join(', ')) + '">' +
      last.map(function (x) { return '<span data-bar="' + esc(dm(x[0]) + ': ' + (x[1] === 1 ? 'דקה' : x[1] + ' דקות')) + '"><i style="height:' + (100 * x[1] / top).toFixed(1) + '%"></i></span>'; }).join('') + '</div><div class="mng-ax" dir="ltr" aria-hidden="true"><span>' + dm(last[0][0]) + '</span><span>היום</span></div></section>';
    /* what is behind it, closed until asked for */
    var ev = (p.evidence || []).filter(function (e) { return e && typeof e === 'object' && (e.text || e.topic); }).map(function (e) {
      return '<li class="mng-kvl"><span class="grow">' + esc(String(e.text || chName(e.topic))) + '<small>' + esc(e.t || e.at ? when(typeof (e.t || e.at) === 'number' ? new Date(e.t || e.at).toISOString() : e.t || e.at) : '') + '</small></span><b class="' + (e.ok ? 'ok' : 'warn') + '">' + (e.ok ? 'הצליח/ה' : 'עוד לא') + '</b></li>'; });
    var sx = (Array.isArray(p.sys_exams) ? p.sys_exams : []).map(function (x) {
      var sc = x.pct != null ? x.pct : x.score != null && +x.total ? 100 * x.score / x.total : null;
      return '<li class="mng-kvl"><span class="grow">' + esc(x.title || x.unit_id || 'מבחן') + '<small>' + esc(x.submitted_at || x.at ? when(x.submitted_at || x.at) : '') + '</small></span>' + (sc != null ? '<b class="num">' + Math.round(+sc) + '%</b>' : '') + '</li>'; });
    var er = (p.errors || []).map(function (x) { return '<li class="mng-kvl"><span class="grow"><bdi dir="ltr">' + esc(x.message) + '</bdi><small>' + esc(when(x.created_at) + ', ') + '<bdi dir="ltr">' + esc(x.page) + '</bdi></small></span></li>'; });
    var iq = (p.inquiries || []).map(function (q) { var d = q.details || {}; return '<li class="mng-kvl"><span class="grow">' + esc(d.title || d.topic || 'פנייה') + '<small>' + esc(K.dateOf(q.created_at)) + '</small></span><span class="chip ' + (QST[q.status] || ['', ''])[1] + '">' + esc((QST[q.status] || [q.status])[0]) + '</span></li>'; });
    var ms = (m.messages || []).map(function (x) { return '<li class="mng-kvl"><span class="grow mng-tx">' + esc(x.body) + '<small>' + esc((x.by ? x.by + ', ' : '') + when(x.at) + ', ' + (x.seen ? 'נקראה' : 'עוד לא נקראה')) + '</small></span></li>'; });
    var more = [['מה קרה לאחרונה בלמידה', ev], ['הודעות שנשלחו', ms], ['מבחנים במערכת הקורס הפרונטלי', sx], ['פניות לצוות', iq], ['תקלות שהיו לו/ה', er], ['פעולות בחשבון', (p.log || []).map(logRow)]]
      .filter(function (r) { return r[1].length; }).map(function (r) { return fold(r[0], r[1].length, '<ul class="mng-pl">' + r[1].join('') + '</ul>'); }).join('');
    more = more ? '<section class="folds" id="prMore">' + more + '</section>' : '';
    /* the access: every course, and what this account has in it */
    var EN = {}; (p.courses || []).forEach(function (e) { EN[e.course_id] = e; });
    var acc = '<section class="card" id="prAcc"><div class="card-h"><h2>גישה לקורסים</h2></div><ul class="mng-pl">' + ST.courses.map(function (c) {
      var e = EN[c.course_id], s = e && e.status, lv = levelOf(c), say, btn = '';
      function g(on, t, sure) { return '<button class="' + (on ? 'btn ghost sm' : 'mng-x') + '" type="button" data-act="p-course" data-c="' + esc(c.course_id) + '" data-mail="' + esc(p.email) + '" data-v="' + (on ? 1 : 0) + '"' + (sure ? ' data-sure="' + sure + '"' : '') + '>' + t + '</button>'; }
      if (s === 'requested') { say = 'ביקש/ה גישה'; btn = g(1, 'לאשר') + g(0, 'לא לאשר'); }
      else if (s === 'active' || s === 'completed' || s === 'paused') { say = (s === 'completed' ? 'סיים/ה' : 'יש גישה') + (e.by ? ', נתן/ה ' + e.by : '') + (e.at ? ', ' + K.dateOf(e.at) : ''); if (lv !== 'open') btn = g(0, 'הסרה', 'להסיר את הגישה?'); }
      else if (lv === 'open') say = 'פתוח לכולם';
      else { say = p.role === 'admin' ? 'פתוח למנהלי מערכת' : lv === 'hidden' ? 'מוסתר ממנו/ה' : 'נעול'; if (p.role !== 'admin') btn = g(1, 'לתת גישה'); }
      return '<li class="mng-kvl"><span class="grow"><b>' + esc(nameOf(c.course_id)) + '</b><small>' + esc(say) + '</small></span>' + (act ? btn : '') + '</li>';
    }).join('') + '</ul></section>';
    var gl = !act ? '' : '<section class="card" id="prGoal"><div class="card-h"><h2>יעדים</h2></div>' + ((m.goals || []).length ? '<ul class="mng-pl">' + goalRows(m.goals, p.email) + '</ul>' : '<p class="rv-dim">עוד לא נקבע תאריך לסיום קורס.</p>') +
      goalForm(p.email, ST.courses.filter(function (c) { var e = EN[c.course_id]; return !planned(c) && (levelOf(c) === 'open' || p.role === 'admin' || (e && /^(active|completed)$/.test(e.status))); })) + '</section>';
    /* under which managers */
    var mine = p.managers || [], C = (ST.people && ST.people.commanders) || [], left = C.filter(function (c) { return c.email !== p.email && !mine.some(function (m) { return m.email === c.email; }); });
    var under = '<section class="card" id="prMgr"><div class="card-h"><h2>המנהלים שלו/ה</h2></div>' + (mine.length ? '<ul class="mng-pl">' + mine.map(function (m) {
      return '<li class="mng-kvl"><a class="mng-nm grow" href="#/manage/team/' + encodeURIComponent(m.email) + '">' + esc(m.name || ml(m.email)) + '</a><button class="mng-x" type="button" data-act="p-under-x" data-mail="' + esc(p.email) + '" data-v="' + esc(m.email) + '" data-sure="להסיר מהרשימה?">הסרה</button></li>'; }).join('') + '</ul>' : '<p class="rv-dim">לא נמצא/ת ברשימה של מנהל/ת.</p>') +
      (left.length ? '<form class="mng-row" data-form="under" data-mail="' + esc(p.email) + '"><label class="grow"><span class="mng-lb">לצרף לרשימה של</span><span class="fsel"><select class="in" name="m">' + left.map(function (c) { return opt(c.email, c.name || ml(c.email)); }).join('') + '</select>' + K.ic('chev') + '</span></label><button class="btn ghost sm" type="submit">לצרף</button></form><p class="f-msg" role="status" hidden></p>' : '') + '</section>';
    function b(a, label, sure, v) { return '<button class="btn ghost sm" type="button" data-act="' + a + '" data-id="' + esc(p.id) + '" data-mail="' + esc(p.email) + '"' + (v ? ' data-v="' + v + '"' : '') + (sure ? ' data-sure="' + esc(sure) + '"' : '') + '>' + label + '</button>'; }
    var acts = '';
    if (p.status === 'pending' && p.registered) acts += b('user-status', 'לאשר את החשבון', '', 'active');
    if (act) acts += p.manager ? b('cmd-off', 'להסיר את התפקיד מנהל/ת', cmdSure(+p.team || 0)) : b('cmd-on', 'למנות למנהל/ת', '');
    if (!p.me) {
      if (act) acts += '<button class="btn ghost sm" type="button" data-act="write" data-to="' + esc(p.email) + '">לכתוב הודעה</button>';
      if (act) acts += p.role === 'admin' ? b('user-role', 'להסיר ניהול מערכת', 'להסיר את הניהול?', 'student') : b('user-role', 'למנות למנהל/ת מערכת', 'למנות למנהל/ת מערכת?', 'admin');
      if (window.CampusAuth && window.CampusAuth.isUser && window.CampusAuth.isUser(p.email)) acts += b('pw-reset', 'לאפס סיסמה', 'לאפס את הסיסמה?');
      acts += p.status === 'blocked' ? b('user-status', 'לבטל את החסימה', '', 'active') : b('user-status', 'לחסום', 'לחסום את החשבון?', 'blocked');
    }
    var tr = (p.systems || []).map(function (s) { return '<li class="mng-kvl"><span class="grow"><b>' + esc(s.cohort) + '</b><small>' + esc((SYS_W[s.role] || s.role) + (s.status && s.status !== 'approved' ? ', הבקשה ' + (s.status === 'requested' ? 'מחכה לאישור' : 'לא פעילה') : '')) + '</small></span>' + (s.role === 'trainee' && s.status === 'approved' ? '<a class="link" href="#/sys/staff/trainees">למערכת הקורס</a>' : '') + '</li>'; }).join('');
    var ctl = '<section class="card" id="prActs"><div class="card-h"><h2>פעולות על החשבון</h2></div><div class="mng-acts">' + acts + '</div>' +
      (p.me || p.role === 'admin' ? '' : '<details class="mng-out"><summary>מחיקת החשבון</summary><form class="cf" data-form="del-user" data-id="' + esc(p.id) + '" novalidate><p class="rv-dim">החשבון, ההתקדמות והתוצאות נמחקים, ואי אפשר לשחזר אותם מכאן. כדי לאשר כותבים את ' + (window.CampusAuth && window.CampusAuth.isUser && window.CampusAuth.isUser(p.email) ? 'שם המשתמש' : 'כתובת המייל') + ' של החשבון.</p>' +
        '<div class="f-row"><label for="prDel">לאישור המחיקה</label><input class="in" id="prDel" name="email" dir="ltr" autocomplete="off" autocapitalize="none" spellcheck="false"></div><p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn ghost sm warn" type="submit">למחוק את החשבון</button></div></form></details>') + '</section>';
    return back + head + '<div class="cols mng-cols"><div class="col-main">' + prog + days + more + '</div><div class="col-side">' + gl + acc + under + (tr ? '<section class="card"><div class="card-h"><h2>קורסים פרונטליים</h2></div><ul class="mng-pl">' + tr + '</ul></section>' : '') + ctl + '</div></div>';
  }
  /* the topic the learner is in: the furthest one they opened */
  function nowAt(T) { var x = T.filter(function (t) { return !t.done; }).pop() || T[T.length - 1], c = x && K.chapter(x.ch); return !x ? '' : (c && c.num ? 'פרק ' + c.num + ', ' : '') + 'נושא ' + x.n; }
  /* the result of one practice exam: the best try, and the last one when it is another */
  function result(c) {
    if (c.pct == null) return '<small class="mng-r">עוד לא נבחנ/ה</small>';
    var b = Math.round(+c.pct), l = c.last_pct == null ? b : Math.round(+c.last_pct);
    return '<span class="mng-r"><b class="num ' + (c.passed ? 'ok' : 'warn') + '">' + b + '%</b><small>' + (l !== b ? 'בפעם האחרונה ' + l + '%' : c.passed ? 'עבר/ה' : 'עוד לא עבר/ה') + '</small></span>';
  }

  /* ---------- who may do what (an admin): all of it on one screen ---------- */
  function mailForm(kind, label, btn, sure) {
    return '<form class="mng-row" data-form="' + kind + '" novalidate><label class="grow"><span class="mng-lb">' + label + '</span><input class="in" name="email" type="text" inputmode="email" autocapitalize="none" spellcheck="false" dir="ltr" autocomplete="off" placeholder="name@example.com"></label><button class="btn ghost sm" type="submit"' + (sure ? ' data-sure="' + sure + '"' : '') + '>' + btn + '</button></form><p class="f-msg" role="status" hidden></p>';
  }
  function accessPage() {
    if (!ST.people) return peopleErr();
    var P = ST.people.people, C = ST.people.commanders, adm = P.filter(function (p) { return p.role === 'admin'; });
    var shut = lives().filter(function (c) { return levelOf(c) !== 'open'; });
    var crs = '<section class="card" id="acCourses"><div class="card-h"><h2>מי מקבל כל קורס</h2></div><ul class="mng-pl">' + lives().map(function (c) {
      var lv = levelOf(c);
      return '<li class="mng-ac" data-course="' + esc(c.course_id) + '"><span class="grow"><a class="mng-nm" href="#/manage/course/' + esc(c.course_id) + '">' + esc(nameOf(c.course_id)) + '</a><small>' + LEVELS[lv][3] + '</small></span><div class="seg" role="group" aria-label="' + esc('מי מקבל את ' + nameOf(c.course_id)) + '">' +
        Object.keys(LEVELS).filter(function (k) { return k !== 'staff' || lv === k; }).map(function (k) { return '<button type="button" data-act="set-level" data-c="' + esc(c.course_id) + '" data-v="' + k + '" aria-pressed="' + (lv === k) + '">' + LEVELS[k][0] + '</button>'; }).join('') + '</div></li>';
    }).join('') + '</ul><p class="rv-dim">מי שכבר לומד/ת בקורס נשאר/ת בו גם אחרי נעילה או הסתרה, עד שמסירים אותו/ה.</p></section>';
    var mgr = !C ? '' : '<section class="card" id="mngCmds"><div class="card-h"><h2>מנהלים</h2>' + (C.length ? '<small class="num">' + C.length + '</small>' : '') + '</div>' +
      '<p class="rv-dim">מנהל/ת רואה את ההתקדמות והתוצאות של האנשים שברשימה שלו/ה, ונותן/ת להם גישה לקורסים שבחרת כאן.</p>' +
      (C.length ? '<ul class="mng-pl">' + C.map(function (c) {
        var who = c.name || ml(c.email), n = +c.people || 0, G = Array.isArray(c.gives) ? c.gives : null, names = (G || []).map(nameOf);
        return '<li class="mng-p" data-cmd="' + esc(c.email) + '">' + av(who) + '<span class="grow"><b>' + esc(who) + '</b><small><bdi>' + esc(c.name ? ml(c.email) : '') + '</bdi>' +
          esc((c.name ? ', ' : '') + (n ? plural(n, 'אדם אחד', 'אנשים') : 'עוד בלי אנשים') + (c.joined ? '' : ', עוד לא נכנס/ה לאתר')) + '</small></span>' +
          '<a class="link mng-go" href="#/manage/team/' + encodeURIComponent(c.email) + '" aria-label="' + esc('האנשים של ' + who) + '">לרשימה</a>' +
          '<button class="mng-x" type="button" data-act="cmd-off" data-mail="' + esc(c.email) + '" data-sure="' + esc(cmdSure(n)) + '">הסרה</button>' +
          (G && shut.length ? '<details class="mng-out mng-gv"><summary>' + esc(names.length ? 'יכול/ה לתת: ' + names.join(', ') : 'קורסים נעולים שיכול/ה לתת') + '</summary><form class="cf" data-form="gives" data-mail="' + esc(c.email) + '">' + checks(shut.map(function (x) { return { course_id: x.course_id }; }), G) +
            '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn ghost sm" type="submit">לשמור</button></div></form></details>' : '') + '</li>';
      }).join('') + '</ul>' : '<p class="rv-dim">עוד לא מונו מנהלים.</p>') + mailForm('commander', 'מינוי מנהל/ת לפי מייל או שם משתמש', 'למנות') + '</section>';
    var ad = '<section class="card" id="acAdmins"><div class="card-h"><h2>מנהלי מערכת</h2><small class="num">' + adm.length + '</small></div><p class="rv-dim">רואים ומנהלים הכול: אנשים, קורסים, הרשאות ופניות.</p><ul class="mng-pl">' + adm.map(function (p) {
      return '<li class="mng-kvl"><a class="mng-nm grow" href="#/manage/person/' + esc(p.id) + '">' + esc(p.name || ml(p.email)) + '</a>' + (p.me ? '<span class="chip mng-off">החשבון שלך</span>' : '<button class="mng-x" type="button" data-act="user-role" data-id="' + esc(p.id) + '" data-v="student" data-sure="להסיר את הניהול?">הסרה</button>') + '</li>'; }).join('') + '</ul>' +
      mailForm('admin', 'מינוי לפי מייל או שם משתמש', 'למנות', 'למנות למנהל/ת מערכת?') + '</section>';
    var own = '<section class="card" id="acOwners"><div class="card-h"><h2>אחראי קורסים</h2></div><ul class="mng-pl">' + ST.courses.map(function (c) {
      var o = (c.owners || []).map(function (x) { return x.name || ml(x.email); });
      return '<li class="mng-kvl"><span class="grow"><b>' + esc(nameOf(c.course_id)) + '</b><small>' + esc(o.join(', ') || 'עוד אין אחראי/ת') + '</small></span><a class="link" href="#/manage/course/' + esc(c.course_id) + '" aria-label="' + esc('לשנות את האחראים על הקורס ' + nameOf(c.course_id)) + '">לשנות</a></li>'; }).join('') + '</ul></section>';
    var ahead = '<form class="cf" data-form="ahead" novalidate><div class="f-row"><label for="mngAh">כתובות מייל</label><textarea class="in" id="mngAh" name="emails" rows="3" dir="ltr" spellcheck="false" placeholder="name@example.com" aria-describedby="mngAhH"></textarea>' +
      '<small class="f-help" id="mngAhH">כתובת בכל שורה, עד 200 בפעם אחת. ' + (ST.mode === 'open' ? 'כל עוד ההרשמה פתוחה אין בזה צורך: כל מי שנרשם נכנס מיד.' : 'מי שברשימה נכנס מיד, בלי לחכות לאישור.') + '</small></div>' +
      '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn ghost sm" type="submit">לאשר מראש</button></div></form>' +
      (ST.res && ST.res.k === 'ahead' ? resultLine(ST.res.r, { active: 'אושרו עכשיו', invited: 'יאושרו בכניסה הראשונה', blocked: 'חסומים', invalid: 'לא תקינות' }) : '');
    var can = '<dl class="mng-can"><dt>לומד/ת</dt><dd>לומד/ת בקורסים הפתוחים ובמה שקיבל/ה, ורואה רק את ההתקדמות של עצמו/ה.</dd>' +
      '<dt>מנהל/ת</dt><dd>רואה התקדמות ותוצאות של האנשים שברשימה שלו/ה, מוסיף/ה אנשים, ונותן/ת להם קורסים.</dd>' +
      '<dt>אחראי/ת קורס</dt><dd>מזמין/ה ומסיר/ה לומדים בקורס אחד, ורואה את ההתקדמות שלהם בו.</dd><dt>מנהל/ת מערכת</dt><dd>רואה הכול ומחליט/ה על הכול.</dd></dl>';
    var r = regCard();
    return '<div class="cols mng-cols"><div class="col-main">' + crs + mgr + '</div><div class="col-side">' + ad + own + r + '<section class="folds">' + fold('אישור מראש לפי מייל', '', ahead, !!(ST.res && ST.res.k === 'ahead'), 'mngAhead') + fold('מי יכול לעשות מה', '', can, false, 'acCan') + '</section><a class="link" href="#/manage/log">יומן הפעולות</a></div></div>';
  }
  function checks(list, on) { return '<div class="mng-cks">' + list.map(function (c) { return '<label class="f-check"><input type="checkbox" name="c" value="' + esc(c.course_id) + '"' + (on.indexOf(c.course_id) >= 0 ? ' checked' : '') + '><span>' + esc(titleOf(c)) + '</span></label>'; }).join('') + '</div>'; }
  function checked(f) { return [].map.call(f.querySelectorAll('input[name="c"]:checked'), function (x) { return x.value; }); }

  /* ---------- the links that invite ---------- */
  var LNK = { open: ['פתוח', 'ok'], ended: ['נסגר', 'mng-off'], expired: ['פג תוקף', 'mng-off'], full: ['התמלא', 'mng-off'] };
  function linkUrl(l) { return new URL('../account/?join=' + l.token, location.href.split('#')[0]).href; }
  function linkRow(l) {
    var st = LNK[l.state] || LNK.ended, open = l.state === 'open', C = (l.courses || []).map(nameOf), to = [];
    if (C.length) to.push(C.join(', '));
    if (l.manager) to.push(!ST.admin && l.mine ? 'לרשימה שלי' : 'לרשימה של ' + (l.manager_name || ml(l.manager)));
    var facts = [plural(+l.uses || 0, 'הצטרף/ה אדם אחד', 'הצטרפו') + (l.max_uses ? ' מתוך ' + l.max_uses : '')];
    if (!(+l.uses)) facts = ['עוד לא הצטרפו' + (l.max_uses ? ', עד ' + l.max_uses : '')];
    if (open) facts.push('עד ' + K.dateOf(l.expires_at));
    if (ST.admin && !l.mine && l.by) facts.push('יצר/ה ' + l.by);
    return '<li class="mng-lk" data-link="' + esc(l.id) + '"><span class="grow"><b>' + esc(l.label || to.join(', ')) + '</b>' + (l.label ? '<small>' + esc(to.join(', ')) + '</small>' : '') + '<small class="num">' + esc(facts.join(', ')) + '</small></span>' +
      (open ? '<button class="btn ghost sm" type="button" data-act="lk-copy" data-id="' + esc(l.id) + '">להעתיק</button>' + (navigator.share ? '<button class="btn ghost sm" type="button" data-act="lk-share" data-id="' + esc(l.id) + '">לשתף</button>' : '') +
        '<button class="mng-x" type="button" data-act="lk-end" data-id="' + esc(l.id) + '" data-sure="לסגור את הקישור?">סגירה</button>' : '<span class="chip ' + st[1] + '">' + st[0] + '</span>') +
      ((l.people || []).length ? '<details class="mng-out"><summary>מי הצטרף/ה</summary><p class="rv-dim">' + esc(l.people.join(', ')) + '</p></details>' : '') + '</li>';
  }
  function linksPage() {
    var w = wait('links', 'טוען את הקישורים…');
    if (w) return w;
    var v = got('links').v, L = v.links || [], G = (v.give || []).filter(function (c) { return !planned(courseOf(c.course_id)); }), M = v.managers || [], on = L.filter(function (l) { return l.state === 'open'; }), off = L.filter(function (l) { return l.state !== 'open'; });
    var fresh = ST.nl && L.filter(function (l) { return l.id === ST.nl; })[0];
    var made = !fresh ? '' : '<section class="mng-new" id="lkNew"><b>הקישור מוכן</b><input class="in" readonly dir="ltr" value="' + esc(linkUrl(fresh)) + '" aria-label="הקישור"><div class="mng-acts"><button class="btn pri sm" type="button" data-act="lk-copy" data-id="' + esc(fresh.id) + '">להעתיק את הקישור</button>' +
      (navigator.share ? '<button class="btn ghost sm" type="button" data-act="lk-share" data-id="' + esc(fresh.id) + '">לשתף</button>' : '') + '</div></section>';
    var form = '<section class="card" id="lkForm"><div class="card-h"><h2>קישור חדש</h2></div><form class="cf" data-form="link" novalidate>' +
      (G.length ? '<fieldset class="mng-fs"><legend>לאילו קורסים</legend>' + checks(G, []) + '</fieldset>' : '') +
      (v.is_admin ? (M.length ? sel('lkM', 'manager', 'לרשימה של איזה מנהל/ת', opt('', 'בלי מנהל/ת') + M.map(function (m) { return opt(m.email, m.name || ml(m.email)); }).join('')) : '')
        : v.manager ? '<label class="f-check"><input type="checkbox" name="mine" checked><span>לצרף גם לרשימה "האנשים שלי"</span></label>' : '') +
      '<div class="mng-two">' + sel('lkD', 'days', 'עד מתי הקישור עובד', opt('7', 'שבוע') + opt('30', 'חודש', true) + opt('90', 'שלושה חודשים') + opt('365', 'שנה')) +
      sel('lkX', 'max', 'כמה יכולים להצטרף', opt('', 'בלי הגבלה') + opt('1', 'אדם אחד') + opt('10', 'עד 10') + opt('50', 'עד 50') + opt('200', 'עד 200')) + '</div>' +
      '<div class="f-row"><label for="lkL">שם לקישור, רק בשבילך (לא חובה)</label><input class="in" id="lkL" name="label" maxlength="80" autocomplete="off"></div>' +
      '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn ' + (made ? 'ghost' : 'pri') + ' sm" type="submit">ליצור קישור</button></div></form>' +
      '<p class="rv-dim">כל מי שמחזיק/ה בקישור יכול/ה להצטרף, גם בלי חשבון קיים. לפני ההצטרפות רואים מי הזמין, לאילו קורסים, ומה יוצג למנהל/ת.</p></section>';
    return '<div class="cols mng-cols mng-lks"><div class="col-main">' + made + '<section class="card" id="lkList"><div class="card-h"><h2>קישורים פתוחים</h2>' + (on.length ? '<small class="num">' + on.length + '</small>' : '') + '</div>' +
      (on.length ? '<ul class="mng-pl">' + on.map(linkRow).join('') + '</ul>' : '<p class="rv-dim">עוד אין קישור פתוח. יוצרים קישור, שולחים אותו, ומי שנכנס דרכו מקבל את הקורסים ומצורף לרשימה.</p>') + '</section>' +
      (off.length ? '<section class="folds">' + fold('קישורים שנסגרו', off.length, '<ul class="mng-pl">' + off.map(linkRow).join('') + '</ul>') + '</section>' : '') + '</div><div class="col-side">' + form + '</div></div>';
  }
  function linkBy(id) { return ((got('links') && got('links').v && got('links').v.links) || []).filter(function (l) { return String(l.id) === String(id); })[0]; }
  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, no) { var t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); var did = document.execCommand('copy'); t.remove(); if (did) ok(); else no(); });
  }

  /* ---------- messages: writing to the learners (campus.message_send), and who read it ----------
     To whom is one choice; the names stand under it. Who has no account yet can only be reached by mail, from the mail of the writer. */
  function folk() {                                    /* everyone this account may write to */
    return ST.admin ? ((ST.people && ST.people.people) || []).filter(function (p) { return p.status === 'active' && !p.me; }) : ((ST.team && ST.team.people) || []).filter(function (p) { return p.state === 'active'; });
  }
  function inCrs(p, id) { var h = has(p, id), C = stat(p).c || {}; return ST.admin ? Array.isArray(C[id]) && +C[id][0] > 0 : !!(h && /^(active|completed)$/.test(h.status)) || sumOf(p.sum).rows.some(function (r) { return r.id === id && r.l[0]; }); }
  function groups() {                                  /* key: [label, people] */
    var F = folk(), G = {}, w = ST.wr;
    if (w && w.mails) G.pick = [w.mails.length === 1 ? 'אדם אחד שבחרת' : 'האנשים שבחרת', w.mails.map(function (m) { return F.filter(function (p) { return p.email === m; })[0] || { email: m, out: true }; })];
    G.all = [ST.admin ? 'כל הלומדים' : 'כל האנשים שלי', F];
    if (ST.admin) {
      G.never = ['מי שעוד לא התחילו', F.filter(function (p) { return fits(p, 'never'); })];
      G.quiet = ['מי שלא למדו שבועיים', F.filter(function (p) { return fits(p, 'quiet'); })];
      G.managers = ['המנהלים', F.filter(function (p) { return p.commander; })];
      ((ST.people && ST.people.commanders) || []).forEach(function (c) { G['m:' + c.email] = ['האנשים של ' + (c.name || ml(c.email)), F.filter(function (p) { return (p.commanders || []).indexOf(c.email) >= 0; })]; });
    }
    lives().concat(ST.admin ? [] : goalable().filter(function (c) { return !courseOf(c.course_id); })).forEach(function (c) { G['c:' + c.course_id] = ['לומדים את ' + titleOf(c), F.filter(function (p) { return inCrs(p, c.course_id); })]; });
    Object.keys(G).forEach(function (k) { if (k !== 'pick' && k !== 'all' && !G[k][1].length) delete G[k]; });
    return G;
  }
  function sentRow(m) {
    var P = m.people || [], say = (+m.seen || 0) + ' מתוך ' + (+m.to || 0) + ' קראו';
    return '<li class="mng-msgr" data-msg="' + esc(m.id) + '"><p>' + esc(m.body) + '</p><small>' + esc((m.mine ? '' : 'מאת ' + m.by + ', ') + when(m.at)) + '</small>' +
      fold(P.length === 1 ? P[0].name : plural(P.length, 'אדם אחד', 'אנשים'), P.length === 1 ? (P[0].seen ? 'קרא/ה' : 'עוד לא קרא/ה') : say, '<ul class="mng-pl">' + P.map(function (x) { return '<li class="mng-kvl"><span class="grow">' + esc(x.name || ml(x.email)) + '</span><small>' + (x.seen ? 'קרא/ה' : 'עוד לא') + '</small></li>'; }).join('') + '</ul>' +
        '<button class="mng-x" type="button" data-act="msg-x" data-id="' + esc(m.id) + '" data-sure="למחוק גם אצל מי שקיבלו?">מחיקת ההודעה</button>') + '</li>';
  }
  function messagesPage() {
    var w = wait('sent', 'טוען את ההודעות…');
    if (w) return w;
    if (!ST.admin && ST.tst !== 'ok') return ST.tst === 'load' ? '<p class="app-load">טוען את ההודעות…</p>' : '<section class="card mng-msg"><b>הרשימה לא נטענה</b><p class="rv-dim">' + esc(ST.terr) + '</p><button class="btn ghost sm" type="button" data-act="team-again">לנסות שוב</button></section>';
    var W = ST.wr || (ST.wr = { to: 'all', mails: null, text: '' }), G = groups(), S = got('sent').v || [];
    if (!G[W.to]) W.to = 'all';
    var P = G[W.to][1], can = P.filter(function (p) { return !p.out; }), by = P.map(function (p) { return p.email; }).filter(function (m) { return !/@campus\.invalid$/.test(m); });
    var form = '<section class="card" id="msgNew"><div class="card-h"><h2>הודעה חדשה</h2></div><form class="cf" data-form="message" novalidate><div class="f-row"><label for="msgTo">למי</label><span class="fsel"><select class="in" id="msgTo">' +
      Object.keys(G).map(function (k) { return opt(k, G[k][0] + ' (' + G[k][1].length + ')', k === W.to); }).join('') + '</select>' + K.ic('chev') + '</span></div>' +
      (P.length ? fold('השמות', P.length, '<p>' + P.map(function (p) { return '<bdi>' + esc(p.name || ml(p.email)) + '</bdi>'; }).join(', ') + '</p>', P.length < 4) : '') +
      '<div class="f-row"><label for="msgT">מה לכתוב</label><textarea class="in" id="msgT" name="body" rows="4" maxlength="2000">' + esc(W.text) + '</textarea><small class="f-help">' +
      (can.length ? 'ההודעה תחכה בדף הבית של הקמפוס, עם השם שלך. לא נשלח מייל.' : P.length ? 'אין עוד חשבון, ולכן אפשר לכתוב רק במייל.' : 'אין כאן עדיין למי לכתוב.') + (can.length && can.length < P.length ? ' ל-' + (P.length - can.length) + ' מהם אין עוד חשבון, והם לא יקבלו אותה כאן.' : '') + '</small></div>' +
      '<p class="f-msg" role="status" hidden></p><div class="f-actions">' + (can.length ? '<button class="btn pri sm" type="submit">' + (can.length === 1 ? 'לשלוח' : 'לשלוח ל-' + can.length + ' אנשים') + '</button>' : '') +
      (by.length ? '<button class="btn ' + (can.length ? 'ghost' : 'pri') + ' sm" type="button" data-act="msg-mail">לפתוח במייל שלי</button><button class="mng-x" type="button" data-act="msg-copy">להעתיק כתובות</button>' : '') + '</div></form></section>';
    var sent = '<section class="card" id="msgSent"><div class="card-h"><h2>נשלחו</h2>' + (S.length ? '<small class="num">' + S.length + '</small>' : '') + '</div>' + (S.length ? '<ul class="mng-pl">' + S.map(sentRow).join('') + '</ul>' : '<p class="rv-dim">עוד לא נשלחו הודעות.</p>') + '</section>';
    return '<div class="cols mng-cols"><div class="col-main">' + form + '</div><div class="col-side">' + sent + '</div></div>';
  }
  function writeTo(mails, why) { ST.wr = { to: 'pick', mails: mails, text: WHY[why] ? WHY[why][1] : '', keep: true }; if (where().tab === 'messages') draw(); else location.hash = '#/manage/messages'; }
  function reach() { var G = groups(); return (G[ST.wr.to] || G.all)[1].map(function (p) { return p.email; }).filter(function (m) { return !/@campus\.invalid$/.test(m); }); }

  /* ---------- the log ---------- */
  var ACT = { registered: 'נכנס/ה לקמפוס בפעם הראשונה', signup_pending: 'נפתח חשבון חדש', invite_created: 'נוסף אישור מראש', invite_updated: 'עודכן אישור מראש', invite_deleted: 'נמחק אישור מראש', invite_cancelled: 'הזמנה בוטלה', invite_accepted: 'מי שהוזמן/ה נכנס/ה לקמפוס',
    role_raised_by_invite: 'קיבל/ה הרשאה מההזמנה', profile_access_changed: 'ההרשאה של החשבון השתנתה', approved_by_course: 'החשבון אושר בזכות הזמנה', password_reset: 'הסיסמה אופסה', user_deleted: 'חשבון נמחק', backup_restored: 'שוחזר גיבוי', setting_changed: 'הגדרת המערכת השתנתה',
    commander_added: 'מונה/תה מנהל/ת', commander_removed: 'הוסר התפקיד מנהל/ת', team_added: 'אנשים נוספו לרשימה של מנהל/ת', team_removed: 'הוסר/ה מרשימה של מנהל/ת', manager_courses_set: 'עודכנו הקורסים שמנהל/ת יכול/ה לתת', team_course_given: 'מנהל/ת נתן/ה גישה לקורס', team_course_taken: 'מנהל/ת הסיר/ה גישה לקורס',
    link_created: 'נוצר קישור הזמנה', link_ended: 'קישור הזמנה נסגר', link_joined: 'הצטרף/ה בקישור הזמנה', course_invited: 'הוזמנו לומדים לקורס', course_invite_accepted: 'הצטרף/ה לקורס מהזמנה', course_invite_failed: 'הזמנה לקורס נכשלה', course_learner_removed: 'הוסרה גישה לקורס', course_enrollment_set: 'הגישה לקורס עודכנה',
    course_owner_added: 'מונה/תה אחראי/ת קורס', course_owner_removed: 'הוסרה אחריות על קורס', course_created: 'נפתח קורס', course_changed: 'הגדרות הקורס השתנו', course_deleted: 'קורס נמחק', course_media_set: 'נוסף קובץ לקורס', course_media_deleted: 'נמחק קובץ של קורס', inquiry_sent: 'נשלחה פנייה', inquiry_changed: 'פנייה עודכנה',
    enrollment_requested: 'ביקש/ה להצטרף לקורס פרונטלי', enrollment_withdrawn: 'ביטל/ה בקשת הצטרפות', enrollment_approved: 'בקשת הצטרפות אושרה', enrollment_rejected: 'בקשת הצטרפות נדחתה', enrollment_removed: 'חניך/ה הוסר/ה מהמחזור', enrollment_restored: 'חניך/ה הוחזר/ה למחזור', enrollment_edited: 'פרטי חניך/ה עודכנו', request_role_changed: 'התפקיד בבקשה שונה',
    commander_assigned: 'הוצמד מפקד/ת אישי/ת', staff_set: 'נוסף איש סגל', staff_removed: 'הוסר איש סגל', attendance_marked: 'סומנה נוכחות', note_added: 'נוספה הערה על חניך/ה', note_edited: 'נערכה הערה על חניך/ה', note_archived: 'הערה הועברה לארכיון', note_restored: 'הערה הוחזרה', cohort_saved: 'הגדרות מחזור עודכנו',
    area_set: 'הוגדר אזור הבסיס', goal_set: 'נקבע יעד', goal_removed: 'הוסר יעד', message_sent: 'נשלחה הודעה', message_deleted: 'נמחקה הודעה', area_cleared: 'נמחק אזור הבסיס', trainee_state_viewed: 'נצפתה התקדמות של חניך/ה', location_consent: 'עודכנה הסכמה לבדיקת מיקום' };
  var ROLE_W = { admin: 'מנהל/ת מערכת', student: 'לומד/ת', active: 'פעיל', blocked: 'חסום', pending: 'מחכה לאישור', open: 'פתוחה', approval: 'באישור', invite: 'בהזמנה' };
  function logRow(r) {
    var d = r.details && typeof r.details === 'object' ? r.details : {}, bits = [], c = d.course_id || d.course;
    if (typeof c === 'string') bits.push(esc(nameOf(c)));
    if (Array.isArray(d.courses) && d.courses.length) bits.push(esc(d.courses.map(nameOf).join(', ')));
    if (r.target) bits.push(esc(r.target)); else if (typeof d.email === 'string') bits.push('<bdi>' + esc(ml(d.email)) + '</bdi>');
    ['role', 'status', 'to', 'value'].forEach(function (k) { if (typeof d[k] === 'string' && ROLE_W[d[k]]) bits.push(esc(ROLE_W[d[k]])); });
    return '<li class="mng-kvl"><span class="grow">' + (ACT[r.action] ? esc(ACT[r.action]) : '<bdi dir="ltr">' + esc(r.action) + '</bdi>') + (bits.length ? ': ' + bits.join(', ') : '') + '<small>' + esc((r.actor ? r.actor + ', ' : '') + when(r.at)) + '</small></span></li>';
  }
  function logPage() {
    var back = '<a class="back" href="#/manage/access">' + K.ic('chev', 'flip') + 'להרשאות</a>', w = wait('log', 'טוען את היומן…');
    if (w) return back + w;
    var L = got('log').v;
    L = Array.isArray(L) ? L : [];
    return back + '<section class="card" id="mngLog"><div class="card-h"><h2>יומן הפעולות</h2></div>' + (L.length ? '<ul class="mng-pl">' + L.map(logRow).join('') + '</ul>' + (L.length % 50 === 0 && !got('log').end ? '<button class="btn ghost sm mng-next" type="button" data-act="log-more">להציג עוד</button>' : '') : '<p class="rv-dim">עוד לא נרשמו פעולות.</p>') + '</section>';
  }

  /* ---------- picking several people: one course, or one manager, for all of them ---------- */
  function picker(list) {
    var G = goalable(), DO = [['course', 'לתת גישה לקורס', list.length], ['goal', 'לקבוע יעד', G.length], ['message', 'לכתוב הודעה', 1]].filter(function (d) { return d[2]; }), on = DO.some(function (d) { return d[0] === ST.bulk; }) ? ST.bulk : DO[0][0];
    return '<div class="mng-bulk" id="mngBulk"><form class="mng-row" data-form="bulk" data-do="' + on + '" novalidate><label class="grow"><span class="mng-lb">מה לעשות</span><span class="fsel"><select class="in" id="mngDo">' + DO.map(function (d) { return opt(d[0], d[1], d[0] === on); }).join('') + '</select>' + K.ic('chev') + '</span></label>' +
      (on === 'message' ? '' : courseSel(on === 'goal' ? G : list, 'קורס')) + (on === 'goal' ? goalDate() : '') +
      '<button class="btn pri sm" type="submit">' + { course: 'לתת גישה', goal: 'לקבוע יעד', message: 'לכתוב' }[on] + '</button></form><p class="f-msg" role="status" hidden></p><p class="rv-dim"><span class="num" id="mngN"></span> <button class="mng-x" type="button" data-act="pick-all">לבחור את כל מי שמוצג</button></p></div>';
  }
  function pickBox(mail, who) { return ST.pick ? '<label class="mng-ck"><input type="checkbox" data-pick="' + esc(mail) + '"' + (ST.sel[mail] ? ' checked' : '') + ' aria-label="' + esc('לבחור את ' + who) + '"></label>' : ''; }
  function pickN() { var n = Object.keys(ST.sel).length, s = document.getElementById('mngN'); if (s) s.textContent = n ? (n === 1 ? 'נבחר/ה אדם אחד.' : 'נבחרו ' + n + ' אנשים.') : 'מסמנים את האנשים ברשימה.'; }

  /* ---------- the picture of a course (campus.course_insight): how many reach every chapter, and where they stop ---------- */
  function insight(id) {
    var v = val('in:' + id), C = v && v.chapters || [], all = v ? +v.started || 0 : 0, hard = null, stop = null, on, rest;
    if (!all) return '';
    on = C.filter(function (c) { return +c.started; }); rest = C.filter(function (c) { return !+c.started; });
    on.forEach(function (c) { (c.topics || []).forEach(function (t) {
      if (t.pct != null && +t.done > 2 && +t.pct < 80 && (!hard || +t.pct < +hard.t.pct)) hard = { c: c, t: t };
      if (+t.stopped > 1 && (!stop || +t.stopped > +stop.t.stopped)) stop = { c: c, t: t }; }); });
    function at(x) { return 'פרק ' + x.c.n + ', נושא ' + x.t.n + ': ' + x.t.title; }
    var facts = (stop ? '<li class="mng-kvl"><span class="grow"><b>הכי הרבה עצרו כאן</b><small>' + esc(at(stop)) + '</small></span><b class="num">' + (+stop.t.stopped) + '</b></li>' : '') + (hard ? '<li class="mng-kvl"><span class="grow"><b>הבוחן הקשה ביותר</b><small>' + esc(at(hard)) + '</small></span><b class="num">' + Math.round(+hard.t.pct) + '%</b></li>' : '');
    return '<section class="card" id="mngIn"><div class="card-h"><h2>איך מתקדמים בקורס</h2><small class="num">' + esc(all + ' התחילו, ' + (+v.finished || 0) + ' סיימו, ' + (+v.week || 0) + ' למדו השבוע') + '</small></div>' + (facts ? '<ul class="mng-pl">' + facts + '</ul>' : '') + (ST.admin ? '<div class="mng-acts"><button class="btn ghost sm" type="button" data-act="go-people" data-v="c:' + esc(id) + '">מי לומד בקורס</button></div>' : '') + '<div class="folds">' + on.map(function (c) {
      var s = +c.started, d = +c.done || 0, say = [s + ' התחילו', d + ' סיימו את הנושאים', c.pct != null ? 'תוצאה ממוצעת ' + Math.round(+c.pct) + '%' : +c.tried ? (+c.tried) + ' נבחנו' : '', +c.stopped ? plural(+c.stopped, 'אחד עצר כאן', 'עצרו כאן') : ''].filter(Boolean).join(', ');
      return '<details class="fold mng-ih"><summary><span class="grow"><b>' + esc('פרק ' + c.n + ': ' + (((K.chapterAt || function () {})(id, c.n) || {}).n || c.title)) + '</b><span class="meter two" role="img" aria-label="' + esc(s + ' התחילו ו-' + d + ' סיימו, מתוך ' + all) + '"><i style="width:' + pct(s, all) + '%"></i><i style="width:' + pct(d, all) + '%"></i></span><small class="num">' + esc(say) + '</small></span>' + K.ic('chev') + '</summary><div class="fold-in"><ul class="mng-pl">' +
        (c.topics || []).map(function (t) {
          var o = +t.opened || 0, w = !o ? ['עוד לא פתחו'] : [(+t.done || 0) + ' מתוך ' + o + ' סיימו', +t.again ? plural(+t.again, 'אחד ניסה שוב את הבוחן', 'ניסו שוב את הבוחן') : ''];
          return '<li class="mng-kvl"><span class="grow">' + esc(t.n + '. ' + t.title) + '<small class="num">' + esc(w.filter(Boolean).join(', ')) + '</small></span>' + (+t.stopped ? '<span class="chip sun">' + plural(+t.stopped, 'אחד עצר כאן', 'עצרו כאן') + '</span>' : '') + (t.pct != null ? '<b class="num" title="התוצאה הממוצעת בבוחן">' + Math.round(+t.pct) + '%</b>' : '') + '</li>'; }).join('') + '</ul></div></details>'; }).join('') + '</div>' +
      '<p class="rv-dim">' + (rest.length ? 'עוד לא הגיעו: ' + (rest.length === 1 ? 'פרק ' + rest[0].n : 'פרקים ' + rest.map(function (c) { return c.n; }).join(', ')) + '. ' : '') + '"עצרו כאן": מי שלא למדו שבועיים, וזה הנושא האחרון שפתחו.</p></section>';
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
  function onToggle(e) {
    var m = e.target.parentNode && e.target.parentNode.getAttribute && e.target.parentNode.getAttribute('data-member');
    if (m) { if (e.target.open) ST.open[m] = 1; else delete ST.open[m]; }
    if (e.target.classList && e.target.classList.contains('mng-add')) ST.adds = e.target.open;
  }
  function coursePage(id) {
    var back = '<a class="back" href="' + (home() === 'courses' ? '#/manage' : '#/manage/courses') + '">' + K.ic('chev', 'flip') + 'לכל הקורסים</a>';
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
    var learners = '<section class="card" id="mngLearners"><div class="card-h"><h2>' + (lv === 'open' ? 'הוזמנו בשמם' : 'לומדים') + '</h2><small class="num">' + esc((lv === 'open' ? act || inv ? plural(act, 'אדם אחד', 'אנשים') : '' : plural(act, 'לומד/ת אחד/ת', 'לומדים')) + (inv ? ', ' + inv + ' הוזמנו ועוד לא נכנסו' : '')) + '</small></div>' +
      (!give ? '<p class="rv-dim">הקורס מוסתר, ורק מנהלי המערכת נותנים אליו גישה.</p>' : adder(lv === 'open' ? 'להזמין לומדים' : 'לתת גישה', lv !== 'open' && !L.length && !ask.length, '<form class="cf mng-inv" data-form="invite" novalidate><div class="f-row"><label for="mngInv">הזמנת לומדים לפי מייל או שם משתמש</label>' +
      '<textarea class="in" id="mngInv" name="emails" rows="3" dir="ltr" spellcheck="false" placeholder="name@example.com" aria-describedby="mngInvH"></textarea>' +
      '<small class="f-help" id="mngInvH">כתובת בכל שורה, או מופרדות בפסיק. עד 200 בפעם אחת. מי שכבר רשום לאתר מצורף מיד; מי שעוד לא, מצורף בכניסה הראשונה שלו עם Google, והחשבון שלו מאושר.</small></div>' +
      '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn pri sm" type="submit">להזמין לקורס</button></div></form>')) +
      (ST.res && ST.res.k === 'invite' ? resultLine(ST.res.r, { enrolled: 'צורפו לקורס', invited: 'הוזמנו ויצורפו בכניסה הראשונה', blocked: 'חסומים', invalid: 'לא תקינות' }) : '') +
      (L.length ? '<div class="mng-acts"><button class="btn ghost sm" type="button" data-act="csv-course">לייצא לאקסל</button></div>' : '') +
      (L.length > 8 ? '<input class="in mng-q" id="mngQ" type="search" placeholder="חיפוש לפי שם או מייל" aria-label="חיפוש לומד/ת" value="' + esc(ST.q) + '">' : '') +
      (rows ? '<ul class="mng-pl">' + rows + '</ul>' : '<p class="rv-dim">' + (lv === 'open' ? 'הקורס פתוח לכולם, ולכן לא חייבים להזמין. מי שמוזמן בשמו מופיע כאן.' : 'עוד אין לומדים בקורס הזה.') + '</p>') +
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
    return back + head + '<div class="cols mng-cols"><div class="col-main">' + asked + insight(id) + learners + '</div><div class="col-side">' + owners + settings + '</div></div>';
  }

  /* ---------- people and permissions ---------- */
  var SYS_W = { trainee: 'חניך/ה', lecturer: 'מרצה', commander: 'מפקד/ת', lead: 'סגל בכיר', senior: 'סגל בכיר', admin: 'ניהול' };
  function stat(p) { var r = got('stats'); return (r && r.st === 'ok' && r.v[p.id]) || {}; }
  /* which accounts the list shows: the same meaning as in the overview (admin_overview) */
  var PF = { '': 'כל החשבונות', week: 'למדו השבוע', never: 'עוד לא התחילו', quiet: 'לא למדו שבועיים', managers: 'מנהלים ואחראי קורסים', blocked: 'חסומים' };
  function fits(p, f) {
    var d = dayStr(stat(p).day), a = d ? daysAgo(d) : -1;
    if (/^c:/.test(f)) { var c = (stat(p).c || {})[f.slice(2)]; return Array.isArray(c) && +c[0] > 0; }      /* who learns a course: at least one topic of it is done */
    return !f || (f === 'week' ? a >= 0 && a < 7 : f === 'never' ? p.status === 'active' && !d : f === 'quiet' ? p.status === 'active' && a > 14 : f === 'managers' ? !!(p.role === 'admin' || p.commander || (p.owner_of || []).length) : p.status === f);
  }
  function person(p) {
    var who = p.name || ml(p.email), tags = '', x = stat(p), d = dayStr(x.day), C = x.c || {};
    if (p.me) tags += '<span class="chip mng-off">החשבון שלך</span>';
    if (p.status === 'blocked') tags += '<span class="chip coral">חסום</span>';
    else if (p.status === 'pending') tags += '<span class="chip sun">' + (p.registered ? 'מחכה לאישור' : 'עוד לא נרשם/ה') + '</span>';
    if (p.role === 'admin') tags += '<span class="chip sun">מנהל/ת מערכת</span>';
    (p.owner_of || []).forEach(function (id) { tags += '<span class="chip pri">אחראי/ת: ' + esc(nameOf(id)) + '</span>'; });
    if (p.commander) tags += '<span class="chip vio">' + esc('מנהל/ת' + (+p.team ? ', ' + plural(+p.team, 'אדם אחד', 'אנשים') : '')) + '</span>';
    (p.commanders || []).forEach(function (e) { tags += '<span class="chip mng-off">' + esc('אצל ' + cmdName(e)) + '</span>'; });
    (p.systems || []).forEach(function (s) { tags += '<span class="chip teal">' + esc(s.cohort + ', ' + (SYS_W[s.role] || s.role)) + '</span>'; });
    var prog = K.courseIds().filter(function (id) { return Array.isArray(C[id]) && +C[id][0]; }).map(function (id) { return nameOf(id) + ' ' + pct(+C[id][0], +C[id][1]) + '%'; });
    var line = [d ? 'למידה אחרונה ' + agoText(Math.max(0, daysAgo(d)), d) : p.status === 'active' && got('stats') && got('stats').st === 'ok' ? 'עוד לא התחיל/ה ללמוד' : ''].concat(prog).filter(Boolean).join(', ');
    return '<li class="mng-p" data-s="' + esc((who + ' ' + p.email).toLowerCase()) + '" data-person="' + esc(p.id) + '" data-mail="' + esc(p.email) + '"' + (fits(p, ST.pf) ? '' : ' data-off') + '>' + (p.status === 'active' ? pickBox(p.email, who) : '') + av(who) +
      '<span class="grow"><a class="mng-nm" href="#/manage/person/' + esc(p.id) + '">' + esc(who) + '</a><small><bdi>' + esc(p.name ? ml(p.email) : '') + '</bdi></small>' + (line ? '<small class="tm-act">' + esc(line) + '</small>' : '') +
      (tags ? '<span class="mng-chips">' + tags + '</span>' : '') + '</span>' + K.ic('chev') + '</li>';
  }
  function cmdName(mail) {
    var L = (ST.people && ST.people.commanders) || [];
    for (var i = 0; i < L.length; i++) if (L[i].email === mail) return L[i].name || ml(mail);
    return ml(mail);
  }
  function cmdSure(n) { return n ? 'להסיר את התפקיד ואת הרשימה (' + n + ')?' : 'להסיר את התפקיד?'; }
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
  function peopleErr() { return '<section class="card mng-msg"><b>רשימת האנשים לא נטענה</b><p class="rv-dim">' + esc(ST.perr) + '</p><button class="btn ghost sm" type="button" data-act="people-again">לנסות שוב</button></section>'; }
  function peoplePage() {
    if (!ST.people) return peopleErr();
    var P = ST.people.people, I = ST.people.invited, wait = waitingAccounts();
    var waitCard = wait.length ? '<section class="card mng-wait" id="mngWait"><div class="card-h"><h2>מחכים לאישור</h2><small class="num">' + wait.length + '</small></div><ul class="mng-pl">' + wait.map(function (p) {
      var who = p.name || ml(p.email);
      return '<li class="mng-p" data-person="' + esc(p.id) + '">' + av(who) + '<span class="grow"><b>' + esc(who) + '</b><small><bdi>' + esc(ml(p.email)) + '</bdi>' + esc(', נרשם/ה ב-' + K.dateOf(p.created_at)) + '</small></span>' +
        '<button class="btn pri sm" type="button" data-act="user-status" data-id="' + esc(p.id) + '" data-v="active">לאשר</button>' +
        '<button class="mng-x" type="button" data-act="user-status" data-id="' + esc(p.id) + '" data-v="blocked" data-sure="לחסום את החשבון?">לחסום</button></li>';
    }).join('') + '</ul>' + (ST.mode === 'open' ? '<p class="rv-dim">ההרשמה פתוחה עכשיו. מי שנרשם לפני כן נכנס בלחיצה אחת מדף החשבון שלו, ואפשר גם לאשר כאן.</p>' : '') + '</section>' : '';
    var some = lives().filter(function (c) { return levelOf(c) !== 'open'; });
    var all = '<section class="card" id="mngAll"><div class="card-h"><h2>כל האנשים</h2><small class="num">' + P.length + '</small></div>' +
      '<div class="mng-find"><input class="in mng-q" id="mngQ" type="search" placeholder="חיפוש לפי שם או מייל" aria-label="חיפוש חשבון" value="' + esc(ST.q) + '">' +
      '<span class="fsel"><select class="in" id="mngF" aria-label="את מי להציג">' + Object.keys(PF).map(function (k) { return opt(k, PF[k], ST.pf === k); }).join('') +
      ST.courses.map(function (c) { var k = 'c:' + c.course_id; return ST.pf === k || P.some(function (p) { return fits(p, k); }) ? opt(k, 'לומדים ב' + nameOf(c.course_id), ST.pf === k) : ''; }).join('') + '</select>' + K.ic('chev') + '</span></div>' +
      '<div class="mng-acts">' + '<button class="btn ghost sm" type="button" data-act="pick" aria-pressed="' + ST.pick + '">' + (ST.pick ? 'לסיים את הבחירה' : 'לבחור כמה אנשים') + '</button>' + '<button class="btn ghost sm" type="button" data-act="csv">לייצא לאקסל</button></div>' +
      (ST.pick ? picker(some) : '') +
      '<ul class="mng-pl mng-go-l">' + P.map(person).join('') + '</ul><p class="rv-dim mng-none" hidden>אין חשבון שמתאים.</p></section>';
    var inv = I.length ? '<section class="card" id="mngInvited"><div class="card-h"><h2>הוזמנו ועוד לא נכנסו</h2><small class="num">' + I.length + '</small></div><ul class="mng-pl">' + I.map(function (w) {
      var what = [];
      if (w.role === 'admin') what.push('מנהל/ת מערכת');
      (w.owner_of || []).forEach(function (id) { what.push('אחראי/ת: ' + nameOf(id)); });
      if (w.commander) what.push('מנהל/ת');
      (w.team_of || []).forEach(function (e) { what.push('אצל ' + cmdName(e)); });
      (w.courses || []).forEach(function (id) { what.push('לומד/ת: ' + nameOf(id)); });
      if (!what.length || w.system) what.push('אישור מראש');
      return '<li class="mng-p"><span class="av" aria-hidden="true">' + K.ic('mail') + '</span><span class="grow"><b><bdi>' + esc(ml(w.email)) + '</bdi></b><small>' + esc(what.join(', ') + (w.created_at ? ', מ-' + K.dateOf(w.created_at) : '')) + '</small></span>' +
        '<button class="mng-x" type="button" data-act="cancel-invite" data-mail="' + esc(w.email) + '" data-sure="לבטל את כל מה שמחכה לכתובת?">ביטול</button></li>';
    }).join('') + '</ul></section>' : '';
    return '<div class="cols mng-cols"><div class="col-main">' + waitCard + all + '</div>' + (inv ? '<div class="col-side">' + inv + '</div>' : '') + '</div>';
  }
  /* a list as a table for Excel: made here, on this screen, and saved only on the device of who asked */
  function table(name, rows) {
    function cell(v) { v = v == null ? '' : String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(function (r) { return r.map(cell).join(','); }).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = name + '-' + K.day(Date.now()) + '.csv'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function csv() {
    var ids = ST.courses.map(function (c) { return c.course_id; });
    table('campus-people', [['שם', 'מייל או שם משתמש', 'מצב', 'תפקיד', 'מנהלים', 'נרשם/ה', 'למידה אחרונה'].concat(ids.map(function (id) { return nameOf(id) + ' (%)'; }))].concat(ST.people.people.filter(function (p) { return fits(p, ST.pf); }).map(function (p) {
      var x = stat(p), C = x.c || {};
      return [p.name, ml(p.email), ROLE_W[p.status] || p.status, [p.role === 'admin' ? 'מנהל/ת מערכת' : '', p.commander ? 'מנהל/ת' : '', (p.owner_of || []).length ? 'אחראי/ת קורס' : ''].filter(Boolean).join(', ') || 'לומד/ת', (p.commanders || []).map(cmdName).join(', '), String(p.created_at || '').slice(0, 10), dayStr(x.day)]
        .concat(ids.map(function (id) { return Array.isArray(C[id]) && +C[id][1] ? pct(+C[id][0], +C[id][1]) : ''; }));
    })));
  }
  function csvTeam() {
    var P = ST.team.people || [], ids = K.courseIds().filter(function (id) { return P.some(function (p) { return sumOf(p.sum).rows.some(function (r) { return r.id === id; }) || (p.goals || []).some(function (g) { return g.course_id === id; }); }); });
    table('campus-team', [[].concat.apply(['שם', 'מייל או שם משתמש', 'מצב', 'למידה אחרונה', 'ממוצע במבחני תרגול (%)'], ids.map(function (id) { return [nameOf(id) + ' (%)', nameOf(id) + ', לסיים עד']; }))].concat(P.map(function (p) {
      var S = sumOf(p.sum), X = p.exams || [];
      return [].concat.apply([p.name, ml(p.email), p.state === 'active' ? ROLE_W.active : (TSTATE[p.state] || [p.state])[0], S.day, X.length ? Math.round(X.reduce(function (m, x) { return m + +x.pct; }, 0) / X.length) : ''], ids.map(function (id) {
        var r = S.rows.filter(function (x) { return x.id === id; })[0], g = (p.goals || []).filter(function (x) { return x.course_id === id; })[0];
        return [r ? pct(r.l[0], r.l[1]) : '', g ? g.due : '']; }));
    })));
  }
  function csvCourse() {
    table('campus-course-' + ST.cid, [['שם', 'מייל או שם משתמש', 'מצב', 'נושאים שהושלמו', 'מתוך', 'למידה אחרונה']].concat((ST.cp.learners || []).filter(function (l) { return LSTATE[l.state]; }).map(function (l) {
      var d = l.state === 'invited' ? null : inCourse(l.dig);
      return [l.name, ml(l.email), LSTATE[l.state][0], d ? d.l[0] : +l.topics_passed || 0, d ? d.l[1] : +ST.cp.course.topics || '', (d && d.at) || String(l.last_activity_at || '').slice(0, 10)];
    })));
  }

  /* ---------- the people of a manager ----------
     Each person is one line: the name, when they last learned, how far they are. It opens to the courses, the results of the
     practice exams (the user, 2026-12-24: progress and results) and the access this manager may give. */
  var TSTATE = { invited: ['הוזמן/ה, עוד לא נכנס/ה', 'vio'], pending: ['החשבון מחכה לאישור', 'sun'], blocked: ['החשבון חסום', 'coral'] };
  function teamGive() { return ((ST.team && ST.team.give) || []).filter(function (c) { return !c.open && !planned(courseOf(c.course_id)); }); }
  function has(p, cid) { return (p.courses || []).filter(function (c) { return c.course_id === cid; })[0]; }
  function teamAsks() { var G = {}; if (!ST.team) return []; (ST.team.give || []).forEach(function (c) { G[c.course_id] = 1; }); return (ST.team.people || []).reduce(function (o, p) { return o.concat((p.courses || []).filter(function (c) { return c.status === 'requested' && G[c.course_id]; }).map(function (c) { return { p: p, c: c.course_id }; })); }, []); }
  function tBtn(p, cid, on, t, sure) { return '<button class="' + (on ? 'btn ghost sm' : 'mng-x') + '" type="button" data-act="t-course" data-mail="' + esc(p.email) + '" data-c="' + esc(cid) + '" data-v="' + (on ? 1 : 0) + '"' + (sure ? ' data-sure="' + sure + '"' : '') + '>' + t + '</button>'; }
  function teamRow(p) {
    var who = p.name || ml(p.email), st = TSTATE[p.state], S = p.state === 'active' ? sumOf(p.sum) : null, X = p.exams || [], line = '', body = '';
    if (S) {
      line = S.day ? 'למידה אחרונה ' + agoText(S.ago, S.day) : S.rows.length ? '' : 'עוד לא התחיל/ה ללמוד';
      body = S.rows.map(function (r) {
        var p1 = r.l[1] ? pct(r.l[0], r.l[1]) : pct(r.ch[0], r.ch[1]), name = nameOf(r.id);
        return '<div class="tm-c"><span class="tm-n">' + esc(name) + '</span>' + meter(p1, name + ': ' + p1 + ' אחוז') + '<span class="tm-v num">' + esc(inCourseText(r)) + '</span></div>';
      }).join('');
      body = body ? '<div class="tm-cs">' + body + '</div>' : '';
      var act = [];
      if (S.streak > 1) act.push('רצף של ' + K.days(S.streak));
      if (S.week) act.push(S.week === 1 ? 'יום למידה אחד בשבוע האחרון' : S.week + ' ימי למידה בשבוע האחרון');
      if (act.length) body += '<small class="tm-act">' + esc(act.join(', ')) + '</small>';
      if (X.length) body += '<h3>מבחני תרגול</h3><ul class="mng-pl">' + X.map(function (x) { return '<li class="mng-kvl"><span class="grow"><b>' + esc(chName(x.ch)) + '</b><small>' + esc(nameOf(x.course_id)) + '</small></span>' + result(x) + '</li>'; }).join('') + '</ul>';
    }
    var give = p.state === 'blocked' ? '' : teamGive().map(function (c) {
      var h = has(p, c.course_id), s = h && h.status;
      return '<li class="mng-kvl"><span class="grow"><b>' + esc(nameOf(c.course_id)) + '</b><small>' + (s === 'requested' ? 'ביקש/ה גישה' : s === 'invited' ? 'ייפתח בכניסה הראשונה' : s ? 'יש גישה' : 'אין גישה') + '</small></span>' +
        (s === 'requested' ? tBtn(p, c.course_id, 1, 'לאשר') + tBtn(p, c.course_id, 0, 'לא לאשר') : s ? (h.mine ? tBtn(p, c.course_id, 0, 'הסרה', 'להסיר את הגישה?') : '') : tBtn(p, c.course_id, 1, 'לתת גישה')) + '</li>'; }).join('');
    if (p.state !== 'blocked') body += '<h3>יעדים</h3>' + ((p.goals || []).length ? '<ul class="mng-pl">' + goalRows(p.goals, p.email) + '</ul>' : '') + goalForm(p.email, goalable().filter(function (c) { return c.open || /^(active|completed|invited)$/.test((has(p, c.course_id) || {}).status || ''); }));
    if (give) body += '<h3>גישה לקורסים</h3><ul class="mng-pl">' + give + '</ul>';
    body += '<div class="mng-acts">' + (p.state === 'active' ? '<button class="btn ghost sm" type="button" data-act="write" data-to="' + esc(p.email) + '">לכתוב הודעה</button>' : '') + (p.id ? '<a class="link" href="#/manage/person/' + esc(p.id) + '">לכל הפרטים</a>' : '') + '<button class="mng-x" type="button" data-act="rm-team" data-mail="' + esc(p.email) + '" data-sure="להסיר מהרשימה?">הסרה מהרשימה</button></div>';
    var tot = S ? S.rows.reduce(function (m, r) { return [m[0] + r.l[0], m[1] + r.l[1]]; }, [0, 0]) : [0, 0], ok = X.length ? Math.round(X.reduce(function (m, x) { return m + +x.pct; }, 0) / X.length) : null;
    return '<li class="tm-p" data-s="' + esc((who + ' ' + p.email).toLowerCase()) + '" data-member="' + esc(p.email) + '" data-mail="' + esc(p.email) + '">' + (p.state !== 'blocked' ? pickBox(p.email, who) : '') + '<details' + (ST.open[p.email] ? ' open' : '') + '><summary>' + av(who) +
      '<span class="grow"><b>' + esc(who) + '</b><small><bdi>' + esc(p.name ? ml(p.email) : '') + '</bdi>' + esc((p.name && line ? ', ' : '') + line) + '</small></span>' +
      (st ? '<span class="chip ' + st[1] + '">' + esc(st[0]) + '</span>' : '<span class="tm-q num">' + (tot[0] ? '<span><b>' + tot[0] + '</b>נושאים</span>' : '') + (ok != null ? '<span><b>' + ok + '%</b>במבחנים</span>' : '') + '</span>') + K.ic('chev') + '</summary><div class="tm-b">' + body + '</div></details></li>';
  }
  function teamPage(mail) {
    var back = mail ? '<a class="back" href="#/manage/access">' + K.ic('chev', 'flip') + 'להרשאות</a>' : '';
    if (ST.tst === 'soon') return back + '<section class="card mng-msg"><b>המסך הזה ייפתח בקרוב</b><p class="rv-dim">העדכון של בסיס הנתונים עוד לא הותקן. אחרי ההתקנה הרשימה נפתחת כאן.</p></section>';
    if (ST.tst === 'err') return back + '<section class="card mng-msg"><b>רשימת האנשים לא נטענה</b><p class="rv-dim">' + esc(ST.terr) + '</p><button class="btn ghost sm" type="button" data-act="team-again">לנסות שוב</button></section>';
    if (ST.tst !== 'ok' || !ST.team) return back + '<p class="app-load">טוען את האנשים…</p>';
    var T = ST.team, P = T.people || [], cm = T.commander || {}, mine = !!T.mine, who = cm.name || ml(cm.email) || ml(mail), G = teamGive();
    var on = P.filter(function (p) { return p.state === 'active'; }), wk = on.filter(function (p) { var s = sumOf(p.sum); return s.day && s.ago < 7; }).length, u = val('pulse:' + cmdMail()) || {}, U = u.week || {};
    var head = mine ? '' : '<div class="mng-ch"><div><h2>' + esc('האנשים של ' + who) + '</h2><p class="rv-dim"><bdi>' + esc(cm.name ? ml(cm.email) : '') + '</bdi>' + (cm.joined ? '' : esc((cm.name ? ', ' : '') + 'עוד לא נכנס/ה לאתר')) + '</p></div></div>';
    var hero = !on.length ? '' : '<section class="mng-hero" id="tmHero"><p class="mng-big"><b class="num">' + wk + '</b><span>למדו השבוע<small>מתוך ' + esc(plural(on.length, 'אדם אחד', 'אנשים')) + '</small></span></p>' +
      (u.week ? '<dl class="mng-kpi"><div><dt>נושאים השבוע</dt><dd class="num">' + (+U.topics || 0) + '</dd></div><div><dt>מבחני תרגול שעברו</dt><dd class="num">' + (+U.exams || 0) + '</dd></div><div><dt>שעות למידה השבוע</dt><dd class="num">' + hours(U.minutes) + '</dd></div></dl>' : '') + '</section>';
    var A = teamAsks(), asks = !A.length ? '' : '<section class="card mng-wait" id="tmAsk"><div class="card-h"><h2>מבקשים גישה</h2><small class="num">' + A.length + '</small></div><ul class="mng-pl">' + A.map(function (a) {
      var w = a.p.name || ml(a.p.email); return '<li class="mng-p">' + av(w) + '<span class="grow"><b>' + esc(w) + '</b><small>' + esc(nameOf(a.c)) + '</small></span>' + tBtn(a.p, a.c, 1, 'לאשר') + tBtn(a.p, a.c, 0, 'לא לאשר', 'לא לאשר?') + '</li>'; }).join('') + '</ul></section>';
    var list = '<section class="card" id="mngTeam"><div class="card-h"><h2>' + (mine ? 'הרשימה שלי' : 'הרשימה') + '</h2>' + (P.length ? '<small class="num">' + P.length + '</small>' : '') + '</div>' +
      adder('להוסיף אנשים', !P.length, '<form class="cf mng-inv" data-form="team" novalidate><div class="f-row"><label for="mngTm">הוספה לפי מייל או שם משתמש</label>' +
      '<textarea class="in" id="mngTm" name="emails" rows="3" dir="ltr" spellcheck="false" placeholder="name@example.com" aria-describedby="mngTmH"></textarea>' +
      '<small class="f-help" id="mngTmH">כתובת בכל שורה, עד 200 בפעם אחת. מי שכבר רשום לקמפוס מצורף מיד, ומי שעוד לא, בכניסה הראשונה. אפשר גם לשלוח <a class="link" href="#/manage/links">קישור הזמנה</a>.</small></div>' +
      '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn pri sm" type="submit">להוסיף לרשימה</button></div></form>') +
      (ST.res && ST.res.k === 'team' ? resultLine(ST.res.r, { added: 'צורפו לרשימה', invited: 'הוזמנו ויצורפו בכניסה הראשונה', self: 'היא הכתובת של המנהל/ת, ולא צורפה', blocked: 'חסומים', invalid: 'לא תקינות' }) : '') +
      (P.length > 1 ? '<div class="mng-acts"><button class="btn ghost sm" type="button" data-act="pick" aria-pressed="' + ST.pick + '">' + (ST.pick ? 'לסיים את הבחירה' : 'לבחור כמה אנשים') + '</button><button class="btn ghost sm" type="button" data-act="csv-team">לייצא לאקסל</button></div>' + (ST.pick ? picker(G) : '') : '') +
      (P.length > 8 ? '<input class="in mng-q" id="mngQ" type="search" placeholder="חיפוש לפי שם או מייל" aria-label="חיפוש ברשימה" value="' + esc(ST.q) + '">' : '') +
      (P.length ? '<ul class="mng-pl">' + P.map(teamRow).join('') + '</ul><p class="rv-dim mng-none" hidden>אין ברשימה מי שמתאים לחיפוש.</p>' : '<p class="rv-dim">' + (mine ? 'עוד לא הוספת אנשים.' : 'עוד אין אנשים ברשימה הזו.') + '</p>') + '</section>';
    var about = '<section class="card" id="mngTeamAbout"><div class="card-h"><h2>מה רואים כאן</h2></div>' +
      '<p class="rv-dim">כמה כל אחד ואחת למדו בקורסים הדיגיטליים, מתי, והתוצאה הטובה ביותר בכל מבחן תרגול. את התשובות עצמן לא רואים.</p>' +
      '<p class="rv-dim">גם הם יודעים מה מוצג לך: זה כתוב להם ב"ההתקדמות שלי".</p></section>';
    return back + head + hero + '<div class="cols mng-cols"><div class="col-main">' + asks + (P.length ? needy(u) : '') + list + '</div><div class="col-side">' + lately(u) + about + '</div></div>';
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
      ST.R = {}; ST.acts++;
      return Promise.resolve(after ? after(r) : null).then(function () { return alive(tok) ? needs(where()) : null; }).then(function () { if (!alive(tok)) return; if (done) done(r); counted(true); draw(); });
    }, function (e) {
      if (!alive(tok)) return;
      busy(scope, false);
      if (scope && scope.tagName === 'FORM') formSay(scope, K.errText(e), 'bad'); else { say(K.errText(e), 'bad'); draw(); }
    });
  }
  function reCourse() { return Promise.all([readCourse(ST.cid), readCourses().catch(function () {})]); }
  /* the list of a manager changed: for an admin also the accounts, whose numbers and tags count it */
  function reTeam() { return Promise.all([readTeam(ST.tkey || ''), ST.admin && ST.people ? readPeople() : null]); }
  /* the appointment of a manager changed: the list of people, and when it was this account, what the rest of the app knows of it */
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
    var q = ST.q.trim().toLowerCase(), box = document.getElementById('mngQ'), card = box && box.closest('.card'), list = card && card.querySelector('.mng-pl'), fit = 0;
    if (!list) return;
    [].forEach.call(list.children, function (li) {
      var ok = (!q || (li.getAttribute('data-s') || '').indexOf(q) >= 0) && !li.hasAttribute('data-off');
      if (ok) fit++;
      li.hidden = !ok || fit > ST.top;
    });
    var none = card.querySelector('.mng-none'); if (none) none.hidden = fit > 0;
    var more = card.querySelector('.mng-next'), left = fit - ST.top;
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
    if (e.target && e.target.id === 'msgT' && ST.wr) ST.wr.text = e.target.value;
    if (e.target && e.target.id === 'mngQ') { ST.q = e.target.value; ST.top = STEP; filter(); }
    else if (f && f.getAttribute('data-form') === 'answer') ST.typed[f.getAttribute('data-id')] = { reply: f.elements.reply.value, note: f.elements.note.value };
  }
  function onChange(e) {
    var t = e.target, m = t.getAttribute && t.getAttribute('data-pick');
    if (m) { if (t.checked) ST.sel[m] = 1; else delete ST.sel[m]; pickN(); }
    else if (t.id === 'mngDo') { ST.bulk = t.value; draw(); focusIn('#mngDo'); }
    else if (t.id === 'msgTo' && ST.wr) { ST.wr.to = t.value; draw(); focusIn('#msgTo'); }
    else if (t.id === 'mngF') { ST.pf = t.value; ST.top = STEP; draw(); focusIn('#mngF'); }
  }
  /* a day of a chart says its number in the line above it: under the pointer, or under a finger */
  function onBar(e) {
    var b = e.target.closest && e.target.closest('[data-bar]'), r = document.getElementById('ovRead');
    if (!r) return;
    if (r.getAttribute('data-was') == null) r.setAttribute('data-was', r.textContent);
    var say = b ? b.getAttribute('data-bar') : r.getAttribute('data-was');
    if (r.textContent !== say) r.textContent = say;
  }
  function onClick(e) {
    var b = e.target.closest && e.target.closest('[data-act]'), t = e.target.closest && e.target.closest('[data-act],[data-sure]');
    if (SURE && SURE !== t) unsure();           /* a press anywhere else takes the question back */
    if (!b || b.disabled) return;
    if (b.hasAttribute('data-sure') && SURE !== b) { arm(b); return; }
    SURE = null;
    var act = b.getAttribute('data-act'), v = b.getAttribute('data-v'), id = b.getAttribute('data-id'), mail = b.getAttribute('data-mail'), row = b.closest('li,article,section') || EL;
    say('');
    if (act === 'reload') { ST = fresh(); draw(); load(); }
    else if (act === 'course-again') show();
    else if (act === 'team-again') show();
    else if (act === 'more-rows') moreRows(b);
    else if (act === 'again') { delete ST.R[v]; show(); }
    else if (act === 'go-people') { ST.pf = v; ST.keepF = true; location.hash = '#/manage/people'; }
    else if (act === 'pick') { ST.pick = !ST.pick; ST.sel = {}; draw(); focusIn('[data-act="pick"]'); }
    else if (act === 'pick-all') { [].forEach.call(EL.querySelectorAll('li:not([hidden]) [data-pick]'), function (x) { x.checked = true; ST.sel[x.getAttribute('data-pick')] = 1; }); pickN(); }
    else if (act === 'csv') csv();
    else if (act === 'csv-team') csvTeam();
    else if (act === 'csv-course') csvCourse();
    else if (act === 'write') writeTo(b.getAttribute('data-to').split(' ').filter(Boolean), v);
    else if (act === 'goal-x') run(row, 'goals_set', { p_emails: [mail], p_course: b.getAttribute('data-c'), p_due: null, p_commander: cmdArg() }, reGoal, function () { say('היעד הוסר.'); });
    else if (act === 'msg-x') run(row, 'message_delete', { p_id: id }, null, function () { say('ההודעה נמחקה.'); });
    else if (act === 'msg-copy') { var wt = b.textContent; copy(reach().join(', ')).then(function () { b.textContent = 'הועתק'; setTimeout(function () { if (b.isConnected) b.textContent = wt; }, 1800); }, function () { say('הדפדפן לא נתן להעתיק.', 'bad'); draw(); }); }
    else if (act === 'msg-mail') location.href = 'mailto:?bcc=' + encodeURIComponent(reach().join(',')) + '&subject=' + encodeURIComponent('קמפוס חלל') + '&body=' + encodeURIComponent((ST.wr.text ? ST.wr.text + '\n\n' : '') + location.origin + '/');
    else if (act === 'p-course') run(row, v === '1' ? 'course_invite' : 'course_remove_learner', v === '1' ? { p_course: b.getAttribute('data-c'), p_emails: [mail] } : { p_course: b.getAttribute('data-c'), p_email: mail }, rePeople, function () { say(v === '1' ? 'הגישה לקורס נפתחה.' : 'אין יותר גישה לקורס.'); });
    else if (act === 'p-under-x') run(row, 'team_remove', { p_email: mail, p_commander: v }, readPeople, function () { say('הוסר/ה מהרשימה.'); });
    else if (act === 't-course') run(row, 'team_course', { p_emails: [mail], p_course: b.getAttribute('data-c'), p_on: v === '1', p_commander: ST.tkey || null }, reTeam, function () { say(v === '1' ? 'הגישה לקורס נפתחה.' : 'אין גישה לקורס.'); });
    else if (act === 'lk-copy' || act === 'lk-share') {
      var l = linkBy(id), was = b.textContent;
      if (!l) return;
      if (act === 'lk-share') navigator.share({ title: 'הזמנה לקמפוס חלל', text: 'הזמנה לקמפוס חלל', url: linkUrl(l) }).catch(function () {});
      else copy(linkUrl(l)).then(function () { b.textContent = 'הועתק'; setTimeout(function () { if (b.isConnected) b.textContent = was; }, 1800); }, function () { say('הדפדפן לא נתן להעתיק. הקישור: ' + linkUrl(l), 'bad'); draw(); });
    }
    else if (act === 'lk-end') run(row, 'link_end', { p_id: id }, null, function () { if (ST.nl === id) ST.nl = ''; say('הקישור נסגר. מי שכבר הצטרף נשאר.'); });
    else if (act === 'log-more') {
      var r = got('log'), tk = EL; b.disabled = true;
      K.rpc('admin_log', { p_before: r.v[r.v.length - 1].id, p_limit: 50 }).then(function (x) { if (!alive(tk)) return; x = Array.isArray(x) ? x : []; r.v = r.v.concat(x); r.end = x.length < 50; draw(); }, function (er) { if (alive(tk)) { say(K.errText(er), 'bad'); draw(); } });
    }
    else if (act === 'rm-team') run(row, 'team_remove', { p_email: mail, p_commander: ST.tkey || null }, reTeam, function () { ST.res = null; say('הוסר/ה מהרשימה. החשבון וההתקדמות שלו/ה לא השתנו.'); });
    else if (act === 'cmd-on') run(row, 'admin_set_commander', { p_email: mail, p_on: true }, function () { return reCmd(mail); }, function () { say('מונה/תה למנהל/ת. עכשיו אפשר להוסיף אנשים לרשימה שלו/ה.'); });
    else if (act === 'cmd-off') run(row, 'admin_set_commander', { p_email: mail, p_on: false }, function () { return reCmd(mail); }, function () { say('התפקיד הוסר, והרשימה נמחקה. החשבונות של האנשים לא השתנו.'); });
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
      run(document.getElementById('mngSet') || row, 'admin_save_course', { p_course: b.getAttribute('data-c') || ST.cid, p: act === 'set-kind' ? { settings: { level: v } } : LEVELS[v][4] },
        function () { return Promise.all([ST.cid ? reCourse() : readCourses(), K.acct ? K.acct(true).catch(function () {}) : null]); }, function () { say(act === 'set-kind' ? 'סוג הקורס נשמר.' : (b.getAttribute('data-c') ? nameOf(b.getAttribute('data-c')) + ': ' : '') + LEVELS[v][1] + '. ' + LEVELS[v][3]); });
    }
    else if (act === 'set-reg') {
      if (b.getAttribute('aria-pressed') === 'true' || !REG[v]) return;
      /* the rest of the app reads the mode from the account, so the account is read again with it */
      run(document.getElementById('mngReg'), 'admin_set_setting', { p_key: 'registration_mode', p_value: v }, function () {
        ST.mode = v;
        return Promise.all([readPeople(), K.acct ? K.acct(true).catch(function () {}) : null]);
      }, function () { say(REG[v][3]); });
    }
    else if (act === 'del-course') run(document.getElementById('mngSet'), 'admin_delete_course', { p_course: ST.cid }, function () { return Promise.all([readCourses(), readInbox()]); }, function () { say('הקורס נמחק.'); ST.keep = true; location.hash = '#/manage/courses'; });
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
  /* a goal is set from the page of a person (an admin), or from the list of a manager */
  function cmdArg() { return where().tab === 'team' ? ST.tkey || null : null; }
  function reGoal() { return where().tab === 'team' ? reTeam() : null; }
  function setGoal(f, list) {
    var c = f.elements.course.value, due = f.elements.due.value;
    if (!/^\d{4}-\d\d-\d\d$/.test(due)) { formSay(f, 'צריך לבחור תאריך.', 'bad'); f.elements.due.focus(); return; }
    run(f, 'goals_set', { p_emails: list, p_course: c, p_due: due, p_commander: cmdArg() }, reGoal, function (r) {
      var n = +(r && r.count) || 0, k = +(r && r.skipped) || 0;
      if (n) { ST.pick = false; ST.sel = {}; }
      say((n ? nameOf(c) + ': לסיים עד ' + K.dateOf(due + 'T12:00:00') + (n > 1 ? ', ' + n + ' אנשים' : '') + '.' : '') + (k ? (n ? ' ' : '') + (k === 1 ? 'לאדם אחד' : 'ל-' + k + ' אנשים') + ' אין גישה לקורס, ולכן לא נקבע יעד. קודם נותנים גישה.' : ''), n ? 'ok' : 'bad');
    });
  }
  function focusIn(sel) { var n = EL.querySelector(sel); if (n) try { n.focus(); } catch (e) {} }
  function onSubmit(e) {
    var f = e.target, kind = f.getAttribute && f.getAttribute('data-form');
    if (!kind) return;
    e.preventDefault();
    var sub = e.submitter, list, mail;
    if (SURE && SURE !== sub) unsure();
    formSay(f, '');
    if (kind === 'bulk') {
      list = Object.keys(ST.sel);
      if (!list.length) { formSay(f, 'צריך לסמן לפחות אדם אחד.', 'bad'); return; }
      if (list.length > 200) { formSay(f, 'עד 200 אנשים בפעם אחת.', 'bad'); return; }
      if (f.getAttribute('data-do') === 'message') { writeTo(list, ''); return; }
      if (f.getAttribute('data-do') === 'goal') { setGoal(f, list); return; }
      var cid = f.elements.course.value, tm = where().tab === 'team', many = plural(list.length, 'אדם אחד', 'אנשים');
      run(f, tm ? 'team_course' : 'course_invite', tm ? { p_emails: list, p_course: cid, p_on: true, p_commander: ST.tkey || null } : { p_course: cid, p_emails: list }, tm ? reTeam : rePeople, function () { ST.pick = false; ST.sel = {}; say(nameOf(cid) + ': הגישה נפתחה ל' + (list.length === 1 ? many : '-' + many) + '.'); });
      return;
    }
    if (kind === 'goal') { setGoal(f, [f.getAttribute('data-mail')]); return; }
    if (kind === 'message') {
      var tx = f.elements.body.value.trim(), GR = groups()[ST.wr.to], to = GR ? GR[1].filter(function (p) { return !p.out; }).map(function (p) { return p.email; }) : [];
      if (!tx) { formSay(f, 'צריך לכתוב משהו.', 'bad'); f.elements.body.focus(); return; }
      if (to.length > 500) { formSay(f, 'עד 500 אנשים בפעם אחת.', 'bad'); return; }
      run(f, 'message_send', { p_emails: to, p_body: tx, p_commander: null }, function () { ST.wr = null; }, function (r) { var n = +(r && r.count) || 0; say(n === 1 ? 'ההודעה נשלחה.' : 'ההודעה נשלחה ל-' + n + ' אנשים.'); });
      return;
    }
    if (kind === 'gives') { run(f, 'admin_set_manager_courses', { p_email: f.getAttribute('data-mail'), p_courses: checked(f) }, readPeople, function () { say('נשמר. אלה הקורסים שאפשר לתת לאנשים ברשימה.'); }); return; }
    if (kind === 'under') { run(f, 'team_add', { p_emails: [f.getAttribute('data-mail')], p_commander: f.elements.m.value }, readPeople, function () { say('צורף/ה לרשימה.'); }); return; }
    if (kind === 'link') {
      var E = f.elements, cs = checked(f), mg = E.manager ? E.manager.value : E.mine && E.mine.checked ? got('links').v.manager : null;
      if (!cs.length && !mg) { formSay(f, E.manager || E.mine ? 'צריך לבחור קורס, או רשימה של מנהל/ת.' : 'צריך לבחור קורס.', 'bad'); return; }
      run(f, 'link_create', { p_courses: cs, p_manager: mg || null, p_label: E.label.value.trim() || null, p_days: +E.days.value, p_max: +E.max.value || null }, function (r) { ST.nl = r && r.id; }, function () { say(''); }).then(function () { var n = document.getElementById('lkNew'); if (n) n.scrollIntoView({ block: 'center' }); });
      return;
    }
    if (kind === 'del-user') {
      mail = ad(f.elements.email.value);
      run(f, 'admin_delete_user', { p_user: f.getAttribute('data-id'), p_confirm: mail }, rePeople, function () { say('החשבון נמחק.'); ST.keep = true; location.hash = '#/manage/people'; });
      return;
    }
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
        if (sub && sub.hasAttribute('data-sure') && SURE !== sub) { arm(sub); return; }
        SURE = null;
        run(f, 'admin_add_admin', { p_email: mail }, readPeople, function (r) { say(r && r.invited ? 'הכתובת תקבל ניהול מערכת בכניסה הראשונה שלה.' : 'מונה/תה למנהל/ת מערכת.'); });
      } else if (kind === 'commander') run(f, 'admin_set_commander', { p_email: mail, p_on: true }, function () { return reCmd(mail); }, function (r) { say(r && r.invited ? 'מונה/תה. המינוי ייכנס לתוקף בכניסה הראשונה לאתר, וכבר אפשר להוסיף אנשים לרשימה.' : 'מונה/תה למנהל/ת. עכשיו אפשר להוסיף אנשים לרשימה שלו/ה.'); });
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
  /* whoever comes back to a screen finds what they looked for in it, how far they opened the list, and the rows that were open */
  function comes() {
    var was = K.back() && LEFT[location.hash]; ST.kept = was ? was.folds : null;
    if (was) ['q', 'top', 'pf', 'open'].forEach(function (k) { ST[k] = was[k]; });
  }
  function onHash() {
    if (ST.st === 'ok') LEFT[ST.at] = { q: ST.q, top: ST.top, pf: ST.pf, open: ST.open, folds: folds() };
    if (!EL || !EL.isConnected) { window.removeEventListener('hashchange', onHash); return; }
    if (!/^#\/manage(\/|$)/.test(location.hash)) return;
    var keep = ST.note && ST.keep; ST.keep = false;
    if (!keep) ST.note = null;
    ST.res = null; ST.q = ''; ST.top = STEP; ST.add = ST.adds = ST.pick = false; ST.qc = 0; ST.sel = {}; ST.open = {}; ST.nl = '';
    if (!ST.keepF) ST.pf = ''; ST.keepF = false;
    if (ST.wr && !ST.wr.keep) ST.wr = null; else if (ST.wr) ST.wr.keep = false;      /* a message that was begun on another screen */
    comes(); show(); window.scrollTo(0, 0);
  }
  function mount(el, kit) {
    K = kit; EL = el; ST = fresh(); comes();
    el.addEventListener('click', onClick); el.addEventListener('submit', onSubmit); el.addEventListener('input', onInput); el.addEventListener('toggle', onToggle, true);
    el.addEventListener('change', onChange); el.addEventListener('pointerover', onBar); el.addEventListener('pointerdown', onBar); el.addEventListener('pointerleave', onBar);
    window.removeEventListener('hashchange', onHash); window.addEventListener('hashchange', onHash);
    draw(); load();
  }
  window.CampusManage = { mount: mount, heard: heard };
})();
