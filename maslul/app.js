/* "המסלול": the new experience of the campus, the home of the DIGITAL courses (TEMPORARY behind the old / new switch,
   engine/ui.js, until the whole site moves to it at once).
   Screens, as in the approved mockups (maslul-design), with the way of learning from the research:
     #/                       the campus home: hello, the daily practice when it waits, one "continue", my courses
     #/course/apollo          the course home: the parts, the path of chapters, the lessons of a chapter
     #/lesson/<chapter>/<L>   a lesson: an opening question, then one idea per step (text, simulation, a check),
                              what to take from it, and a short check of the lesson
     #/exam/<chapter>         the practice exam of a chapter ("מבחן תרגול", from 70)
     #/practice               the daily practice of the CAMPUS: one practice for all the digital courses, with the streak
     #/in-person              the in-person courses, kept apart: each has its own system (schedule, attendance, practice)
   The in-person system of Apollo is "a campus of one course" in the same screens, under #/sys:
     #/sys                    its home: what is on now (the course calendar), today's attendance, the course's own daily
                              practice, one "continue", and the rest of the system
     #/sys/course, #/sys/lesson/<chapter>/<L>, #/sys/exam/<chapter>   the same screens, on the record of the in-person
                              system (the keys its chapter pages keep), so its commanders see the progress
   Content: data/<course>.json and data/<course>-cards.json (tools/build_maslul.py), and the campus pack of a chapter
   (hub/packs/<course>/<chapter>.json) when a lesson opens.
   Progress: the same record the current campus keeps (localStorage etz7-state:solo, hub/app.js store: topics, cards with
   the same spaced-repetition schedule, evidence, days), so the two designs see the same progress.
   [core] the campus screens are the method of every digital course; nothing there belongs to one course but its data.
   [Apollo adaptation] #/sys: the in-person system of Apollo (its record, calendar, attendance and links). */
(function () {
  'use strict';
  var R = document.documentElement, APP = document.getElementById('app');
  var STATE_KEY = 'etz7-state:solo', DAY = 864e5, REVIEW_CAP = 20;
  var C = null;                                   /* the course outline */
  var CARDS = null;                               /* id -> review question, for the daily practice */
  var PACKS = {};                                 /* chapter id -> pack (promise), loaded when a lesson opens */
  var VIEW = { part: null, chapter: null };       /* what the course screen shows, when the learner picks a part or a chapter */
  var LEAVE = null;                               /* what the open screen must undo when another one opens */
  var CLEAN = [];                                 /* what the open step must undo when the next step is drawn (listeners of its simulations) */
  function flush() { CLEAN.splice(0).forEach(function (f) { try { f(); } catch (e) {} }); }
  /* the two spaces of the same screens: the campus of the digital courses, and the system of the in-person course, with
     its own record, its own daily practice, the schedule and the attendance. Until their screens move here, the system's
     schedule, attendance, daily practice, personal area and Riki open its current pages. */
  var SYS_LINKS = { schedule: '../apollo-system/schedule/index.html', checkin: '../apollo-system/checkin/index.html', me: '../apollo/me/index.html',
    riki: '../apollo/riki/index.html', staff: '../apollo-system/staff/index.html', practice: '../apollo/practice/index.html' };
  var DIG = { sys: false, home: '#/', course: '#/course/', lesson: '#/lesson/', exam: '#/exam/', practice: '#/practice' };
  var SYS = { sys: true, home: '#/sys', course: '#/sys/course', lesson: '#/sys/lesson/', exam: '#/sys/exam/', practice: SYS_LINKS.practice };
  var SP = DIG;

  /* ---------- icons: 24px strokes, drawn for this design ---------- */
  var IC = {
    path: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    calendar: '<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    pin: '<path d="M12 21.5s7-6 7-11.5a7 7 0 1 0-14 0c0 5.5 7 11.5 7 11.5z"/><path d="m9.2 10.2 2 2 3.6-3.8"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M9.5 20.5v-6h5v6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    repeat: '<path d="M17 3.5 20.5 7 17 10.5"/><path d="M3.5 11V10a3 3 0 0 1 3-3h14M7 20.5 3.5 17 7 13.5"/><path d="M20.5 13v1a3 3 0 0 1-3 3h-14"/>',
    book: '<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    chev: '<path d="m14.5 6-6 6 6 6"/>',
    /* one picture per chapter, on its station of the path */
    ap01: '<circle cx="12" cy="12" r="3.2"/><ellipse cx="12" cy="12" rx="9.8" ry="4.3" transform="rotate(-28 12 12)"/>',
    ap02: '<ellipse cx="12" cy="12" rx="9.5" ry="6.2"/><circle cx="16.3" cy="12" r="1.7"/><path d="M16.3 12 5.5 8"/>',
    ap03: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 12c3-6.5 6.5-6.5 9.5 0s6.5 6.5 9.5 0"/>',
    ap04: '<circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="5.6"/><circle cx="12" cy="12" r="9.5" stroke-dasharray="2.6 2.6"/>',
    ap05: '<path d="M4 19c0-7 4.5-12 11-13"/><path d="m12.5 3 3 3-3 3"/><path d="M15 17.5h6M18 14.5v6"/>',
    ap06: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/><path d="M12 1.5v2M22.5 12h-2"/>',
    ap07: '<circle cx="6" cy="6" r="3"/><path d="M9.5 9.5 21 21M13 6.5l7 0M6.5 13v7M11 15l4 6M15 11l6 4"/>',
    ap08: '<circle cx="12" cy="12" r="3.5"/><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/>',
    ap09: '<path d="M2 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0"/><path d="M2 19h20M2 5h20" stroke-dasharray="1.5 3"/>',
    ap10: '<path d="M12 21V11"/><path d="M5 11a7 7 0 0 1 14 0z"/><path d="M8.5 4.5a8 8 0 0 1 7 0M6 2a11.5 11.5 0 0 1 12 0"/>',
    ap11: '<path d="M12 21.5s7-6 7-11.5a7 7 0 1 0-14 0c0 5.5 7 11.5 7 11.5z"/><circle cx="12" cy="10" r="2.6"/>',
    ap12: '<rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    ap13: '<path d="M4 20h16M8 20l2.5-6M16 20l-2.5-6"/><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0z"/><path d="M12 10.5 18.5 4M16 3.5h3v3"/>'
  };
  IC.x = '<path d="M6 6l12 12M18 6 6 18"/>';
  IC.bulb = '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>';
  IC.list = '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/>';
  IC.users = '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 20a6.5 6.5 0 0 0-3-5.5"/>';
  IC.arrow = '<path d="M19 12H5M11 6l-6 6 6 6"/>';
  IC.trophy = '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>';
  function ic(n, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || IC.star) + '</svg>';
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ls(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function minText(m) { m = Math.max(1, Math.round(m)); return m === 1 ? 'דקה' : m + ' דקות'; }
  function plain(h) { var d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  var LOGOS = '<span class="logos"><img src="../assets/img/space-directorate.png" alt="מנהלת החלל"><img src="../assets/img/iaf.png" alt="חיל האוויר"><img class="only-d" src="../assets/img/unit-9900.png" alt="יחידה 9900"></span>';
  var LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו'];

  /* ---------- who: the account note of the campus (campus-auth.js), never a permission ---------- */
  function hint() { var A = window.CampusAuth; try { return (A && A.hint && A.hint()) || null; } catch (e) { return null; } }
  function member() { var h = hint(); return !!(h && (h.c || h.t || h.s || h.a)); }   /* in the in-person course (trainee, staff, lecturer) or an admin */
  function hello() {
    var h = new Date().getHours(), w = h >= 5 && h < 12 ? 'בוקר טוב' : h >= 12 && h < 17 ? 'צהריים טובים' : h >= 17 && h < 22 ? 'ערב טוב' : 'לילה טוב';
    var n = (hint() || {}).n;
    return n ? w + ', ' + n : w;
  }
  function avatar() {
    var n = (hint() || {}).n || '';
    return '<a class="av" href="../account/index.html" aria-label="' + esc(n ? 'החשבון של ' + n : 'החשבון שלי') + '">' + (n ? esc(n.trim().charAt(0)) : ic('user')) + '</a>';
  }

  /* ---------- the record: the same one as the current campus (hub/app.js store) ---------- */
  function dayKey(d) { var x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  function blank() { return { v: 1, started: dayKey(Date.now()), course: null, cur: {}, topic: null, topics: {}, cards: {}, evidence: [], days: {}, sims: [], prefs: {} }; }
  function state() { return SP.sys ? sysState() : digState(); }
  function change(fn) { return SP.sys ? sysChange(fn) : digChange(fn); }
  function digState() {
    var s = ls(STATE_KEY);
    if (!s || !s.v) return blank();
    ['topics', 'cards', 'days', 'cur', 'prefs'].forEach(function (k) { if (!s[k] || typeof s[k] !== 'object') s[k] = {}; });
    if (!Array.isArray(s.evidence)) s.evidence = [];
    return s;
  }
  function digChange(fn) {                       /* read fresh, change, write: another tab may have written meanwhile */
    var s = digState(); fn(s); s.saved = new Date().toISOString();
    try { localStorage.setItem(STATE_KEY, JSON.stringify(s)); } catch (e) {}
    return s;
  }
  function topicOf(s, id) { return s.topics[id] || (s.topics[id] = { lessons: {}, lab: { tasks: [] }, sims: {}, test: null, proven: null }); }
  function addMinutes(s, min) { if (min > 0) { var d = dayKey(Date.now()); s.days[d] = Math.round(((s.days[d] || 0) + min) * 10) / 10; } }
  function addEvidence(s, e) { s.evidence.unshift(Object.assign({ t: new Date().toISOString() }, e)); if (s.evidence.length > 240) s.evidence.length = 240; }

  /* ---------- the record of the in-person system: the keys its chapter pages keep ----------
     campus:<chapter>:read (the share read of each sub-topic), :done (topics whose quiz was passed), :quiz:<topic>, :exam,
     :hist, :pos, and campus:course:apollo:time|last|act|srs. They are read into the shape of the campus record and written
     back, so the commanders' screens (the summary of campus-sync.js), the personal area and the chapter pages see the same
     progress, in both designs. A lesson is a topic t<k>, a step of it is a sub-topic t<k>-s<m>, its quiz is the topic's quiz.
     What only this design needs (the step to resume, the attempts, the last raw result) is in campus:course:apollo:maslul.
     [Apollo adaptation] the keys and the ids of the in-person system of Apollo. */
  var SK = 'campus:course:apollo:';
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function sysId(cid) { return 'apollo-' + cid.slice(2); }                   /* ap01 -> apollo-01 */
  function sysDay() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / DAY) + (+ls(SK + 'dayOffset') || 0); }
  function numKey(n) { return dayKey(n * DAY + 12 * 36e5); }               /* a day number of the chapter pages -> YYYY-MM-DD */
  function sysState() {
    var s = blank(), mm = ls(SK + 'maslul') || {}, last = ls(SK + 'last'), time = ls(SK + 'time') || {};
    s.sys = true;
    C.chapters.forEach(function (ch) {
      var k = 'campus:' + sysId(ch.id) + ':', read = ls(k + 'read') || {}, done = ls(k + 'done') || {}, ex = ls(k + 'exam'), t = topicOf(s, ch.id);
      ch.lessons.forEach(function (L, i) {
        var tk = 't' + (i + 1), m = mm[ch.id + '/' + L.id] || {}, f = 0, q = ls(k + 'quiz:' + tk);
        for (var j = 1; j <= L.steps; j++) f += Math.max(0, Math.min(1, +read[tk + '-s' + j] || 0));
        var r = { parts: { pos: { maslul: L.steps ? f / L.steps : 0 } } };
        if (done[tk] || m.fin) r.done = true;
        if (m.st) r.mstep = m.st;
        if (m.tr) r.mtries = m.tr;
        if (typeof q === 'number') r.test = m.of ? { pass: !!done[tk], score: m.sc, of: m.of } : { pass: !!done[tk], pct: Math.round(q * 100) };
        t.lessons[L.id] = r;
      });
      if (ex) { var mx = mm[ch.id + '/x'] || {}; t.test = mx.of ? { pass: !!ex.passed, score: mx.sc, of: mx.of } : { pass: !!ex.passed, pct: Math.round((+ex.best || +ex.score || 0) * 100) }; }
    });
    if (last && /^apollo-\d\d$/.test(last.chapter || '')) s.topic = 'ap' + last.chapter.slice(7);
    Object.keys(time.days || {}).forEach(function (d) { var v = +time.days[d] || 0; if (v > 0) s.days[numKey(+d)] = Math.round(v / 6) / 10; });
    return s;
  }
  function sysChange(fn) {
    var s = sysState(), o = JSON.parse(JSON.stringify(s)), mm = ls(SK + 'maslul') || {}, d = sysDay(), now = Date.now(), pts = 0, hit = null;
    fn(s);
    function hist(k, key, e) { var h = ls(k + 'hist') || {}; h[key] = (h[key] || []).concat([e]).slice(-12); put(k + 'hist', h); }
    function pass(k, tk) { var dn = ls(k + 'done') || {}; if (!dn[tk]) { dn[tk] = 1; put(k + 'done', dn); } }
    C.chapters.forEach(function (ch) {
      var t = s.topics[ch.id], t0 = o.topics[ch.id] || {}, k = 'campus:' + sysId(ch.id) + ':';
      if (!t) return;
      ch.lessons.forEach(function (L, i) {
        var r = t.lessons[L.id] || {}, r0 = (t0.lessons || {})[L.id] || {}, tk = 't' + (i + 1), key = ch.id + '/' + L.id;
        if (JSON.stringify(r) === JSON.stringify(r0)) return;
        var m = mm[key] || (mm[key] = {});
        hit = { ch: ch, L: L, tk: tk, r: r };
        m.st = r.mstep || 0; m.tr = r.mtries || 0;
        if (r.done) m.fin = 1;
        /* what was read: the steps passed, or all of them once the lesson is done */
        var upto = r.done ? L.steps : Math.min(L.steps, (r.mstep || 0) - 1);
        if (upto > 0) {
          var read = ls(k + 'read') || {}, more = false;
          for (var j = 1; j <= upto; j++) if ((+read[tk + '-s' + j] || 0) < 1) { read[tk + '-s' + j] = 1; more = true; }
          if (more) put(k + 'read', read);
        }
        /* the check of the lesson is the quiz of the topic: its best result, its history, and the topic passed */
        if (r.test && r.test.of && JSON.stringify(r.test) !== JSON.stringify(r0.test)) {
          var sc = r.test.score / r.test.of;
          put(k + 'quiz:' + tk, Math.max(+ls(k + 'quiz:' + tk) || 0, sc)); hist(k, 'quiz:' + tk, { d: d, s: sc });
          m.sc = r.test.score; m.of = r.test.of; pts += 3;
          if (r.test.pass) pass(k, tk);
        } else if (r.done && !r0.done && !r.test) pass(k, tk);            /* a lesson with no check */
      });
      /* the practice exam of the chapter */
      if (t.test && t.test.of && JSON.stringify(t.test) !== JSON.stringify(t0.test)) {
        var x = t.test.score / t.test.of, prev = ls(k + 'exam') || {};
        put(k + 'exam', { score: x, day: d, best: Math.max(x, +prev.best || 0), passed: !!t.test.pass || !!prev.passed });
        hist(k, 'exam', { d: d, s: x, c: {} });
        mm[ch.id + '/x'] = { sc: t.test.score, of: t.test.of }; pts += 3;
      }
    });
    /* study time, counted the way the chapter pages count it (seconds per day, and per chapter) */
    var today = dayKey(now), dm = (s.days[today] || 0) - (o.days[today] || 0);
    if (dm > 0) {
      var tm = ls(SK + 'time') || {}, sec = Math.round(dm * 60), b = s.topic ? sysId(s.topic) : 'maslul';
      tm.days = tm.days || {}; tm.by = tm.by || {};
      tm.days[d] = (+tm.days[d] || 0) + sec; tm.by[b] = (+tm.by[b] || 0) + sec; put(SK + 'time', tm);
    }
    /* where the learner is: the chapter (the system's home and the commanders read it), and the place in it */
    if (s.topic && (s.topic !== o.topic || hit)) put(SK + 'last', { chapter: sysId(s.topic), t: now });
    if (hit) put('campus:' + sysId(hit.ch.id) + ':pos', { anchor: hit.tk + '-s' + Math.max(1, Math.min(hit.L.steps, hit.r.mstep || 1)), title: hit.L.n, t: now });
    if (pts) { var a = ls(SK + 'act') || { days: {}, xp: 0 }; a.days = a.days || {}; a.days[d] = (+a.days[d] || 0) + pts; put(SK + 'act', a); }
    put(SK + 'maslul', mm);
    return sysState();
  }

  /* ---------- progress ---------- */
  function chapter(id) { return C.chapters.filter(function (c) { return c.id === id; })[0] || null; }
  function lessonRec(s, cid, lid) { var t = s.topics[cid]; return (t && t.lessons && t.lessons[lid]) || {}; }
  function lessonF(r) {                         /* how far into a lesson: 1 when done, else the furthest way of learning */
    if (r.done) return 1;
    var p = (r.parts && r.parts.pos) || {}, f = 0;
    Object.keys(p).forEach(function (k) { f = Math.max(f, +p[k] || 0); });
    return Math.min(0.95, f);
  }
  function passedCh(s, ch) { var t = s.topics[ch.id] || {}; return !!((t.test && t.test.pass) || t.proven || (t.nova && t.nova.pass)); }
  function progress(s, ch) {
    var done = 0, next = null;
    ch.lessons.forEach(function (L) { if (lessonRec(s, ch.id, L.id).done) done++; else if (!next) next = L; });
    var passed = passedCh(s, ch);
    return { done: done, of: ch.lessons.length, next: next, passed: passed, proven: passed, started: done > 0 || (!!next && lessonF(lessonRec(s, ch.id, next.id)) > 0) };
  }
  function current(s) {                          /* the chapter to continue: the one the learner is in, else the first not passed */
    var want = s.topic && chapter(s.topic);
    if (want && !progress(s, want).proven) return want;
    return C.chapters.filter(function (c) { return !progress(s, c).proven; })[0] || C.chapters[C.chapters.length - 1];
  }
  function nowStep(s) {
    var ch = current(s), pr = progress(s, ch), L = pr.next;
    if (!L) return { ch: ch, L: null, f: 1, left: 0, i: pr.of, test: !pr.passed };
    var f = lessonF(lessonRec(s, ch.id, L.id));
    return { ch: ch, L: L, f: f, left: Math.max(1, Math.round(L.min * (1 - f))), i: ch.lessons.indexOf(L) + 1, test: false };
  }
  function partOf(id) { for (var i = 0; i < C.parts.length; i++) if (C.parts[i].ids.indexOf(id) >= 0) return i; return 0; }
  function courseDone(s) { return C.chapters.filter(function (c) { return progress(s, c).proven; }).length; }
  function lessonHref(ch, L) { return SP.lesson + ch.id + '/' + L.id; }
  function anyStarted(s) { return C.chapters.some(function (c) { var p = progress(s, c); return p.done || p.started; }); }

  /* learning days: the same rule as the campus (a day with a minute of learning, or any evidence) */
  function learnDays(s) {
    var set = {};
    Object.keys(s.days || {}).forEach(function (k) { if (s.days[k] >= 1) set[k] = 1; });
    (s.evidence || []).forEach(function (e) { if (e && e.t) set[dayKey(e.t)] = 1; });
    return set;
  }
  function streak(s) {
    if (s.sys) return sysStreak();
    var days = learnDays(s), n = 0, d = new Date();
    if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  /* the streak of the in-person system: a day counts after the day's full practice session; Friday and Saturday never
     break it; a missed weekday uses a freeze (one to start, one more per 7 counted days, at most 2). As campus/review.js. */
  function rest(d) { return ((d + 4) % 7 + 7) % 7 >= 5; }
  function sysStreak() {
    var days = (ls(SK + 'srs') || {}).days || {}, t = sysDay(), keys = Object.keys(days).map(Number).sort(function (a, b) { return a - b; });
    if (!keys.length) return 0;
    var run = 0, earned = 0, fr = 1;
    for (var d = keys[0]; d < t; d++) {
      if (days[d]) { run++; earned++; if (earned % 7 === 0) fr = Math.min(2, fr + 1); }
      else if (!rest(d)) { if (fr > 0) fr--; else run = 0; }
    }
    return days[t] ? run + 1 : run;
  }
  function daysWord(n) { return n === 1 ? 'יום אחד' : n + ' ימים'; }
  function streakPill(s, short) {
    var n = streak(s);
    return '<span class="streak" title="' + (s.sys ? 'ימים ברצף של תרגול' : 'ימים ברצף של לימוד') + '">' + ic('flame') + n + (short ? '' : '<span class="streak-w">' + (n === 1 ? ' יום ברצף' : ' ימים ברצף') + '</span>') + '</span>';
  }
  function week(s) {
    var days = s.sys ? null : learnDays(s), sd = s.sys ? (ls(SK + 'srs') || {}).days || {} : null, t = sysDay(), d = new Date(), out = '', said = [];
    var start = new Date(d); start.setDate(d.getDate() - d.getDay());
    for (var i = 0; i < 7; i++) {
      var x = new Date(start); x.setDate(start.getDate() + i);
      var k = dayKey(x), isT = k === dayKey(d), got = s.sys ? !!sd[t - d.getDay() + i] : !!days[k], fut = x > d && !isT;
      out += '<i class="' + (got ? 'd' : isT ? 't' : fut ? 'f' : '') + '">' + ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'][i] + '</i>';
      if (got) said.push(['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'][i]);
    }
    var today = s.sys ? !!sd[t] : !!days[dayKey(d)], what = s.sys ? 'תרגלת' : 'למדת';
    return { html: out, today: today, say: said.length ? 'השבוע ' + what + ' בימים ' + said.join(', ') : s.sys ? 'השבוע עוד לא נספרו ימי תרגול' : 'השבוע עוד לא נספרו ימי לימוד' };
  }

  /* ---------- the spaced-repetition schedule of the campus (hub/app.js srs.js, FSRS, the same numbers) ---------- */
  var W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 1e-3, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
  var DECAY = -W[20], FACTOR = Math.pow(0.9, 1 / DECAY) - 1;
  function clampS(x) { return Math.min(Math.max(x, 1e-3), 36500); }
  function clampD(d) { return Math.min(Math.max(d, 1), 10); }
  function retr(t, S) { return Math.pow(1 + FACTOR * Math.max(t, 0) / S, DECAY); }
  function interval(S) { return Math.min(Math.max(Math.round(S / FACTOR * (Math.pow(0.9, 1 / DECAY) - 1)), 1), 36500); }
  function d0(g) { return W[4] - Math.exp(W[5] * (g - 1)) + 1; }
  function review(c, g, now) {
    var S, D;
    if (!c || c.S == null) { S = clampS(W[g - 1]); D = clampD(d0(g)); }
    else {
      var t = Math.floor((now - c.last) / DAY), Rr = retr(t, c.S);
      if (t < 1) { var inc = Math.exp(W[17] * (g - 3 + W[18])) * Math.pow(c.S, -W[19]); if (g >= 3) inc = Math.max(inc, 1); S = clampS(c.S * inc); }
      else if (g === 1) S = clampS(Math.min(W[11] * Math.pow(c.D, -W[12]) * (Math.pow(c.S + 1, W[13]) - 1) * Math.exp((1 - Rr) * W[14]), c.S / Math.exp(W[17] * W[18])));
      else S = clampS(c.S * (1 + Math.exp(W[8]) * (11 - c.D) * Math.pow(c.S, -W[9]) * (Math.exp((1 - Rr) * W[10]) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1)));
      D = clampD(W[7] * d0(4) + (1 - W[7]) * (c.D + -W[6] * (g - 3) * (10 - c.D) / 9));
    }
    return { S: S, D: D, last: now, due: now + interval(S) * DAY, reps: ((c && c.reps) || 0) + 1, lapses: ((c && c.lapses) || 0) + (g === 1 ? 1 : 0), g: g };
  }
  function rateCard(card, g, correct) {
    change(function (s) {
      var prev = s.cards[card.id], day = dayKey(Date.now()), next = review(prev, g, Date.now());
      next.topic = card.ch;
      next.okDays = !correct ? 0 : prev && prev.okDay === day ? prev.okDays || 1 : ((prev && prev.okDays) || 0) + 1;
      next.okDay = correct ? day : prev && prev.okDay;
      s.cards[card.id] = next;
      if (correct) addEvidence(s, { topic: card.ch, kind: 'retrieval', text: 'שלף: ' + card.q, ok: true });
      addMinutes(s, 0.4);
    });
  }
  /* what the daily practice of today looks like: new (nothing learnt yet), due (questions wait), done, or free (nothing due) */
  function practice(s) {
    if (s.sys) return sysPractice();
    var mine = {}; C.chapters.forEach(function (c) { mine[c.id] = 1; });
    var ids = Object.keys(s.cards || {}).filter(function (id) { var c = s.cards[id]; return c && mine[c.topic]; }), now = Date.now(), today = dayKey(now);
    if (!ids.length) return { k: 'new', n: 0 };
    var due = ids.filter(function (id) { return s.cards[id].due <= now; });
    var doneToday = ids.some(function (id) { var c = s.cards[id]; return c.last && dayKey(c.last) === today; });
    if (due.length) return { k: 'due', n: Math.min(due.length, REVIEW_CAP), all: due.length, min: Math.max(1, Math.round(Math.min(due.length, REVIEW_CAP) * 0.5)) };
    return { k: doneToday ? 'done' : 'free', n: 0 };
  }
  /* the daily practice of the in-person system (its own session, campus/review.js): open once a topic's quiz is passed;
     today's session waits until it is done (about twelve short questions, about five minutes) */
  function sysPractice() {
    var r = ls(SK + 'srs') || {}, atoms = r.atoms || {}, t = sysDay();
    var open = Object.keys(atoms).length > 0 || C.chapters.some(function (ch) { return Object.keys(ls('campus:' + sysId(ch.id) + ':done') || {}).length > 0; });
    if (!open) return { k: 'new', n: 0 };
    if ((r.days || {})[t]) return { k: 'done', n: 0 };
    return { k: 'due', n: 0, min: 5 };
  }
  function seedCards(pack, L) {                  /* the review questions of a finished lesson join the practice from tomorrow */
    var ids = (pack.cards || []).filter(function (c) { return L.sections.indexOf(c.sec) >= 0 && !c.need; }).map(function (c) { return c.id; });
    change(function (s) { var now = Date.now(); ids.forEach(function (id) { if (!s.cards[id]) s.cards[id] = { due: now + DAY, topic: pack.id, seeded: now }; }); });
  }

  /* ---------- the theme: one choice for the whole site (campus:theme) ---------- */
  function setTheme(t) {
    R.setAttribute('data-theme', t);
    try { localStorage.setItem('campus:theme', t); } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', t === 'light' ? '#F3F6FD' : '#0A0F26');
    [].forEach.call(document.querySelectorAll('[data-theme-set]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === t)); });
    var tb = document.getElementById('themeBtn'); if (tb) tb.innerHTML = ic(t === 'light' ? 'moon' : 'sun');
  }
  function themeBtn() { return '<button class="iconbtn only-d" type="button" id="themeBtn" data-theme-flip aria-label="מעבר בין בהיר לכהה">' + ic(R.getAttribute('data-theme') === 'light' ? 'moon' : 'sun') + '</button>'; }
  function themeSeg() {
    return '<div class="seg" role="group" aria-label="מצב תצוגה"><button type="button" data-theme-set="light" aria-pressed="' + (R.getAttribute('data-theme') === 'light') + '">' + ic('sun') + 'בהיר</button><button type="button" data-theme-set="dark" aria-pressed="' + (R.getAttribute('data-theme') !== 'light') + '">' + ic('moon') + 'כהה</button></div>';
  }

  /* ---------- pictures ---------- */
  function heroArt() {
    return '<svg class="hero-art" viewBox="0 0 460 200" preserveAspectRatio="xMinYMid slice" aria-hidden="true">' +
      '<g fill="#FFFFFF"><circle cx="300" cy="30" r="1.2" opacity=".7"/><circle cx="380" cy="120" r="1" opacity=".5"/><circle cx="250" cy="170" r="1.3" opacity=".6"/><circle cx="420" cy="60" r="1" opacity=".6"/><circle cx="330" cy="90" r="1" opacity=".4"/></g>' +
      '<circle cx="120" cy="150" r="150" fill="none" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="2"/>' +
      '<circle cx="120" cy="150" r="96" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="3 7"/>' +
      '<circle cx="120" cy="150" r="44" fill="#5E8BFF"/>' +
      '<path d="M92 128c8-8 22-10 30-4 6 5 2 13-6 15-9 2-12 10-20 8-7-2-9-13-4-19zM128 158c7-3 15 0 17 7 2 8-6 14-13 12-7-3-10-15-4-19z" fill="#9DF0C8" fill-opacity=".85"/>' +
      '<circle cx="120" cy="150" r="44" fill="none" stroke="#CFE0FF" stroke-opacity=".7" stroke-width="3"/>' +
      '<path d="M146.5 114.6 226 44" stroke="#FFD978" stroke-width="2" stroke-dasharray="5 6" stroke-linecap="round"/><circle cx="146.5" cy="114.6" r="5" fill="#FFD978"/>' +
      '<g transform="translate(226 44) rotate(-42)"><rect x="-26" y="-6" width="18" height="12" rx="2" fill="#8FB4FF" stroke="#FFFFFF" stroke-width="1.5"/><rect x="8" y="-6" width="18" height="12" rx="2" fill="#8FB4FF" stroke="#FFFFFF" stroke-width="1.5"/><rect x="-8" y="-9" width="16" height="18" rx="4" fill="#FFB81C" stroke="#FFFFFF" stroke-width="2"/></g></svg>';
  }
  var ART = {
    digital: '<svg class="cc-art" viewBox="0 0 280 128" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="280" height="128" fill="#16307F"/><g fill="#FFFFFF" opacity=".6"><circle cx="30" cy="20" r="1.1"/><circle cx="90" cy="40" r="1"/><circle cx="250" cy="24" r="1.2"/><circle cx="200" cy="12" r="1"/></g><circle cx="140" cy="190" r="110" fill="#3F78F5"/><path d="M70 120c18-16 44-18 60-8 12 8 4 20-10 22-20 4-30 14-48 8-10-4-12-14-2-22zM170 112c12-6 28-2 34 8 4 10-8 18-20 16-12-2-22-16-14-24z" fill="#8EEBC0" opacity=".9"/><circle cx="140" cy="190" r="110" fill="none" stroke="#BFD4FF" stroke-width="3" opacity=".7"/><ellipse cx="140" cy="84" rx="124" ry="34" fill="none" stroke="#FFD978" stroke-width="2" stroke-dasharray="4 6" transform="rotate(-10 140 84)"/><g transform="translate(218 44) rotate(-30)"><rect x="-22" y="-5" width="14" height="10" rx="1.5" fill="#8FB4FF" stroke="#FFFFFF" stroke-width="1.3"/><rect x="8" y="-5" width="14" height="10" rx="1.5" fill="#8FB4FF" stroke="#FFFFFF" stroke-width="1.3"/><rect x="-7" y="-8" width="14" height="16" rx="3.5" fill="#FFB81C" stroke="#FFFFFF" stroke-width="1.8"/></g></svg>',
    system: '<svg class="cc-art" viewBox="0 0 280 128" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="280" height="128" fill="#0B4F58"/><g fill="#FFFFFF" opacity=".55"><circle cx="24" cy="18" r="1.1"/><circle cx="260" cy="30" r="1"/><circle cx="40" cy="110" r="1.2"/></g><circle cx="140" cy="64" r="16" fill="#5E8BFF"/><circle cx="140" cy="64" r="16" fill="none" stroke="#BFD4FF" stroke-width="2"/><ellipse cx="140" cy="64" rx="44" ry="20" fill="none" stroke="#7BE6D9" stroke-width="2"/><ellipse cx="140" cy="64" rx="84" ry="36" fill="none" stroke="#FFD978" stroke-width="2" stroke-dasharray="3 6"/><ellipse cx="140" cy="64" rx="126" ry="52" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity=".5"/><circle cx="184" cy="64" r="5" fill="#7BE6D9"/><circle cx="68" cy="45" r="5" fill="#FFD978"/><circle cx="246" cy="92" r="5" fill="#FFFFFF"/></svg>'
  };
  /* ---------- pieces shared by the screens ---------- */
  function tabbar(on, pr) {
    var t = SP.sys ? [['#/sys', 'home', 'הבית'], ['#/sys/course', 'path', 'המסלול'], [SYS_LINKS.schedule, 'calendar', 'לו״ז'], [SYS.practice, 'flame', 'תרגול'], [SYS_LINKS.me, 'user', 'אני']]
      : [['#/', 'home', 'הבית'], ['#/course/' + C.id, 'path', 'המסלול'], ['#/practice', 'flame', 'חזרה'], ['../account/index.html', 'user', 'אני']];
    return '<nav class="tabbar only-m" aria-label="ניווט ראשי" style="--tabs:' + t.length + '">' + t.map(function (x) {
      var me = x[0] === on, badge = x[1] === 'flame' && pr && pr.k === 'due'
        ? (SP.sys ? '<span class="badge dot" aria-label="התרגול של היום מחכה"></span>' : '<span class="badge" aria-label="' + esc(pr.n + ' שאלות מחכות') + '">' + pr.n + '</span>') : '';
      return '<a class="tab' + (me ? ' on' : '') + '" href="' + x[0] + '"' + (me ? ' aria-current="page"' : '') + '>' + ic(x[1]) + x[2] + badge + '</a>';
    }).join('') + '</nav>';
  }
  function cbar(on, s) {
    var pills = [['#/', 'הבית'], ['#/course/' + C.id, C.name], ['#/practice', 'חזרה יומית']];
    return '<header class="cbar"><a class="cbrand" href="#/">' + LOGOS + '<b>קמפוס חלל</b></a>' +
      '<nav class="pills only-d" aria-label="ניווט ראשי">' + pills.map(function (p) { return '<a class="pill' + (p[0] === on ? ' on' : '') + '" href="' + p[0] + '"' + (p[0] === on ? ' aria-current="page"' : '') + '>' + esc(p[1]) + '</a>'; }).join('') + '</nav>' +
      '<span class="grow"></span>' + streakPill(s) + themeBtn() + avatar() + '</header>';
  }
  /* the daily practice, where it waits: the first thing on the home screen (the hook of the streak) */
  function hook(s, pr, where) {
    var n = streak(s), wk = week(s);
    if (s.sys) {
      if (pr.k !== 'due') return '';
      var sl = n && !wk.today ? daysWord(n) + ' ברצף. המפגש של היום שומר עליו.' : n ? 'המפגש של היום מחכה: שאלות קצרות מהנושאים שעברת.' : 'מתחילים רצף: מפגש קצר של שאלות מהנושאים שעברת.';
      return '<section class="hook ' + where + '" aria-label="התרגול היומי של הקורס"><span class="hook-ic">' + ic('flame') + '<b class="num">' + n + '</b></span>' +
        '<div class="grow"><b>התרגול היומי של הקורס</b><p>' + esc(sl) + '</p></div><a class="btn sun" href="' + SYS.practice + '">לתרגול, כחמש דקות</a></section>';
    }
    if (pr.k === 'due' || (pr.k === 'free' && !wk.today)) {
      var lead = pr.k === 'due'
        ? (n && !wk.today ? daysWord(n) + ' ברצף. ' + pr.n + ' שאלות קצרות היום שומרות עליו.' : n ? pr.n + ' שאלות עומדות להישכח. כמה דקות, והן נשמרות.' : 'מתחילים רצף: ' + pr.n + ' שאלות קצרות מהשיעורים שלמדת.')
        : (n ? daysWord(n) + ' ברצף. היום אין שאלות שעומדות להישכח, וחמש שאלות מהשיעורים שומרות עליו.' : 'חמש שאלות מהשיעורים שלמדת מתחילות רצף חדש.');
      return '<section class="hook ' + where + '" aria-label="החזרה היומית"><span class="hook-ic">' + ic('flame') + '<b class="num">' + n + '</b></span>' +
        '<div class="grow"><b>החזרה היומית</b><p>' + esc(lead) + '</p></div>' +
        '<a class="btn sun" href="#/practice">' + (pr.k === 'due' ? 'לחזרה, ' + minText(pr.min) : 'לחמש שאלות') + '</a></section>';
    }
    return '';
  }
  function dropLeave() { flush(); if (LEAVE) { try { LEAVE(); } catch (e) {} LEAVE = null; } }

  /* ---------- the "continue" hero ---------- */
  function hero(s, where) {
    var n = nowStep(s), ch = n.ch, any = anyStarted(s);
    var head = where === 'campus' ? (any ? 'ממשיכים מכאן: ' : 'מתחילים כאן: ') + C.name + ', פרק ' + ch.num
      : (any ? 'ממשיכים מכאן: ' : 'מתחילים כאן: ') + 'פרק ' + ch.num + (n.L ? ', שיעור ' + n.i + ' מתוך ' + ch.lessons.length : '');
    if (!n.L) {
      var all = courseDone(s) === C.chapters.length;
      return '<section class="hero" aria-label="הצעד הבא">' + heroArt() + '<div class="hero-t"><small>' + esc('פרק ' + ch.num + ': ' + ch.short) + '</small><h2>' + (all ? 'סיימת את כל הפרקים' : 'מבחן התרגול של הפרק') + '</h2>' +
        '<p>' + (all ? (SP.sys ? 'התרגול היומי של הקורס שומר את החומר טרי.' : 'החזרה היומית שומרת את החומר טרי.') : 'כל השיעורים בפרק מאחורייך. מבחן התרגול סוגר אותו, ועוברים מ-70.') + '</p>' +
        '<a class="btn white" href="' + (all ? SP.practice : SP.exam + ch.id) + '">' + (all ? (SP.sys ? 'לתרגול היומי' : 'לחזרה היומית') : 'למבחן התרגול') + '</a></div></section>';
    }
    return '<section class="hero" aria-label="הצעד הבא">' + heroArt() + '<div class="hero-t"><small>' + esc(head) + '</small><h2>' + esc(n.L.n) + '</h2>' +
      (n.L.lead ? '<p>' + esc(n.L.lead) + '</p>' : '') +
      '<div class="pbar" role="img" aria-label="' + esc('התקדמות בשיעור: ' + Math.round(n.f * 100) + ' אחוז') + '"><i style="width:' + Math.round(n.f * 100) + '%"></i></div>' +
      '<a class="btn white" href="' + lessonHref(ch, n.L) + '">' + (n.f > 0 ? 'ממשיכים, ' : 'מתחילים, ') + minText(n.left) + '</a></div></section>';
  }

  /* ---------- the campus home ---------- */
  function campus() {
    var s = state(), n = nowStep(s), pr = practice(s), done = courseDone(s), started = anyStarted(s);
    var line = !started ? 'הקורס הראשון שלך מחכה. שיעור ראשון: ' + minText(C.chapters[0].lessons[0].min) + '.'
      : n.L ? 'להיום: ' + (pr.k === 'due' ? 'חזרה קצרה, ועוד ' : '') + 'שיעור אחד באפולו, בערך ' + minText(n.left) + '.' : 'כל השיעורים שעלו עד עכשיו מאחורייך. החזרה שומרת אותם בזיכרון.';
    var first = C.chapters[0].lessons[0];
    var cards =
      '<a class="cc" href="#/course/' + C.id + '">' + ART.digital + '<span class="cc-b"><span class="chip teal">קורס דיגיטלי, לימוד עצמי</span><b>' + esc(C.n) + '</b>' +
      '<small>' + (started ? done + ' מתוך ' + C.chapters.length + ' פרקים' + (n.L ? ' · עכשיו בפרק ' + n.ch.num : '') : 'עוד לא התחלת. שיעור ראשון: ' + minText(first.min)) + '</small>' +
      '<span class="meter" role="img" aria-label="' + Math.round(100 * done / C.chapters.length) + ' אחוז"><i style="width:' + Math.round(100 * done / C.chapters.length) + '%"></i></span></span></a>' +
      '<div class="cc ghost">' + ic('grid') + '<span>קורסים דיגיטליים נוספים יופיעו כאן<br>כשייפתחו</span></div>';
    var wk = week(s), soft = pr.k === 'done' ? 'החזרה של היום הושלמה' : pr.k === 'new' ? 'מתחילה אחרי השיעור הראשון' : wk.today ? 'היום כבר נספר' : 'שיעור או חזרה היום שומרים על הרצף';
    APP.innerHTML = cbar('#/', s) +
      '<main class="wrap" id="main"><div class="hello"><h1>' + esc(hello()) + '</h1><p>' + esc(line) + '</p></div>' +
      hook(s, pr, 'top') + hero(s, 'campus') +
      (hook(s, pr, 'top') ? '' : '<a class="tile wide" href="#/practice"><span class="tile-n" style="background:var(--suns);color:var(--suni)">' + ic(pr.k === 'done' ? 'check' : 'flame') + '</span><span class="grow"><b>החזרה היומית</b><small>' + esc(soft) + '</small></span>' +
        '<span class="week sm" role="img" aria-label="' + esc(wk.say) + '">' + wk.html + '</span></a>') +
      '<div class="sec-h"><h2>הקורסים שלי</h2></div><div class="courses">' + cards + '</div>' +
      '<a class="side-link" href="#/in-person">' + ic('users') + '<span class="grow"><b>קורסים פרונטליים</b><small>' + (member() ? 'המערכת של הקורס שלך, עם לוח הזמנים והנוכחות' : 'לקורס שמתקיים בכיתה יש מערכת משלו') + '</small></span>' + ic('chev') + '</a>' +
      '</main>' + tabbar('#/', pr);
  }

  /* ---------- the in-person courses: apart from the campus, each with a system of its own ---------- */
  function inPerson() {
    var s = state(), pr = practice(s), h = hint() || {};
    var mine = !!(h.t || h.s || h.a);
    APP.innerHTML = cbar('', s) + '<main class="wrap narrow" id="main">' +
      '<a class="back" href="#/">' + ic('chev', 'flip') + 'לקמפוס</a>' +
      '<div class="hello"><h1>קורסים פרונטליים</h1><p>קורס שמתקיים בכיתה מקבל מערכת משלו: לוח הזמנים של הקורס, נוכחות, תרגול יומי של הקורס וחומרי הלימוד. כל מערכת נבנית יחד עם היחידה, ופתוחה לחניכי הקורס ולסגל.</p></div>' +
      '<a class="cc row-cc" href="#/sys">' + ART.system + '<span class="cc-b"><span class="chip pri">' + (mine ? 'הקורס שלך' : 'לחניכי הקורס ולסגל') + '</span><b>אפולו: לוויינות וחלל</b>' +
      '<small>מחזור י״ח. לוח הזמנים, נוכחות, תרגול יומי וחומרי הקורס המלאים.</small><span class="btn pri sm">' + (mine ? 'למערכת הקורס' : 'כניסה למערכת') + '</span></span></a>' +
      '<div class="card soon-card"><div class="row"><span class="mini-ic" style="background:var(--vios);color:var(--vioi)">' + ic('bulb') + '</span><div class="grow"><b>יש לכם קורס פרונטלי?</b><small>בקרוב אפשר יהיה לבקש מכאן מערכת לקורס: מה הקורס צריך, ומי ילמד בו.</small></div><span class="chip vio">בקרוב</span></div></div>' +
      '</main>' + tabbar('', pr);
  }

  /* ---------- the course home ---------- */
  function course() {
    var s = state(), n = nowStep(s), pr = practice(s);
    var curPart = partOf(n.ch.id), pi = VIEW.part != null ? VIEW.part : VIEW.chapter ? partOf(VIEW.chapter) : curPart;
    var selCh = VIEW.chapter ? chapter(VIEW.chapter) : null;
    if (!selCh || partOf(selCh.id) !== pi) selCh = pi === curPart ? n.ch : chapter(C.parts[pi].ids[0]);
    var P = C.parts[pi], chs = P.ids.map(chapter).filter(Boolean);
    function stState(ch) { var p = progress(s, ch); return p.proven ? 'done' : ch.id === n.ch.id ? 'now' : 'todo'; }
    function stSmall(ch) {
      var p = progress(s, ch), st = stState(ch);
      if (st === 'done') return 'הושלם';
      if (st === 'now') return n.L ? 'שיעור ' + n.i + ' מתוך ' + ch.lessons.length : 'נשאר מבחן התרגול';
      return ch.lessons.length + ' שיעורים' + (p.done ? ', ' + p.done + ' נעשו' : '');
    }
    var parts = C.parts.map(function (p, i) {
      var dots = p.ids.map(function (id) { var c = chapter(id), st = c ? stState(c) : 'todo'; return '<i class="' + (st === 'done' ? 'd-pri' : st === 'now' ? 'd-now' : '') + '"></i>'; }).join('');
      var dn = p.ids.filter(function (id) { var c = chapter(id); return c && progress(s, c).proven; }).length;
      return '<button type="button" class="part' + (i === pi ? ' on' : '') + '" data-part="' + i + '" aria-pressed="' + (i === pi) + '"><b>' + esc(p.n.replace(' · ', ': ')) + '</b><span class="dots" aria-hidden="true">' + dots + '</span><small>' + (dn ? dn + ' מתוך ' + p.ids.length + ' פרקים' : esc(p.w)) + '</small></button>';
    }).join('');
    var k = chs.length, Wd = 1200, xs = chs.map(function (c, i) { return Wd - (i + 0.5) * Wd / k; }), ys = chs.map(function (c, i) { return i % 2 ? 80 : 40; });
    function pathTo(m) {
      var d = 'M' + xs[0] + ' ' + ys[0];
      for (var i = 1; i <= m; i++) { var mx = (xs[i - 1] + xs[i]) / 2; d += 'C' + mx + ' ' + ys[i - 1] + ' ' + mx + ' ' + ys[i] + ' ' + xs[i] + ' ' + ys[i]; }
      return d;
    }
    var reach = -1; chs.forEach(function (c, i) { var st = stState(c); if (st === 'done' || st === 'now') reach = i; });
    var wave = '<div class="wave" style="--n:' + k + '"><svg class="wave-line" viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true">' +
      (k > 1 ? '<path d="' + pathTo(k - 1) + '" fill="none" stroke="var(--line2)" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 13" vector-effect="non-scaling-stroke"/>' : '') +
      (reach > 0 ? '<path d="' + pathTo(reach) + '" fill="none" stroke="var(--pri)" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' : '') + '</svg>' +
      chs.map(function (c, i) {
        var st = stState(c);
        return '<button type="button" class="st ' + st + (i % 2 ? ' lo' : ' hi') + (c.id === selCh.id ? ' sel' : '') + '" data-ch="' + c.id + '" aria-pressed="' + (c.id === selCh.id) + '" aria-label="' + esc('פרק ' + c.num + ': ' + c.short + ', ' + stSmall(c)) + '">' +
          '<span class="st-c">' + (st === 'now' ? '<span class="st-halo k-here"></span>' : '') + ic(c.id) + (st === 'done' ? '<span class="st-ok">' + ic('check') + '</span>' : '') + '</span>' +
          (st === 'now' ? '<span class="here">המיקום שלך</span>' : '') + '<b>' + esc(c.short) + '</b><small>' + esc(stSmall(c)) + '</small></button>';
      }).join('') + '</div>';
    var sp = progress(s, selCh);
    var lessons = selCh.lessons.map(function (L, i) {
      var r = lessonRec(s, selCh.id, L.id), isNow = selCh.id === n.ch.id && n.L && n.L.id === L.id, f = lessonF(r);
      var cls = r.done ? 'done' : isNow ? 'now' : '';
      var sm = r.done ? (r.test && r.test.of ? 'נעשה · בבדיקה ' + r.test.score + ' מתוך ' + r.test.of : r.test && r.test.pct != null ? 'נעשה · תוצאה בבדיקה ' + r.test.pct : 'נעשה') : isNow ? (f > 0 ? 'עכשיו, נשארו ' + minText(n.left) : 'הבא בתור, ' + minText(L.min)) : minText(L.min);
      return '<a class="tp ' + cls + '" href="' + lessonHref(selCh, L) + '"><span class="tp-n">' + (r.done ? ic('check') : i + 1) + '</span><span>' + esc(L.n) + '<small>' + esc(sm) + '</small></span></a>';
    }).join('');
    var xt = (s.topics[selCh.id] || {}).test || {}, xr = xt.of ? ': ' + xt.score + ' מתוך ' + xt.of : xt.pct != null ? ', תוצאה ' + xt.pct : '';
    var exam = sp.done === sp.of
      ? '<a class="tp exam' + (sp.passed ? ' done' : ' now') + '" href="' + SP.exam + selCh.id + '"><span class="tp-n">' + ic(sp.passed ? 'check' : 'trophy') + '</span><span>מבחן התרגול של הפרק<small>' + esc(sp.passed ? 'עברת' + xr : 'עוברים מ-70') + '</small></span></a>'
      : '<div class="tp exam lock"><span class="tp-n">' + ic('trophy') + '</span><span>מבחן התרגול של הפרק<small>נפתח אחרי ' + sp.of + ' השיעורים</small></span></div>';
    var mins = selCh.lessons.reduce(function (a, L) { return a + L.min; }, 0);
    var lessonsCard = '<section class="card" aria-label="' + esc('השיעורים בפרק ' + selCh.num) + '"><div class="card-h"><h2>' + esc('פרק ' + selCh.num + ': ' + selCh.short) + '</h2><small>' + selCh.lessons.length + ' שיעורים, ' + (mins >= 90 ? 'כ-' + Math.round(mins / 6) / 10 + ' שעות' : minText(mins)) + (sp.done ? ' · ' + sp.done + ' נעשו' : '') + '</small></div>' +
      (selCh.why ? '<p class="why">' + esc(selCh.why) + '</p>' : '') + '<div class="topics">' + lessons + exam + '</div></section>';
    var vpath = chs.map(function (c) {
      var st = stState(c);
      if (st === 'now') return '<div class="vs now"><span class="st-c"><span class="st-halo k-here"></span>' + ic(c.id) + '</span><div class="bub"><span><b>' + esc(c.short) + '</b><small>' + esc(n.L ? 'שיעור ' + n.i + ' מתוך ' + c.lessons.length + ': ' + n.L.n : 'נשאר מבחן התרגול של הפרק') + '</small></span>' +
        (n.L ? '<a class="btn pri sm wide" href="' + lessonHref(c, n.L) + '">' + (n.f > 0 ? 'ממשיכים, ' : 'מתחילים, ') + minText(n.left) + '</a>' : '<a class="btn pri sm wide" href="' + SP.exam + c.id + '">למבחן התרגול</a>') + '</div></div>';
      return '<button type="button" class="vs ' + st + (c.id === selCh.id ? ' sel' : '') + '" data-ch="' + c.id + '"><span class="st-c">' + ic(c.id) + (st === 'done' ? '<span class="st-ok">' + ic('check') + '</span>' : '') + '</span><span><b>' + esc(c.short) + '</b><small>' + esc(stSmall(c)) + '</small></span></button>';
    }).join('');
    var ptabs = C.parts.map(function (p, i) { return '<button type="button" data-part="' + i + '" class="' + (i === pi ? 'on' : '') + '" aria-pressed="' + (i === pi) + '">' + esc(p.short) + '</button>'; }).join('');
    var dn = P.ids.filter(function (id) { var c = chapter(id); return c && progress(s, c).proven; }).length;
    var nav = SP.sys
      ? '<nav class="side only-d" aria-label="ניווט ראשי"><a class="brand" href="#/sys">' + LOGOS + '<b>אפולו</b><small>מחזור י״ח · קורס פרונטלי</small></a>' +
        '<a class="nav-i" href="#/sys">' + ic('home') + '<span>הבית</span></a>' +
        '<a class="nav-i on" href="#/sys/course" aria-current="page">' + ic('path') + '<span>המסלול</span></a>' +
        '<a class="nav-i" href="' + SYS_LINKS.schedule + '">' + ic('calendar') + '<span>לוח הזמנים</span></a>' +
        '<a class="nav-i" href="' + SYS_LINKS.checkin + '">' + ic('pin') + '<span>נוכחות</span></a>' +
        '<a class="nav-i" href="' + SYS.practice + '">' + ic('flame') + '<span>תרגול יומי</span>' + (pr.k === 'due' ? '<span class="badge dot" aria-label="התרגול של היום מחכה"></span>' : '') + '</a>' +
        '<a class="nav-i" href="' + SYS_LINKS.me + '">' + ic('user') + '<span>האזור האישי</span></a>' +
        '<span class="grow"></span>' + themeSeg() +
        '<a class="nav-i" href="#/">' + ic('grid') + '<span>קמפוס חלל</span></a></nav>'
      : '<nav class="side only-d" aria-label="ניווט ראשי"><a class="brand" href="#/">' + LOGOS + '<b>' + esc(C.name) + '</b><small>' + esc(C.add) + ' · קורס דיגיטלי</small></a>' +
        '<a class="nav-i on" href="#/course/' + C.id + '" aria-current="page">' + ic('path') + '<span>המסלול</span></a>' +
        '<a class="nav-i" href="#/practice">' + ic('flame') + '<span>חזרה יומית</span>' + (pr.k === 'due' ? '<span class="badge" aria-label="' + esc(pr.n + ' שאלות מחכות') + '">' + pr.n + '</span>' : '') + '</a>' +
        '<span class="grow"></span>' + themeSeg() +
        '<a class="nav-i" href="#/">' + ic('home') + '<span>קמפוס חלל</span></a></nav>';
    var wk = week(s), sn = streak(s);
    var rail = '<aside class="col-side only-d" aria-label="הרצף והחזרה">' + hook(s, pr, 'rail') +
      '<section class="card"><div class="card-h"><h2>הרצף שלך</h2><small>' + (SP.sys ? 'יום עם מפגש תרגול מלא נספר. שישי ושבת לא שוברים אותו' : 'יום עם שיעור או חזרה נספר') + '</small></div>' +
      '<div class="row" style="margin-bottom:12px"><span class="big">' + sn + '</span><span class="mut" style="font-size:14.5px;line-height:1.35">' + (sn === 1 ? 'יום ברצף' : 'ימים ברצף') + '<br>' + (wk.today ? 'היום כבר נספר' : SP.sys ? 'מפגש התרגול של היום שומר עליו' : 'שיעור או חזרה היום שומרים עליו') + '</span></div>' +
      '<div class="week" role="img" aria-label="' + esc(wk.say) + '">' + wk.html + '</div></section>' +
      (hook(s, pr, 'rail') ? '' : '<section class="card"><div class="mini first"><span class="mini-ic" style="background:var(--suns);color:var(--suni)">' + ic(pr.k === 'done' ? 'check' : 'repeat') + '</span><div class="grow"><b>' + (SP.sys ? 'התרגול היומי של הקורס' : 'החזרה היומית') + '</b><small>' + esc(pr.k === 'done' ? (SP.sys ? 'המפגש של היום הושלם. הבא מחר.' : 'הושלמה היום. הבאה מחר.') : SP.sys ? 'נפתח אחרי הבדיקה של השיעור הראשון' : 'מתחילה אחרי השיעור הראשון') + '</small></div><a class="btn ghost sm" href="' + SP.practice + '">' + (pr.k === 'done' ? 'לראות' : 'מה זה') + '</a></div></section>') +
      '</aside>';
    APP.innerHTML = '<div class="app">' + nav + '<main class="main" id="main">' +
      '<div class="topline only-d"><div class="grow"><h1>' + esc(hello()) + '</h1><p>' + esc(n.L ? 'להיום: שיעור אחד, בערך ' + minText(n.left) + (pr.k === 'due' ? (SP.sys ? ', והתרגול של הקורס.' : ', וחזרה קצרה.') : '.') : 'כל השיעורים שעלו מאחורייך.') + '</p></div>' + streakPill(s) + avatar() + '</div>' +
      '<div class="mtop only-m"><a href="' + SP.home + '" class="mtop-b" aria-label="' + (SP.sys ? 'לבית המערכת' : 'לקמפוס') + '">' + LOGOS + '<b>' + (SP.sys ? 'אפולו' : esc(C.name)) + '</b></a><span class="grow"></span>' + streakPill(s, true) + avatar() + '</div>' +
      '<div class="cols"><div class="col-main">' +
      '<div class="only-d">' + hero(s, 'course') + '</div>' +
      '<div class="only-m">' + hook(s, pr, 'top') + '</div>' +
      '<div class="parts only-d" role="group" aria-label="חלקי הקורס">' + parts + '</div>' +
      '<section class="card only-d" aria-label="' + esc('המסלול ב' + P.n) + '">' + wave + '</section>' +
      '<div class="only-m"><div class="ptabs" role="group" aria-label="חלקי הקורס">' + ptabs + '</div>' +
      '<div class="phead"><b>' + esc(P.n.replace(' · ', ': ')) + '</b><small>' + dn + ' מתוך ' + P.ids.length + '</small></div><div class="vpath">' + vpath + '</div></div>' +
      '<div class="mlessons">' + lessonsCard + '</div>' +
      '</div>' + rail + '</div></main></div>' + tabbar(SP.sys ? '#/sys/course' : '#/course/' + C.id, pr);
    APP.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-part],[data-ch]');
      if (!b) return;
      if (b.hasAttribute('data-part')) { VIEW.part = +b.getAttribute('data-part'); VIEW.chapter = null; }
      else { VIEW.chapter = b.getAttribute('data-ch'); VIEW.part = partOf(VIEW.chapter); }
      var y = window.scrollY; course(); window.scrollTo(0, y);
      if (b.hasAttribute('data-ch') && window.innerWidth <= 760) { var m = document.querySelector('.mlessons'); if (m) m.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    };
  }

  /* ---------- questions: one at a time, the same in a lesson, an exam and the daily practice ---------- */
  function shuffled(n) { var o = []; for (var i = 0; i < n; i++) o.push(i); for (var j = n - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = o[j]; o[j] = o[r]; o[r] = t; } return o; }
  function numOf(v) { var x = parseFloat(String(v || '').replace(/[,\s׳']/g, '').replace(/[^\d.eE+-]/g, '')); return isFinite(x) ? x : NaN; }
  /* q: {type mcq|num, q, options, ok, why[], a, explain, answer, tol, unit}. Draws into host; done(ok, how) after the check */
  function Question(q, opts) {
    var self = { q: q, picked: null, order: q.type === 'mcq' ? (opts && opts.keep ? q.options.map(function (x, i) { return i; }) : shuffled(q.options.length)) : null, checked: false, ok: null };
    self.html = function () {
      var h = '<h3 class="q-t">' + esc(q.q) + '</h3>';
      if (q.type === 'mcq') {
        h += '<div class="opts" role="radiogroup" aria-label="התשובות">' + self.order.map(function (oi, k) {
          return '<button type="button" class="opt" role="radio" aria-checked="false" data-opt="' + oi + '"><i>' + LETTERS[k] + '</i><span>' + esc(q.options[oi]) + '</span></button>';
        }).join('') + '</div>';
      } else {
        h += '<label class="numin"><span class="sr">התשובה</span><input type="text" inputmode="decimal" autocomplete="off" dir="ltr" placeholder="מספר"' + '>' + (q.unit ? '<span class="unit">' + esc(q.unit) + '</span>' : '') + '</label>';
      }
      return h;
    };
    self.wire = function (host, onPick) {
      self.host = host;
      [].forEach.call(host.querySelectorAll('[data-opt]'), function (b) {
        b.addEventListener('click', function () {
          if (self.checked) return;
          self.picked = +b.getAttribute('data-opt');
          [].forEach.call(host.querySelectorAll('[data-opt]'), function (x) { var on = x === b; x.classList.toggle('sel', on); x.setAttribute('aria-checked', String(on)); });
          onPick && onPick();
        });
      });
      var inp = host.querySelector('.numin input');
      if (inp) inp.addEventListener('input', function () { self.picked = inp.value.trim() ? inp.value : null; onPick && onPick(); });
    };
    self.check = function (reveal) {
      self.checked = true;
      if (reveal) self.ok = false;
      else if (q.type === 'mcq') self.ok = self.picked === q.ok;
      else { var x = numOf(self.picked), a = numOf(q.answer); self.ok = isFinite(x) && Math.abs(x - a) <= Math.max(Math.abs(a) * (q.tol || 0.01), 1e-9); }
      if (self.host) {
        [].forEach.call(self.host.querySelectorAll('[data-opt]'), function (b) {
          var oi = +b.getAttribute('data-opt'); b.disabled = true;
          if (oi === q.ok) b.classList.add('right'); else if (oi === self.picked) b.classList.add('wrong');
        });
        var inp = self.host.querySelector('.numin input'); if (inp) { inp.disabled = true; inp.parentNode.classList.add(self.ok ? 'right' : 'wrong'); }
      }
      return self.ok;
    };
    self.why = function () {                    /* what to say after the check */
      var w = q.type === 'mcq' && self.picked != null && !self.ok && q.why && q.why[self.picked] ? q.why[self.picked] : '';
      var a = q.type === 'mcq' ? q.options[q.ok] : (q.a || q.answer + (q.unit ? ' ' + q.unit : ''));
      return { right: a, text: (w ? w + ' ' : '') + (q.explain || '') };
    };
    return self;
  }
  function feedback(ok, w, reveal) {
    return '<div class="fb ' + (ok ? 'ok' : 'no') + '" role="status"><span class="fb-i ' + (ok ? 'ok' : 'no') + '">' + ic(ok ? 'check' : 'x') + '</span><div class="grow"><b>' + (ok ? 'נכון' : reveal ? 'התשובה: ' + esc(w.right) : 'לא בדיוק. התשובה: ' + esc(w.right)) + '</b>' + (w.text ? '<p>' + esc(w.text) + '</p>' : '') + '</div></div>';
  }

  /* ---------- the player: a lesson, an exam or the practice, one screen per step, full screen ---------- */
  function player(o) {
    /* o: {close, label, steps: [{kind, render(host) -> {q?}, next}], at, left(i), onStep(i), done()} */
    dropLeave();
    var i = Math.min(o.at || 0, o.steps.length - 1), cur = null, started = Date.now();
    document.body.classList.add('in-player');
    LEAVE = function () { document.body.classList.remove('in-player'); document.removeEventListener('keydown', onKey); };
    function bar() {
      return o.steps.map(function (st, k) { return '<i class="' + (k < i ? 'd' : k === i ? 'c' : '') + '"></i>'; }).join('');
    }
    function draw() {
      var st = o.steps[i];
      flush();
      APP.innerHTML = '<div class="player">' +
        '<header class="ptop"><a class="iconbtn" href="' + o.close + '" aria-label="יציאה, ההתקדמות נשמרת">' + ic('x') + '</a>' +
        '<div class="steps" role="progressbar" aria-label="' + esc(o.label) + '" aria-valuemin="1" aria-valuemax="' + o.steps.length + '" aria-valuenow="' + (i + 1) + '">' + bar() + '</div>' +
        '<span class="left num">' + esc(o.left ? o.left(i) : (i + 1) + ' מתוך ' + o.steps.length) + '</span></header>' +
        '<main class="stage" id="main"></main>' +
        '<footer class="pfoot"><div class="pfoot-in" id="pfoot"></div></footer></div>';
      cur = st.render(document.getElementById('main')) || {};
      foot();
      window.scrollTo(0, 0);
      var h = document.querySelector('.stage h1, .stage h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
    function foot() {
      var f = document.getElementById('pfoot'), st = o.steps[i], q = cur.q;
      if (q && !q.checked) {
        f.innerHTML = '<button type="button" class="link" data-act="reveal">לא בטוח, להראות לי</button><span class="grow"></span><button type="button" class="btn ok" data-act="check"' + (q.picked == null ? ' disabled' : '') + '>בדיקה</button>';
      } else if (q && q.checked) {
        f.innerHTML = feedback(q.ok, q.why(), q.revealed) + '<button type="button" class="btn ' + (q.ok ? 'ok' : 'pri') + '" data-act="next">' + esc(st.next || 'ממשיכים') + '</button>';
      } else {
        f.innerHTML = (st.back ? '<button type="button" class="link" data-act="back">' + esc(st.back) + '</button>' : '') + '<span class="grow"></span><button type="button" class="btn ' + (st.hot ? 'ok' : 'pri') + '" data-act="next">' + esc(st.next || 'ממשיכים') + '</button>';
      }
      f.onclick = function (e) {
        var b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
        var a = b.getAttribute('data-act');
        if (a === 'check' || a === 'reveal') { q.revealed = a === 'reveal'; q.check(a === 'reveal'); st.answered && st.answered(q); foot(); var nb = f.querySelector('[data-act="next"]'); if (nb) nb.focus(); }
        else if (a === 'back') { st.backTo != null ? go(st.backTo) : go(i - 1); }
        else go(st.jump != null ? st.jump : i + 1);
      };
      if (q) q.wire(document.getElementById('main'), function () { var c = f.querySelector('[data-act="check"]'); if (c) c.disabled = q.picked == null; });
    }
    function go(k) {
      var mins = Math.min((Date.now() - started) / 60000, 4); started = Date.now();
      if (k >= o.steps.length) { o.done && o.done(mins); return; }
      i = Math.max(0, k);
      o.onStep && o.onStep(i, mins);
      draw();
    }
    function onKey(e) {                          /* Enter: check the answer, then go on; on an answer, choose it and check */
      if (e.key !== 'Enter' || e.target.closest('textarea, a, .link')) return;
      var o = e.target.closest('.opt');
      if (o && !o.disabled && !o.classList.contains('sel')) o.click();
      var b = document.querySelector('#pfoot [data-act="check"]:not([disabled]), #pfoot [data-act="next"]');
      if (b) { e.preventDefault(); b.click(); }
    }
    document.addEventListener('keydown', onKey);
    draw();
    return { go: go, redraw: draw };
  }
  function shell(close, label, body) {             /* a full screen of the player without steps: loading, an error, a result */
    dropLeave();
    document.body.classList.add('in-player');
    LEAVE = function () { document.body.classList.remove('in-player'); };
    APP.innerHTML = '<div class="player"><header class="ptop"><a class="iconbtn" href="' + close + '" aria-label="סגירה">' + ic('x') + '</a><b class="ptop-t">' + esc(label) + '</b></header><main class="stage solo" id="main">' + body + '</main></div>';
  }

  /* ---------- the content of a lesson, from the campus pack ---------- */
  function pack(cid) {
    if (!PACKS[cid]) PACKS[cid] = fetch('../hub/packs/' + C.id + '/' + cid + '.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    PACKS[cid].catch(function () { delete PACKS[cid]; });
    return PACKS[cid];
  }
  function fixHtml(h) { return String(h || '').replace(/src="apollo-sims\//g, 'src="../hub/apollo-sims/'); }
  /* the blocks of a lesson, cut into: the opening, one step per sub-topic, and what to take from it */
  function cut(pk, L) {
    var blocks = (L.deep && L.deep.blocks) || [], open = [], secs = [], tail = [], cur = null;
    blocks.forEach(function (b) {
      if (b.t === 'h' && b.sec) { cur = { sec: b.sec, n: b.text, html: [] }; secs.push(cur); return; }
      if (b.t === 'check') return;
      if (b.t === 'html' && /class="(xbox x-recap|xbox x-recall|xp x-next)/.test(b.html)) { tail.push(b.html); return; }
      if (!cur) { if (b.t === 'h') { if (b.text !== L.n) open.push('<h3 class="x-h">' + esc(b.text) + '</h3>'); } else if (b.t === 'html' && !/x-lead/.test(b.html)) open.push(b.html); return; }
      if (b.t === 'h') cur.html.push('<h3 class="x-h">' + esc(b.text) + '</h3>'); else if (b.t === 'html') cur.html.push(b.html);
    });
    var sections = {}; (pk.sections || []).forEach(function (x) { sections[x.id] = x; });
    secs.forEach(function (x) { x.check = (sections[x.sec] || {}).check || null; x.short = (sections[x.sec] || {}).short || ''; });
    return { open: open, secs: secs, tail: tail };
  }
  /* the simulations of a step: their frames take the height they report, and the links in the text set them */
  function wireSims(host) {
    var frames = {};
    [].forEach.call(host.querySelectorAll('.xsim iframe'), function (f) { var id = f.closest('.xsim').getAttribute('data-sim'); frames[id] = { f: f, ready: false, wait: null }; f.loading = 'eager'; });
    function send(x, id, st) { try { x.f.contentWindow.postMessage({ apolloSimSet: id, state: st }, '*'); } catch (e) {} }
    function onMsg(e) {
      var d = e.data || {}, x = frames[d.apolloSim];
      if (!x || e.source !== x.f.contentWindow) return;
      if (d.h > 0) x.f.style.height = Math.ceil(d.h) + 'px';
      if (d.ready) { x.ready = true; x.f.closest('.xsim').classList.add('on'); if (x.wait) send(x, d.apolloSim, x.wait); x.wait = null; }
    }
    function onClick(e) {
      var a = e.target.closest && e.target.closest('a.apx-set'); if (!a || !host.contains(a)) return;
      e.preventDefault();
      var x = frames[a.getAttribute('data-sim')], st = null; if (!x) return;
      try { st = JSON.parse(a.getAttribute('data-state')); } catch (er) { return; }
      if (x.ready) send(x, a.getAttribute('data-sim'), st); else x.wait = st;
      var r = x.f.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 90) x.f.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.addEventListener('message', onMsg); host.addEventListener('click', onClick);
    CLEAN.push(function () { window.removeEventListener('message', onMsg); });
  }
  /* the words of the glossary that appear in a step: at the side while reading */
  function termsIn(pk, text) {
    return (pk.terms || []).filter(function (t) { return t.t && t.t.length > 1 && text.indexOf(t.t) >= 0; }).slice(0, 6);
  }
  function termsBox(ts, open) {                    /* open beside the reading; folded under a question, so the question stays in view */
    if (!ts.length) return '';
    return '<details class="terms"' + (open ? ' open' : '') + '><summary>' + ic('book') + 'מילים מהצעד הזה</summary><dl>' + ts.map(function (t) { return '<dt>' + esc(t.t) + (t.en ? ' <bdi dir="ltr">' + esc(t.en) + '</bdi>' : '') + '</dt><dd>' + esc(t.d) + '</dd>'; }).join('') + '</dl></details>';
  }

  function lesson(cid, lid) {
    var ch = chapter(cid), L0 = ch && ch.lessons.filter(function (l) { return l.id === lid; })[0];
    var close = SP.sys ? '#/sys/course' : '#/course/' + C.id;
    if (!ch || !L0) { location.replace(close); return; }
    var Li = ch.lessons.indexOf(L0);
    shell(close, 'פרק ' + ch.num + ', שיעור ' + (Li + 1), '<p class="mut">טוען את השיעור…</p>');
    pack(cid).then(function (pk) {
      if (location.hash !== SP.lesson + cid + '/' + lid) return;
      var L = pk.lessons.filter(function (l) { return l.id === lid; })[0];
      if (!L) throw new Error('no lesson');
      var parts = cut(pk, L), form = null, quiz = [], right = 0, attempt;
      var rec = lessonRec(state(), cid, lid);
      attempt = (rec.mtries || 0);
      var forms = (L.test && L.test.forms) || [];
      if (forms.length) form = forms[attempt % forms.length];
      change(function (s) { s.topic = cid; s.course = s.course || C.id; });
      var steps = [], kick = 'פרק ' + ch.num + ', שיעור ' + (Li + 1) + ' מתוך ' + ch.lessons.length;
      /* 1. the opening: a question to think about before the idea */
      steps.push({ kind: 'open', next: 'מתחילים', render: function (host) {
        host.innerHTML = '<div class="idea"><span class="kick">' + esc(kick) + '</span><h1>' + esc(L.n) + '</h1>' +
          (L0.lead ? '<div class="predict"><span class="chip vio">' + ic('bulb') + 'קודם חושבים</span><p class="lead">' + esc(L0.lead) + '</p><label class="guess"><span>הניחוש שלך, במשפט (לא חובה, לא נבדק)</span><textarea rows="2" data-guess></textarea></label></div>' : '') +
          '<div class="x-read">' + fixHtml(parts.open.join('')) + '</div>' +
          '<div class="plan"><b>בשיעור הזה</b><ol>' + parts.secs.map(function (x) { return '<li>' + esc(x.n) + '</li>'; }).join('') + '<li>מה לקחת, ובדיקה קצרה</li></ol><small>' + minText(L.minutes || L0.min) + ' בערך. אפשר לעצור בכל צעד, וממשיכים מאותו מקום.</small></div></div>';
        var g = host.querySelector('[data-guess]'), key = 'maslul:guess:' + cid + ':' + lid;
        if (g) { try { g.value = sessionStorage.getItem(key) || ''; } catch (e) {} g.addEventListener('input', function () { try { sessionStorage.setItem(key, g.value); } catch (e) {} }); }
        wireSims(host);
        return {};
      } });
      /* 2. one step per sub-topic: the idea with its simulation, and a check */
      parts.secs.forEach(function (x, k) {
        steps.push({ kind: 'idea', next: k === parts.secs.length - 1 ? 'מה לקחת מהשיעור' : 'לצעד הבא', render: function (host) {
          var q = x.check ? Question(x.check) : null, guess = '';
          try { guess = k === 0 ? sessionStorage.getItem('maslul:guess:' + cid + ':' + lid) || '' : ''; } catch (e) {}
          var html = fixHtml(x.html.join('')), ts = termsIn(pk, plain(html));
          host.innerHTML = '<div class="idea"><span class="kick">' + esc(kick + ': צעד ' + (k + 1) + ' מתוך ' + parts.secs.length) + '</span><h2>' + esc(x.n) + '</h2>' +
            (guess ? '<p class="mine">' + ic('bulb') + 'הניחוש שלך: ' + esc(guess) + '</p>' : '') +
            '<div class="x-read">' + html + '</div>' + (q ? '' : termsBox(ts, true)) + '</div>' +
            (q ? '<aside class="ask" aria-label="בדיקה"><span class="chip vio ask-k">' + ic('check') + 'בודקים שזה ישב</span><div class="q">' + q.html() + '</div>' + termsBox(ts, false) + '</aside>' : '');
          wireSims(host);
          return { q: q };
        }, answered: function (q) { if (q.ok) change(function (s) { addEvidence(s, { topic: cid, kind: 'check', text: 'בדיקה: ' + q.q.q, ok: true }); }); } });
      });
      /* 3. what to take from it */
      steps.push({ kind: 'take', next: form ? 'לבדיקה הקצרה' : 'סיום השיעור', hot: true, render: function (host) {
        host.innerHTML = '<div class="idea"><span class="kick">' + esc(kick) + '</span><h2>מה לקחת מהשיעור</h2>' +
          '<ul class="must">' + parts.secs.filter(function (x) { return x.short; }).map(function (x) { return '<li><b>' + esc(x.n) + '</b><span>' + esc(x.short) + '</span></li>'; }).join('') + '</ul>' +
          '<div class="x-read">' + fixHtml(parts.tail.filter(function (h) { return !/x-recap/.test(h); }).join('')) + '</div>' +
          (form ? '<p class="mut">עכשיו ' + form.length + ' שאלות קצרות על כל השיעור. עוברים מ-' + L.test.pass + ' נכונות, ואפשר לנסות שוב.</p>' : '') + '</div>';
        wireSims(host);
        return {};
      } });
      /* 4. the short check of the lesson: one question per screen */
      (form || []).forEach(function (fq, k) {
        steps.push({ kind: 'quiz', next: k === form.length - 1 ? 'לתוצאה' : 'לשאלה הבאה', render: function (host) {
          var q = quiz[k] = Question(fq);
          host.innerHTML = '<div class="quizq"><span class="kick">' + esc('בדיקה קצרה: שאלה ' + (k + 1) + ' מתוך ' + form.length) + '</span>' + q.html() + '</div>';
          return { q: q };
        } });
      });
      var nSteps = steps.length;
      var resume = Math.min(rec.done ? 0 : rec.mstep || 0, parts.secs.length + 1);
      function left(i) { var f = i / nSteps; return 'נשארו ' + minText((L.minutes || L0.min) * (1 - f)); }
      player({ close: close, label: 'ההתקדמות בשיעור', steps: steps, at: resume, left: left,
        onStep: function (i, mins) {
          change(function (s) {
            var t = topicOf(s, cid), r = t.lessons[lid] || (t.lessons[lid] = {});
            r.parts = r.parts || {}; r.parts.pos = r.parts.pos || {};
            r.parts.pos.maslul = Math.max(r.parts.pos.maslul || 0, Math.min(0.95, i / nSteps));
            if (!r.done && steps[i].kind !== 'quiz') r.mstep = i;
            addMinutes(s, mins);
          });
        },
        done: function (mins) {
          right = quiz.filter(function (q) { return q && q.ok; }).length;
          var of = form ? form.length : 0, pass = !form || right >= L.test.pass;
          change(function (s) {
            var t = topicOf(s, cid), r = t.lessons[lid] || (t.lessons[lid] = {});
            r.done = r.done || new Date().toISOString(); r.mstep = 0;
            if (form) { r.test = { pass: pass || !!(r.test && r.test.pass), score: right, of: of }; r.mtries = (r.mtries || 0) + 1; }
            r.parts = r.parts || {}; r.parts.pos = r.parts.pos || {}; r.parts.pos.maslul = 1;
            addMinutes(s, mins);
            addEvidence(s, { topic: cid, kind: 'lesson', text: 'שיעור: ' + L.n, ok: pass });
          });
          if (!SP.sys) seedCards(pk, L);         /* the in-person system opens a topic in its own practice when the quiz is passed */
          VIEW = { part: null, chapter: null };       /* back on the course screen: where the learner is now */
          result(ch, Li, L, right, of, pass, close);
        } });
    }).catch(function () {
      shell(close, 'השיעור', '<div class="empty"><h2>השיעור לא נטען</h2><p>אולי החיבור נפל לרגע. כדאי לנסות שוב.</p><a class="btn pri" href="">לנסות שוב</a></div>');
    });
  }
  function result(ch, Li, L, right, of, pass, close) {
    var s = state(), nx = ch.lessons[Li + 1], n = streak(s), pr = practice(s);
    var nextHref = nx ? lessonHref(ch, nx) : SP.exam + ch.id, nextTxt = nx ? 'לשיעור הבא: ' + nx.n : 'למבחן התרגול של הפרק';
    shell(close, 'פרק ' + ch.num + ', שיעור ' + (Li + 1), '<div class="done-s"><span class="done-ic ' + (pass ? 'ok' : 'sun') + '">' + ic(pass ? 'check' : 'repeat') + '</span>' +
      '<h1>' + (pass ? 'השיעור הושלם' : 'השיעור נשמר, ועוד לא ישב') + '</h1>' +
      (of ? '<p class="score num">' + right + ' מתוך ' + of + '</p><p>' + (pass ? (SP.sys ? 'הנושא נכנס לתרגול היומי של הקורס. שאלות ממנו יחזרו ביום שבו הן עומדות להישכח.' : 'שאלות מהשיעור יחזרו בחזרה היומית, ביום שבו הן עומדות להישכח.') : 'עוברים מ-' + L.test.pass + '. כדאי לעבור שוב על הצעדים ולנסות שאלות אחרות.') + '</p>' : '') +
      '<p class="mut">' + ic('flame') + ' ' + daysWord(n) + ' ברצף</p>' +
      '<div class="done-a">' + (pass ? '<a class="btn ok" href="' + nextHref + '">' + esc(nextTxt) + '</a>' : '<a class="btn ok" href="' + lessonHref(ch, ch.lessons[Li]) + '" data-again>לנסות שוב</a><a class="btn ghost" href="' + nextHref + '">' + esc(nextTxt) + '</a>') +
      '<a class="link" href="' + close + '">חזרה למסלול</a></div></div>');
    var again = document.querySelector('[data-again]');
    if (again) again.addEventListener('click', function (e) { e.preventDefault(); route(true); });
  }

  /* ---------- the practice exam of a chapter ("מבחן תרגול", from 70) ---------- */
  function exam(cid) {
    var ch = chapter(cid), close = SP.sys ? '#/sys/course' : '#/course/' + C.id;
    if (!ch) { location.replace(close); return; }
    shell(close, 'מבחן תרגול, פרק ' + ch.num, '<p class="mut">טוען את המבחן…</p>');
    pack(cid).then(function (pk) {
      var pool = (pk.test || []).filter(function (q) { return q.type === 'mcq' || q.type === 'num'; });
      if (!pool.length) throw new Error('no exam');
      var qs = [], steps = [];
      steps.push({ kind: 'open', next: 'מתחילים', render: function (host) {
        host.innerHTML = '<div class="idea"><span class="kick">פרק ' + ch.num + ': ' + esc(ch.short) + '</span><h1>מבחן התרגול של הפרק</h1><p class="lead">' + pool.length + ' שאלות על כל הפרק. עוברים מ-70. התוצאה נשמרת, ואפשר לנסות שוב.</p>' +
          '<div class="plan"><b>לפני שמתחילים</b><ul><li>שאלה אחת בכל מסך, ואחרי כל תשובה רואים מה נכון ולמה.</li><li>אין הגבלת זמן. בערך ' + minText(pool.length) + '.</li><li>יציאה באמצע לא שומרת את התשובות, וכשחוזרים מתחילים מחדש.</li></ul></div></div>';
        return {};
      } });
      pool.forEach(function (fq, k) {
        steps.push({ kind: 'quiz', next: k === pool.length - 1 ? 'לתוצאה' : 'לשאלה הבאה', render: function (host) {
          var q = qs[k] = Question(fq);
          host.innerHTML = '<div class="quizq"><span class="kick">' + esc('שאלה ' + (k + 1) + ' מתוך ' + pool.length) + '</span>' + q.html() + '</div>';
          return { q: q };
        } });
      });
      player({ close: close, label: 'ההתקדמות במבחן', steps: steps, at: 0, done: function (mins) {
        var right = qs.filter(function (q) { return q && q.ok; }).length, of = pool.length, pct = Math.round(100 * right / of), pass = pct >= 70;
        change(function (s) {
          var t = topicOf(s, cid), prev = t.test || {};
          t.test = { pass: pass || !!prev.pass, score: right, of: of, at: new Date().toISOString() };
          addMinutes(s, mins); addEvidence(s, { topic: cid, kind: 'exam', text: 'מבחן תרגול: ' + ch.short, ok: pass });
        });
        var i = C.chapters.indexOf(ch), nx = C.chapters[i + 1];
        VIEW = { part: null, chapter: null };
        shell(close, 'מבחן תרגול, פרק ' + ch.num, '<div class="done-s"><span class="done-ic ' + (pass ? 'ok' : 'sun') + '">' + ic(pass ? 'trophy' : 'repeat') + '</span><h1>' + (pass ? 'עברת את מבחן התרגול' : 'עוד לא הפעם') + '</h1>' +
          '<p class="score num">' + right + ' מתוך ' + of + '</p><p>' + (pass ? (SP.sys ? 'הפרק סגור. השאלות שלו ממשיכות בתרגול היומי של הקורס.' : 'הפרק סגור. השאלות שלו ממשיכות בחזרה היומית.') : 'התוצאה ' + pct + ', ועוברים מ-70. אפשר לחזור לשיעורים של הפרק ולנסות שוב.') + '</p>' +
          '<p class="mut small">לתרגול בלבד. התוצאה אינה ציון רשמי בקורס.</p>' +
          '<div class="done-a">' + (pass && nx ? '<a class="btn ok" href="' + close + '" data-go-ch="' + nx.id + '">לפרק הבא: ' + esc(nx.short) + '</a>' : '<a class="btn ok" href="' + SP.exam + cid + '" data-again>לנסות שוב</a>') +
          '<a class="link" href="' + close + '">חזרה למסלול</a></div></div>');
        var again = document.querySelector('[data-again]'); if (again) again.addEventListener('click', function (e) { e.preventDefault(); route(true); });
        var gc = document.querySelector('[data-go-ch]'); if (gc) gc.addEventListener('click', function () { VIEW.chapter = gc.getAttribute('data-go-ch'); VIEW.part = partOf(VIEW.chapter); });
      } });
    }).catch(function () { shell(close, 'מבחן תרגול', '<div class="empty"><h2>המבחן לא נטען</h2><p>כדאי לנסות שוב בעוד רגע.</p><a class="btn pri" href="">לנסות שוב</a></div>'); });
  }

  /* ---------- the daily practice of the campus: one practice for all the digital courses ---------- */
  function cards() {
    if (!CARDS) CARDS = fetch('data/' + C.id + '-cards.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      var m = {}; (d.cards || []).forEach(function (c) { c.type = 'mcq'; m[c.id] = c; }); return m;
    });
    CARDS.catch(function () { CARDS = null; });
    return CARDS;
  }
  function practiceScreen(more) {                 /* more: five questions of what was learnt, also when nothing waits */
    var s = state(), pr = practice(s), close = '#/';
    if (more && pr.k !== 'new' && pr.k !== 'due') pr = { k: 'free' };
    if (pr.k === 'new') {
      var n0 = nowStep(s);
      shell(close, 'החזרה היומית', '<div class="done-s"><span class="done-ic sun">' + ic('flame') + '</span><h1>החזרה היומית מתחילה אחרי השיעור הראשון</h1>' +
        '<p>כל שיעור שמסיימים מוסיף לכאן שאלות קצרות. כל יום חוזרים רק על מה שעומד להישכח, כחמש דקות, ויום כזה שומר על הרצף.</p>' +
        '<div class="done-a">' + (n0.L ? '<a class="btn ok" href="' + lessonHref(n0.ch, n0.L) + '">' + (anyStarted(s) ? 'ממשיכים בשיעור' : 'לשיעור הראשון') + '</a>' : '') + '<a class="link" href="#/">לקמפוס</a></div></div>');
      return;
    }
    shell(close, 'החזרה היומית', '<p class="mut">טוען את השאלות…</p>');
    cards().then(function (all) {
      if (!/^#\/practice/.test(location.hash)) return;
      var st = state(), now = Date.now(), ids;
      var known = Object.keys(st.cards).filter(function (id) { return all[id]; });
      if (pr.k === 'due') ids = known.filter(function (id) { return st.cards[id].due <= now; }).sort(function (a, b) { return st.cards[a].due - st.cards[b].due; }).slice(0, REVIEW_CAP);
      else if (pr.k === 'free') ids = shuffled(known.length).map(function (k) { return known[k]; }).slice(0, 5);
      else ids = [];
      if (!ids.length) return practiceDone(0, 0, true);
      var qs = [], steps = ids.map(function (id, k) {
        return { kind: 'quiz', next: k === ids.length - 1 ? 'סיום' : 'לשאלה הבאה', render: function (host) {
          var c = all[id], q = qs[k] = Question(c), chp = chapter(c.ch);
          host.innerHTML = '<div class="quizq"><span class="kick">' + esc((chp ? C.name + ', פרק ' + chp.num + ': ' + chp.short : C.name)) + '</span>' + q.html() + '</div>';
          return { q: q };
        }, answered: function (q) { rateCard(all[id], q.ok ? 3 : 1, q.ok); } };
      });
      player({ close: close, label: 'ההתקדמות בחזרה', steps: steps, at: 0, left: function (i) { return (i + 1) + ' מתוך ' + ids.length; }, done: function () {
        practiceDone(qs.filter(function (q) { return q && q.ok; }).length, ids.length, false, pr.k);
      } });
    }).catch(function () { shell(close, 'החזרה היומית', '<div class="empty"><h2>השאלות לא נטענו</h2><p>כדאי לנסות שוב בעוד רגע.</p><a class="btn pri" href="">לנסות שוב</a></div>'); });
  }
  function practiceDone(right, of, nothing, kind) {
    var s = state(), n = streak(s), wk = week(s), nw = nowStep(s), doneToday = practice(s).k === 'done';
    shell('#/', 'החזרה היומית', '<div class="done-s"><span class="done-ic sun big-flame">' + ic('flame') + '<b class="num">' + n + '</b></span>' +
      '<h1>' + (nothing ? (doneToday ? 'החזרה של היום הושלמה' : 'אין היום שאלות לחזרה') : kind === 'free' ? 'עוד חמש שאלות מאחורייך' : wk.today ? 'הרצף נשמר: ' + daysWord(n) : 'החזרה הושלמה') + '</h1>' +
      (of ? '<p class="score num">' + right + ' מתוך ' + of + '</p><p>' + (right === of ? 'כל השאלות ישבו. הן יחזרו בעוד כמה ימים.' : 'מה שלא ישב יחזור כבר מחר, ומה שישב יחזור בעוד כמה ימים.') + '</p>' : '<p>השאלות הבאות יחזרו ביום שבו הן עומדות להישכח.</p>') +
      '<div class="week" role="img" aria-label="' + esc(wk.say) + '">' + wk.html + '</div>' +
      '<div class="done-a">' + (nw.L ? '<a class="btn ok" href="' + lessonHref(nw.ch, nw.L) + '">ממשיכים בשיעור, ' + minText(nw.left) + '</a>' : '') +
      (Object.keys(s.cards).length ? '<a class="btn ghost" href="#/practice/more" data-more>עוד חמש שאלות</a>' : '') + '<a class="link" href="#/">לקמפוס</a></div></div>');
    var mo = document.querySelector('[data-more]');
    if (mo && location.hash === '#/practice/more') mo.addEventListener('click', function (e) { e.preventDefault(); route(true); });
  }

  /* ---------- the in-person system of Apollo: "a campus of one course", in the same screens ----------
     Its home answers what the research found missing on the old one: what is on now, whether today's attendance is
     marked, what to learn next, and the course's own daily practice. The schedule is the course calendar
     (/api/apollo-schedule, the same answer as the schedule page; a sample calendar is never shown as if it were real),
     attendance is campus.my_attendance() (trainees). Open to the course's trainees and staff, and to admins.
     [Apollo adaptation] the in-person system of Apollo. */
  var TZ = 'Asia/Jerusalem', TODAY = { at: 0, cal: null, att: null };
  var BREAK = /^\s*(הפסקה|הפסקת|ארוחת|ארוחה|צהריים|זמן פנוי)/;
  function fmtT(ms, o) { o.timeZone = TZ; return new Intl.DateTimeFormat('he-IL', o).format(ms); }
  function hm(ms) { return fmtT(ms, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); }
  function dayOf(ms) { return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(ms); }
  function whenOf(ms) {
    var d = dayOf(ms), now = Date.now();
    if (d === dayOf(now)) return 'היום ב-' + hm(ms);
    if (d === dayOf(now + DAY)) return 'מחר ב-' + hm(ms);
    return fmtT(ms, { weekday: 'long' }) + ', ' + fmtT(ms, { day: 'numeric', month: 'numeric' }) + ', ב-' + hm(ms);
  }
  function tileIn(icn, tone, k, t, sm) {
    return '<span class="tile-n" style="background:var(--' + tone + 's);color:var(--' + tone + 'i)">' + ic(icn) + '</span><span class="grow">' +
      (k ? '<small class="k">' + esc(k) + '</small>' : '') + '<b>' + esc(t) + '</b>' + (sm ? '<small>' + esc(sm) + '</small>' : '') + '</span>';
  }
  function sbar(on, s) {
    var pills = [['#/sys', 'הבית'], ['#/sys/course', 'המסלול'], [SYS_LINKS.schedule, 'לוח הזמנים'], [SYS_LINKS.checkin, 'נוכחות'], [SYS.practice, 'תרגול יומי']];
    return '<header class="cbar"><a class="cbrand" href="#/sys">' + LOGOS + '<b>אפולו</b><small class="only-d">מחזור י״ח · קורס פרונטלי</small></a>' +
      '<nav class="pills only-d" aria-label="ניווט ראשי">' + pills.map(function (p) { return '<a class="pill' + (p[0] === on ? ' on' : '') + '" href="' + p[0] + '"' + (p[0] === on ? ' aria-current="page"' : '') + '>' + esc(p[1]) + '</a>'; }).join('') + '</nav>' +
      '<span class="grow"></span>' + streakPill(s) + themeBtn() + avatar() + '</header>';
  }
  /* the schedule: now (and what follows it today), else the next session */
  function calTile(b) {
    if (!b) return { k: 'לוח הזמנים', t: 'בודקים מה עכשיו…' };
    if (b.failed || !b.ok) return { k: 'לוח הזמנים', t: 'מה עכשיו ומה הבא', s: 'לוח הזמנים לא נטען כאן, ואפשר לפתוח אותו' };
    if (b.source !== 'calendar') return { k: 'לוח הזמנים', t: 'יומן הקורס עוד לא חובר', s: 'כשיחובר, יופיע כאן מה עכשיו ומה הבא' };
    var now = Date.now();
    var ev = (b.events || []).filter(function (e) { return !e.allDay && !e.staff && !BREAK.test(e.title || ''); })
      .map(function (e) { return { t: e.title || '', loc: e.location || '', s: Date.parse(e.start), e: Date.parse(e.end) }; })
      .filter(function (e) { return e.e > now && e.s - now < 14 * DAY; })
      .sort(function (x, y) { return x.s - y.s; });
    var cur = ev.filter(function (e) { return e.s <= now; })[0], nx = ev.filter(function (e) { return e.s > now; })[0];
    if (cur) return { hot: true, k: 'עכשיו · עד ' + hm(cur.e), t: cur.t, s: [cur.loc, nx && dayOf(nx.s) === dayOf(now) ? 'אחר כך, ב-' + hm(nx.s) + ': ' + nx.t : ''].filter(Boolean).join(' · ') };
    if (nx) return { k: 'הבא · ' + whenOf(nx.s), t: nx.t, s: nx.loc };
    return { k: 'לוח הזמנים', t: 'אין שיעורים בשבועיים הקרובים' };
  }
  /* attendance, for a trainee: marked, still open, or when it opens. A mark the staff set otherwise is not repeated here. */
  function attTile(at) {
    if (!at || !at.enrolled) return null;
    var w = at.window || {}, m = at.mark;
    if (m && (m.status === 'present' || m.status === 'late')) return { ok: true, k: 'נוכחות היום', t: m.status === 'late' ? 'סומנה, באיחור' : 'סומנה', s: 'אין צורך לעשות דבר' };
    if (m) return null;
    if (at.state === 'open' || at.state === 'late') return { hot: true, k: 'נוכחות היום', t: 'עוד לא סימנת "אני כאן"', s: 'מסמנים כשמגיעים לבסיס' + (w.until ? ', עד ' + (at.state === 'late' && w.late_until ? w.late_until : w.until) : '') };
    if (at.state === 'before' && w.from) return { k: 'נוכחות היום', t: 'הסימון נפתח ב-' + w.from, s: 'מסמנים "אני כאן" כשמגיעים לבסיס' };
    return null;
  }
  function paintToday() {
    var tc = document.getElementById('tCal'), ta = document.getElementById('tAtt'), o, a;
    if (tc) { o = calTile(TODAY.cal); tc.className = 'tile' + (o.hot ? ' hot' : ''); tc.innerHTML = tileIn('calendar', 'pri', o.k, o.t, o.s); }
    if (ta) {
      a = attTile(TODAY.att);
      ta.hidden = !a;
      if (a) { ta.className = 'tile' + (a.hot ? ' hot' : a.ok ? ' ok' : ''); ta.innerHTML = tileIn(a.ok ? 'check' : 'pin', a.ok ? 'ok' : 'teal', a.k, a.t, a.s); }
    }
  }
  function loadToday() {
    var A = window.CampusAuth, h = hint() || {};
    if (TODAY.at && Date.now() - TODAY.at < 60000) return paintToday();     /* asked in the last minute: the answer is (or will be) here */
    TODAY.at = Date.now();
    if (!A || !A.session) { TODAY.cal = { failed: true }; return paintToday(); }
    A.session().then(function (ss) {
      if (!ss || !ss.access_token) return null;
      return fetch('../api/apollo-schedule', { headers: { Authorization: 'Bearer ' + ss.access_token }, cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; });
    }).then(function (b) { TODAY.cal = b || { failed: true }; }, function () { TODAY.cal = { failed: true }; }).then(paintToday);
    if ((h.k || h.t) && A.rpc) A.rpc('my_attendance').then(function (x) { TODAY.att = x || null; }, function () { TODAY.att = null; }).then(paintToday);
  }
  function sysHome() {
    var s = state(), pr = practice(s), h = hint() || {}, n = nowStep(s), done = courseDone(s), hk = hook(s, pr, 'top'), wk = week(s);
    var line = n.L ? 'להיום: ' + (pr.k === 'due' ? 'התרגול של הקורס ושיעור אחד, בערך ' : 'שיעור אחד, בערך ') + minText(n.left) + '.' : 'כל השיעורים שעלו עד עכשיו מאחורייך.';
    var soft = pr.k === 'done' ? 'המפגש של היום הושלם. הבא מחר.' : 'נפתח אחרי הבדיקה של השיעור הראשון';
    APP.innerHTML = sbar('#/sys', s) +
      '<main class="wrap" id="main"><div class="hello"><h1>' + esc(hello()) + '</h1><p>' + esc('אפולו, מחזור י״ח. ' + line) + '</p></div>' +
      '<section class="tiles today" aria-label="היום בקורס">' +
        '<a class="tile" id="tCal" href="' + SYS_LINKS.schedule + '">' + tileIn('calendar', 'pri', 'לוח הזמנים', 'בודקים מה עכשיו…') + '</a>' +
        '<a class="tile" id="tAtt" href="' + SYS_LINKS.checkin + '" hidden></a></section>' +
      hk + hero(s, 'course') +
      (hk ? '' : '<a class="tile wide" href="' + SYS.practice + '">' + tileIn(pr.k === 'done' ? 'check' : 'flame', 'sun', '', 'התרגול היומי של הקורס', soft) +
        '<span class="week sm" role="img" aria-label="' + esc(wk.say) + '">' + wk.html + '</span></a>') +
      '<div class="sec-h"><h2>בקורס</h2></div><div class="tiles">' +
        '<a class="tile" href="#/sys/course">' + tileIn('path', 'pri', '', 'המסלול של הקורס', done + ' מתוך ' + C.chapters.length + ' פרקים' + (n.L ? ' · עכשיו בפרק ' + n.ch.num : '')) + '</a>' +
        '<a class="tile" href="' + SYS_LINKS.me + '">' + tileIn('user', 'teal', '', 'האזור האישי', 'ההתקדמות שלך בקורס והפרטים שלך') + '</a>' +
        '<a class="tile" href="' + SYS_LINKS.riki + '">' + tileIn('chat', 'vio', '', 'מלמדים את ריקי', 'מסבירים לה נושא, ורואים איפה עוד יש פערים') + '</a>' +
        (h.s || h.a ? '<a class="tile" href="' + SYS_LINKS.staff + '">' + tileIn('users', 'coral', '', 'מערכת המפקדים', 'החניכים, הנוכחות וההערות') + '</a>' : '') +
      '</div>' +
      '<a class="side-link" href="#/">' + ic('grid') + '<span class="grow"><b>קמפוס חלל</b><small>הקורסים הדיגיטליים, ללימוד עצמי</small></span>' + ic('chev') + '</a>' +
      '</main>' + tabbar('#/sys', pr);
    loadToday();
  }
  /* someone who is not in the course: what the system is, and how to join */
  function sysGate() {
    var s = digState(), pr = practice(s);
    APP.innerHTML = cbar('', s) + '<main class="wrap narrow" id="main">' +
      '<a class="back" href="#/in-person">' + ic('chev', 'flip') + 'לקורסים הפרונטליים</a>' +
      '<div class="empty"><span class="done-ic sun">' + ic('users') + '</span><h1>מערכת הקורס פתוחה לחניכי הקורס ולסגל</h1>' +
      '<p>מערכת אפולו של מחזור י״ח שומרת את לוח הזמנים, הנוכחות, התרגול וההתקדמות של הקורס. משתתפי הקורס מגישים בקשת הצטרפות מהחשבון, והסגל מאשר אותה.</p>' +
      '<a class="btn pri" href="../account/index.html">לבקשת הצטרפות</a></div></main>' + tabbar('', pr);
  }

  /* ---------- the router ---------- */
  function route(force) {
    var h = location.hash || '#/', m, sys = /^#\/sys(\/|$)/.test(h), was = SP;
    dropLeave();
    APP.onclick = null;
    SP = sys ? SYS : DIG;
    if (SP !== was) VIEW = { part: null, chapter: null };
    if (sys && !member()) { SP = DIG; sysGate(); }
    else if ((m = /^#\/(?:sys\/)?lesson\/(ap\d\d)\/(L\d+)$/.exec(h))) lesson(m[1], m[2]);
    else if ((m = /^#\/(?:sys\/)?exam\/(ap\d\d)$/.exec(h))) exam(m[1]);
    else if (h === '#/sys/course') course();
    else if (sys) sysHome();
    else if (h === '#/practice' || h === '#/practice/more') practiceScreen(h === '#/practice/more');
    else if (h === '#/in-person') inPerson();
    else if (h === '#/course/' + C.id) course();
    else campus();
    APP.removeAttribute('aria-busy');
  }
  var lastHash = null;
  function go() { var h = location.hash; if (h !== lastHash) { lastHash = h; window.scrollTo(0, 0); } route(); }
  function quiet() { return !document.body.classList.contains('in-player'); }   /* a lesson in the middle is not drawn again */
  function start() {
    fetch('data/apollo.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      C = d; DIG.course = '#/course/' + C.id; go();
      window.addEventListener('hashchange', go);
      document.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-theme-set],[data-theme-flip]'); if (!b) return;
        setTheme(b.hasAttribute('data-theme-flip') ? (R.getAttribute('data-theme') === 'light' ? 'dark' : 'light') : b.getAttribute('data-theme-set'));
      });
      document.addEventListener('campus:acct', function () { if (quiet()) route(); });          /* the account note arrived: the name */
      window.addEventListener('pageshow', function (e) { if (e.persisted && quiet()) route(); });
      window.addEventListener('storage', function (e) {
        if (e.key === 'campus:theme' && e.newValue) setTheme(e.newValue);
        else if ((e.key === STATE_KEY || (SP.sys && /^campus:/.test(e.key || ''))) && quiet()) route();
      });
    }).catch(function () {
      APP.innerHTML = '<main class="wrap"><div class="empty"><h1>הקמפוס לא נטען</h1><p>כדאי לרענן את העמוד בעוד רגע.</p><a class="btn pri" href="">לרענן</a></div></main>';
      APP.removeAttribute('aria-busy');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
