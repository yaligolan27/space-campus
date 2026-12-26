/* The commanders' system (/apollo-system/staff/).
   Who sees what is decided in the database, not here: a course admin sees and edits everything, a senior staff member
   ("lead") sees the whole cohort and decides requests, a personal commander sees only the trainees attached to them.
   This file only draws what the functions campus.staff_* / admin_* return (supabase/migrations/…_campus_accounts_and_command.sql). */
(function () {
  'use strict';
  /* The same system also runs inside the new screens (maslul/#/sys/staff): they set window.STAFF_CFG before loading it, with the
     address prefix of its screens, the site root and its data, and mount it into an element of their own (StaffSystem.mount). */
  var CFG = window.STAFF_CFG || null;
  var A = App.A, h = App.h, root = null, D = (CFG && CFG.data) || window.APP || {};
  var P = (CFG && CFG.base) || '#', P0 = P.replace(/\/$/, '');
  function L(x) { return P + x; }                 /* the address of a screen of this system */
  function rest() { var x = location.hash; return x.indexOf(P) === 0 ? x.slice(P.length) : ''; }
  function here() { return !!root && root.isConnected && (P === '#' || location.hash === P0 || location.hash.indexOf(P) === 0); }
  var S = { me: null, home: null, cohort: null, tab: 'today', seq: 0, homeAt: 0, data: {}, at: {}, q: '', fCmd: '', sort: 'name', day: null, to: null, on: '', uq: '', focus: '', more: false, ex: null };
  var tabsEl = null, view = null, headP = null, headSel = null, VIEWS = {};
  var LS_COHORT = 'campus-staff-cohort', LS_EX = 'campus-staff-exams', SITE = (CFG && CFG.site) || D.root || '../../';
  var ROLE_T = { admin: 'הרשאה מלאה', lead: 'סגל בכיר, כל המחזור', commander: 'מפקד/ת אישי/ת, החניכים שלי' };
  var ALL = /./, PEOPLE = /^(roster|requests|t:|att:)/;
  var TABS = [
    { id: 'today', t: 'היום' }, { id: 'trainees', t: 'חניכים' }, { id: 'attendance', t: 'נוכחות' }, { id: 'exams', t: 'מבחנים', need: 'server' },
    { id: 'requests', t: 'בקשות', need: 'senior', n: function () { return C().requested; } },
    { id: 'team', t: 'סגל', need: 'senior' },
    { id: 'settings', t: 'הגדרות', need: 'admin' },
    { id: 'users', t: 'משתמשים', need: 'admin', n: function () { return S.home.pending_users; } }
  ];

  /* ---------- small helpers ---------- */
  function C() { return (S.home.cohorts || []).filter(function (c) { return c.id === S.cohort; })[0] || null; }
  function senior() { var c = C(); return !!c && (c.role === 'admin' || c.role === 'lead'); }
  function admin() { return !!S.home.is_admin; }
  function allowed(t) { return !t.need || (t.need === 'admin' ? admin() : t.need === 'server' ? onServer() : senior()); }
  /* the tab "מבחנים" stands only in a course whose exams are checked on the server (examsReady). The answer is kept on this browser, so the
     next visit draws the tab at once */
  function onServer() { var c = C(); if (S.ex == null) try { S.ex = localStorage.getItem(LS_EX) || ''; } catch (e) { S.ex = ''; } return !!c && S.ex === c.course_id; }
  function askServer(c) {
    examsReady(c).then(function (on) {
      if (!C() || C().id !== c.id || on === onServer()) return;
      S.ex = on ? c.course_id : ''; try { localStorage.setItem(LS_EX, S.ex); } catch (e) { /* only for this visit */ }
      paintTabs(false);
    }).catch(function () { /* asked again on the next visit */ });
  }
  function first(name) { return String(name || '').trim().split(/\s+/)[0] || ''; }
  function avg(list) { return list.length ? list.reduce(function (a, b) { return a + b; }, 0) / list.length : null; }
  function chip(text, kind) { return h('span', { class: 'chip' + (kind ? ' ' + kind : '') }, text); }
  function panel(title, kids, lead) { return h('section', { class: 'card pnl' }, [title ? h('h2', {}, title) : null, lead ? h('p', { class: 'lead' }, lead) : null].concat(kids)); }
  /* a labelled row of a form. The label is tied to its field, so a screen reader says what the field is, and a tap on the label focuses it;
     a row that holds a group (day boxes, a switch) is named by the label as a group */
  var frN = 0;
  function fr(label, input, help) {
    var lb = h('label', {}, label);
    if (input && /^(INPUT|SELECT|TEXTAREA)$/.test(input.tagName)) { if (!input.id) input.id = 'fr-' + (++frN); lb.htmlFor = input.id; }
    else if (input && input.setAttribute && !input.getAttribute('aria-label') && !input.getAttribute('aria-labelledby')) {
      lb.id = 'frl-' + (++frN); if (!input.getAttribute('role')) input.setAttribute('role', 'group'); input.setAttribute('aria-labelledby', lb.id);
    }
    return h('div', { class: 'f-row' }, [lb, input, help ? h('div', { class: 'f-help' }, help) : null]);
  }
  function btn(text, cls, fn) { var b = h('button', { class: cls || 'btn', type: 'button' }, text); b.addEventListener('click', function () { App.run(b, function () { return fn(b); }); }); return b; }
  function link(text, fn, cls) { return btn(text, 'link-btn' + (cls ? ' ' + cls : ''), fn); }
  function examTitle(id) { return (D.exams || {})[id] || id; }
  function dayNum(n) { return /^\d+$/.test(String(n)) ? new Date(+n * 86400000).toISOString().slice(0, 10) : ''; }
  function saveCohort() { try { localStorage.setItem(LS_COHORT, S.cohort); } catch (e) { /* private mode */ } }
  function cached(name, fn) { if (!S.data[name]) { S.at[name] = Date.now(); S.data[name] = fn().catch(function (e) { delete S.data[name]; throw e; }); } return S.data[name]; }
  function drop(re) { Object.keys(S.data).forEach(function (k) { if (re.test(k)) delete S.data[k]; }); }
  /* the two weeks on the attendance screen end today (a course that is over: on its last day), also when the day changes while the page
     is open, until the arrows choose others */
  function last() { var e = (C() || {}).ends_on, t = S.home.today; return e && e < t ? e : t; }
  function till() { return S.to || last(); }
  function askAtt() { return A.rpc('staff_attendance', { p_cohort: S.cohort, p_from: App.addDays(till(), -13), p_to: till() }); }
  var load = {
    roster: function () { return cached('roster', function () { return A.rpc('staff_roster', { p_cohort: S.cohort }); }); },
    requests: function () { return cached('requests', function () { return A.rpc('staff_requests', { p_cohort: S.cohort }); }); },
    team: function () { return cached('team', function () { return A.rpc('staff_team', { p_cohort: S.cohort }); }); },
    att: function () { return cached('att:' + till(), askAtt); },
    settings: function () { return cached('settings', function () { return A.rpc('admin_settings'); }); },
    users: function () { return cached('users', function () { return A.rpc('admin_users'); }); },
    trainee: function (id) { return cached('t:' + id, function () { return A.rpc('staff_trainee', { p_enrollment: id }); }); },
    exams: function () { return cached('exams', function () { return A.rpc('staff_exams', { p_cohort: S.cohort }); }); },
    examPeople: function (aid) { return cached('x:' + aid, function () { return A.rpc('staff_exam_people', { p_cohort: S.cohort, p_assessment: aid }); }); }
  };
  /* after a change: forget what it touched, optionally refresh the counters, and redraw in place */
  function again(re, home) {
    drop(re || PEOPLE);
    return (home ? A.rpc('staff_home').then(function (hm) { S.home = hm; }) : Promise.resolve()).then(function () { return route(true); });
  }
  /* after a change in the settings: refresh the counters and the header, and leave the open forms as they are */
  function refreshHome() {
    return A.rpc('staff_home').then(function (hm) {
      S.home = hm; drop(ALL);
      var c = C(); if (!c) return;
      if (headP) headP.textContent = c.name + ', ' + ROLE_T[c.role];
      if (headSel) [].forEach.call(headSel.options, function (o) { var x = hm.cohorts.filter(function (y) { return y.id === o.value; })[0]; if (x) o.textContent = x.name; });
      paintTabs(false);
    });
  }
  function cmdSelect(list, cur, none, of) {
    return h('select', { class: 'in', 'aria-label': 'מפקד/ת אישי/ת' + (of ? ' של ' + of : '') }, [h('option', { value: '' }, none)].concat((list || []).map(function (c) {
      return h('option', { value: c.user_id, selected: c.user_id === cur }, c.name || 'ללא שם');
    })));
  }
  /* the same choice as a filter, on the lists of trainees and of attendance: everyone, those who have no commander yet, the people of one */
  function cmdFilter(list, on) {
    var sel = cmdSelect(list, S.fCmd, 'כל המפקדים');
    sel.insertBefore(h('option', { value: '-', selected: S.fCmd === '-' }, 'בלי מפקד/ת'), sel.children[1] || null);
    sel.addEventListener('change', function () { S.fCmd = sel.value; on(); });
    return sel;
  }
  function inFilter(x) { return !S.fCmd || (S.fCmd === '-' ? !x.commander_id : x.commander_id === S.fCmd); }
  /* the day on which the course opens, in words, while it is still ahead: until then no day of the course has passed */
  function ahead(c, today) { return c.starts_on && c.starts_on > today ? 'הקורס נפתח ב' + App.fmtDay(c.starts_on, true) : ''; }
  function stateText(c, today) {
    var a = c.attendance;
    return { off: 'סימון הנוכחות כבוי במחזור', not_course_day: ahead(c, today) || 'היום לא יום קורס', before: 'הסימון נפתח ב-' + a.from, open: 'הסימון פתוח עד ' + a.until,
      late: 'סימון באיחור עד ' + a.late_until, closed: 'חלון הסימון של היום נסגר' }[a.state] || '';
  }
  /* One rule for every list and card here: an answer is shown only while its field is on the form. What a form stopped
     asking (the affiliation of the registration, a field taken off the join request) stays out of the screens. */
  function answersKV(defs, values) {
    var out = [], v = values || {};
    (defs || []).forEach(function (d) { if (v[d.key] != null && v[d.key] !== '') out.push([d.label, String(v[d.key])]); });
    return out;
  }
  function asked(name, values) {
    var out = {}, v = values || {};
    (((S.me || {}).forms || {})[name] || []).forEach(function (d) { if (v[d.key] != null && v[d.key] !== '') out[d.key] = v[d.key]; });
    return out;
  }
  function asks(name, key) { return (((S.me || {}).forms || {})[name] || []).some(function (d) { return d.key === key; }); }
  function kv(pairs) {
    var dl = h('dl', { class: 'kv' });
    pairs.forEach(function (p) { if (p && p[1] != null && p[1] !== '') { dl.appendChild(h('dt', {}, p[0])); dl.appendChild(h('dd', {}, p[1])); } });
    return dl;
  }

  /* ---------- start ---------- */
  function gate(node) { App.clear(root); root.removeAttribute('aria-busy'); root.appendChild(node); }
  function outRow() {
    return h('div', { class: 'f-actions' }, [
      h('a', { class: 'btn ghost sm', href: SITE + 'account/index.html' }, 'לחשבון שלי'),
      btn('כניסה עם חשבון אחר', 'btn ghost sm', function () { return A.signIn({ other: true }); }),
      btn('יציאה מהחשבון', 'btn ghost sm', function () { return A.signOut(); })]);
  }
  function message(title, text) { return h('section', { class: 'card pnl' }, [h('h2', {}, title), h('p', { class: 'lead' }, text), outRow()]); }
  function errorCard(e, retry) {
    return h('section', { class: 'card pnl' }, [h('h2', {}, 'הנתונים לא נטענו'), h('p', { class: 'lead' }, (e && e.text) || A.explain(e)),
      h('div', { class: 'f-actions' }, [btn('לנסות שוב', 'btn', retry)])]);
  }
  function boot() {
    A.me().then(function (m) {
      S.me = m;
      if (!m) {
        return gate(App.signInCard({ title: 'מערכת המפקדים', text: 'המערכת פתוחה לסגל הקורס בלבד. נכנסים עם חשבון Google שמנהלי הקורס הוסיפו לסגל.',
          foot: 'חניכים נכנסים לעמוד החשבון שלהם, ומשם מבקשים להצטרף לקורס.' }));
      }
      if (m.profile.status === 'blocked') return gate(message('הגישה נחסמה', 'הגישה של החשבון ' + A.mail(m.email) + ' נחסמה. לשאלות אפשר לפנות למנהלי הקורס.'));
      var cmdStaff = (m.staff || []).filter(function (s) { return s.role === 'lead' || s.role === 'commander'; });
      if (!m.is_admin && !cmdStaff.length) {
        /* a lecturer is on the course staff, but the commanders' system holds the trainees' personal data */
        if ((m.staff || []).length) return gate(message('המערכת למפקדי הקורס', 'בתור מרצה יש לך את לוח הזמנים ואת חומרי הקורס. מערכת המפקדים, עם הפרטים האישיים של החניכים, פתוחה למפקדים בלבד.'));
        return gate(message('לסגל הקורס בלבד', 'החשבון ' + A.mail(m.email) + ' לא מוגדר כסגל של הקורס. אם זו טעות, מנהלי הקורס יכולים להוסיף אותך לסגל לפי כתובת המייל הזו.'));
      }
      return A.rpc('staff_home').then(function (hm) { S.home = hm; S.homeAt = Date.now(); pickCohort(); frame(); route(); });
    }).catch(function (e) { gate(errorCard(e, function () { location.reload(); })); });
  }
  function pickCohort() {
    var cs = S.home.cohorts || [], saved = null, today = S.home.today;
    try { saved = localStorage.getItem(LS_COHORT); } catch (e) { /* ignore */ }
    var hit = cs.filter(function (c) { return c.id === saved; })[0]
      || cs.filter(function (c) { return (!c.starts_on || c.starts_on <= today) && (!c.ends_on || c.ends_on >= today); })[0] || cs[0];
    S.cohort = hit ? hit.id : null;
  }

  function frame() {
    App.clear(root); root.removeAttribute('aria-busy');
    var c = C(), cs = S.home.cohorts || [];
    if (!c) {
      root.appendChild(admin() ? h('div', {}, [h('div', { class: 'st-head' }, [h('div', {}, [h('h1', {}, 'מערכת המפקדים'), h('p', {}, 'עוד אין מחזור. פותחים אחד, ומשם מגדירים סגל ונוכחות.')])]), newCohortPanel()])
        : message('עוד אין מחזור', 'מנהלי הקורס עוד לא פתחו מחזור. כשייפתח, הוא יופיע כאן.'));
      return;
    }
    var sel = headSel = null;
    if (cs.length > 1) {
      sel = headSel = h('select', { class: 'in', 'aria-label': 'מחזור' }, cs.map(function (x) { return h('option', { value: x.id, selected: x.id === c.id }, x.name); }));
      sel.addEventListener('change', function () { S.cohort = sel.value; saveCohort(); S.data = {}; S.day = S.to = null; S.fCmd = ''; frame(); if (/^t\//.test(rest())) location.hash = L('trainees'); else route(); });
    }
    headP = h('p', {}, c.name + ', ' + ROLE_T[c.role]);
    root.appendChild(h('div', { class: 'st-head' }, [h('div', {}, [h('h1', {}, 'מערכת המפקדים'), headP]), sel]));
    if (!S.me.profile.registered_at) {
      root.appendChild(h('p', { class: 'note-box', style: 'margin-bottom:14px' }, ['כדי שהחניכים והסגל יראו את השם שלך, כדאי ',
        h('a', { href: SITE + 'account/index.html' }, 'להיכנס פעם אחת לחשבון'), '.']));
    }
    tabsEl = h('nav', { class: 'tabs', 'aria-label': 'אזורי המערכת' }); view = h('div', { id: 'view' });
    root.appendChild(tabsEl); root.appendChild(view);
    askServer(c);
  }
  function paintTabs(show) {
    App.clear(tabsEl);
    TABS.filter(function (t) { return allowed(t) || t.id === S.tab; }).forEach(function (t) {
      var n = t.n ? +t.n() || 0 : 0;
      tabsEl.appendChild(h('a', { class: 'tab', href: L(t.id), 'aria-current': t.id === S.tab ? 'page' : null }, [t.t, n ? h('span', { class: 'n', title: n + ' ממתינים' }, n) : null]));
    });
    /* the dashboard is a separate page with the same sign-in. Admins get all of it (usage, course statistics, health, site errors);
       a lead or a commander gets its course statistics screen only, for the same people they can see here
       (campus.staff_course_stats). It opens on the cohort chosen here (LS_COHORT). */
    var dash = CFG && CFG.dash ? CFG.dash + (admin() ? '' : '/course') : SITE + 'admin/index.html' + (admin() ? '' : '#course');   /* in the new screens: #/sys/admin */
    tabsEl.appendChild(h('a', { class: 'tab', href: dash }, admin() ? 'לוח בקרה' : 'סטטיסטיקת הקורס'));
    var cur = tabsEl.querySelector('[aria-current]');
    if (show && cur) tabsEl.scrollLeft = cur.offsetLeft - tabsEl.clientWidth + cur.offsetWidth + 60;
  }
  function parse() {
    var m = /^t\/([0-9a-f-]{36})$/.exec(rest());
    if (m) return { tab: 'trainees', id: m[1] };
    m = /^x\/([a-z0-9-]{1,40})$/.exec(rest());          /* one exam: its window and the trainees */
    if (m) return { tab: 'exams', aid: m[1] };
    var t = rest();
    return { tab: TABS.some(function (x) { return x.id === t && (allowed(x) || x.need === 'server'); }) ? t : 'today' };
  }
  /* soft: keep what is on the screen until the new data arrives (after an action), so the page does not jump */
  function route(soft) {
    if (!C()) return Promise.resolve();
    var r = parse(), seq = ++S.seq, p;
    if (S.tab === 'settings' && r.tab !== 'settings' && TYPED[S.cohort]) App.toast('יש בהגדרות שינויים שעוד לא נשמרו.');
    S.tab = r.tab; paintTabs(!soft);
    /* moving to another screen reads fresh data (what was read in the last few seconds is reused) */
    if (!soft) Object.keys(S.data).forEach(function (k) { if (Date.now() - (S.at[k] || 0) > 4000) delete S.data[k]; });
    /* the counters on the tabs (waiting requests, waiting users) and the state of the check-in follow the database while moving between screens */
    if (!soft && Date.now() - S.homeAt > 15000) { S.homeAt = Date.now(); A.rpc('staff_home').then(function (hm) {
      var was = JSON.stringify(S.home);
      if (!C()) return;
      S.home = hm; if (!C()) return;
      if (FOLLOWS.test(S.tab) && !parse().id && !midway() && was !== JSON.stringify(hm)) return route(true);
      paintTabs(false);
    }).catch(function () {}); }
    if (!soft) App.clear(view).appendChild(h('p', { class: 'app-load' }, 'טוען…'));
    try { p = r.id ? traineeView(r.id) : r.aid ? examView(r.aid) : VIEWS[r.tab](); } catch (e) { p = Promise.reject(e); }
    return Promise.resolve(p).then(function (node) {
      if (seq !== S.seq) return;
      App.clear(view).appendChild(node); S.touched = false;
      if (soft && S.focus) { var f = view.querySelector('[data-k="' + S.focus + '"]'); if (f) f.focus({ preventScroll: true }); }
      S.focus = '';
    }, function (e) {
      if (seq !== S.seq) return;
      if (!(e && e.code === '42501')) console.error(e);
      App.clear(view).appendChild(errorCard(e, function () { S.data = {}; return route(); }));
    });
  }
  window.addEventListener('hashchange', function () { if (S.home && C() && here()) { route(); window.scrollTo(0, 0); } });
  /* coming back to the page after a while: show the current picture (not on screens that hold forms being edited) */
  var hiddenAt = 0, FOLLOWS = /^(today|trainees|attendance|requests)$/;
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); return; }
    if (S.home && C() && here() && hiddenAt && Date.now() - hiddenAt > 60000 && FOLLOWS.test(S.tab) && !document.querySelector('dialog[open]')) again(ALL, true).catch(function () {});
  });
  /* join requests and check-ins arrive while the screen is open (the first morning of a course), the check-in opens and closes by the
     clock, and the day changes: what it shows is asked again every half a minute, and drawn again only when it changed and nobody is in
     the middle of something here */
  var LIVE = {
    requests: ['requests', function () { return A.rpc('staff_requests', { p_cohort: S.cohort }); }],
    today: ['roster', function () { return A.rpc('staff_roster', { p_cohort: S.cohort }); }],
    attendance: ['att:', askAtt]
  };
  document.addEventListener('change', function (e) { if (view && view.contains(e.target)) S.touched = true; });
  function ringed(a) { try { return a.matches(':focus-visible'); } catch (e) { return true; } }      /* Safari knows the word from 15.4 */
  function midway() {
    var a = document.activeElement;
    return document.hidden || S.touched || !!document.querySelector('dialog[open]') ||
      !!(a && view && view.contains(a) && (/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) || ringed(a)));
  }
  setInterval(function () {
    var l = S.home && C() && here() && LIVE[S.tab], seq = S.seq, was = l && S.data[l[0] === 'att:' ? 'att:' + till() : l[0]];
    if (!was || parse().id || midway()) return;
    Promise.all([was, l[1](), S.home, A.rpc('staff_home')]).then(function (r) {
      if (seq === S.seq && here() && !midway() && (JSON.stringify(r[0]) !== JSON.stringify(r[1]) || JSON.stringify(r[2]) !== JSON.stringify(r[3]))) return again(ALL, true);
    }).catch(function () { /* the next round asks again */ });
  }, 30000);

  /* ================= היום ================= */
  /* how many have no commander yet, when that is more than a few: then it is said once, with the list where they are given one */
  function alone(R) { var n = senior() ? R.trainees.filter(function (t) { return !t.commander_id; }).length : 0; return n > 3 ? n : 0; }
  function insights(R, c) {
    var many = alone(R), young = c.starts_on && App.addDays(c.starts_on, 7) > R.today;      /* in the first week nobody is behind yet */
    var out = [], today = R.today, a = c.attendance, req = ((S.me.forms || {}).enroll || []).filter(function (d) { return d.required; });
    R.trainees.forEach(function (t) {
      var add = function (sev, text) { out.push({ sev: sev, t: t, text: text }); }, s = t.summary, att = t.att || {}, ans = asked('enroll', t.answers);
      if (!t.today && t.outside_today > 0) add(2, 'ניסיון לסמן נוכחות מחוץ לאזור הבסיס' + (t.outside_today > 1 ? ' (' + t.outside_today + ' ניסיונות)' : ''));
      else if (!t.today && a.on && a.state === 'closed') add(2, 'אין סימון נוכחות להיום');
      if (att.absent >= 2) add(att.absent >= 4 ? 2 : 1, att.absent + ' חיסורים ב-30 הימים האחרונים');
      if (att.late >= 3) add(1, att.late + ' איחורים ב-30 הימים האחרונים');
      (t.exams || []).forEach(function (x) { if (!x.passed) add(1, 'מבחן תרגול שעוד לא עבר: ' + examTitle(x.exam_id) + ' (' + App.pct(x.best) + ')'); });
      if (!young && !s && !t.last_sync) add(0, 'עוד אין לימוד בקורס הדיגיטלי מהחשבון הזה');
      else if (!young && s && (!s.last || s.last < App.addDays(today, -7))) add(1, s.last ? 'אין לימוד בקורס הדיגיטלי מאז ' + App.fmtDay(s.last) : 'אין עדיין זמן לימוד רשום');
      if (senior() && !many && !t.commander_id) add(0, 'בלי מפקד/ת אישי/ת');
      if (req.some(function (d) { return ans[d.key] == null || ans[d.key] === ''; })) add(0, 'חסרים פרטים בטופס הבקשה');
      if (a.on && !t.location_consent) add(0, 'אין אישור לבדיקת מיקום, ולכן הנוכחות בסימון ידני');
    });
    return out.sort(function (x, y) { return y.sev - x.sev; });
  }
  function byTrainee(list) {
    var at = {}, out = [];
    list.forEach(function (i) {
      var k = i.t.enrollment_id;
      if (!at[k]) { at[k] = { sev: i.sev, t: i.t, all: [] }; out.push(at[k]); }
      at[k].all.push(i.text);
    });
    out.forEach(function (g) { g.text = g.all.join('. '); });
    return out;
  }
  function tile(big, label, small, kind, href) {
    return h(href ? 'a' : 'div', { class: 'card tile' + (kind ? ' ' + kind : ''), href: href, style: href ? 'text-decoration:none' : null }, [h('b', {}, big), h('span', {}, label), small ? h('small', {}, small) : null]);
  }
  /* before the course opens an admin sees what is still to be set, each with the way to its place. A row goes away once it is done,
     and the whole panel on the first day of the course */
  function toSet(c, R) {
    if (!admin() || (c.starts_on && c.starts_on <= R.today)) return null;
    var a = c.attendance, left = [
      c.starts_on ? null : ['settings', 'תאריך הפתיחה', 'מהיום הזה נספרים ימי הקורס והנוכחות.'],
      R.commanders.length ? null : ['team', 'מפקדים אישיים', 'מצרפים אותם לסגל לפי כתובת המייל, ואז אפשר להצמיד להם חניכים.'],
      a.on ? null : ['settings', 'סימון הנוכחות', 'עכשיו הוא כבוי. כשהוא דולק, כל חניך/ה מסמן/ת "אני כאן" בטלפון.'],
      !a.on || a.area_set ? null : ['settings', 'אזור הבסיס', 'סימון בטלפון מתקבל רק מתוך האזור הזה.']
    ].filter(Boolean);
    return left.length ? panel('לפני שהקורס נפתח', [h('div', { class: 'ins to-set' }, left.map(function (x) {
      return h('a', { class: 'row', href: L(x[0]) }, [h('span', { class: 'ins-i s1', 'aria-hidden': 'true' }), h('span', { class: 'row-t' }, [h('b', {}, x[1]), h('small', {}, x[2])]), h('span', { class: 'row-go', 'aria-hidden': 'true' }, '←')]);
    }))], 'מה שעוד לא נקבע במחזור הזה.') : null;
  }
  VIEWS.today = function () {
    return load.roster().then(function (R) {
      var c = C(), a = c.attendance, T = R.trainees, box = h('div'), m = { present: 0, late: 0, absent: 0, excused: 0 }, un = 0;
      T.forEach(function (t) { if (t.today) m[t.today.status]++; else un++; });
      var reads = T.filter(function (t) { return t.summary; }).map(function (t) { return +t.summary.read || 0; });
      var bests = []; T.forEach(function (t) { (t.exams || []).forEach(function (x) { bests.push(+x.best || 0); }); });
      var mine = c.role === 'commander', set = toSet(c, R);

      box.appendChild(h('p', { class: 'st-line' }, [h('b', {}, App.fmtDay(R.today, true)), set && !a.on ? null : chip(stateText(c, R.today), a.state === 'open' ? 'ok' : a.state === 'late' ? 'warn' : ''),
        a.on && !a.area_set && !set ? chip('אזור הבסיס עוד לא הוגדר', 'bad') : null,
        a.on && !a.area_set && !set && admin() ? h('a', { href: L('settings') }, 'להגדרה') : null]));

      var tiles = h('div', { class: 'tiles' }, [tile(T.length, mine ? 'החניכים שלי' : 'חניכים במחזור', null, '', L('trainees'))]);
      if ((a.on && a.state !== 'not_course_day') || m.present + m.late + m.absent + m.excused > 0) {      /* on a day without a course nobody is missing */
        tiles.appendChild(tile(m.present + m.late, 'נוכחים היום', m.late ? m.late + ' מהם באיחור' : null, 'ok', L('attendance')));
        tiles.appendChild(tile(m.absent, 'חיסורים היום', m.excused ? 'ועוד ' + m.excused + ' מוצדקים' : null, m.absent ? 'bad' : '', L('attendance')));
        tiles.appendChild(tile(un, 'עוד לא סומנו', null, un && a.state === 'closed' ? 'warn' : '', L('attendance')));
      }
      if (senior()) tiles.appendChild(tile(c.requested, 'בקשות ממתינות', c.accepting ? null : 'המחזור סגור לבקשות', c.requested ? 'warn' : '', L('requests')));
      tiles.appendChild(tile(reads.length ? App.pct(avg(reads)) + '%' : '–', 'קריאה ממוצעת', reads.length ? 'לפי ' + reads.length + ' חניכים שסנכרנו' : 'עוד אין נתונים'));
      box.appendChild(tiles);
      if (set) box.appendChild(set);
      if (!T.length) {
        box.appendChild(h('div', { class: 'empty' }, mine ? 'עוד לא הוצמדו אליך חניכים. מפקדת הקורס מצמידה חניכים למפקדים האישיים.' : ['עוד אין חניכים מאושרים במחזור. בקשות הצטרפות מופיעות בלשונית ', h('a', { href: L('requests') }, 'בקשות'), '.']));
        return box;
      }

      /* what needs attention: one row per trainee (the most urgent first), with everything that needs attention in it */
      var ins = byTrainee(insights(R, c)), list = h('div', { class: 'ins' }), lone = alone(R);
      function paint() {
        App.clear(list);
        if (lone) list.appendChild(h('a', { class: 'row', href: L(R.commanders.length ? 'trainees' : 'team'), onclick: function () { if (R.commanders.length) { S.fCmd = '-'; S.q = ''; } } }, [h('span', { class: 'ins-i s1', 'aria-hidden': 'true' }),
          h('span', { class: 'row-t' }, [h('b', {}, lone + ' חניכים עוד בלי מפקד/ת'), h('small', {}, R.commanders.length ? 'בוחרים מפקד/ת לכל אחד, ברשימה אחת' : 'קודם מצרפים מפקדים לסגל הקורס')]), h('span', { class: 'row-go', 'aria-hidden': 'true' }, '←')]));
        (S.more ? ins : ins.slice(0, 10)).forEach(function (i) {
          list.appendChild(h('a', { class: 'row', href: L('t/') + i.t.enrollment_id }, [h('span', { class: 'ins-i s' + i.sev, 'aria-hidden': 'true' }),
            h('span', { class: 'row-t' }, [h('b', {}, i.t.name || 'ללא שם'), h('small', {}, i.text)]), h('span', { class: 'row-go', 'aria-hidden': 'true' }, '←')]));
        });
        if (!ins.length && !lone) list.appendChild(h('div', { class: 'empty' }, 'אין כרגע שום דבר שדורש טיפול.'));
        if (ins.length > 10 && !S.more) list.appendChild(link('להציג את כל ' + ins.length + ' החניכים', function () { S.more = true; paint(); }));
      }
      paint();

      /* permits and exemptions that hold today */
      var permits = h('div', { class: 'rows' });
      T.forEach(function (t) {
        (t.notes || []).forEach(function (n) {
          if (n.kind === 'note' || (n.from && n.from > R.today)) return;
          permits.appendChild(h('a', { class: 'row', href: L('t/') + t.enrollment_id }, [h('span', { class: 'row-t' }, [h('b', {}, t.name), h('small', {}, n.title + (n.until ? ', עד ' + App.fmtDay(n.until) : ''))]),
            chip(App.NOTE[n.kind], App.NOTE_CHIP[n.kind])]));
        });
      });
      if (!permits.firstChild) permits.appendChild(h('div', { class: 'empty' }, 'אין אישורים או פטורים בתוקף היום.'));

      /* the cohort in numbers */
      var t7 = T.filter(function (t) { return t.summary; }).map(function (t) { return +t.summary.t7 || 0; });
      var pic = kv([
        ['מבחני תרגול שנעשו', bests.length ? String(bests.length) : 'עוד אין'],
        bests.length ? ['תוצאה ממוצעת בתרגול (הטובה ביותר)', String(App.pct(avg(bests)))] : null,
        ['זמן לימוד ממוצע, 7 ימים', t7.length ? App.dur(avg(t7)) : 'עוד אין נתונים'],
        ['סנכרנו התקדמות לחשבון', reads.length + ' מתוך ' + T.length]
      ]);
      var side = [panel('אישורים ופטורים בתוקף', [permits]), panel('המחזור במספרים', [pic, senior() ? byCommander(R) : null])];
      box.appendChild(h('div', { class: 'two-col' }, [panel('דורש תשומת לב', [list], 'נבנה אוטומטית מהנוכחות, מבחני התרגול, הלמידה והפרטים של כל חניך.'), h('div', {}, side)]));
      return box;
    });
  };
  function byCommander(R) {
    var groups = {}, names = { '': 'בלי מפקד/ת' };
    (R.commanders || []).forEach(function (c) { names[c.user_id] = c.name; });
    R.trainees.forEach(function (t) { var k = t.commander_id || ''; (groups[k] = groups[k] || []).push(t); });
    var keys = Object.keys(groups); if (keys.length < 2) return null;
    var rows = keys.sort(function (a, b) { return a === '' ? 1 : b === '' ? -1 : String(names[a]).localeCompare(String(names[b]), 'he'); }).map(function (k) {
      var g = groups[k], here = g.filter(function (t) { return t.today && (t.today.status === 'present' || t.today.status === 'late'); }).length;
      var rd = g.filter(function (t) { return t.summary; }).map(function (t) { return +t.summary.read || 0; });
      return h('tr', {}, [h('td', {}, names[k] || 'ללא שם'), h('td', { class: 'nc' }, g.length), h('td', { class: 'nc' }, here), h('td', { class: 'nc' }, rd.length ? App.pct(avg(rd)) + '%' : '–')]);
    });
    return h('div', {}, [h('h3', {}, 'לפי מפקד/ת אישי/ת'), h('table', { class: 'ex' }, [h('thead', {}, h('tr', {}, [h('th', {}, 'מפקד/ת'), h('th', { class: 'nc' }, 'חניכים'), h('th', { class: 'nc' }, 'נוכחים'), h('th', { class: 'nc' }, 'קריאה')])), h('tbody', {}, rows)])]);
  }

  /* ================= חניכים ================= */
  function examAvg(t) { var b = (t.exams || []).map(function (x) { return +x.best || 0; }); return b.length ? avg(b) : null; }
  function traineeRow(t, c) {
    var ans = asked('enroll', t.answers), ex = examAvg(t), pct = t.summary ? App.pct(t.summary.read) : null, n = (t.notes || []).filter(function (x) { return x.kind !== 'note'; }).length;
    var sub = [ans.team, ans.rank, senior() ? (t.commander || 'בלי מפקד/ת') : null].filter(Boolean).join(', ');
    return h('a', { class: 'row t-row', href: L('t/') + t.enrollment_id }, [
      h('span', { class: 'ava-i', 'aria-hidden': 'true' }, App.initials(t.name)),
      h('span', { class: 'row-t' }, [h('b', {}, t.name || 'ללא שם'), h('small', {}, sub)]),
      h('span', { class: 'row-side' }, [
        t.today ? chip(App.ATT[t.today.status], App.ATT_CHIP[t.today.status]) : (c.attendance.on && c.attendance.state !== 'not_course_day' ? chip('לא סומן') : null),
        n ? h('span', { class: 'chip gold x' }, n === 1 ? 'אישור אחד' : n + ' אישורים') : null,
        ex != null ? h('span', { class: 'chip x ' + ((t.exams || []).every(function (x) { return x.passed; }) ? 'ok' : 'warn'), title: 'ממוצע התוצאות הטובות במבחני התרגול. לא ציון רשמי.' }, 'תרגול ' + App.pct(ex)) : null,
        pct != null ? h('span', { class: 'mini-bar', title: 'קריאה בקורס הדיגיטלי' }, [h('span', { class: 'bar' }, h('i', { style: 'width:' + pct + '%' })), pct + '%']) : null]),
      h('span', { class: 'row-go', 'aria-hidden': 'true' }, '←')]);
  }
  /* those who have no commander yet are given one here, each in the row itself: on the first morning that can be the whole class */
  function assignRow(t, R, next) {
    var sel = cmdSelect(R.commanders, null, 'לבחור מפקד/ת', t.name);
    sel.setAttribute('data-k', 'as:' + t.enrollment_id);
    sel.addEventListener('change', function () {
      App.run(sel, function () {
        return A.rpc('staff_assign', { p_enrollment: t.enrollment_id, p_commander: sel.value || null }).then(function () {
          App.toast((t.name || 'החניך/ה') + ' הוצמד/ה ל' + sel.options[sel.selectedIndex].text + '.', 'ok');
          S.focus = next ? 'as:' + next.enrollment_id : ''; return again();
        });
      });
    });
    return h('div', { class: 'row as-row' }, [h('span', { class: 'ava-i', 'aria-hidden': 'true' }, App.initials(t.name)),
      h('a', { class: 'row-t', href: L('t/') + t.enrollment_id }, h('b', {}, t.name || 'ללא שם')), sel]);
  }
  VIEWS.trainees = function () {
    return load.roster().then(function (R) {
      var c = C(), list = h('div', { class: 'rows' }), count = h('p', { class: 'muted small', style: 'margin:0 0 8px' });
      var q = h('input', { class: 'in grow', type: 'search', placeholder: asks('enroll', 'team') ? 'חיפוש לפי שם, צוות או טלפון' : 'חיפוש לפי שם או טלפון', 'aria-label': 'חיפוש חניך', value: S.q });
      var cmd = senior() && R.commanders.length ? cmdFilter(R.commanders, paint) : null;
      var sort = h('select', { class: 'in', 'aria-label': 'מיון' }, [['name', 'לפי שם'], ['read', 'לפי התקדמות'], ['exam', 'לפי תוצאות התרגול'], ['absent', 'לפי חיסורים']].map(function (o) { return h('option', { value: o[0], selected: S.sort === o[0] }, o[1]); }));
      function paint() {
        var needle = S.q.trim().toLowerCase();
        var rows = R.trainees.filter(function (t) {
          if (!inFilter(t)) return false;
          if (!needle) return true;
          return [t.name, asked('enroll', t.answers).team, t.phone, t.email].some(function (x) { return String(x || '').toLowerCase().indexOf(needle) >= 0; });
        });
        var by = { read: function (t) { return t.summary ? -t.summary.read : 1; }, exam: function (t) { var e = examAvg(t); return e == null ? 1 : -e; }, absent: function (t) { return -((t.att || {}).absent || 0); } }[S.sort];
        if (by) rows = rows.slice().sort(function (a, b) { return by(a) - by(b); });
        App.clear(list);
        rows.forEach(function (t, i) { list.appendChild(cmd && S.fCmd === '-' ? assignRow(t, R, rows[i + 1] || rows[i - 1]) : traineeRow(t, c)); });
        if (!rows.length) list.appendChild(h('div', { class: 'empty' }, R.trainees.length ? (S.fCmd === '-' && !needle ? 'לכל החניכים יש מפקד/ת.' : 'אין חניכים שמתאימים לחיפוש.') : (c.role === 'commander' ? 'עוד לא הוצמדו אליך חניכים.' : 'עוד אין חניכים מאושרים במחזור.')));
        count.textContent = rows.length + ' מתוך ' + R.trainees.length + ' חניכים';
      }
      q.addEventListener('input', function () { S.q = q.value; paint(); });
      sort.addEventListener('change', function () { S.sort = sort.value; paint(); });
      paint();
      return h('div', {}, [h('div', { class: 'tools' }, [q, cmd, sort]), count, list]);
    });
  };

  /* ================= כרטיס חניך ================= */
  function traineeView(id) {
    return load.trainee(id).then(function (t) {
      if (t.cohort_id !== S.cohort && (S.home.cohorts || []).some(function (x) { return x.id === t.cohort_id; })) {
        var keep = S.data['t:' + id]; S.cohort = t.cohort_id; S.data = {}; S.data['t:' + id] = keep; S.day = S.to = null; saveCohort(); frame(); paintTabs(true);
      }
      var sen = t.role === 'admin' || t.role === 'lead';
      return (sen ? load.roster() : Promise.resolve(null)).then(function (R) { return traineeCard(t, R, sen); });
    });
  }
  function traineeCard(t, R, sen) {
    var ans = asked('enroll', t.answers), ok = t.status === 'approved', box = h('div');
    box.appendChild(h('a', { class: 'back', href: ok ? L('trainees') : L('requests') }, ['→ ', ok ? 'לרשימת החניכים' : 'לבקשות']));
    box.appendChild(h('section', { class: 'card pnl' }, [h('div', { class: 'tc-head' }, [
      h('div', { class: 'ava-i', 'aria-hidden': 'true' }, App.initials(t.name)),
      h('div', {}, [h('h2', {}, t.name || 'ללא שם'), h('div', { class: 'tc-chips' }, [
        ans.team ? chip('צוות ' + ans.team) : null, ans.rank ? chip(ans.rank) : null, ans.age ? chip('גיל ' + ans.age) : null,
        !ok ? chip(App.ENR[t.status][0], App.ENR[t.status][1]) : null,
        t.today ? chip('היום: ' + App.ATT[t.today.status], App.ATT_CHIP[t.today.status]) : null,
        t.commander ? chip('מפקד/ת: ' + t.commander, 'info') : null])])])]));
    if (!ok) {
      box.appendChild(h('div', { class: 'two-col' }, [detailsPanel(t, R, false), panel('מצב הבקשה', [h('p', { class: 'lead' }, 'נוכחות, הערות והתקדמות נפתחות אחרי שהבקשה מאושרת. הטיפול בבקשה נעשה בלשונית בקשות.')])]));
      return box;
    }
    box.appendChild(h('div', { class: 'two-col' }, [
      h('div', {}, [attPanel(t), examsPanel(t), progressPanel(t)]),
      h('div', {}, [detailsPanel(t, R, sen), notesPanel(t)])]));
    return box;
  }

  function seg(cur, key, on) {
    var g = h('div', { class: 'seg', role: 'group', 'aria-label': 'סימון נוכחות' });
    ['present', 'late', 'absent', 'excused'].forEach(function (s) {
      var b = h('button', { type: 'button', class: s, 'aria-pressed': cur === s ? 'true' : 'false', 'data-k': key + '|' + s, title: cur === s ? 'לחיצה נוספת מבטלת את הסימון' : null }, App.ATT[s]);
      b.addEventListener('click', function () {
        var next = cur === s ? null : s;
        [].forEach.call(g.children, function (x) { x.setAttribute('aria-pressed', x === b && next ? 'true' : 'false'); });
        S.focus = key + '|' + s;
        Promise.resolve(on(next)).catch(function (e) { App.oops(e); return route(true); });
      });
      g.appendChild(b);
    });
    return g;
  }
  function markDay(enr, day, status, note) {
    return A.rpc('staff_mark_attendance', { p_enrollment: enr, p_day: day, p_status: status, p_note: note || null }).then(function () { return again(/^(roster|t:|att:)/); });
  }
  function dayDialog(enr, name, day, cur) {
    var sel = h('select', { class: 'in' }, [h('option', { value: '' }, 'בלי סימון')].concat(Object.keys(App.ATT).map(function (s) { return h('option', { value: s, selected: !!cur && cur.status === s }, App.ATT[s]); })));
    var note = h('input', { class: 'in', maxlength: 200, value: (cur && cur.note) || '', placeholder: 'למשל: באישור המפקד/ת' });
    return App.ask({ title: 'נוכחות, ' + App.fmtDay(day, true), text: name, ok: 'לשמור', body: h('div', { class: 'f', style: 'margin-bottom:14px' }, [fr('סימון', sel), fr('הערה (לא חובה)', note)]) })
      .then(function (yes) { if (yes) return markDay(enr, day, sel.value || null, note.value).then(function () { App.toast('הנוכחות עודכנה.', 'ok'); }, App.oops); });
  }
  function courseDays(c, today, n) {
    var out = [], a = (c && c.attendance) || {}, d = today, guard = 0;
    while (out.length < n && guard++ < 45) {
      if ((a.days || []).indexOf(App.dayOf(d).getUTCDay()) >= 0 && (!c.starts_on || d >= c.starts_on) && (!c.ends_on || d <= c.ends_on)) out.push(d);
      d = App.addDays(d, -1);
    }
    return out.reverse();
  }
  function counts(n, unmarked, tail) {
    return h('div', { class: 'cnt' }, [chip('נוכחות: ' + (n.present || 0), 'ok'), chip('איחורים: ' + (n.late || 0), n.late ? 'warn' : ''), chip('חיסורים: ' + (n.absent || 0), n.absent ? 'bad' : ''),
      chip('מוצדקים: ' + (n.excused || 0), n.excused ? 'info' : ''), unmarked == null ? null : chip('בלי סימון: ' + unmarked), tail ? h('span', { class: 'muted small' }, tail) : null]);
  }
  function facts(a) { return h('small', { class: 'facts' }, a.filter(Boolean).map(function (x) { return h('bdi', {}, x); })); }      /* a few facts in one line, a space between them and each in its own direction: beside an address or a phone number, which are written from the left, a comma lands on the wrong side */
  function sourceText(m) { return m ? (m.source === 'self' ? 'סימון עצמי לפי מיקום' : 'סומן על ידי הסגל') + (m.at ? ', ' + App.fmtTime(m.at) : '') + (m.note ? ', ' + m.note : '') : ''; }
  function attPanel(t) {
    var today = t.today_date, by = {}, c = C(), att = t.att || {};
    (t.attendance || []).forEach(function (a) { by[a.day] = a; });
    var days = courseDays(c, today, 14);
    Object.keys(by).forEach(function (d) { if (days.indexOf(d) < 0 && d > App.addDays(today, -21)) days.push(d); });
    days.sort();
    var strip = h('div', { class: 'strip' }, days.map(function (d) {
      var m = by[d];
      return h('button', { type: 'button', title: m ? App.ATT[m.status] + ', ' + sourceText(m) : 'בלי סימון', 'aria-label': App.fmtDay(d, true) + ': ' + (m ? App.ATT[m.status] : 'בלי סימון'),
        onclick: function () { dayDialog(t.enrollment_id, t.name, d, m); } }, [App.fmtDay(d), h('span', { class: 'dot ' + (m ? m.status : '') })]);
    }));
    var cur = by[today];
    return panel('נוכחות', [
      h('div', { class: 'a-row', style: 'margin-bottom:12px' }, [h('div', { class: 'row-t' }, [h('b', {}, 'היום, ' + App.fmtDay(today)), h('small', {}, cur ? sourceText(cur) : (c && c.attendance.on ? stateText(c, today) : 'סימון ידני'))]),
        seg(cur && cur.status, 'd', function (next) { return markDay(t.enrollment_id, today, next); })]),
      days.length ? counts(att, null, 'ב-30 הימים האחרונים') : null,
      days.length ? strip : null,
      days.length ? h('p', { class: 'f-help', style: 'margin:8px 0 0' }, 'לחיצה על יום פותחת עריכה שלו. אפשר לתקן עד 60 יום אחורה.') : null,
      (t.outside || []).length ? h('div', { class: 'note-box warn', style: 'margin-top:12px' }, [h('b', {}, 'ניסיונות סימון מחוץ לאזור הבסיס'), h('ul', {}, t.outside.slice(0, 8).map(function (o) { return h('li', {}, App.fmtDay(o.day, true) + ', ' + App.fmtTime(o.at)); }))]) : null,
      !t.location_consent ? h('p', { class: 'f-help', style: 'margin:10px 0 0' }, 'אין אישור לבדיקת מיקום, ולכן אין סימון עצמי. הנוכחות נרשמת כאן ידנית.') : null]);
  }
  function examsPanel(t) {
    /* practice only (decision of 2026-12-14), never called a grade here. Where the course checks an exam on the server
       (docs/practice-exams.md) the row says checked: 'server' and its result is the server's; otherwise it is what the browser synced */
    var ex = t.exams || [], srv = ex.filter(function (x) { return x.checked === 'server'; }).length;
    var lead = !srv ? 'לא ציון רשמי בקורס, והסגל נעזר בתוצאות בהערכה. החניכים עונים במכשיר שלהם, בלי השגחה, והתוצאה נשמרת משם בלי בדיקה בשרת.'
      : srv === ex.length ? 'לא ציון רשמי בקורס, והסגל נעזר בתוצאות בהערכה. התוצאות חושבו בשרת מהתשובות שנשלחו, אבל החניכים עונים במכשיר שלהם, בלי השגחה.'
      : 'לא ציון רשמי בקורס, והסגל נעזר בתוצאות בהערכה. מבחן שמסומן "נבדק בשרת" חושב בשרת מהתשובות שנשלחו. האחרים נשמרו מהמכשיר בלי בדיקה. בכל מקרה החניכים עונים בלי השגחה.';
    if (!(t.exams || []).length) return panel('מבחני תרגול', [h('div', { class: 'empty' }, 'עוד אין מבחני תרגול שנשמרו בחשבון.')], lead);
    return panel('מבחני תרגול', [h('div', { class: 'scroll-x', style: 'box-shadow:none', tabindex: '0', role: 'region', 'aria-label': 'טבלת מבחני התרגול, נגללת לצדדים' }, h('table', { class: 'ex' }, [
      h('thead', {}, h('tr', {}, [h('th', {}, 'מבחן תרגול'), h('th', { class: 'nc' }, 'אחרון'), h('th', { class: 'nc' }, 'שיא'), h('th', {}, 'מצב'), h('th', { class: 'x' }, 'תאריך')])),
      h('tbody', {}, t.exams.map(function (x) {
        return h('tr', {}, [h('td', {}, examTitle(x.exam_id)), h('td', { class: 'nc' }, App.pct(x.score)), h('td', { class: 'nc' }, App.pct(x.best)),
          h('td', {}, [chip(x.passed ? 'עבר/ה' : 'עוד לא', x.passed ? 'ok' : 'warn'), srv && srv < ex.length && x.checked === 'server' ? h('span', { class: 'muted small' }, ' נבדק בשרת') : null]),
          h('td', { class: 'muted small x' }, App.fmtDay(dayNum(x.day)) || App.fmtStamp(x.updated_at))]);
      }))]))], lead);
  }
  function progressPanel(t) {
    var s = t.summary;
    if (!s) return panel('התקדמות בלמידה', [h('div', { class: 'empty' }, 'ההתקדמות בקורס הדיגיטלי תופיע כאן אחרי לימוד מתוך החשבון, כשהדפדפן מסנכרן אותה.')]);
    var tp = s.topics || [0, 0], rows = (D.chapters || []).filter(function (c) { return c.built && (s.ch || {})[c.id]; }).map(function (c) {
      var x = s.ch[c.id];
      return h('div', { class: 'ch-row' }, [h('span', { title: c.title }, 'פרק ' + c.n + ', ' + c.title.split(':')[0]), h('span', { class: 'bar' }, h('i', { style: 'width:' + App.pct(x.r) + '%' })),
        h('small', {}, App.pct(x.r) + '% קריאה' + (x.n ? ', ' + x.p + ' מתוך ' + x.n + ' נושאים' : '') + (x.q != null ? ', תרגול ' + App.pct(x.q) : ''))]);
    });
    return panel('התקדמות בלמידה', [
      h('div', { class: 'cnt' }, [chip('קריאה ' + App.pct(s.read) + '%', 'gold'), tp[1] ? chip(tp[0] + ' מתוך ' + tp[1] + ' נושאים') : null, chip('זמן לימוד ' + App.dur(s.time)), chip('7 ימים: ' + App.dur(s.t7)),
        s.streak ? chip('רצף של ' + App.days(s.streak), 'ok') : null, chip(s.last ? 'לימוד אחרון ' + App.fmtDay(s.last) : 'אין לימוד רשום', s.last && s.last >= App.addDays(t.today_date, -7) ? '' : 'warn')]),
      rows.length ? h('div', {}, rows) : null,
      h('p', { class: 'f-help', style: 'margin:10px 0' }, 'עודכן מהדפדפן של החניך/ה ' + (App.ago(t.last_sync) || 'לא ידוע') + '.'),
      h('div', { class: 'f-actions' }, [btn('לפתוח את עמוד ההתקדמות המלא', 'btn ghost sm', function () { return openProgress(t); })])]);
  }
  function openProgress(t) {
    return A.rpc('staff_trainee_state', { p_enrollment: t.enrollment_id }).then(function (r) {
      if (!r.state || !Object.keys(r.state).length) return App.toast('עוד אין התקדמות שמורה בחשבון הזה.');
      try { sessionStorage.setItem('campus-view', JSON.stringify({ name: r.name, state: r.state, at: r.synced_at, back: location.href })); }
      catch (e) { return App.toast('הדפדפן לא מאפשר לפתוח את התצוגה הזו.', 'bad'); }
      if (CFG && CFG.view) location.hash = CFG.view;           /* in the new screens: the same personal area, read only (#/sys/me/view) */
      else location.href = SITE + 'apollo/me/index.html?view=1';
    });
  }
  function detailsPanel(t, R, sen) {
    var forms = S.me.forms || {}, pairs = [
      ['טלפון', t.phone ? h('a', { href: 'tel:' + t.phone, dir: 'ltr' }, t.phone) : null],
      ['מייל', t.email ? h('bdi', {}, A.mail(t.email)) : null]
    ].concat(answersKV(forms.profile, t.org)).concat(answersKV(forms.enroll, t.answers)).concat([
      ['הבקשה נשלחה', App.fmtStamp(t.requested_at)], t.status === 'approved' ? ['אושרה', App.fmtStamp(t.decided_at)] : null,
      t.decision_note ? ['הערת החלטה', t.decision_note] : null,
      ['בדיקת מיקום', t.location_consent ? 'יש אישור' : 'אין אישור']]);
    var kids = [kv(pairs)];
    if (sen && t.status === 'approved') {
      var cmd = cmdSelect((R && R.commanders) || [], t.commander_id, 'בלי מפקד/ת אישי/ת');
      cmd.addEventListener('change', function () {
        App.run(cmd, function () { return A.rpc('staff_assign', { p_enrollment: t.enrollment_id, p_commander: cmd.value || null }).then(function () { App.toast('ההצמדה עודכנה.', 'ok'); return again(); }); });
      });
      kids.push(h('h3', {}, 'מפקד/ת אישי/ת')); kids.push(cmd);
      if (!((R && R.commanders) || []).length) kids.push(h('p', { class: 'f-help' }, ['עוד אין סגל במחזור. מוסיפים בלשונית ', h('a', { href: L('team') }, 'סגל'), '.']));
      kids.push(h('div', { class: 'u-acts', style: 'margin-top:14px' }, [
        ((S.me.forms || {}).enroll || []).length ? link('עריכת פרטי הבקשה', function () { return editAnswers(t); }) : null,
        link('הסרה מהקורס', function () {
          return App.ask({ title: 'להסיר את ' + t.name + ' מהקורס?', text: 'הגישה ללוח הזמנים ולסימון הנוכחות תיסגר. הנתונים נשמרים, ואפשר להחזיר מלשונית בקשות.', input: 'area', label: 'סיבה (לא חובה, תוצג לחניך/ה)', ok: 'להסיר' })
            .then(function (a) { if (a) return A.rpc('staff_remove', { p_enrollment: t.enrollment_id, p_note: a.text }).then(function () { App.toast('החניך/ה הוסר/ה מהקורס.', 'ok'); drop(PEOPLE); return A.rpc('staff_home'); }).then(function (hm) { S.home = hm; location.hash = L('trainees'); }); });
        }, 'bad')]));
    }
    return panel('פרטים', kids);
  }
  function editAnswers(t) {
    var f = App.form((S.me.forms || {}).enroll, t.answers || {}), vals = null;
    return App.ask({ title: 'פרטי הבקשה של ' + t.name, ok: 'לשמור', body: h('div', { class: 'f', style: 'margin-bottom:14px' }, f.nodes), check: function () { vals = f.read(); return !!vals; } }).then(function (yes) {
      if (!yes) return;
      return A.rpc('staff_update_answers', { p_enrollment: t.enrollment_id, p_answers: vals }).then(function () { App.toast('הפרטים עודכנו.', 'ok'); return again(); });
    });
  }

  /* ---------- notes, exemptions, permits ---------- */
  var QUICK = [
    { t: 'יציאה מוקדמת', kind: 'permit', title: 'אישור יציאה מוקדמת', today: true },
    { t: 'לינה בבית', kind: 'permit', title: 'אישור לינה בבית', today: true },
    { t: 'חדר כושר', kind: 'permit', title: 'אישור יציאה לחדר כושר', today: true },
    { t: 'פטור', kind: 'exemption', title: 'פטור ' },
    { t: 'אירוע', kind: 'event', title: '', today: true },
    { t: 'הערה', kind: 'note', title: '' }
  ];
  function noteDialog(t, note, preset) {
    var v = note || preset || {};
    var kind = h('select', { class: 'in' }, Object.keys(App.NOTE).map(function (k) { return h('option', { value: k, selected: (v.kind || 'note') === k }, App.NOTE[k]); }));
    var title = h('input', { class: 'in', maxlength: 120, value: v.title || '' });
    var body = h('textarea', { class: 'in', rows: '3', maxlength: 1000 }); body.value = v.body || '';
    var from = h('input', { class: 'in', type: 'date', value: v.from || '' }), until = h('input', { class: 'in', type: 'date', value: v.until || '' });
    var form = h('div', { class: 'f', style: 'margin-bottom:14px' }, [fr('סוג', kind), fr('כותרת', title), h('div', { class: 'f-two' }, [fr('מתאריך', from), fr('עד תאריך', until)]),
      fr('פירוט (לא חובה)', body, 'בלי מידע רפואי מפורט ובלי מידע מסווג. ההערה גלויה לסגל שרואה את החניך/ה, ולא לחניך/ה.')]);
    return App.ask({ title: note ? 'עריכת הערה' : 'הוספה לתיק של ' + first(t.name), body: form, ok: 'לשמור', check: function () {
      if (!title.value.trim()) { title.setAttribute('aria-invalid', 'true'); title.focus(); return false; }
      if (from.value && until.value && until.value < from.value) { until.setAttribute('aria-invalid', 'true'); until.focus(); return false; }
    } }).then(function (yes) {
      if (!yes) return;
      return A.rpc('staff_save_note', { p_enrollment: t.enrollment_id, p_kind: kind.value, p_title: title.value, p_body: body.value, p_from: from.value || null, p_until: until.value || null, p_id: note ? note.id : null })
        .then(function () { App.toast('נשמר.', 'ok'); return again(); });
    });
  }
  function noteItem(t, n) {
    var today = t.today_date, expired = !!n.until && n.until < today;
    var range = n.from && n.from === n.until ? 'ליום ' + App.fmtDay(n.from) : [n.from ? 'מ-' + App.fmtDay(n.from) : '', n.until ? 'עד ' + App.fmtDay(n.until) : ''].filter(Boolean).join(' ');
    return h('div', { class: 'note' + (n.archived || expired ? ' old' : '') }, [
      h('div', { class: 'note-h' }, [chip(App.NOTE[n.kind], App.NOTE_CHIP[n.kind]), h('b', {}, n.title), range ? chip(range) : null, expired ? chip('פג תוקף') : null]),
      n.body ? h('p', {}, n.body) : null,
      h('small', {}, (n.by ? n.by + ', ' : '') + App.fmtStamp(n.created_at)),
      h('div', { class: 'u-acts' }, [
        link('עריכה', function () { return noteDialog(t, n); }),
        link(n.archived ? 'להחזיר מהארכיון' : 'לארכיון', function () { return A.rpc('staff_archive_note', { p_id: n.id, p_archive: !n.archived }).then(function () { return again(); }); })])]);
  }
  function notesPanel(t) {
    var live = (t.all_notes || []).filter(function (n) { return !n.archived; }), old = (t.all_notes || []).filter(function (n) { return n.archived; });
    return panel('הערות, פטורים ואישורים', [
      h('div', { class: 'quick', style: 'margin-bottom:12px' }, QUICK.map(function (q) {
        return h('button', { type: 'button', onclick: function () { noteDialog(t, null, { kind: q.kind, title: q.title, from: q.today ? t.today_date : '', until: q.today ? t.today_date : '' }).catch(App.oops); } }, '+ ' + q.t);
      })),
      live.length ? h('div', { class: 'rows' }, live.map(function (n) { return noteItem(t, n); })) : h('div', { class: 'empty' }, 'עוד אין הערות. הכפתורים למעלה מוסיפים אישור, פטור, אירוע או הערה.'),
      old.length ? h('details', { style: 'margin-top:12px' }, [h('summary', { class: 'muted small', style: 'cursor:pointer' }, 'ארכיון (' + old.length + ')'), h('div', { class: 'rows', style: 'margin-top:8px' }, old.map(function (n) { return noteItem(t, n); }))]) : null]);
  }

  /* ================= נוכחות ================= */
  VIEWS.attendance = function () {
    return Promise.all([load.att(), senior() ? load.roster() : Promise.resolve(null)]).then(function (r) {
      var R = r[0], cmds = (r[1] && r[1].commanders) || [], c = C(), a = c.attendance, box = h('div'), today = R.today;
      var days = R.days || [];
      /* a page that stayed open since yesterday opens on today: on the list of the day before, a mark would go to the wrong day */
      if (S.on !== today) { S.on = today; S.day = null; if (S.to || S.home.today !== today) { S.to = null; S.home.today = today; return VIEWS.attendance(); } }
      if (days.indexOf(S.day) < 0) S.day = days.indexOf(today) >= 0 ? today : (days[days.length - 1] || null);
      box.appendChild(h('p', { class: 'st-line' }, [chip(stateText(c, today), a.state === 'open' ? 'ok' : a.state === 'late' ? 'warn' : ''),
        a.on ? h('span', {}, 'חלון הסימון: ' + a.from + ' עד ' + a.until + (a.late_until ? ', איחור עד ' + a.late_until : '')) : h('span', {}, 'הסגל יכול לסמן ידנית גם כשהסימון העצמי כבוי.'),
        a.on && !a.area_set ? chip('אזור הבסיס עוד לא הוגדר, אין סימון עצמי', 'bad') : null]));
      if (ahead(c, today)) { box.appendChild(h('div', { class: 'empty' }, 'רשימת הנוכחות תיפתח כאן ביום הראשון של הקורס.')); return box; }

      /* the arrows are there only while other weeks are, and one single day needs no strip: the list below carries its name */
      var strip = h('div', { class: 'days' }), older = !c.starts_on || App.addDays(till(), -13) > c.starts_on, newer = till() < last();
      function arrow(name, sign, on, to) {
        if (older || newer) strip.appendChild(h('button', { type: 'button', class: 'nav', 'aria-label': name, disabled: !on, onclick: function () { S.to = to < last() ? to : null; S.day = null; route(true); } }, sign));
      }
      arrow('שבועיים אחורה', '→', older, App.addDays(till(), -14));
      days.forEach(function (d) {
        strip.appendChild(h('button', { type: 'button', class: 'd' + (d > today ? ' off' : ''), 'aria-pressed': d === S.day ? 'true' : 'false', disabled: d > today, onclick: function () { S.day = d; route(true); } }, [h('span', {}, App.WDS[App.dayOf(d).getUTCDay()]), h('b', {}, App.dayOf(d).getUTCDate() + '.' + (App.dayOf(d).getUTCMonth() + 1))]));
      });
      if (!days.length) strip.appendChild(h('span', { class: 'muted small', style: 'flex:1;text-align:center' }, 'אין ימי קורס בשבועיים האלה'));
      arrow('שבועיים קדימה', '←', newer, App.addDays(till(), 14));
      if (days.length > 1 || older || newer) box.appendChild(strip);
      setTimeout(function () {
        var on = strip.querySelector('.d[aria-pressed="true"]'); if (!on || !strip.isConnected) return;
        strip.scrollLeft += on.getBoundingClientRect().left - strip.getBoundingClientRect().left - (strip.clientWidth - on.offsetWidth) / 2;
      }, 0);

      var rows = R.rows.filter(inFilter);
      if (cmds.length) box.appendChild(h('div', { class: 'tools' }, [cmdFilter(cmds, function () { route(true); })]));
      if (!rows.length) {
        box.appendChild(h('div', { class: 'empty' }, R.rows.length ? (S.fCmd === '-' ? 'לכל החניכים יש מפקד/ת.' : 'אין חניכים אצל המפקד/ת שנבחר/ה.') : c.role === 'commander' ? 'עוד לא הוצמדו אליך חניכים.' : 'עוד אין חניכים מאושרים במחזור.'));
        return box;
      }

      if (S.day) box.appendChild(dayList(R, rows, S.day, today));
      if (days.length) box.appendChild(periodTable(R, rows));
      return box;
    });
  };
  function dayList(R, rows, day, today) {
    var n = { present: 0, late: 0, absent: 0, excused: 0 }, un = [];
    rows.forEach(function (x) { var m = x.marks[day]; if (m) n[m.status]++; else un.push(x); });
    var list = h('div', { class: 'rows' }, rows.map(function (x) {
      var m = x.marks[day], out = x.outside[day] || 0;
      var perm = (x.notes || []).filter(function (p) { return (!p.from || p.from <= day) && (!p.until || p.until >= day); });
      return h('div', { class: 'a-row' }, [
        h('div', { class: 'row-t' }, [h('a', { href: L('t/') + x.enrollment_id, style: 'color:inherit;text-decoration:none' }, h('b', {}, x.name || 'ללא שם')),
          h('div', { class: 'a-meta' }, [x.team && asks('enroll', 'team') ? h('span', {}, x.team) : null, m ? h('span', {}, sourceText(m)) : null,
            out ? chip(out === 1 ? 'ניסיון אחד מחוץ לאזור' : out + ' ניסיונות מחוץ לאזור', 'bad') : null].concat(perm.map(function (p) { return chip(p.title, App.NOTE_CHIP[p.kind]); })))]),
        seg(m && m.status, x.enrollment_id, function (next) { return markDay(x.enrollment_id, day, next); })]);
    }));
    var bulk = un.length && day <= today ? link('לסמן את ' + un.length + ' שלא סומנו כחיסור', function () {
      return App.ask({ title: 'לסמן ' + un.length + ' חניכים כחיסור?', text: 'הסימון הוא ליום ' + App.fmtDay(day, true) + '. אפשר לתקן אחר כך כל אחד בנפרד.', ok: 'לסמן' }).then(function (yes) {
        if (!yes) return;
        return un.reduce(function (p, x) { return p.then(function () { return A.rpc('staff_mark_attendance', { p_enrollment: x.enrollment_id, p_day: day, p_status: 'absent', p_note: null }); }); }, Promise.resolve())
          .then(function () { App.toast('סומן.', 'ok'); }).then(function () { return again(); }, function (e) { App.oops(e); return again(); });
      });
    }) : null;
    return panel(App.fmtDay(day, true), [
      counts(n, un.length),
      list, bulk ? h('div', { class: 'u-acts', style: 'margin-top:12px' }, [bulk]) : null]);
  }
  var LETTER = { present: 'נ', late: 'א', absent: 'ח', excused: 'מ' };
  function periodTable(R, rows) {
    var days = R.days;
    /* the letter of a day stands over its date (maslul/staff.css): two weeks fit beside each other, and the count at their end is seen without rolling */
    var head = h('tr', {}, [h('th', {}, 'חניך/ה')].concat(days.map(function (d) { var w = App.fmtDay(d).split(' '); return h('th', {}, [h('span', {}, w[0] + ' '), w[1]]); })).concat([h('th', {}, 'חיסורים')]));
    var body = rows.map(function (x) {
      var abs = 0;
      var cells = days.map(function (d) { var m = x.marks[d]; if (m && m.status === 'absent') abs++; return h('td', {}, h('span', { class: 'm ' + (m ? m.status : ''), title: m ? App.ATT[m.status] : 'בלי סימון' }, m ? LETTER[m.status] : '·')); });
      return h('tr', {}, [h('td', {}, x.name || 'ללא שם')].concat(cells).concat([h('td', {}, abs || '')]));
    });
    return panel('שבועיים במבט אחד', [h('div', { class: 'scroll-x', tabindex: '0', role: 'region', 'aria-label': 'טבלת הנוכחות של שבועיים, נגללת לצדדים' }, h('table', { class: 'wk' }, [h('thead', {}, head), h('tbody', {}, body)])),
      h('p', { class: 'f-help', style: 'margin:10px 0' }, 'נ: נוכח/ת, א: איחור, ח: חיסור, מ: מוצדק. נקודה: בלי סימון.'),
      h('div', { class: 'f-actions' }, [btn('להוריד כקובץ לאקסל', 'btn ghost sm', function () { exportCsv(R, rows); })])]);
  }
  function exportCsv(R, rows) {
    var days = R.days || [];
    function cell(v) { var s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }
    var team = asks('enroll', 'team');
    var lines = [['שם'].concat(team ? ['צוות'] : []).concat(days).concat(['נוכחות', 'איחורים', 'חיסורים', 'מוצדקים'])];
    rows.forEach(function (x) {
      var n = { present: 0, late: 0, absent: 0, excused: 0 };
      var marks = days.map(function (d) { var m = x.marks[d]; if (m) n[m.status]++; return m ? App.ATT[m.status] : ''; });
      lines.push([x.name].concat(team ? [x.team] : []).concat(marks).concat([n.present, n.late, n.absent, n.excused]));
    });
    var text = '﻿' + lines.map(function (l) { return l.map(cell).join(','); }).join('\r\n');
    var url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
    var a = h('a', { href: url, download: 'apollo-attendance-' + (days[0] || '') + '_' + (days[days.length - 1] || '') + '.csv' });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  /* ================= בקשות ================= */
  function roleOf(e) { return e.requested_role || 'trainee'; }
  function decide(e, approve, note, commander) {
    var r = roleOf(e);
    return A.rpc('staff_decide', { p_enrollment: e.enrollment_id, p_approve: approve, p_note: note || null, p_commander: commander || null })
      .then(function () { App.toast(!approve ? 'הבקשה נדחתה.' : r === 'trainee' ? e.name + ' בקורס.' : e.name + ' בסגל הקורס, בתפקיד ' + App.ROLE[r] + '.', 'ok'); return again(r === 'trainee' ? PEOPLE : ALL, true); });
  }
  /* the role someone asked for: chosen by them, corrected here by an admin or senior staff before the decision.
     A trainee is approved by senior staff; a staff role (commander, lecturer, senior) only by an admin. */
  function roleSelect(e) {
    var sel = h('select', { class: 'in', 'aria-label': 'התפקיד המבוקש' }, ['trainee', 'commander', 'lecturer', 'lead'].map(function (k) {
      return h('option', { value: k, selected: roleOf(e) === k }, App.ROLE[k]);
    }));
    sel.addEventListener('change', function () {
      App.run(sel, function () {
        return A.rpc('staff_set_request_role', { p_enrollment: e.enrollment_id, p_role: sel.value })
          .then(function () { App.toast('התפקיד עודכן ל' + App.ROLE[sel.value] + '.', 'ok'); return again(/^requests$/); }, function (err) { sel.value = roleOf(e); throw err; });
      });
    });
    return sel;
  }
  /* one request is one row: on the first morning of a course a whole class waits here at once. The commander that was picked for one
     stays picked while the list is drawn again after a decision about another */
  var picked = {};
  function reqCard(e, R) {
    var forms = S.me.forms || {}, r = roleOf(e), trainee = r === 'trainee', id = e.enrollment_id;
    var cmd = trainee && R.commanders.length ? cmdSelect(R.commanders, picked[id], 'בלי מפקד/ת בינתיים') : null;
    if (cmd) cmd.addEventListener('change', function () { picked[id] = cmd.value; });
    var no = btn('לדחות', 'btn ghost', function () {
      return App.ask({ title: 'לדחות את הבקשה של ' + e.name + '?', text: 'אפשר לכתוב סיבה קצרה. היא תוצג למבקש/ת בעמוד החשבון.', input: 'area', label: 'סיבה (לא חובה)', ok: 'לדחות' })
        .then(function (a) { if (a) return decide(e, false, a.text); });
    });
    var yes = trainee ? btn('לאשר', 'btn', function () { return decide(e, true, null, cmd && cmd.value); })
      : admin() ? btn('לאשר כ' + App.ROLE[r], 'btn', function () {
          return App.ask({ title: 'לצרף את ' + (e.name || 'המבקש/ת') + ' לסגל?', text: 'בתפקיד ' + App.ROLE[r] + '. ' + (r === 'lecturer'
            ? 'מרצה רואה את לוח הזמנים ואת חומרי הקורס, בלי מידע אישי על חניכים.'
            : r === 'lead' ? 'מפקד/ת בכיר/ה רואה את כל חניכי המחזור, כולל פרטים אישיים, ומאשר/ת בקשות של חניכים.'
            : 'מפקד/ת רואה את הפרטים, הנוכחות וההתקדמות של החניכים שיוצמדו אליו/ה.'), ok: 'לצרף לסגל' })
            .then(function (ok) { if (ok) return decide(e, true); });
        })
      : null;
    return h('div', { class: 'req' }, [
      h('div', { class: 'req-h' }, [h('div', { class: 'ava-i', 'aria-hidden': 'true' }, App.initials(e.name)), h('div', { class: 'row-t' }, [
        h('div', { class: 'req-n' }, [h('b', {}, e.name || 'ללא שם'), trainee ? null : chip(App.ROLE[r], 'gold')]),
        facts([e.phone ? h('a', { href: 'tel:' + e.phone, dir: 'ltr' }, e.phone) : null, e.email ? A.mail(e.email) : null]
          .concat(answersKV(forms.enroll, e.answers).concat(answersKV(forms.profile, e.org)).map(function (p) { return p[0] + ': ' + p[1]; }))
          .concat(['נשלחה ' + App.ago(e.requested_at) + ', ' + App.fmtStamp(e.requested_at)]))])]),
      h('div', { class: 'f-actions' }, [roleSelect(e), cmd, yes, no]),
      trainee ? null : h('p', { class: 'f-help' }, admin() ? 'בקשה לתפקיד סגל. אם זו טעות, משנים כאן לחניך/ה ומאשרים.' : 'בקשה לתפקיד סגל מאשר/ת מנהל/ת. אם זו טעות, משנים כאן לחניך/ה ואז אפשר לאשר.')]);
  }
  /* a whole class at once: every trainee who waits, each with the commander that was picked in the row */
  function approveAll(all) {
    return btn('לאשר את כל ' + all.length + ' החניכים', 'btn ghost', function () {
      return App.ask({ title: 'לאשר ' + all.length + ' חניכים?', text: 'כולם ייכנסו לקורס. אם מופיע כאן שם שלא שייך למחזור, דוחים קודם את הבקשה הזאת.',
        body: h('p', {}, all.map(function (e) { return e.name || 'ללא שם'; }).join(', ') + '.'), ok: 'לאשר את כולם' }).then(function (yes) {
        if (!yes) return;
        return all.reduce(function (p, e) { return p.then(function () { return A.rpc('staff_decide', { p_enrollment: e.enrollment_id, p_approve: true, p_note: null, p_commander: picked[e.enrollment_id] || null }); }); }, Promise.resolve())
          .then(function () { App.toast(all.length + ' חניכים נכנסו לקורס.', 'ok'); return again(PEOPLE, true); }, function (err) { App.oops(err); return again(PEOPLE, true); });
      });
    });
  }
  VIEWS.requests = function () {
    return Promise.all([load.requests(), load.roster()]).then(function (r) {
      var list = r[0], R = r[1], c = C(), open = list.filter(function (e) { return e.status === 'requested'; }), rest = list.filter(function (e) { return e.status !== 'requested'; });
      var box = h('div');
      if (c.requested !== open.length) { c.requested = open.length; paintTabs(false); }
      var all = open.filter(function (e) { return roleOf(e) === 'trainee'; });
      box.appendChild(panel('ממתינות להחלטה', [all.length > 2 ? h('div', { class: 'f-actions req-all' }, approveAll(all)) : null, open.length ? h('div', { class: 'rows' }, open.map(function (e) { return reqCard(e, R); }))
        : h('div', { class: 'empty' }, c.accepting ? 'אין בקשות שמחכות. בקשה חדשה תופיע כאן ברגע שתישלח מעמוד החשבון.' : 'המחזור סגור כרגע לבקשות חדשות.')],
        'כל מבקש/ת בוחר/ת תפקיד: חניך/ה, מפקד/ת, מרצה או מפקד/ת בכיר/ה. חניך/ה שמאושר/ת נכנס/ת לרשימת החניכים. בקשה לתפקיד סגל מאשרים מנהלי הקורס, ואפשר לתקן את התפקיד לפני ההחלטה.'));
      if (rest.length) {
        box.appendChild(panel('בקשות שטופלו', [h('div', { class: 'rows' }, rest.map(function (e) {
          var st = App.ENR[e.status] || [e.status, ''], r = roleOf(e), trainee = r === 'trainee';
          var label = e.status === 'staff' ? 'צורף/ה לסגל, ' + (App.STAFF[e.staff_role] || App.ROLE[r]) : st[0];
          return h('div', { class: 'u-row' }, [
            h('div', { class: 'u-head' }, [h('div', { class: 'row-t' }, [h('b', {}, e.name || 'ללא שם'), h('small', {}, [trainee ? null : 'ביקש/ה: ' + App.ROLE[r], asked('enroll', e.answers).team, App.fmtStamp(e.decided_at || e.requested_at)].filter(Boolean).join(', '))]), chip(label, st[1])]),
            e.decision_note ? h('p', { class: 'muted small', style: 'margin:0' }, e.decision_note) : null,
            h('div', { class: 'u-acts' }, [
              e.status === 'removed' ? link(trainee ? 'להחזיר לקורס' : 'להחזיר לתור הבקשות', function () { return A.rpc('staff_remove', { p_enrollment: e.enrollment_id, p_restore: true }).then(function () { App.toast(trainee ? e.name + ' חזר/ה לקורס.' : 'הבקשה חזרה לתור.', 'ok'); return again(PEOPLE, true); }); }) : null,
              e.status === 'rejected' && (trainee || admin()) ? link(trainee ? 'לאשר בכל זאת' : 'לאשר בכל זאת כ' + App.ROLE[r], function () { return decide(e, true, null, null); }) : null])]);
        }))]));
      }
      return box;
    });
  };

  /* ================= מבחנים: פתיחה למחזור, מי נבחן, מועד ב ================= */
  /* The user, 2026-12-20: each chapter exam and part exam opens only when the staff open it for the cohort, in a time window;
     a trainee takes it once, and the commander can give a second chance ("מועד ב"). Who may do what is decided in the
     database (campus.staff_exams / staff_open_exam / staff_grant_retake, …_campus_exam_windows.sql): an admin or a lead opens
     and closes, a personal commander sees and gives a second chance to their own trainees. It applies when the course checks
     its exams on the server and an admin turned on "exams opened by the staff" (settings.exam_control). [Apollo adaptation] */
  var EX_ST = {
    locked: ['עוד לא נפתח', ''], scheduled: ['ייפתח בקרוב', 'info'], open: ['עוד לא נבחן/ה', 'gold'], closed: ['לא נבחן/ה', 'bad'],
    used: ['נבחן/ה', 'ok'], retake: ['מועד ב פתוח', 'gold'], retake_scheduled: ['מועד ב נקבע', 'info'], free: ['פתוח בכל זמן', '']
  };
  var EX_WIN = { none: ['סגור', ''], scheduled: ['נקבע', 'info'], open: ['פתוח עכשיו', 'ok'], closed: ['נסגר', ''] };
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function localIn(ms) { var d = new Date(ms); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + 'T' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function fromIn(v) { var d = new Date(v); return isNaN(d.getTime()) ? null : d.toISOString(); }
  function winText(x) {
    if (x.window === 'none') return 'נעול לחניכים עד שפותחים אותו';
    if (x.window === 'scheduled') return 'ייפתח ' + App.fmtStamp(x.opens_at) + ', ייסגר ' + App.fmtStamp(x.closes_at);
    if (x.window === 'open') return 'פתוח עד ' + App.fmtStamp(x.closes_at);
    return 'נסגר ' + App.fmtStamp(x.closes_at);
  }
  function examsReady(c) {   /* the exams are checked on the server in this course: else there is nothing to open (no call that is not installed) */
    return A.rpc('grading_mode', { p_course: c.course_id }).then(function (g) { return !!g && (g.unit_exam === 'server' || g.part_exam === 'server'); });
  }
  VIEWS.exams = function () {
    var c = C();
    return examsReady(c).then(function (on) {
      if (!on) return panel('מבחנים', [h('p', { class: 'lead' }, 'המבחנים בקורס עוד נבדקים בדפדפן של החניך, ולכן הם פתוחים לתרגול בכל זמן. אחרי שהבדיקה בשרת תופעל לקורס, כאן פותחים כל מבחן למחזור, רואים מי נבחן ונותנים מועד ב.')]);
      return load.exams().then(function (X) {
        var box = h('div');
        if (!X.control) {
          box.appendChild(panel('המבחנים פתוחים בכל זמן', [admin() ? h('div', { class: 'u-acts' }, [btn('להפעיל מבחנים בשליטת הסגל', 'btn', function () {
            return App.ask({ title: 'להפעיל מבחנים בשליטת הסגל?', text: 'מבחני הפרקים והמבחנים המסכמים ייסגרו לכל חניכי הקורס עד שהסגל יפתח אותם למחזור. לכל חניך ניסיון אחד בכל מבחן, ומפקד יכול לתת מועד ב. מבחני התרגול של הנושאים נשארים פתוחים.', ok: 'להפעיל' })
              .then(function (yes) { if (yes) return A.rpc('admin_set_course', { p_course: c.course_id, p_patch: { settings: { exam_control: true } } }).then(function () { App.toast('מעכשיו הסגל פותח את המבחנים.', 'ok'); return again(/^(exams|x:)/); }); });
          })]) : null], 'החניכים נבחנים מתי שהם רוצים, כמה פעמים שהם רוצים. ' + (admin() ? 'כשמפעילים מבחנים בשליטת הסגל, כל מבחן נעול עד שפותחים אותו כאן.' : 'מנהלי הקורס יכולים להפעיל מבחנים בשליטת הסגל.')));
        }
        [['unit_exam', 'מבחני הפרקים'], ['part_exam', 'מבחנים מסכמים']].forEach(function (k) {
          var list = (X.exams || []).filter(function (x) { return x.kind === k[0]; });
          if (!list.length) return;
          box.appendChild(panel(k[1], [h('div', { class: 'rows' }, list.map(function (x) {
            var w = EX_WIN[x.window] || EX_WIN.none;
            return h('a', { class: 'row', href: L('x/' + x.assessment), 'data-k': 'x-' + x.assessment }, [
              h('span', { class: 'row-t' }, [h('b', {}, examTitle(x.assessment) !== x.assessment ? examTitle(x.assessment) : x.title),
                h('small', {}, [X.control ? winText(x) : null, x.taken ? 'נבחנו ' + x.taken + ' מתוך ' + X.trainees + (x.passed ? ', עברו ' + x.passed : '') : X.trainees ? 'עוד אף אחד לא נבחן' : null, x.retakes ? 'מועד ב: ' + x.retakes : null].filter(Boolean).join(', '))]),
              X.control ? chip(w[0], w[1]) : null]);
          }))], k[0] === 'unit_exam' ? 'לכל מבחן: מתי הוא פתוח למחזור, מי נבחן, ומי קיבל מועד ב.' : null));
        });
        if (X.control && !X.can_open) box.appendChild(h('p', { class: 'muted small' }, 'פתיחה וסגירה של מבחן: מנהלי הקורס והסגל הבכיר. מועד ב לחניכים שלך: מכאן, בכל מבחן.'));
        if (X.control && admin()) box.appendChild(h('div', { class: 'u-acts' }, [link('לכבות את השליטה של הסגל (המבחנים יחזרו להיות פתוחים בכל זמן)', function () {
          return App.ask({ title: 'לכבות את השליטה של הסגל?', text: 'כל המבחנים יחזרו להיות פתוחים לכל החניכים בכל זמן, בלי הגבלת ניסיונות. החלונות שנקבעו ומועדי ב נשמרים, וחוזרים לפעול אם מפעילים שוב.', ok: 'לכבות' })
            .then(function (yes) { if (yes) return A.rpc('admin_set_course', { p_course: c.course_id, p_patch: { settings: { exam_control: false } } }).then(function () { App.toast('המבחנים פתוחים בכל זמן.', 'ok'); return again(/^(exams|x:)/); }); });
        }, 'bad')]));
        return box;
      });
    });
  };
  function examView(aid) {
    return Promise.all([load.exams(), load.examPeople(aid)]).then(function (r) {
      var X = r[0], P = r[1] || [], x = (X.exams || []).filter(function (e) { return e.assessment === aid; })[0];
      if (!x) { var e = new Error('no exam'); e.text = 'המבחן הזה לא נמצא בקורס של המחזור.'; throw e; }
      var box = h('div'), title = examTitle(aid) !== aid ? examTitle(aid) : x.title, w = EX_WIN[x.window] || EX_WIN.none;
      box.appendChild(h('a', { class: 'back', href: L('exams') }, ['→ ', 'לכל המבחנים']));
      var kids = [h('div', { class: 'u-head' }, [h('div', { class: 'row-t ex-f' }, [h('b', {}, X.control ? winText(x) : 'פתוח לחניכים בכל זמן (השליטה של הסגל כבויה)'),
        h('small', {}, [x.items ? x.items + ' שאלות' : null, x.minutes ? x.minutes + ' דקות מרגע שמתחילים' : null, 'עוברים מ-' + App.pct(x.pass_mark || 0.7)].filter(Boolean).join(', '))]), X.control ? chip(w[0], w[1]) : null])];
      if (X.control && X.can_open) {
        var now = Date.now(), o0 = x.window === 'none' || x.window === 'closed' ? Math.floor(now / 60000) * 60000 : new Date(x.opens_at).getTime();   /* from now, for two hours */
        var c0 = x.window === 'none' || x.window === 'closed' ? o0 + 2 * 3600000 : new Date(x.closes_at).getTime();
        var opens = h('input', { class: 'in', type: 'datetime-local', value: localIn(o0), dir: 'ltr' }), closes = h('input', { class: 'in', type: 'datetime-local', value: localIn(c0), dir: 'ltr' });
        var save = btn(x.window === 'open' || x.window === 'scheduled' ? 'לשמור את השעות' : 'לפתוח למחזור', 'btn', function () {
          var a = fromIn(opens.value), b = fromIn(closes.value);
          if (!a) { opens.setAttribute('aria-invalid', 'true'); opens.focus(); return; }
          if (!b || b <= a) { closes.setAttribute('aria-invalid', 'true'); closes.focus(); App.toast('שעת הסגירה צריכה להיות אחרי שעת הפתיחה.', 'bad'); return; }
          return A.rpc('staff_open_exam', { p_cohort: S.cohort, p_assessment: aid, p_opens: a, p_closes: b }).then(function () {
            App.toast(new Date(a).getTime() > Date.now() ? 'נקבע. המבחן ייפתח ' + App.fmtStamp(a) + '.' : 'המבחן פתוח לחניכי המחזור עד ' + App.fmtStamp(b) + '.', 'ok');
            return again(/^(exams|x:)/);
          });
        });
        kids.push(h('div', { class: 'ex-win' }, [fr('נפתח ב', opens), fr('נסגר ב', closes)]));
        kids.push(h('div', { class: 'u-acts' }, [save, x.window === 'open' || x.window === 'scheduled' ? btn(x.window === 'open' ? 'לסגור עכשיו' : 'לבטל את הפתיחה', 'btn ghost', function () {
          return App.ask({ title: x.window === 'open' ? 'לסגור את המבחן עכשיו?' : 'לבטל את הפתיחה?', text: x.window === 'open' ? 'מי שעוד לא התחיל לא יוכל להתחיל. מי שבאמצע ממשיך עד סוף הזמן שלו.' : 'המבחן יחזור להיות נעול לחניכי המחזור.', ok: x.window === 'open' ? 'לסגור' : 'לבטל' })
            .then(function (yes) { if (yes) return A.rpc('staff_close_exam', { p_cohort: S.cohort, p_assessment: aid }).then(function () { App.toast('נשמר.', 'ok'); return again(/^(exams|x:)/); }); });
        }) : null]));
        if (x.window === 'closed') kids.push(h('p', { class: 'f-help' }, 'פתיחה מחדש עם שעת פתיחה חדשה נותנת לכל המחזור ניסיון חדש. לחניך אחד: מועד ב, למטה.'));
      }
      box.appendChild(panel(title, kids));

      var rows = P.map(function (p) {
        var st = p.in_progress ? ['באמצע המבחן', 'info'] : p.state === 'used' && p.last ? (p.last.passed ? ['עבר/ה', 'ok'] : ['לא עבר/ה', 'warn']) : EX_ST[p.state] || [p.state, ''];
        var info = [p.last && p.last.score != null ? 'תוצאה ' + App.pct(p.last.score) + ', ' + App.fmtStamp(p.last.at) : null,
          p.retake ? 'מועד ב ' + (p.state === 'retake_scheduled' ? 'ייפתח ' + App.fmtStamp(p.retake.opens_at) + ', ' : '') + 'עד ' + App.fmtStamp(p.retake.closes_at) + (p.retake.by ? ', נתן/ה ' + p.retake.by : '') : null].filter(Boolean).join('. ');
        var acts = [];
        if (X.control && (p.state === 'used' || p.state === 'closed') && !p.in_progress) acts.push(link('לתת מועד ב', function () { return grantRetake(p, aid); }));
        if (X.control && p.retake && (p.state === 'retake' || p.state === 'retake_scheduled') && !p.in_progress) acts.push(link('לבטל את מועד ב', function () {
          return App.ask({ title: 'לבטל את מועד ב של ' + (p.name || 'החניך') + '?', ok: 'לבטל' }).then(function (yes) {
            if (yes) return A.rpc('staff_revoke_retake', { p_retake: p.retake.id }).then(function () { App.toast('מועד ב בוטל.', 'ok'); return again(/^(exams|x:)/); });
          });
        }, 'bad'));
        return h('div', { class: 'u-row', 'data-k': 'p-' + p.enrollment }, [
          h('div', { class: 'u-head' }, [h('div', { class: 'row-t' }, [h('a', { href: L('t/' + p.enrollment) }, h('b', {}, p.name || 'ללא שם')), info ? h('small', {}, info) : null]), chip(st[0], st[1])]),
          p.retake && p.retake.reason ? h('p', { class: 'muted small', style: 'margin:0' }, 'הסיבה למועד ב: ' + p.retake.reason) : null,
          acts.length ? h('div', { class: 'u-acts' }, acts) : null]);
      });
      box.appendChild(panel(X.role === 'commander' ? 'החניכים שלך' : 'חניכי המחזור', [rows.length ? h('div', { class: 'rows' }, rows) : h('div', { class: 'empty' }, X.role === 'commander' ? 'עוד לא הוצמדו אלייך חניכים במחזור הזה.' : 'עוד אין חניכים מאושרים במחזור.')],
        X.control ? 'מועד ב: ניסיון אחד נוסף, בחלון משלו, לחניך שנבחן או שלא הספיק להיבחן. המפקד האישי, הסגל הבכיר ומנהלים יכולים לתת אותו.' : null));
      return box;
    });
  }
  function grantRetake(p, aid) {
    var until = h('input', { class: 'in', type: 'datetime-local', value: localIn(Math.ceil((Date.now() + 3 * 86400000) / 3600000) * 3600000), dir: 'ltr' });
    return App.ask({ title: 'מועד ב ל' + (p.name || 'חניך'), text: 'ניסיון אחד נוסף במבחן, שנפתח עכשיו. התוצאה הקודמת נשמרת, והסגל רואה את שתיהן.', input: 'text', label: 'הסיבה (לא חובה)', placeholder: 'למשל: לא היה ביום המבחן', max: 300,
      body: fr('פתוח עד', until), ok: 'לתת מועד ב', check: function () { var b = fromIn(until.value); if (!b || new Date(b).getTime() <= Date.now()) { until.setAttribute('aria-invalid', 'true'); return false; } } })
      .then(function (r) {
        if (!r) return;
        return A.rpc('staff_grant_retake', { p_enrollment: p.enrollment, p_assessment: aid, p_reason: r.text || null, p_closes: fromIn(until.value) }).then(function () {
          App.toast('מועד ב נפתח ל' + (p.name || 'חניך') + ' עד ' + App.fmtStamp(fromIn(until.value)) + '.', 'ok');
          return again(/^(exams|x:)/);
        });
      });
  }

  /* ================= סגל ================= */
  VIEWS.team = function () {
    return load.team().then(function (T) {
      var box = h('div'), adm = T.role === 'admin', c = C();
      var staff = h('div', { class: 'rows' }, T.staff.map(function (s) {
        var role = null;
        if (adm) {
          role = h('select', { class: 'in', style: 'width:auto;min-height:38px;font-size:14.5px;padding-block:4px', 'aria-label': 'תפקיד' }, ['lead', 'commander', 'lecturer'].map(function (k) { return h('option', { value: k, selected: s.role === k }, App.STAFF[k]); }));
          role.addEventListener('change', function () { App.run(role, function () { return A.rpc('admin_set_staff', { p_cohort: S.cohort, p_email: s.email, p_role: role.value }).then(function () { App.toast('התפקיד עודכן.', 'ok'); return again(ALL, true); }); }); });
        }
        return h('div', { class: 'u-row' }, [
          h('div', { class: 'u-head' }, [h('div', { class: 'row-t' }, [h('b', {}, s.name || A.mail(s.email)), facts([A.mail(s.email), s.phone, s.trainees ? s.trainees + ' חניכים מוצמדים' : null, s.registered ? null : 'עוד לא נרשם/ה'])]),
            role || chip(App.STAFF[s.role] || s.role, s.role === 'lead' ? 'gold' : s.role === 'lecturer' ? '' : 'info')]),
          adm ? h('div', { class: 'u-acts' }, [link('להסיר מהסגל', function () {
            return App.ask({ title: 'להסיר את ' + (s.name || A.mail(s.email)) + ' מהסגל?', text: s.trainees ? s.trainees + ' החניכים שמוצמדים אליו/ה יישארו בלי מפקד/ת אישי/ת עד שיוצמדו מחדש.' : s.role === 'lecturer' ? 'הגישה ללוח הזמנים ולמערכת הקורס במחזור הזה תיסגר.' : 'הגישה למערכת המפקדים במחזור הזה תיסגר.', ok: 'להסיר' })
              .then(function (yes) { if (yes) return A.rpc('admin_remove_staff', { p_cohort: S.cohort, p_user: s.user_id }).then(function () { App.toast('הוסר/ה מהסגל.', 'ok'); return again(ALL, true); }); });
          }, 'bad')]) : null]);
      }));
      box.appendChild(panel('סגל המחזור', [T.staff.length ? staff : h('div', { class: 'empty' }, 'עוד אין סגל במחזור.')], c.name));

      if (adm) {
        var email = h('input', { class: 'in', type: 'text', inputmode: 'email', autocapitalize: 'none', spellcheck: 'false', dir: 'ltr', placeholder: 'name@gmail.com', autocomplete: 'off', 'aria-label': 'כתובת Gmail או שם משתמש' });
        var role = h('select', { class: 'in', 'aria-label': 'תפקיד' }, [h('option', { value: 'commander' }, App.STAFF.commander), h('option', { value: 'lead' }, App.STAFF.lead), h('option', { value: 'lecturer' }, App.STAFF.lecturer)]);
        var add = h('form', { class: 'tools', novalidate: true }, [email, role, h('button', { class: 'btn', type: 'submit' }, 'להוסיף לסגל')]);
        add.addEventListener('submit', function (ev) {
          ev.preventDefault();
          if (!/.+@.+\..+/.test(A.addr(email.value))) { email.setAttribute('aria-invalid', 'true'); return email.focus(); }
          App.run(add.querySelector('button'), function () {
            return A.rpc('admin_set_staff', { p_cohort: S.cohort, p_email: A.addr(email.value), p_role: role.value }).then(function (r) {
              App.toast(r.invited ? 'נשמר. ההרשאה תיכנס לתוקף בכניסה הראשונה עם החשבון הזה.' : 'נוסף/ה לסגל.', 'ok'); return again(ALL, true);
            });
          });
        });
        var inv = T.invites.length ? h('div', { class: 'rows', style: 'margin-top:12px' }, T.invites.map(function (i) {
          return h('div', { class: 'u-row' }, [h('div', { class: 'u-head' }, [h('div', { class: 'row-t' }, [h('b', {}, h('bdi', {}, A.mail(i.email))), h('small', {}, 'עוד לא נכנס/ה, ' + App.STAFF[i.role])]),
            link('לבטל', function () { return A.rpc('admin_remove_staff', { p_cohort: S.cohort, p_email: i.email }).then(function () { return again(ALL); }); }, 'bad')])]);
        })) : null;
        box.appendChild(panel('הוספת איש/אשת סגל', [add, inv], 'לפי כתובת ה-Gmail או שם המשתמש שאיתם נכנסים. מי שעוד לא נכנס/ה לאתר יקבל/תקבל את ההרשאה אוטומטית בכניסה הראשונה.'));

        var aEmail = h('input', { class: 'in', type: 'text', inputmode: 'email', autocapitalize: 'none', spellcheck: 'false', dir: 'ltr', placeholder: 'name@gmail.com', autocomplete: 'off', 'aria-label': 'כתובת Gmail או שם משתמש של מנהל/ת' });
        var aForm = h('form', { class: 'tools', novalidate: true }, [aEmail, h('button', { class: 'btn ghost', type: 'submit' }, 'להוסיף מנהל/ת')]);
        aForm.addEventListener('submit', function (ev) {
          ev.preventDefault();
          if (!/.+@.+\..+/.test(A.addr(aEmail.value))) { aEmail.setAttribute('aria-invalid', 'true'); return aEmail.focus(); }
          App.ask({ title: 'לתת הרשאה מלאה?', text: 'מנהל/ת רואה ומשנה הכול: כל החניכים, הסגל, ההגדרות והמשתמשים. החשבון: ' + aEmail.value.trim(), ok: 'לתת הרשאה מלאה' }).then(function (yes) {
            if (!yes) return;
            return App.run(aForm.querySelector('button'), function () {
              return A.rpc('admin_add_admin', { p_email: A.addr(aEmail.value) }).then(function (r) { App.toast(r.invited ? 'נשמר. ההרשאה תיכנס לתוקף בכניסה הראשונה.' : 'ההרשאה ניתנה.', 'ok'); return again(ALL); });
            });
          });
        });
        box.appendChild(panel('מנהלים (הרשאה מלאה)', [
          h('div', { class: 'rows', style: 'margin-bottom:12px' }, T.admins.map(function (a) { return h('div', { class: 'row' }, [h('span', { class: 'ava-i', 'aria-hidden': 'true' }, App.initials(a.name)), h('span', { class: 'row-t' }, [h('b', {}, a.name || A.mail(a.email)), h('small', {}, A.mail(a.email))]), chip('מנהל/ת', 'gold')]); })),
          aForm, h('p', { class: 'f-help' }, ['הסרת הרשאת ניהול נעשית בלשונית ', h('a', { href: L('users') }, 'משתמשים'), '. אי אפשר להסיר את עצמך.'])]));
      }
      box.appendChild(panel('מי רואה מה', [h('ul', { class: 'lvl' }, [
        h('li', {}, [h('b', {}, 'מנהל/ת: '), 'הכול. חניכים, בקשות, סגל, הצמדות, הגדרות ומשתמשים.']),
        h('li', {}, [h('b', {}, 'סגל בכיר: '), 'כל חניכי המחזור, אישור בקשות והצמדה למפקדים. בלי ניהול סגל והגדרות.']),
        h('li', {}, [h('b', {}, 'מפקד/ת אישי/ת: '), 'רק החניכים שהוצמדו אליו/ה: פרטים, נוכחות, תוצאות תרגול, התקדמות והערות.']),
        h('li', {}, [h('b', {}, 'מרצה: '), 'לוח הזמנים וחומרי הקורס. בלי מידע על חניכים ובלי מערכת המפקדים.']),
        h('li', {}, [h('b', {}, 'חניך/ה: '), 'רק את הפרטים והנוכחות של עצמו/ה. הערות הסגל לא מוצגות לחניכים.'])])]));
      return box;
    });
  };

  /* ================= הגדרות (מנהלים) ================= */
  function newCohortPanel() {
    var name = h('input', { class: 'in', maxlength: 80, placeholder: 'למשל: אפולו, מחזור אביב', 'aria-label': 'שם המחזור' });
    var f = h('form', { class: 'tools', novalidate: true }, [name, h('button', { class: 'btn ghost', type: 'submit' }, 'לפתוח מחזור')]);
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (name.value.trim().length < 2) { name.setAttribute('aria-invalid', 'true'); return name.focus(); }
      App.run(f.querySelector('button'), function () {
        return A.rpc('admin_save_cohort', { p_id: null, p: { name: name.value.trim() } }).then(function (r) {
          return A.rpc('staff_home').then(function (hm) { S.home = hm; S.cohort = r.id; saveCohort(); S.data = {}; S.day = S.to = null; frame(); App.toast('המחזור נפתח.', 'ok'); if (location.hash === L('settings')) return route(); location.hash = L('settings'); });
        });
      });
    });
    return panel('מחזור חדש', [f], 'לכל מחזור רשימת חניכים, סגל, חלון נוכחות ואזור משלו.');
  }
  function inp(type, value, extra) { return h('input', Object.assign({ class: 'in', type: type, value: value == null ? '' : value }, extra || {})); }
  function check(label, sub, on) { var i = h('input', { type: 'checkbox', checked: !!on }); return { input: i, node: h('label', { class: 'f-check' }, [i, h('span', {}, [h('b', {}, label), sub])]) }; }
  function getPosition() {
    return new Promise(function (res, rej) {
      if (!navigator.geolocation) return rej(new Error('geo_none'));
      navigator.geolocation.getCurrentPosition(res, function (e) { rej(new Error(e && e.code === 1 ? 'geo_denied' : 'geo_fail')); }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
    });
  }
  function areaPanel(c) {
    var a = c.attendance, radius = inp('number', a.radius_m || 400, { min: 50, max: 5000, step: 50, inputmode: 'numeric', style: 'max-width:150px' });
    var lat = inp('text', '', { inputmode: 'decimal', dir: 'ltr', placeholder: 'קו רוחב', autocomplete: 'off' }), lng = inp('text', '', { inputmode: 'decimal', dir: 'ltr', placeholder: 'קו אורך', autocomplete: 'off' });
    function rad() { var r = Math.round(+radius.value); if (!(r >= 50 && r <= 5000)) { radius.setAttribute('aria-invalid', 'true'); radius.focus(); App.toast('הרדיוס צריך להיות בין 50 ל-5,000 מטר.', 'bad'); return 0; } return r; }
    function redo() { return refreshHome().then(function () { if (node.isConnected && C()) node.replaceWith(areaPanel(C())); }); }
    function send(la, ln, r) { return A.rpc('admin_set_area', { p_cohort: c.id, p_lat: la, p_lng: ln, p_radius_m: r }).then(function () { lat.value = lng.value = ''; App.toast('אזור הבסיס נקבע.', 'ok'); return redo(); }); }
    var here = btn('לקבוע לפי המיקום שלי עכשיו', a.area_set ? 'btn ghost' : 'btn', function () {
      var r = rad(); if (!r) return;
      return getPosition().then(function (pos) {
        var acc = Math.round(pos.coords.accuracy || 0);
        if (acc >= 1000) return App.toast('המכשיר נתן מיקום משוער בלבד, עיגול של קילומטרים, ולכן האזור לא נקבע. נכנסים מטלפון, מאשרים לאתר מיקום מדויק ומנסים שוב.', 'bad');      /* an iPhone and Chrome on Android offer that */
        var go = acc > 150 ? App.ask({ title: 'המיקום לא מדויק', text: 'המכשיר מדווח על דיוק של כ-' + acc + ' מטר. עדיף לקבוע את האזור מטלפון, בחוץ, כשה-GPS פעיל. לקבוע בכל זאת?', ok: 'לקבוע בכל זאת' }) : Promise.resolve(true);
        return go.then(function (yes) { if (yes) return send(pos.coords.latitude, pos.coords.longitude, r); });
      }, function (e) {
        App.toast(e.message === 'geo_denied' ? 'האתר לא קיבל הרשאה למיקום. לוחצים על הסמל שליד הכתובת של האתר, מאשרים את המיקום ומנסים שוב.' : e.message === 'geo_none' ? 'הדפדפן הזה לא תומך במיקום.' : 'לא התקבל מיקום מהמכשיר. כדאי לנסות שוב, עדיף בחוץ.', 'bad');
      });
    });
    var manual = btn('לקבוע לפי הקואורדינטות', 'btn ghost sm', function () {
      var r = rad(), la = parseFloat(lat.value), ln = parseFloat(lng.value); if (!r) return;
      if (!(la >= -90 && la <= 90) || !(ln >= -180 && ln <= 180) || lat.value.trim() === '' || lng.value.trim() === '') return App.toast('צריך קו רוחב וקו אורך במעלות עשרוניות, למשל 32.1 ו-34.8.', 'bad');
      return send(la, ln, r);
    });
    var node = panel('אזור הבסיס', [
      h('p', { class: 'st-line' }, [a.area_set ? chip('הוגדר, ברדיוס ' + a.radius_m + ' מ׳', 'ok') : chip('עוד לא הוגדר', 'bad'), a.area_set && a.area_set_at ? h('span', {}, 'נקבע ' + App.fmtStamp(a.area_set_at)) : null]),
      h('div', { class: 'f' }, [
        fr('רדיוס בדיקה, במטרים', radius, 'חניך/ה נחשב/ת באזור אם המיקום שלו/ה בתוך המעגל הזה סביב הנקודה. 300 עד 600 מטר מתאים לרוב הבסיסים.' + (a.area_set ? ' כדי לשנות את הרדיוס קובעים את הנקודה מחדש.' : '')),
        h('div', { class: 'f-actions' }, [here, a.area_set ? link('למחוק את האזור', function () {
          return App.ask({ title: 'למחוק את אזור הבסיס?', text: 'בלי אזור אין סימון עצמי. הסגל ימשיך לסמן ידנית.', ok: 'למחוק' }).then(function (yes) { if (yes) return A.rpc('admin_clear_area', { p_cohort: c.id }).then(function () { App.toast('האזור נמחק.', 'ok'); return redo(); }); });
        }, 'bad') : null]),
        h('details', {}, [h('summary', { class: 'muted small', style: 'cursor:pointer' }, 'או להזין קואורדינטות ידנית'), h('div', { class: 'f', style: 'margin-top:10px' }, [h('div', { class: 'f-two' }, [lat, lng]), h('div', { class: 'f-actions' }, [manual])])]),
        h('div', { class: 'note-box warn' }, [h('b', {}, 'איך המיקום נשמר: '), 'הנקודה נשמרת בשרת בלבד, באזור שאף מסך לא קורא ממנו. אי אפשר לצפות בה אחר כך, גם לא כמנהל/ת, והיא לא נשמרת בדפדפן. לפני שקובעים מיקום אמיתי של בסיס, כדאי לוודא מול קצין ביטחון המידע שזה מאושר.'])])],
      'הנקודה שלפיה נבדק "אני כאן". נשמרת רק התשובה, בפנים או בחוץ, אף פעם לא המיקום של החניך/ה.');
    return node;
  }
  var F_TYPES = [['text', 'טקסט קצר'], ['textarea', 'טקסט ארוך'], ['number', 'מספר'], ['select', 'בחירה מרשימה']];
  function formEditor(key, title, lead, defs) {
    var items = (defs || []).map(function (d) { return Object.assign({}, d); }), rows = h('div', { class: 'fe' });
    function paint() {
      App.clear(rows);
      items.forEach(function (d, i) {
        var lab = h('input', { class: 'in lab', value: d.label || '', maxlength: 80, placeholder: 'שם השדה', 'aria-label': 'שם השדה' });
        lab.addEventListener('input', function () { d.label = lab.value; lab.removeAttribute('aria-invalid'); });
        var type = h('select', { class: 'in', 'aria-label': 'סוג השדה' }, F_TYPES.map(function (t) { return h('option', { value: t[0], selected: (d.type || 'text') === t[0] }, t[1]); }));
        type.addEventListener('change', function () { d.type = type.value; if (d.type === 'select' && !d.options) d.options = []; paint(); });
        var need = h('input', { type: 'checkbox', checked: !!d.required }); need.addEventListener('change', function () { d.required = need.checked; });
        var del = h('button', { class: 'link-btn bad', type: 'button', 'aria-label': 'להסיר את השדה ' + (d.label || '') }, 'הסרה'); del.addEventListener('click', function () { items.splice(i, 1); paint(); });
        var opts = null;
        if (d.type === 'select') {
          opts = h('textarea', { class: 'in opts', rows: '3', placeholder: 'אפשרות בכל שורה', 'aria-label': 'האפשרויות לבחירה' }); opts.value = (d.options || []).join('\n');
          opts.addEventListener('input', function () { d.options = opts.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); opts.removeAttribute('aria-invalid'); });
        }
        rows.appendChild(h('div', { class: 'fe-row', 'data-i': i }, [lab, type, h('label', { class: 'ck' }, [need, 'חובה']), del, opts]));
      });
      if (!items.length) rows.appendChild(h('div', { class: 'empty' }, 'אין שדות בטופס.'));
    }
    paint();
    var was = JSON.stringify(items), k;
    function look() { k.look(JSON.stringify(items) !== was); }
    var add = btn('+ שדה', 'btn ghost sm', function () {
      if (items.length >= 20) return App.toast('עד 20 שדות בטופס.', 'bad');
      items.push({ key: 'f_' + Date.now().toString(36), label: '', type: 'text', required: false }); paint();
      var l = rows.querySelectorAll('.lab'); if (l.length) l[l.length - 1].focus();
    });
    var save = btn('לשמור את הטופס', 'btn sm', function () {
      var bad = -1;
      items.forEach(function (d, i) { if (bad < 0 && (!String(d.label || '').trim() || (d.type === 'select' && !(d.options || []).length))) bad = i; });
      if (bad >= 0) {
        var row = rows.querySelector('[data-i="' + bad + '"]'), el = row && (String(items[bad].label || '').trim() ? row.querySelector('.opts') : row.querySelector('.lab'));
        if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); }
        return App.toast('לכל שדה צריך שם, ולשדה בחירה צריך לפחות אפשרות אחת.', 'bad');
      }
      var clean = items.map(function (d) {
        var o = { key: d.key, label: String(d.label).trim(), type: d.type || 'text', required: !!d.required };
        if (d.help) o.help = d.help;
        if (o.type === 'select') o.options = d.options;
        if (o.type === 'number') { if (d.min != null) o.min = d.min; if (d.max != null) o.max = d.max; }
        if ((o.type === 'text' || o.type === 'textarea') && d.max != null) o.max = d.max;
        return o;
      });
      return A.rpc('admin_set_setting', { p_key: key, p_value: clean }).then(function () { was = JSON.stringify(items); look(); App.toast('הטופס נשמר.', 'ok'); drop(/^settings$/); return A.me(true).then(function (m) { if (m) S.me = m; }); });
    });
    k = keeper(save, add); k.row.style.marginTop = '12px'; look();
    var node = panel(title, [rows, k.row], lead);
    ['input', 'change', 'click'].forEach(function (t) { node.addEventListener(t, look); });      /* after the field itself wrote what was typed, added or taken away */
    return node;
  }
  /* what was typed in the settings of a cohort and not saved yet: it is still there after a look at another tab */
  var TYPED = {};
  /* the row of a button that saves what stands above it: the strong button only while something there waits, and then the row says so */
  function keeper(save, other) {
    var line = h('span', { role: 'status' }), was = null;
    return { row: h('div', { class: 'f-actions' }, [other, save, line]), look: function (waits) {
      if (waits === was) return;
      was = waits; save.classList.toggle('ghost', !waits); App.clear(line);
      if (waits) line.appendChild(chip('השינויים עוד לא נשמרו', 'warn'));
    } };
  }
  VIEWS.settings = function () {
    return load.settings().then(function (ST) {
      var c = C(), a = c.attendance, box = h('div'), OWN = /^(name|starts_on|ends_on|accepting)$/;
      /* the cohort and its attendance are one record: either button saves whatever was changed in both */
      var name = inp('text', c.name, { maxlength: 80 }), from = inp('date', c.starts_on), to = inp('date', c.ends_on);
      var acc = check('המחזור פתוח לבקשות הצטרפות', 'כשזה כבוי, המחזור לא מופיע בטופס הבקשה שבעמוד החשבון.', c.accepting);
      var on = check('חניכים מסמנים נוכחות בעצמם', 'בימי הקורס ובשעות שכאן למטה מופיע אצלם הכפתור "אני כאן".', a.on);
      var days = h('div', { class: 'dayboxes', role: 'group', 'aria-label': 'ימי הקורס' }, App.WDS.map(function (d, i) { return h('label', { title: 'יום ' + App.WD[i] }, [h('input', { type: 'checkbox', value: i, checked: (a.days || []).indexOf(i) >= 0, 'aria-label': 'יום ' + App.WD[i] }), d]); }));
      var t1 = inp('time', a.from), t2 = inp('time', a.until), t3 = inp('time', a.late_until || ''), ticks = [].slice.call(days.querySelectorAll('input'));
      function read() {
        return { name: name.value.trim(), starts_on: from.value, ends_on: to.value, accepting: acc.input.checked, attendance_on: on.input.checked,
          days: ticks.filter(function (x) { return x.checked; }).map(function (x) { return +x.value; }), from: t1.value, until: t2.value, late_until: t3.value };
      }
      function put(v) {
        name.value = v.name; from.value = v.starts_on; to.value = v.ends_on; acc.input.checked = v.accepting; on.input.checked = v.attendance_on;
        ticks.forEach(function (x) { x.checked = v.days.indexOf(+x.value) >= 0; }); t1.value = v.from; t2.value = v.until; t3.value = v.late_until;
      }
      var kept = read(), k1 = keeper(btn('לשמור', 'btn', save)), k2 = keeper(btn('לשמור', 'btn', save));
      if (TYPED[c.id]) put(TYPED[c.id]);
      function changed() { var v = read(); return Object.keys(v).filter(function (k) { return JSON.stringify(v[k]) !== JSON.stringify(kept[k]); }); }
      function look() {
        var ch = changed(), own = ch.filter(function (k) { return OWN.test(k); }).length;
        k1.look(own > 0); k2.look(ch.length > own); TYPED[c.id] = ch.length ? read() : null;
      }
      function save() {
        var v = read(), p = {}, ch = changed();
        if (v.name.length < 2) { name.setAttribute('aria-invalid', 'true'); return name.focus(); }
        if (!v.from || !v.until) return App.toast('צריך שעת פתיחה ושעת סגירה.', 'bad');
        if (!ch.length) return App.toast('הכול כבר שמור.');
        ch.forEach(function (k) { p[k] = v[k]; });
        return A.rpc('admin_save_cohort', { p_id: c.id, p: p }).then(refreshHome).then(function () { kept = v; name.removeAttribute('aria-invalid'); look(); App.toast('ההגדרות נשמרו.', 'ok'); });
      }
      box.appendChild(panel('המחזור', [h('div', { class: 'f' }, [fr('שם המחזור', name), h('div', { class: 'f-two' }, [fr('תאריך התחלה', from), fr('תאריך סיום', to)]), acc.node, k1.row])]));
      box.appendChild(panel('נוכחות', [h('div', { class: 'f' }, [on.node, fr('ימי הקורס', days),
        h('div', { class: 'f-three' }, [fr('הסימון נפתח בשעה', t1), fr('נחשב בזמן עד', t2), fr('נחשב איחור עד', t3)]),
        h('p', { class: 'f-help' }, 'אחר כך רק הסגל יכול לסמן. אם משאירים את שעת האיחור ריקה, הסימון נסגר בשעה שלפניה.'), k2.row])], 'השעות לפי שעון ישראל.'));
      box.addEventListener('input', look); box.addEventListener('change', look); look();
      box.appendChild(areaPanel(c));

      /* registration */
      var mode = h('select', { class: 'in' }, [['open', 'פתוחה: כל מי שנרשם'], ['approval', 'באישור: נרשמים, ומנהל/ת מאשר/ת כל אחד'], ['invite', 'בהזמנה בלבד: רק כתובות שהוזמנו מראש']].map(function (o) { return h('option', { value: o[0], selected: ST.registration_mode === o[0] }, o[1]); }));
      mode.addEventListener('change', function () { App.run(mode, function () { return A.rpc('admin_set_setting', { p_key: 'registration_mode', p_value: mode.value }).then(function () { drop(/^settings$/); App.toast('מצב ההרשמה עודכן.', 'ok'); }); }); });
      box.appendChild(panel('הרשמה לקמפוס', [fr('מי יכול להירשם', mode, 'הרשמה לקמפוס לא נותנת גישה לקורס הפרונטלי. לשם צריך בקשה שהסגל מאשר.')]));
      box.appendChild(formEditor('form:profile', 'הפרטים שלי: שדות נוספים', 'נכנסים לקמפוס בלי טופס. השדות שכאן מופיעים רק בעריכת הפרטים, אחרי שם וטלפון, ולא מוסיפים להם שדות של שיוך (גוף, יחידה, תפקיד). שינוי חל על מי שמעדכן פרטים מעכשיו.', ST['form:profile']));
      box.appendChild(formEditor('form:enroll', 'טופס הבקשה לקורס', 'מה שחניך/ה ממלא/ת כשמבקשים להצטרף, מעבר לבחירת התפקיד. הבקשה לא שואלת היום שום שדה, ולא מוסיפים לה שדות של שיוך (יחידה, דרגה). הסרת שדה לא מוחקת תשובות שכבר ניתנו, והן מפסיקות להופיע במסכים.', ST['form:enroll']));
      box.appendChild(newCohortPanel());
      return box;
    });
  };

  /* ================= משתמשים (מנהלים) ================= */
  var U_STATUS = { pending: ['ממתין/ה לאישור', 'gold'], active: ['פעיל/ה', 'ok'], blocked: ['חסום/ה', 'bad'] };
  VIEWS.users = function () {
    return load.users().then(function (U) {
      var list = h('div', { class: 'rows' }), count = h('p', { class: 'muted small', style: 'margin:0 0 8px' });
      var q = h('input', { class: 'in grow', type: 'search', placeholder: 'חיפוש לפי שם, מייל או טלפון', 'aria-label': 'חיפוש משתמש', value: S.uq });
      var top = 30;      /* the whole campus is here: hundreds of rows, drawn a portion at a time */
      function set(u, args, done) { return A.rpc('admin_set_user', Object.assign({ p_user: u.id }, args)).then(function () { App.toast(done, 'ok'); return again(/^users$/, true); }); }
      function paint() {
        var needle = S.uq.trim().toLowerCase();
        var rows = U.filter(function (u) { return !needle || [u.name, u.email, u.phone].some(function (x) { return String(x || '').toLowerCase().indexOf(needle) >= 0; }); })
          .sort(function (a, b) { return (b.status === 'pending' && !!b.registered_at) - (a.status === 'pending' && !!a.registered_at); });
        App.clear(list);
        rows.slice(0, top).forEach(function (u) {
          var me = u.id === S.home.me, st = U_STATUS[u.status] || [u.status, ''];
          /* only what the registration form asks for today: an answer to a field that was taken off the form is not shown */
          var org = ((S.me.forms || {}).profile || []).map(function (f) { return (u.org || {})[f.key]; }).filter(Boolean).join(', ');
          list.appendChild(h('div', { class: 'u-row' }, [
            h('div', { class: 'u-head' }, [h('div', { class: 'row-t' }, [h('b', {}, (u.name || 'ללא שם') + (me ? ' (אני)' : '')), facts([A.mail(u.email), u.phone, org])]),
              h('div', { class: 'tc-chips' }, [u.registered_at ? chip(st[0], st[1]) : chip('עוד לא נרשם/ה'), u.role === 'admin' ? chip('מנהל/ת', 'gold') : null]
                .concat((u.staff || []).map(function (s) { return chip(App.STAFF[s.role], 'info'); }))
                .concat((u.courses || []).map(function (c) { return chip((App.ENR[c.status] || [c.status])[0] === 'אושרה' ? 'חניך/ה' : 'בקשה: ' + (App.ENR[c.status] || [c.status])[0]); })))]),
            me ? null : h('div', { class: 'u-acts' }, [
              u.status === 'pending' ? link('לאשר', function () { return set(u, { p_status: 'active' }, 'המשתמש/ת אושר/ה.'); }) : null,
              u.status === 'blocked' ? link('לבטל חסימה', function () { return set(u, { p_status: 'active' }, 'החסימה בוטלה.'); }) : null,
              u.status !== 'blocked' ? link('לחסום', function () {
                return App.ask({ title: 'לחסום את ' + (u.name || A.mail(u.email)) + '?', text: 'חשבון חסום לא רואה שום דבר באתר שדורש כניסה. אפשר לבטל את החסימה בכל רגע.', ok: 'לחסום' }).then(function (yes) { if (yes) return set(u, { p_status: 'blocked' }, 'החשבון נחסם.'); });
              }, 'bad') : null,
              u.role === 'admin' ? link('להסיר הרשאת ניהול', function () {
                return App.ask({ title: 'להסיר הרשאת ניהול?', text: (u.name || A.mail(u.email)) + ' לא יוכל/תוכל יותר לנהל סגל, הגדרות ומשתמשים.', ok: 'להסיר' }).then(function (yes) { if (yes) return set(u, { p_role: 'student' }, 'הרשאת הניהול הוסרה.'); });
              }) : (u.status === 'active' ? link('לתת הרשאה מלאה', function () {
                return App.ask({ title: 'לתת הרשאה מלאה?', text: 'מנהל/ת רואה ומשנה הכול: כל החניכים, הסגל, ההגדרות והמשתמשים.', ok: 'לתת הרשאה מלאה' }).then(function (yes) { if (yes) return set(u, { p_role: 'admin' }, 'ההרשאה ניתנה.'); });
              }) : null)])]));
        });
        if (!rows.length) list.appendChild(h('div', { class: 'empty' }, 'אין משתמשים שמתאימים לחיפוש.'));
        if (rows.length > top) list.appendChild(h('div', { class: 'f-actions' }, [h('button', { class: 'btn ghost sm', type: 'button', onclick: function () {
          var from = top; top += 30; paint();
          var next = list.children[from], b = next && next.querySelector('button'); if (b) b.focus({ preventScroll: true });
        } }, 'להציג עוד (' + (rows.length - top) + ')')]));
        count.textContent = rows.length + ' מתוך ' + U.length + ' משתמשים';
      }
      q.addEventListener('input', function () { S.uq = q.value; top = 30; paint(); });
      paint();
      return h('div', {}, [h('div', { class: 'tools' }, [q]), count, list]);
    });
  };

  /* the new screens: the system draws itself into their element, from a fresh look at the account each time it opens */
  function mount(el) { root = el; S.seq++; boot(); }
  if (CFG) window.StaffSystem = { mount: mount };
  else { root = document.getElementById('app'); boot(); }
})();
