/* "המסלול": the new experience of the campus, the home of the DIGITAL courses (TEMPORARY behind the old / new switch,
   engine/ui.js, until the whole site moves to it at once).
   Screens, as in the approved mockups (maslul-design), with the way of learning from the research:
     #/                       "הקורסים שלי", the campus home: hello, the daily practice when it waits, one "continue", my
                              courses, the other courses of the campus, and (an appendix) the systems of in-person courses
     #/course/<course>        the course home: the wheel of the chapters of all the parts; a chapter opens straight away
     #/lesson/<chapter>/<stage>   a chapter, stage by stage on one axis (the chapter page of the previous system, cut by
                              topic): open (its opening), L<k> (one topic read top to bottom: its video, the reading with
                              its checks, a short quiz, Riki, back up to the video), sum (the summary and the practice exam)
     #/exam/<chapter>         the practice exam of a chapter ("מבחן תרגול", from 70)
     #/practice               "סטריק": the daily practice of the CAMPUS, one for all the digital courses: the streak, what
                              waits today and in each course; /go runs today's session, /more five more questions
     #/me                     the personal area: the progress in every course, my details (edited here), my roles
     #/settings               the settings (the gear attached to the user button): display, account, help, privacy
     #/contact, #/request-course   a message to the campus team, and the request for a new course (a short questionnaire)
     #/manage                 for admins, course owners and commanders: people and permissions, courses, a commander's people, inquiries (maslul/manage.js)
     #/in-person              the in-person courses, kept apart: each has its own system (schedule, attendance, practice)
   The in-person system of Apollo is "a campus of one course" in the same screens, under #/sys:
     #/sys                    its home: what is on now (the course calendar), today's attendance, the course's own daily
                              practice, one "continue", and the rest of the system
     #/sys/course, #/sys/lesson/<chapter>/<L>, #/sys/exam/<chapter>   the same screens, on the record of the in-person
                              system (the keys its chapter pages keep), so its commanders see the progress
     #/sys/schedule, #/sys/checkin   the course calendar and the trainee's attendance
     #/sys/practice           the course's own daily practice (the ladder of 3, 7, 14, 30 days); /go runs today's
                              session, /ch/<apollo-NN> extra practice of one chapter
     #/sys/me                 the personal area: progress lesson by lesson, results, memory, achievements, my details
     #/sys/riki               Riki: teach a lesson to a virtual student and see what is still missing; /<apollo-NN>/<tk>
                              opens one lesson. A topic opens at a sub-topic with /s<k> (#/sys/lesson/ap03/L2/s4).
   Content: data/<course>.json and data/<course>-cards.json (tools/build_maslul.py), and the campus pack of a chapter
   (hub/packs/<course>/<chapter>.json) when a lesson opens.
   Progress: the same record the current campus keeps (localStorage etz7-state:solo, hub/app.js store: topics, cards with
   the same spaced-repetition schedule, evidence, days), so the two designs see the same progress.
   [core] the campus screens are the method of every digital course; nothing there belongs to one course but its data.
   [Apollo adaptation] #/sys: the in-person system of Apollo (its record, calendar, attendance and links). */
(function () {
  'use strict';
  var R = document.documentElement, APP = document.getElementById('app');
  /* ?to=<screen>: the site's address and the server's door (an address of the previous version) send people here with it;
     it becomes the address of that screen, so there is ONE address per screen (#/...), and a reload stays there. */
  (function () {
    var m = /[?&]to=([\w%\/-]+)/.exec(location.search), h = /^#\//.test(location.hash) ? location.hash : '';
    if (!m) return;
    try { m[1] = decodeURIComponent(m[1]); } catch (e) { return; }          /* a server may write "/" as %2F */
    try { history.replaceState(null, '', location.pathname + (h || '#/' + m[1].replace(/^\/+|\/+$/g, ''))); } catch (e) { /* ignore */ }
  })();
  var STATE_KEY = 'etz7-state:solo', DAY = 864e5, REVIEW_CAP = 20;
  var C = null;                                   /* the course outline of the screen that is open (route() picks it) */
  /* ---------- the courses of the campus [core] ----------
     The campus holds many digital courses (data/catalog.json, built from courses/courses.json by tools/build_maslul.py;
     adding one: docs/adding-a-course.md). Each has its outline (data/<course>.json); a chapter id (ap01) carries the
     course's own prefix, so one record and one daily practice hold the chapters of every course. A course in "draft" is
     shown to admins only, to check it on the live site before it opens. The in-person system (#/sys) is Apollo's. */
  var CAT = [];                                   /* the catalog, in order */
  var SYS_COURSE = 'apollo';                      /* [Apollo adaptation] the course of the in-person system */
  var COURSES = {};                               /* course id -> outline (with .cat, its catalog row) */
  var CH_OF = {};                                 /* chapter id -> the outline of its course */
  /* The account note (campus-auth.js) carries what the database says of the courses: h hidden, x by invitation, e the ones
     this account is enrolled in, o the ones it is responsible for. A hidden course is drawn for its managers only, and a
     course by invitation is locked to who was not invited. Both are a matter of display: the door of the materials is
     the same for every course (docs/campus-roles.md). Until the note has them, the catalog alone decides. */
  function cz() { return (hint() || {}).cz || {}; }
  function has(list, id) { return (list || []).indexOf(id) >= 0; }
  function runs(c) { return !!(hint() || {}).a || has(cz().o, c.cat.id); }          /* an admin, or responsible for this course */
  function seen(c) {
    if (!c) return false;
    if (c.cat.status === 'draft') return !!(hint() || {}).a;
    return c.cat.status === 'live' && (!has(cz().h, c.cat.id) || runs(c));
  }
  function locked(c) { return !!c && has(cz().x, c.cat.id) && !has(cz().e, c.cat.id) && !runs(c); }
  /* [Apollo adaptation] A trainee of the in-person course learns its course in the course system only (the user,
     2026-12-20: trainees and self-learners are two separate audiences, and the staff of the course see only the record
     of the system). For such an account the campus's copy of that course leads to the system: its card, its "continue"
     and every address of its lessons (route()). The staff, an admin and who runs the digital course keep both, and the
     campus record that such an account already has stays as it is. */
  function away(c) { var h = hint() || {}; return !!c && c === COURSES[SYS_COURSE] && !!h.t && !h.a && !h.s && !h.g && !runs(c); }
  function courseHref(c) { return away(c) ? '#/sys' : '#/course/' + c.id; }
  function manages() { var h = hint() || {}; return !!(h.a || h.o || h.cm); }       /* the management screens (#/manage): an admin, who is responsible for a course, a commander */
  function manageWord(long) { var h = hint() || {}; return h.a || h.o ? (long ? 'ניהול הקמפוס' : 'ניהול') : 'האנשים שלי'; }   /* the row's name: an account that is only a commander has its people there */
  function digCourses() { return CAT.map(function (e) { return COURSES[e.id]; }).filter(function (c) { return seen(c) && !locked(c); }); }
  function shownCourses() { return CAT.map(function (e) { return COURSES[e.id]; }).filter(seen); }   /* with the locked ones, for the list */
  function use(c) { if (c) { C = c; DIG.course = '#/course/' + c.id; } return C; }
  function courseNow(s) {                         /* the course the learner is in: of the last chapter, else the first open */
    function here(c) { return seen(c) && !locked(c) && !away(c); }      /* a course learnt in its system is the last choice */
    function begun(c) { return !!(s && s.topics) && c.chapters.some(function (ch) { var p = progress(s, ch); return p.done || p.started; }); }
    var c = s && s.topic && CH_OF[s.topic];
    if (here(c)) return c;
    c = s && s.course && COURSES[s.course];
    if (here(c)) return c;
    var open = digCourses().filter(here), sys = COURSES[SYS_COURSE];
    /* ...but it stays this learner's course, and the home leads to its system, until they start another course of the campus */
    if (away(sys) && seen(sys) && !locked(sys) && !open.some(begun)) return sys;
    return open[0] || digCourses()[0] || sys || C;
  }
  function inCourse(c, fn) { var was = C; use(c); try { return fn(); } finally { use(was); } }
  var CARDS = null;                               /* id -> review question, for the daily practice */
  var PACKS = {};                                 /* chapter id -> pack (promise), loaded when a lesson opens */
  var VIEW = { part: null, chapter: null };       /* what the course screen shows, when the learner picks a part or a chapter */
  var LEAVE = null;                               /* what the open screen must undo when another one opens */
  var CLEAN = [];                                 /* what the open step must undo when the next step is drawn (listeners of its simulations) */
  function flush() { CLEAN.splice(0).forEach(function (f) { try { f(); } catch (e) {} }); }
  /* the two spaces of the same screens: the campus of the digital courses, and the system of the in-person course, with
     its own record, its own daily practice, the schedule, the attendance, Riki and, for its staff, the commanders' system
     and the dashboard. */
  var SYS_LINKS = { schedule: '#/sys/schedule', checkin: '#/sys/checkin', me: '#/sys/me',
    riki: '#/sys/riki', staff: '#/sys/staff', admin: '#/sys/admin', practice: '#/sys/practice' };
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
    mix: '<path d="M4 7h3.5c5 0 5 10 10 10H20M4 17h3.5c1.6 0 2.7-1 3.5-2.4M14 9.2C14.8 7.9 15.9 7 17.5 7H20M17.5 4.5 20 7l-2.5 2.5M17.5 14.5 20 17l-2.5 2.5"/>',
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
  IC.snow = '<path d="M12 2.5v19M3.8 7.3l16.4 9.4M3.8 16.7l16.4-9.4"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>';
  IC.bell = '<path d="M6 8.5a6 6 0 0 1 12 0c0 6.5 2.8 8.5 2.8 8.5H3.2S6 15 6 8.5"/><path d="M10.3 20.5a1.9 1.9 0 0 0 3.4 0"/>';
  IC.play = '<path d="M7.5 4.8v14.4L19 12z" fill="currentColor"/>';
  IC.chart = '<path d="M3.5 20.5h17"/><rect x="5" y="11" width="3.5" height="6.5" rx="1"/><rect x="10.25" y="6" width="3.5" height="11.5" rx="1"/><rect x="15.5" y="13.5" width="3.5" height="4" rx="1"/>';
  IC.cmd = '<path d="M12 3.5l7 3v5c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9v-5z"/><path d="M9 12l2 2 4-4"/>';
  IC.req = '<circle cx="9.5" cy="8" r="3.5"/><path d="M3 20a6.5 6.5 0 0 1 13 0"/><path d="M19 8v6M16 11h6"/>';
  IC.key = '<circle cx="8" cy="15.5" r="4"/><path d="M11 12.5 20 3.5M16.5 7l3 3M14 9.5l2 2"/>';
  /* nlm-media: the chapter's podcast, slides and notebook */
  IC.headphones = '<path d="M3.5 18v-6a8.5 8.5 0 0 1 17 0v6"/><rect x="3" y="13.5" width="5" height="7.5" rx="2"/><rect x="16" y="13.5" width="5" height="7.5" rx="2"/>';
  IC.slides = '<rect x="2.5" y="3.5" width="19" height="13" rx="2.5"/><path d="M12 16.5v4M8 20.5h8M7 8h6M7 11.5h10"/>';
  IC.pause = '<rect x="6.5" y="5" width="3.6" height="14" rx="1.2" fill="currentColor"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2" fill="currentColor"/>';
  IC.rw = '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 3.5v4.5h4.5"/>';
  IC.fw = '<path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 3.5v4.5h-4.5"/>';
  IC.ext = '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>';
  IC.search = '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.2-4.2"/>';
  IC.trophy = '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>';
  IC.gear = '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>';
  IC.mail = '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 6 8.5-6"/>';
  IC.plus = '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>';
  IC.out = '<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M15 16.5 19.5 12 15 7.5"/><path d="M19.5 12H9"/>';
  IC.inbox = '<path d="M3 13.5 5.5 5h13L21 13.5V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 13.5h5l1.5 2.5h5l1.5-2.5h5"/>';
  IC.edit = '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>';
  IC.list = '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>';
  IC.lock = IC.lock || '<rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
  IC.soon = '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>';
  function ic(n, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || IC.star) + '</svg>';
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ls(k) {
    if (PEEK) {                                  /* a commander looks at a trainee's record: read from it, never from this browser */
      var v = Object.prototype.hasOwnProperty.call(PEEK.state, k) ? PEEK.state[k] : null;
      try { return typeof v === 'string' ? JSON.parse(v) : v == null ? null : JSON.parse(JSON.stringify(v)); } catch (e) { return null; }
    }
    try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; }
  }
  var PEEK = null;
  function minText(m) { m = Math.max(1, Math.round(m)); return m === 1 ? 'דקה' : m + ' דקות'; }
  function plain(h) { var d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  var LOGO = document.getElementById('lgWord').innerHTML, MARK = document.getElementById('lgMark').innerHTML, EMBLEMS = document.getElementById('emblems').innerHTML;   /* the logo is drawn once, in engine/logo-word.svg and engine/logo-mark.svg */
  var LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו'];

  /* ---------- who: the account note of the campus (campus-auth.js), never a permission ---------- */
  function hint() { var A = window.CampusAuth; try { return (A && A.hint && A.hint()) || null; } catch (e) { return null; } }
  function member() { var h = hint(); return !!(h && (h.c || h.t || h.s || h.a)); }   /* in the in-person course (trainee, staff, lecturer) or an admin */
  function hello() {
    var h = new Date().getHours(), w = h >= 5 && h < 12 ? 'בוקר טוב' : h >= 12 && h < 17 ? 'צהריים טובים' : h >= 17 && h < 22 ? 'ערב טוב' : 'לילה טוב';
    var n = (hint() || {}).n;
    return n ? w + ', ' + n : w;
  }
  function avatar() {                            /* the user button: the personal area of the space, where my details are too */
    var n = (hint() || {}).n || '', sys = SP && SP.sys;
    return '<a class="av" href="' + (sys ? SYS_LINKS.me : '#/me') + '" aria-label="' + esc(n ? 'האזור האישי של ' + n : 'האזור האישי') + '">' + (n ? esc(n.trim().charAt(0)) : ic('user')) + '</a>';
  }
  /* The settings button (the user, 2026-12-20): not one more row of the navigation, but the gear every digital system has,
     attached to the user button: at the foot of the side bar on a wide screen, beside the user button at the top of a phone. */
  function setHref() { return SP && SP.sys ? '#/sys/settings' : '#/settings'; }
  function roleWord() {
    var h = hint() || {};
    if (SP && SP.sys) return h.a ? 'מנהל/ת מערכת' : h.l ? 'סגל בכיר' : h.s ? 'מפקד/ת' : h.g ? 'מרצה' : h.t ? 'חניך/ה' : '';
    return h.a ? 'מנהל/ת מערכת' : h.o ? 'אחראי/ת קורס' : h.cm ? 'מפקד/ת' : 'לומד/ת';
  }
  function gear(cls, on) {
    return '<a class="uset' + (cls ? ' ' + cls : '') + (on ? ' on" aria-current="page' : '') + '" href="' + setHref() + '" aria-label="הגדרות" title="הגדרות">' + ic('gear') + '</a>';
  }
  function userChip(here) {                      /* the foot of the side bar: who is signed in, and the gear */
    var h = hint() || {}, n = h.n || '', w = roleWord();
    return '<div class="uchip"><a class="uchip-me" href="' + (SP.sys ? SYS_LINKS.me : '#/me') + '" title="האזור האישי"><span class="av" aria-hidden="true">' + (n ? esc(n.trim().charAt(0)) : ic('user')) + '</span>' +
      '<span class="uchip-t"><b>' + esc(n || 'החשבון שלי') + '</b>' + (w ? '<small>' + esc(w) + '</small>' : '') + '</span></a>' + gear('', here === setHref()) + '</div>';
  }
  function userPill() { return '<span class="upill">' + avatar() + gear('upill-set') + '</span>'; }     /* the top of a screen */

  /* ---------- the record: the same one as the current campus (hub/app.js store) ---------- */
  function dayKey(d) { var x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  function blank() { return { v: 1, started: dayKey(Date.now()), course: null, cur: {}, topic: null, topics: {}, cards: {}, evidence: [], days: {}, sims: [], prefs: {} }; }
  function state() { return SP.sys ? sysState() : digState(); }
  function change(fn) { return SP.sys ? sysChange(fn) : digChange(fn); }
  /* ---------- the campus record and the account [core] ----------
     The record of this device stays where it was (etz7-state:solo). A copy of it is kept in campus:dig:solo, and
     campus-sync.js carries every campus:* key to the account and back, so the progress in the digital courses follows the
     learner between devices, and a second person who signs in on the same browser gets their own record, never the
     previous one's. The two copies differ only when the account's copy arrived from another device (or another account):
     then they meet here. Two copies of one learner are merged so that nothing learnt is lost on either side (digMerge);
     a record that belongs to another account is left aside, and the account's own copy is taken as it is.
     campus:dig:sum is the short summary of it that the commanders of the campus and those responsible for a course are
     shown: lessons and chapters per course, the last day of learning, the streak. Counts and dates only. */
  var DIG_KEY = 'campus:dig:solo', SUM_KEY = 'campus:dig:sum', DIG_MAX = 230000;
  function rawGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function rawSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function parseJ(v) { try { return JSON.parse(v); } catch (e) { return null; } }
  var UID_C = { raw: null, uid: '' };
  function syncUid() {                           /* whose progress this browser holds, as campus-sync.js wrote it down */
    var r = rawGet('campus-sync');
    if (r !== UID_C.raw) { UID_C.raw = r; UID_C.uid = String((parseJ(r) || {}).uid || ''); }
    return UID_C.uid;
  }
  function digShape(s) {
    if (!s || !s.v) return blank();
    ['topics', 'cards', 'days', 'cur', 'prefs'].forEach(function (k) { if (!s[k] || typeof s[k] !== 'object') s[k] = {}; });
    if (!Array.isArray(s.evidence)) s.evidence = [];
    return s;
  }
  function meNow() {                             /* the account signed in on this browser now; before it is known, whose progress the browser holds */
    var A = window.CampusAuth, id = '';
    try { id = (A && A.uid && A.uid()) || ''; } catch (e) { id = ''; }
    return String(id || syncUid());
  }
  function digForeign(s) { var u = meNow(); return !!(s && s.acct && u && s.acct !== u); }
  /* A record from before the account kept a copy carries no owner. It belongs to whoever this browser last synced as, and
     that is written on it now, while the page loads: before campus-sync.js can move the browser to another account. */
  (function () {
    var u = syncUid(), p = rawGet(STATE_KEY), m = rawGet(DIG_KEY), a = u && p ? parseJ(p) : null, b;
    if (a && a.v && !a.acct) {
      a.acct = u; var str = JSON.stringify(a);
      rawSet(STATE_KEY, str);
      if (m === p) { if (str.length <= DIG_MAX) rawSet(DIG_KEY, str); m = null; }
    }
    b = u && m ? parseJ(m) : null;
    if (b && b.v && !b.acct) { b.acct = u; rawSet(DIG_KEY, JSON.stringify(b)); }
  })();
  function canon(v) {                            /* one text for one content, whatever the order of the keys (the account stores them in its own order) */
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
    return JSON.stringify(v === undefined ? null : v);
  }
  function betterTest(x, y) { return !x ? y : !y ? x : y.pass && !x.pass ? y : x; }     /* a passed check stays passed */
  /* two copies of one learner's record: what was learnt on either device stays. The later copy gives the place and the
     preferences; lessons, results, review questions, evidence and learning days are joined. The same pair gives the same
     result on both devices, so they settle on one record. */
  function digMerge(a, b) {
    var sa = String(a.saved || ''), sb = String(b.saved || '');
    var late = sa > sb ? a : sa < sb ? b : canon(a) >= canon(b) ? a : b, early = late === a ? b : a;
    var out = JSON.parse(JSON.stringify(late));
    Object.keys(early).forEach(function (k) { if (out[k] == null && early[k] != null) out[k] = JSON.parse(JSON.stringify(early[k])); });
    if (early.started && (!out.started || early.started < out.started)) out.started = early.started;
    Object.keys(early.topics || {}).forEach(function (cid) {
      var te = early.topics[cid], to = out.topics[cid];
      if (!te || typeof te !== 'object') return;
      if (!to || typeof to !== 'object') { out.topics[cid] = JSON.parse(JSON.stringify(te)); return; }
      to.lessons = to.lessons || {};
      Object.keys(te.lessons || {}).forEach(function (lid) {
        var re = te.lessons[lid], ro = to.lessons[lid];
        if (!re || typeof re !== 'object') return;
        if (!ro || typeof ro !== 'object') { to.lessons[lid] = JSON.parse(JSON.stringify(re)); return; }
        if (re.done && (!ro.done || (typeof re.done === 'string' && typeof ro.done === 'string' && re.done < ro.done))) ro.done = re.done;
        if (ro.done) { if (ro.mstep != null || re.mstep != null) ro.mstep = 0; }
        else if ((+re.mstep || 0) > (+ro.mstep || 0)) ro.mstep = re.mstep;
        if ((+re.mtries || 0) > (+ro.mtries || 0)) ro.mtries = re.mtries;
        var pe = (re.parts && re.parts.pos) || {};
        Object.keys(pe).forEach(function (w) {
          ro.parts = ro.parts || {}; ro.parts.pos = ro.parts.pos || {};
          if ((+pe[w] || 0) > (+ro.parts.pos[w] || 0)) ro.parts.pos[w] = pe[w];
        });
        var t = betterTest(ro.test, re.test); if (t) ro.test = t;
      });
      var x = betterTest(to.test, te.test); if (x) to.test = x;
      if (te.proven && !to.proven) to.proven = te.proven;
      var nv = betterTest(to.nova, te.nova); if (nv) to.nova = nv;
    });
    Object.keys(early.cards || {}).forEach(function (id) {
      var ce = early.cards[id], co = out.cards[id];
      if (ce && (!co || (+ce.last || 0) > (+co.last || 0))) out.cards[id] = ce;
    });
    var seen = {}, ev = [];
    (out.evidence || []).concat(early.evidence || []).forEach(function (e) {
      if (!e || typeof e !== 'object') return;
      var k = canon(e); if (seen[k]) return; seen[k] = 1; ev.push([String(e.t || ''), k, e]);
    });
    ev.sort(function (p, q) { return p[0] < q[0] ? 1 : p[0] > q[0] ? -1 : p[1] < q[1] ? -1 : p[1] > q[1] ? 1 : 0; });
    out.evidence = ev.slice(0, 240).map(function (p) { return p[2]; });
    Object.keys(early.days || {}).forEach(function (d) { if ((+early.days[d] || 0) > (+out.days[d] || 0)) out.days[d] = early.days[d]; });
    if (Array.isArray(early.sims)) {
      if (!Array.isArray(out.sims)) out.sims = [];
      early.sims.forEach(function (x) { if (out.sims.indexOf(x) < 0) out.sims.push(x); });
    }
    return out;
  }
  var MEET = { p: null, m: null, out: null };
  function digMeet(p, m) {                       /* the copy of the account differs from the record of this device */
    if (MEET.p === p && MEET.m === m) return MEET.out == null ? null : digShape(parseJ(MEET.out));
    var b = parseJ(m), a = parseJ(p), str = null;
    if (b && b.v && !digForeign(b)) {            /* a copy that is still another account's (the browser has not moved yet) is left alone */
      var mine = !!(a && a.v) && !digForeign(a), shaped = digShape(b), out = mine ? digMerge(digShape(a), shaped) : shaped;
      var u = meNow(); if (u) out.acct = u;
      var same = canon(out) === canon(b);
      str = same ? m : JSON.stringify(out);
      rawSet(STATE_KEY, str);
      if (!same && str.length <= DIG_MAX) rawSet(DIG_KEY, str);
    }
    MEET = { p: p, m: m, out: str };
    return str == null ? null : digShape(parseJ(str));
  }
  function digState() {
    if (PEEK) return digShape(ls(STATE_KEY));
    var p = rawGet(STATE_KEY), m = rawGet(DIG_KEY);
    if (m != null && m !== p) { var x = digMeet(p, m); if (x) return x; }
    var s = digShape(parseJ(p));
    return digForeign(s) ? blank() : s;
  }
  function digChange(fn) {                       /* read fresh, change, write: another tab may have written meanwhile */
    var s = digState(), u = meNow(); fn(s); s.saved = new Date().toISOString();
    if (PEEK) return s;
    if (u) s.acct = u;
    var str = JSON.stringify(s);
    rawSet(STATE_KEY, str);
    if (str.length <= DIG_MAX) rawSet(DIG_KEY, str);
    digSum(s);
    return s;
  }
  /* when the screens open, and when the account's progress arrives: a record that was kept on this device before the
     account kept a copy gets its copy (and its owner), so it reaches the account without waiting for the next lesson */
  function digBind() {
    if (PEEK) return;
    var s = digState(), p = rawGet(STATE_KEY), a = parseJ(p), u = meNow(), m = rawGet(DIG_KEY);
    if (a && a.v && !digForeign(a)) {
      if (u && !a.acct) {                        /* nobody had synced on this browser when the page loaded: the record is this account's */
        a.acct = u; var was = p; p = JSON.stringify(a); rawSet(STATE_KEY, p);
        if (m === was) m = null;
      }
      if (m == null && p.length <= DIG_MAX) rawSet(DIG_KEY, p);
    }
    digSum(s);
  }
  /* what others are shown of this record (the commanders of the campus, who is responsible for a course): per course the
     lessons done and the chapters completed with the day of the last one, the last learning days and the streak that ended
     on the last of them. No answers, no results, no time. */
  function digSum(s) {
    if (PEEK || !CAT.length) return;
    var days = Object.keys(learnDays(s)).sort(), last = days[days.length - 1] || null, c = {}, any = false;
    CAT.forEach(function (e) {
      var o = COURSES[e.id]; if (!o) return;
      var done = 0, of = 0, pass = 0, at = '', started = false;
      o.chapters.forEach(function (ch) {
        var p = progress(s, ch), t = s.topics[ch.id] || {};
        done += p.done; of += p.of; if (p.passed) pass++; if (p.started) started = true;
        Object.keys(t.lessons || {}).forEach(function (lid) { var d = (t.lessons[lid] || {}).done; if (typeof d === 'string' && d > at) at = d; });
        if (t.test && typeof t.test.at === 'string' && t.test.at > at) at = t.test.at;
      });
      if (done || pass || started) { c[e.id] = { l: [done, of], ch: [pass, o.chapters.length], at: at && isFinite(Date.parse(at)) ? dayKey(at) : null }; any = true; }
    });
    if (!any && !last) return;
    var sum = { v: 1, c: c, day: last, streak: streakOn(s, last), days: days.slice(-14) }, cur = parseJ(rawGet(SUM_KEY));
    if (!cur || canon(cur) !== canon(sum)) rawSet(SUM_KEY, JSON.stringify(sum));      /* the same content in the account's order of keys is left as it is */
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
  function put(k, v) { if (PEEK) return; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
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
  function chapter(id) { var o = CH_OF[id]; return o ? o.chapters.filter(function (c) { return c.id === id; })[0] || null : null; }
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
    var want = s.topic && chapter(s.topic);      /* (in #/sys a chapter read through whose exam the staff have not opened yet waits, and the path goes on) */
    function open(c) { return !progress(s, c).proven && !waitsExam(s, c); }
    if (want && CH_OF[want.id] === C && open(want)) return want;
    return C.chapters.filter(open)[0] || C.chapters.filter(function (c) { return !progress(s, c).proven; })[0] || C.chapters[C.chapters.length - 1];
  }
  function nowStep(s) {
    var ch = current(s), pr = progress(s, ch), L = pr.next;
    if (!L) return { ch: ch, L: null, f: 1, left: 0, i: pr.of, test: !pr.passed };
    var f = lessonF(lessonRec(s, ch.id, L.id));
    return { ch: ch, L: L, f: f, left: Math.max(1, Math.round(L.min * (1 - f))), i: ch.lessons.indexOf(L) + 1, test: false };
  }
  function partOf(id) { for (var i = 0; i < C.parts.length; i++) if (C.parts[i].ids.indexOf(id) >= 0) return i; return 0; }
  /* the stations of a part: its chapters, and the chapters still in preparation (grey, not a link) in the order of their
     numbers. A chapter in preparation lights up by itself when it is built (tools/build_maslul.py, soon_parts). */
  function stations(P) {
    return P.ids.map(chapter).filter(Boolean).concat((P.soon || []).map(function (x) { return { soon: true, num: x.num, n: x.n, short: x.short, why: x.why }; }))
      .sort(function (a, b) { return (+a.num || 0) - (+b.num || 0); });
  }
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
  function streakOn(s, day) {                    /* the run of learning days that ends on that day (for the summary others are shown) */
    if (!day) return 0;
    var days = learnDays(s), n = 0, d = new Date(day + 'T12:00:00');
    while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  /* the streak of the in-person system: a day counts after the day's full practice session; Friday and Saturday never
     break it; a missed weekday uses a freeze (one to start, one more per 7 counted days, at most 2). As campus/review.js. */
  function rest(d) { return ((d + 4) % 7 + 7) % 7 >= 5; }
  function sysStreak() { return rvStreak(srs()).n; }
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
    var mine = {}; digCourses().forEach(function (o) { o.chapters.forEach(function (c) { mine[c.id] = 1; }); });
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
    LOOK_T = null;
    R.setAttribute('data-theme', t);
    try { localStorage.setItem('campus:theme', t); } catch (e) {}
    barColor();
    [].forEach.call(document.querySelectorAll('[data-theme-set]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === t)); });
    var tb = document.getElementById('themeBtn'); if (tb) tb.innerHTML = ic(t === 'light' ? 'moon' : 'sun');
    if (GL && GL.pk && document.getElementById('glBody')) {                   /* the drawings of the glossary are drawn again in the new colours */
      [].forEach.call(document.querySelectorAll('#glBody .gl-v[data-v]'), function (v) { if (v.firstChild) { v.style.minHeight = v.offsetHeight + 'px'; v.innerHTML = ''; } });
      glViz();
    }
  }
  function themeBtn() { return '<button class="iconbtn nav-flip" type="button" id="themeBtn" data-theme-flip aria-label="מעבר בין בהיר לכהה">' + ic(R.getAttribute('data-theme') === 'light' ? 'moon' : 'sun') + '</button>'; }   /* the narrow side bar */
  function themeSeg() {
    return '<div class="seg" role="group" aria-label="מצב תצוגה"><button type="button" data-theme-set="light" aria-pressed="' + (R.getAttribute('data-theme') === 'light') + '">' + ic('sun') + 'בהיר</button><button type="button" data-theme-set="dark" aria-pressed="' + (R.getAttribute('data-theme') !== 'light') + '">' + ic('moon') + 'כהה</button></div>';
  }

  /* ---------- the look: what each learner picks for their own campus (settings, "העיצוב שלי") ----------
     Kept as one JSON value, campus:look = {c: colours, b: the sky behind the screens, f: font},
     so campus-sync.js carries it to the account and the look is the same on every device; day or night stays with the
     device (campus:theme). The colours are looks.css (engine/looks.json) under data-look, the sky is a picture there under
     data-sky, the font is --m-font under data-font (app.css): a look never changes a screen, a size or a word, and the logo
     is one for everybody. A world is colours and a sky that go together, with their day or night, in one press. The pictures
     of the courses are not a part of it: each course has its own (coverArt).
     index.html sets all of it before the first paint. How to add any of these: docs/looks.md. */
  var LOOK_KEY = 'campus:look';
  var LOOKS = [{ id: 'campus', n: 'כחול קמפוס' }];                              /* and those of data/catalog.json (loadData), as are the next two */
  var SKIES = [{ id: 'none', n: 'חלק' }], WORLDS = [];
  var FONTS = [{ id: 'rubik', n: 'רוביק' }, { id: 'google', n: 'גוגל סאנס' }, { id: 'heebo', n: 'חיבו' }, { id: 'fredoka', n: 'פרדוקה' }];
  var LOOK_SEEN = null;                                                       /* the value the screen shows now */
  function lookRaw() { try { return localStorage.getItem(LOOK_KEY) || ''; } catch (e) { return ''; } }
  function lookNow() {
    var o = null;
    try { o = JSON.parse(lookRaw() || 'null'); } catch (e) {}
    function known(list, id) { return list.some(function (x) { return x.id === id; }) ? id : list[0].id; }
    o = o || {};
    return { c: known(LOOKS, o.c), b: known(SKIES, o.b), f: known(FONTS, o.f) };
  }
  function lookShow() {
    var k = lookNow(); LOOK_SEEN = lookRaw();
    [['data-look', k.c, 'campus'], ['data-sky', k.b, 'none'], ['data-font', k.f, 'rubik']].forEach(function (x) { if (x[1] === x[2]) R.removeAttribute(x[0]); else R.setAttribute(x[0], x[1]); });
    barColor(); lookMark(k);
  }
  function worldOn(k, w) { return k.c === w.c && k.b === w.b; }
  function lookMark(k) {                                                     /* the samples of what is picked are marked */
    [].forEach.call(document.querySelectorAll('[data-pick]'), function (b) {
      var v = b.getAttribute('data-pick').split(':');
      b.setAttribute('aria-pressed', String(v[0] === 'w' ? WORLDS.some(function (w) { return w.id === v[1] && worldOn(k, w); }) : k[v[0]] === v[1]));
    });
  }
  function barColor() {                                                      /* the browser's own bar takes the ground of the screen */
    var m = document.querySelector('meta[name="theme-color"]'), c = getComputedStyle(document.body).backgroundColor, v = (c.match(/[\d.]+/g) || []).slice(0, 3);
    /* a mixed colour (the ground under a sky) reads as color(srgb 0.1 0.2 0.3), which the bar does not take */
    if (m && v.length === 3) m.setAttribute('content', '#' + v.map(function (n) { return ('0' + Math.round(/^color/.test(c) ? n * 255 : +n).toString(16)).slice(-2); }).join('').toUpperCase());
  }
  /* a pick is marked at once and shows spreading from the finger; the screen itself is not drawn again */
  function lookPick(what, id, x, y) {
    var k = lookNow(), w = what === 'w' && WORLDS.filter(function (o) { return o.id === id; })[0];
    if (w) lookSet({ c: w.c, b: w.b, f: k.f }, w.t, x, y);
    else if (what !== 'w' && k[what] !== id) { k[what] = id; lookSet(k, null, x, y); }
  }
  var LOOK_N = 0, LOOK_T = null;                                              /* the last pick wins, whichever sky arrives first; the day or night of a world that is on its way */
  function lookSet(k, theme, x, y) {
    var was = lookNow(), now = R.getAttribute('data-theme'), n = ++LOOK_N;
    if (theme) LOOK_T = theme === now ? null : theme;
    try { localStorage.setItem(LOOK_KEY, JSON.stringify(k)); } catch (e) {}
    if (window.CampusSync && window.CampusSync.flush) window.CampusSync.flush();
    lookMark(k);
    if (was.c === k.c && was.b === k.b && !LOOK_T) { lookShow(); return; }
    skyReady(k.b, LOOK_T || now, function () { if (n === LOOK_N) spread(function () { if (LOOK_T) setTheme(LOOK_T); lookShow(); }, x, y); });
  }
  /* the picture of the sky is brought before it shows, so it comes in whole; a slow network does not hold the pick */
  function skyReady(id, theme, then) {
    if (id === 'none') { then(); return; }
    var im = new Image(), done = false;
    function go() { if (!done) { done = true; then(); } }
    im.onload = im.onerror = go; setTimeout(go, 1500);
    im.src = 'media/sky/' + id + '-' + (theme === 'light' ? 'd' : 'n') + (matchMedia('(max-aspect-ratio:4/5)').matches ? 't' : 'w') + '.webp';
  }
  function spread(paint, x, y) {
    if (!document.startViewTransition || !R.animate || x == null || matchMedia('(prefers-reduced-motion: reduce)').matches) { paint(); return; }
    var far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    R.classList.add('spread');
    var t = document.startViewTransition(paint);
    t.ready.then(function () {
      R.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + far + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 420, easing: 'cubic-bezier(.3,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(function () {});
    t.finished.catch(function () {}).then(function () { R.classList.remove('spread'); });
  }
  /* the samples in the settings: each is a small home screen in the look's own colours (data-look on the sample) */
  function lookTiles() {
    var k = lookNow();
    return '<div class="lk-g" role="group" aria-label="צבעים">' + LOOKS.map(function (l) {
      return '<button type="button" class="lk c" data-pick="c:' + esc(l.id) + '" aria-pressed="' + (k.c === l.id) + '"><span class="lk-s" data-look="' + esc(l.id) + '" aria-hidden="true"><i class="a"><u></u></i><i class="b"></i><i class="c"></i><i class="d"></i></span><b>' + esc(l.n) + '</b>' + ic('check') + '</button>';
    }).join('') + '</div>';
  }
  /* a world: its sky on its own ground, by its own day or night, and the "continue" card in its colours */
  function worldTiles() {
    var k = lookNow();
    return '<div class="lk-g four" role="group" aria-label="עולמות">' + WORLDS.map(function (w) {
      return '<button type="button" class="lk" data-pick="w:' + esc(w.id) + '" aria-pressed="' + worldOn(k, w) + '"><span class="lk-w" data-look="' + esc(w.c) + '" aria-hidden="true"><i class="sky-s" data-b="' + esc(w.b) + '"' + (w.t ? ' data-m="' + esc(w.t) + '" style="background-color:' + esc(w.g) + '"' : '') + '></i><i class="h"></i></span><b>' + esc(w.n) + '</b>' + ic('check') + '</button>';
    }).join('') + '</div>';
  }
  function skyTiles() {
    var k = lookNow();
    return '<div class="lk-g four" role="group" aria-label="רקע">' + SKIES.map(function (b) {
      return '<button type="button" class="lk" data-pick="b:' + esc(b.id) + '" aria-pressed="' + (k.b === b.id) + '"><span class="lk-b sky-s" data-b="' + esc(b.id) + '" aria-hidden="true"></span><b>' + esc(b.n) + '</b>' + ic('check') + '</button>';
    }).join('') + '</div>';
  }
  function fontTiles() {
    var k = lookNow();
    return '<div class="lk-g four" role="group" aria-label="גופן">' + FONTS.map(function (f) {
      return '<button type="button" class="lk f" data-pick="f:' + f.id + '" aria-pressed="' + (k.f === f.id) + '"><span class="lk-f" data-font="' + f.id + '" aria-hidden="true">אבג 123</span><b>' + esc(f.n) + '</b>' + ic('check') + '</button>';
    }).join('') + '</div>';
  }

  /* ---------- pictures ---------- */
  /* Every course has one photograph of its own (campus/assets/covers), named in courses.json and written to the catalog by
     tools/build_maslul.py. It is on the card of the course and on the "continue" card, the same for every learner, and nobody
     changes it (the user, 12-21 and 12-22: always a photograph, never a drawing, and not a thing to choose). The in-person
     system has the ground station. */
  var SYS_COVER = '../assets/covers/dish.webp';
  function coverImg(src, cls) { return '<img class="' + (cls || 'cc-art') + '" src="' + esc(src) + '" alt="" decoding="async" draggable="false">'; }
  function coverArt(cat) { return coverImg(cat.cover); }
  function heroArt(sys) { return coverImg(sys || SP.sys ? SYS_COVER : C.cat.cover, 'hero-art'); }
  var ART = { system: coverImg(SYS_COVER) };
  /* ---------- pieces shared by the screens ---------- */
  /* The main navigation of a wide screen: one side bar, the same on every screen of the space. The user (12-14, 21:54 and
     21:56 IL): the options stand at the side as in the previous system, never a row that jumps to the top, and the bar joins
     the groups of the previous system (learning, the course, managing the course) with the rows of the new screens. The
     phone keeps the tab bar at the bottom. markNav() marks the row of the screen that is open, after every change of address
     (the commanders' system and the dashboard route their own screens and are not drawn again). */
  function sideNav(pr) {
    var h = hint() || {}, g = [], due = pr && pr.k === 'due', st = SYS_LINKS.staff;
    if (SP.sys) {
      g.push(['לימוד', [['#/sys', 'home', 'הבית'], ['#/sys/course', 'path', 'המסלול'],
        [SYS.practice, 'flame', 'תרגול יומי', '', due ? '<span class="badge dot" aria-label="התרגול של היום מחכה"></span>' : ''],
        [SYS_LINKS.riki, 'chat', 'מלמדים את ריקי'], [SYS_LINKS.me, 'user', 'האזור האישי']]]);
      g.push(['מהלך הקורס', [[SYS_LINKS.schedule, 'calendar', 'לוח הזמנים']].concat(h.t || h.k ? [[SYS_LINKS.checkin, 'pin', 'נוכחות']] : [])]);
      if (h.s) {
        var rows = [[st + '/today', 'cmd', 'מערכת המפקדים', st]];
        if (h.a || h.l) rows.push([st + '/requests', 'req', 'בקשות הצטרפות'], [st + '/team', 'key', h.a ? 'סגל והרשאות' : 'סגל המחזור']);
        if (h.a) rows.push([st + '/users', 'users', 'משתמשים']);
        rows.push(h.a ? [SYS_LINKS.admin, 'chart', 'לוח בקרה'] : [SYS_LINKS.admin + '/course', 'chart', 'סטטיסטיקת הקורס', SYS_LINKS.admin]);
        g.push(['ניהול הקורס', rows]);
      }
    } else {
      /* the campus (the user, 2026-12-20): my courses (a course is opened from its card there, so the bar stays short with
         many courses, and the systems of the in-person courses are an appendix of that screen), the streak, the personal
         area; management for who manages; and the two ways to write to the team that builds the courses */
      g.push(['לימוד', [['#/', 'book', 'הקורסים שלי'],
        ['#/practice', 'flame', 'סטריק', '', due ? '<span class="badge" aria-label="' + esc(pr.n + ' שאלות מחכות') + '">' + pr.n + '</span>' : ''],
        ['#/me', 'user', 'האזור האישי']]]);
      if (manages()) g.push(['ניהול', [['#/manage', 'key', manageWord(true), '', inboxBadge()]]]);
      g.push(['פניות', [['#/contact', 'mail', 'יצירת קשר'], ['#/request-course', 'plus', 'בקשה לקורס חדש']]]);
    }
    var here = navHere(), best = null, top = 0;
    g.forEach(function (x) { x[1].forEach(function (r) { var k = navScore(here, r[0], r[3]); if (k > top) { top = k; best = r; } }); });
    var foot = SP.sys ? ['#/', 'grid', 'קמפוס חלל'] : null;
    return '<nav class="side only-d" id="sideNav" aria-label="ניווט ראשי">' +
      (SP.sys ? '<a class="brand" href="#/sys">' + MARK + '<b>אפולו</b><small>מחזור י״ח · קורס פרונטלי</small>' + EMBLEMS + '</a>'
        : '<a class="brand" href="#/">' + LOGO + MARK + '<small>הקורסים הדיגיטליים</small>' + EMBLEMS + '</a>') +
      g.map(function (x) {
        return '<div class="nav-g" role="group" aria-label="' + esc(x[0]) + '"><span class="nav-t">' + esc(x[0]) + '</span>' + x[1].map(function (r) {
          return '<a class="nav-i' + (r === best ? ' on" aria-current="page' : '') + '" href="' + r[0] + '"' + (r[3] ? ' data-m="' + r[3] + '"' : '') + ' title="' + esc(r[2]) + '">' + ic(r[1]) + '<span>' + esc(r[2]) + '</span>' + (r[4] || '') + '</a>';
        }).join('') + '</div>';
      }).join('') +
      '<span class="grow"></span>' + themeSeg() + themeBtn() +
      (foot ? '<a class="nav-i" href="' + foot[0] + '" title="' + esc(foot[2]) + '">' + ic(foot[1]) + '<span>' + esc(foot[2]) + '</span></a>' : '') + userChip(here) + '</nav>';
  }
  function inboxBadge() {                        /* an admin: inquiries and accounts that wait (the account note) */
    var h = hint() || {}, n = h.a ? +h.ib || 0 : 0;
    return n ? '<span class="badge" aria-label="' + esc(n + ' מחכים לטיפול') + '">' + n + '</span>' : '';
  }
  /* the address whose row the navigation marks: the commanders' view of a trainee belongs to the commanders' system; in
     the campus a course, the in-person courses and their system seen by somebody not in its course (its join card) are
     all reached from "הקורסים שלי" and belong to it */
  function navHere() {
    var h = location.hash || '#/';
    if (h === VIEW_HASH) return SYS_LINKS.staff;
    if (!SP.sys && (/^#\/sys(\/|$)/.test(h) || /^#\/course\//.test(h) || h === '#/in-person')) return '#/';
    return h;
  }
  function navScore(h, u, m) { m = m || u; return h === u ? 1e3 : h === m || h.indexOf(m + '/') === 0 ? m.length : 0; }
  function markNav() {
    var nav = document.getElementById('sideNav'); if (!nav) return;
    var h = navHere(), best = null, top = 0;
    [].forEach.call(nav.querySelectorAll('.nav-i,.uset'), function (a) {       /* the gear is the row of the settings screen */
      var k = navScore(h, a.getAttribute('href'), a.getAttribute('data-m'));
      if (k > top) { top = k; best = a; }
      a.classList.remove('on'); a.removeAttribute('aria-current');
    });
    if (best) { best.classList.add('on'); best.setAttribute('aria-current', 'page'); }
  }
  /* ---------- the tab bar of an iPhone ----------
     The user (2026-12-22): on an iPhone only, the bar of Apple's UI kit. Apple has no kit for web pages, so this is its look
     and its behaviour drawn here: a floating glass bar, filled icons (ours, SF Symbols are not for the web), and a lens
     under the open tab that springs to the next one, lifts under the finger and can be dragged along the bar. Everywhere
     else the bar stays as it was. The lens stands at --at, counted in tabs from the right; app.css does the rest. */
  var IPHONE = document.documentElement.classList.contains('iphone');
  var IC_FULL = {
    book: '<path d="M11.1 6.5C9.6 5.2 7.3 4.4 4.2 4.3A1.75 1.75 0 0 0 2.4 6.05v10.6c0 .95.75 1.7 1.7 1.75 2.9.15 5.2.85 7 2.2zM12.9 6.5c1.5-1.3 3.8-2.1 6.9-2.2a1.75 1.75 0 0 1 1.8 1.75v10.6c0 .95-.75 1.7-1.7 1.75-2.9.15-5.2.85-7 2.2z"/>',
    user: '<path fill-rule="evenodd" d="M12 1.9a10.1 10.1 0 1 0 0 20.2 10.1 10.1 0 0 0 0-20.2zM12 5.9a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM5.9 17.3c1-2 3.3-3.2 6.1-3.2s5.1 1.2 6.1 3.2a7.9 7.9 0 0 1-12.2 0z"/>',
    users: '<circle cx="9" cy="8" r="3.9"/><path d="M1.6 19.2c0-3.5 3.2-5.7 7.4-5.7s7.4 2.2 7.4 5.7c0 .9-.6 1.4-1.4 1.4H3c-.8 0-1.4-.5-1.4-1.4zM15.2 11.7a3.5 3.5 0 1 0 0-6.8 6 6 0 0 1 0 6.8zM18.2 20.6h2.9c.8 0 1.4-.5 1.4-1.3 0-2.9-2.4-4.9-5.8-5.2 1.2 1.3 1.9 3 1.9 5 0 .5-.1 1-.4 1.5z"/>',
    home: '<path fill-rule="evenodd" d="M10.8 3.4a1.9 1.9 0 0 1 2.4 0l7.1 5.8c.5.4.7.9.7 1.5V19a2 2 0 0 1-2 2h-4.3v-5.2c0-.7-.5-1.2-1.2-1.2h-3c-.7 0-1.2.5-1.2 1.2V21H5a2 2 0 0 1-2-2v-8.3c0-.6.2-1.1.7-1.5z"/>',
    calendar: '<path fill-rule="evenodd" d="M8 2.2c.6 0 1.1.5 1.1 1.1V4h5.8v-.7a1.1 1.1 0 0 1 2.2 0V4h.7A3.2 3.2 0 0 1 21 7.2v10.6a3.2 3.2 0 0 1-3.2 3.2H6.2A3.2 3.2 0 0 1 3 17.8V7.2A3.2 3.2 0 0 1 6.2 4h.7v-.7c0-.6.5-1.1 1.1-1.1zM5 9.6v8.1c0 .7.6 1.3 1.3 1.3h11.4c.7 0 1.3-.6 1.3-1.3V9.6zM7 11.6h3v2.6H7zM12 11.6h3v2.6h-3z"/>',
    key: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.9" cy="16.1" r="3.7" stroke-width="3.3"/><path d="M11.3 12.7 20 4M16 8l3.2 3.2" stroke-width="2.8"/></g>',
    path: '<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/></g><circle cx="5.8" cy="19" r="3.2"/><circle cx="18.2" cy="5" r="3.2"/>'
  };
  IC_FULL.flame = '<g stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">' + IC.flame + '</g>';
  function tabIcon(n) { return IPHONE && IC_FULL[n] ? '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + IC_FULL[n] + '</svg>' : ic(n); }
  function lensAt(bar) {                          /* where the lens is seen now, also in the middle of a move; null: no lens */
    var l = bar && bar.querySelector('.tab-lens'); if (!l || l.hidden) return null;
    var b = l.getBoundingClientRect();
    return b.width ? (tabsRight(bar) - b.right) / b.width : null;
  }
  function tabsRight(bar) { return bar.getBoundingClientRect().right - parseFloat(getComputedStyle(bar).paddingRight); }   /* not from a tab: the one under the finger is drawn larger */
  function lens(i) {                              /* the new screen's lens starts from where the one before it stands */
    if (!IPHONE) return '';
    var from = i < 0 ? null : lensAt(document.querySelector('.tabbar')), mv = from != null && Math.abs(from - i) > .02;
    return '<i class="tab-lens' + (mv ? ' mv' : '') + '" aria-hidden="true"' + (i < 0 ? ' hidden' : '') + ' style="--at:' + Math.max(i, 0) + (mv ? ';--from:' + from.toFixed(3) : '') + '"></i>';
  }
  if (IPHONE) (function () {
    var P = null, swallow = 0;                    /* P: the finger on the bar */
    function tabs(bar) { return [].slice.call(bar.querySelectorAll('.tab')); }
    function put(p, at) {
      p.lens.style.setProperty('--at', at);
      var n = Math.round(at); p.tabs.forEach(function (t, i) { t.classList.toggle('near', i === n); });
      p.near = n;
    }
    function drop(p) {                            /* the lens rests under the open tab, or goes when no tab is open */
      if (!p.bar.isConnected || (P && P.bar === p.bar)) return;
      var i = p.tabs.findIndex(function (t) { return t.classList.contains('on'); });
      p.lens.hidden = i < 0; put(p, Math.max(i, 0)); p.bar.classList.remove('press');
      p.tabs.forEach(function (t) { t.classList.remove('near'); });
    }
    function end(e, off) {
      var p = P; if (!p || e.pointerId !== p.id) return;
      P = null; p.bar.removeAttribute('data-hold'); p.bar.classList.remove('lift', 'drag');
      if (off) { drop(p); return; }
      if (p.moved) {                              /* a drag ends on the tab under the finger; the browser's own press after it is not a second one */
        put(p, p.near); swallow = 0; p.tabs[p.near].click(); swallow = Date.now();
      }
      setTimeout(function () { drop(p); }, 400);  /* the same tab again, or a press that opened nothing */
    }
    document.addEventListener('pointerdown', function (e) {
      var bar = e.target.closest && e.target.closest('.tabbar'); if (!bar || P || e.button) return;
      var l = bar.querySelector('.tab-lens'), t = tabs(bar), r = { right: tabsRight(bar), width: t[0].offsetWidth }, at = lensAt(bar);
      if (at != null) { l.classList.remove('mv'); l.style.transition = 'none'; l.style.setProperty('--at', at); void l.offsetWidth; l.style.transition = ''; }
      P = { id: e.pointerId, bar: bar, lens: l, tabs: t, right: r.right, w: r.width, x: e.clientX, moved: false };
      l.hidden = false; swallow = 0;
      bar.setAttribute('data-hold', '');          /* nothing is drawn again under the finger */
      bar.classList.add('press', 'lift');
      put(P, Math.max(0, Math.min(t.length - 1, Math.floor((r.right - e.clientX) / r.width))));
    });
    document.addEventListener('pointermove', function (e) {
      if (!P || e.pointerId !== P.id) return;
      if (!P.moved && Math.abs(e.clientX - P.x) < 8) return;
      P.moved = true; P.bar.classList.add('drag');
      put(P, Math.max(0, Math.min(P.tabs.length - 1, (P.right - e.clientX) / P.w - .5)));
    });
    document.addEventListener('pointerup', function (e) { end(e, P && P.moved && e.clientY < P.bar.getBoundingClientRect().top - 60); });   /* the finger left the bar: nothing opens */
    document.addEventListener('pointercancel', function (e) { end(e, true); });
    document.addEventListener('click', function (e) {
      if (swallow && Date.now() - swallow < 350 && e.target.closest && e.target.closest('.tabbar')) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  })();
  function tabbar(on, pr) {
    var hn = hint() || {}, cmd = SP.sys && hn.s && !hn.t;   /* the course staff: the commanders' system is their daily tool, in place of the practice */
    var t = SP.sys ? [['#/sys', 'home', 'הבית'], ['#/sys/course', 'path', 'המסלול'], [SYS_LINKS.schedule, 'calendar', 'לו״ז'], cmd ? [SYS_LINKS.staff, 'users', 'מפקדים'] : [SYS.practice, 'flame', 'תרגול'], [SYS_LINKS.me, 'user', 'אני']]
      : [['#/', 'book', 'הקורסים שלי'], ['#/practice', 'flame', 'סטריק'], ['#/me', 'user', 'האזור האישי']].concat(manages() ? [['#/manage', 'key', manageWord(false)]] : []);
    if (!SP.sys && (/^#\/course\//.test(on || '') || on === '#/in-person')) on = '#/';      /* a course is a part of "my courses" */
    return '<nav class="tabbar only-m" aria-label="ניווט ראשי" style="--tabs:' + t.length + '">' + lens(t.findIndex(function (x) { return x[0] === on; })) + t.map(function (x) {
      var me = x[0] === on, badge = x[1] === 'key' ? inboxBadge() : x[1] === 'flame' && pr && pr.k === 'due'
        ? (SP.sys ? '<span class="badge dot" aria-label="התרגול של היום מחכה"></span>' : '<span class="badge" aria-label="' + esc(pr.n + ' שאלות מחכות') + '">' + pr.n + '</span>') : '';
      return '<a class="tab' + (me ? ' on' : '') + '" href="' + x[0] + '"' + (me ? ' aria-current="page"' : '') + '>' + tabIcon(x[1]) + x[2] + badge + '</a>';
    }).join('') + '</nav>' + (SP.sys ? '' : rikiFab());      /* the campus: Riki's circle at the corner, locked for now (the system has its own Riki screen) */
  }
  function cbar(on, s, pr) {                     /* the top of a screen of the campus: on a wide screen the side bar holds the navigation */
    return sideNav(pr || practice(s)) + '<header class="cbar"><a class="cbrand" href="#/">' + LOGO + '</a>' +
      '<span class="grow"></span>' + streakPill(s) + userPill() + '</header>';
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
        '<a class="btn sun" href="' + (pr.k === 'due' ? '#/practice/go' : '#/practice/more') + '">' + (pr.k === 'due' ? 'לחזרה, ' + minText(pr.min) : 'לחמש שאלות') + '</a></section>';
    }
    return '';
  }
  function dropLeave() { flush(); if (LEAVE) { try { LEAVE(); } catch (e) {} LEAVE = null; } }

  /* ---------- the "continue" hero ---------- */
  function hero(s, where) {
    var n = nowStep(s), ch = n.ch, any = anyStarted(s);
    var head = where === 'campus' ? (any ? 'ממשיכים מכאן: ' : 'מתחילים כאן: ') + C.name + ', פרק ' + ch.num
      : (any ? 'ממשיכים מכאן: ' : 'מתחילים כאן: ') + 'פרק ' + ch.num + (n.L ? ', נושא ' + n.i + ' מתוך ' + ch.lessons.length : '');
    var go = n.L && stageNow(s, ch) === 'open' ? stageHref(ch, 'open') : n.L ? lessonHref(ch, n.L) : '';
    if (!n.L && waitsExam(s, ch)) {               /* #/sys: everything read, the exam is not open for this trainee now */
      return '<section class="hero" aria-label="הצעד הבא">' + heroArt() + '<div class="hero-t"><small>' + esc('פרק ' + ch.num + ': ' + ch.short) + '</small><h2>כל הנושאים שעלו מאחורייך</h2>' +
        '<p>' + esc('מבחן התרגול של הפרק: ' + exsText(exsOf(sysId(ch.id))) + '. בינתיים, התרגול היומי שומר את החומר טרי.') + '</p>' +
        '<a class="btn white" href="' + SP.practice + '">לתרגול היומי</a></div></section>';
    }
    if (!n.L) {
      var all = courseDone(s) === C.chapters.length;
      return '<section class="hero" aria-label="הצעד הבא">' + heroArt() + '<div class="hero-t"><small>' + esc('פרק ' + ch.num + ': ' + ch.short) + '</small><h2>' + (all ? (C.cat.building && !SP.sys ? 'סיימת את הפרקים שכבר כאן' : 'סיימת את כל הפרקים') : 'מבחן התרגול של הפרק') + '</h2>' +
        '<p>' + (all ? (SP.sys ? 'התרגול היומי של הקורס שומר את החומר טרי.' : C.cat.building ? 'הקורס בבנייה ופרקים נוספים בדרך. בינתיים החזרה היומית שומרת את החומר טרי.' : 'החזרה היומית שומרת את החומר טרי.') : 'כל השיעורים בפרק מאחורייך. מבחן התרגול סוגר אותו, ועוברים מ-70.') + '</p>' +
        '<a class="btn white" href="' + (all ? SP.practice : SP.exam + ch.id) + '">' + (all ? (SP.sys ? 'לתרגול היומי' : 'לחזרה היומית') : 'למבחן התרגול') + '</a></div></section>';
    }
    return '<section class="hero" aria-label="הצעד הבא">' + heroArt() + '<div class="hero-t"><small>' + esc(head) + '</small><h2>' + esc(n.L.n) + '</h2>' +
      (n.L.lead ? '<p>' + esc(n.L.lead) + '</p>' : '') +
      '<div class="pbar" role="img" aria-label="' + esc('התקדמות בנושא: ' + Math.round(n.f * 100) + ' אחוז') + '"><i style="width:' + Math.round(n.f * 100) + '%"></i></div>' +
      '<a class="btn white" href="' + go + '">' + (n.f > 0 ? 'ממשיכים, ' : go.slice(-5) === '/open' ? 'מתחילים בפתיחת הפרק' : 'מתחילים, ') + (go.slice(-5) === '/open' ? '' : minText(n.left)) + '</a></div></section>';
  }

  /* the same place on the home screen for a course that is learnt in its system [Apollo adaptation, away()]: one step, to the system */
  function awayHero() {
    return '<section class="hero" data-away aria-label="הצעד הבא">' + heroArt(true) + '<div class="hero-t"><small>הקורס שלך</small><h2>' + esc(C.name) + ' נלמד במערכת הקורס</h2>' +
      '<p>שם השיעורים, מבחני התרגול והתרגול היומי, יחד עם לוח הזמנים והנוכחות של המחזור.</p>' +
      '<a class="btn white" href="#/sys">למערכת הקורס</a></div></section>';
  }

  /* ---------- the campus home: "הקורסים שלי" ----------
     Hello, the daily practice when it waits, one "continue", then the courses: the ones this learner is in ("הקורסים שלי"),
     the other courses of the campus once there are some, the request for a new course, and, as an appendix, the systems
     of the in-person courses. */
  function courseCard(s, o) {
    if (away(o)) {                                 /* learnt in its system: the card is the way there, with no progress of the campus on it */
      return '<a class="cc" href="#/sys" data-course="' + o.id + '" data-away>' + ART.system + '<span class="cc-b"><span class="chip pri">הקורס שלך</span><b>' + esc(o.n || o.name) + '</b>' +
        '<small>לומדים במערכת הקורס: השיעורים, התרגול, לוח הזמנים והנוכחות של המחזור.</small></span></a>';
    }
    return inCourse(o, function () {
      var lock = locked(o), first = C.chapters[0] && C.chapters[0].lessons[0], dn = courseDone(s), st = anyStarted(s), nn = st ? nowStep(s) : null, pct = C.chapters.length ? Math.round(100 * dn / C.chapters.length) : 0;
      var chip = C.cat.status === 'draft' ? 'טיוטה, רק מנהלים רואים' : has(cz().h, C.id) ? 'מוסתר, רק מי שמנהל את הקורס רואה' : lock ? 'בהזמנה בלבד' : C.cat.building ? 'בבנייה, פרקים נוספים בדרך' : 'קורס דיגיטלי, לימוד עצמי';
      var body = coverArt(C.cat) + '<span class="cc-b"><span class="chip ' + (lock ? 'vio' : chip.indexOf('בבנייה') === 0 ? 'sun' : 'teal') + '">' + (lock ? ic('lock') : '') + chip + '</span><b>' + esc(C.n || C.name) + '</b>' +
        '<small>' + (lock ? 'הקורס נפתח למי שאחראי הקורס הזמין אליו.' : st ? dn + ' מתוך ' + C.chapters.length + ' פרקים' + (nn.L ? ' · עכשיו בפרק ' + nn.ch.num : '') : first ? 'עוד לא התחלת. שיעור ראשון: ' + minText(first.min) : 'הפרקים בדרך') + '</small>' +
        (lock ? '' : '<span class="meter" role="img" aria-label="' + pct + ' אחוז"><i style="width:' + pct + '%"></i></span>') + '</span>';
      return lock ? '<div class="cc lock" data-course="' + C.id + '">' + body + '</div>' : '<a class="cc" href="#/course/' + C.id + '" data-course="' + C.id + '">' + body + '</a>';
    });
  }
  function mineOf(s, o) { return !locked(o) && (away(o) || has(cz().e, o.id) || inCourse(o, function () { return anyStarted(s); })); }
  /* the appendix of "my courses": the systems of the in-person courses. Who is in such a course goes straight into its
     system; the others get the screen that explains what a system is. [Apollo adaptation] one system so far, Apollo's. */
  function systems() {
    var o = COURSES[SYS_COURSE], mine = member();
    if (away(o) && seen(o) && !locked(o)) return '';        /* the card of the course, above, already is the way into its system */
    return '<div class="sec-h"><h2>מערכות של קורסים פרונטליים</h2></div>' +
      '<a class="side-link" href="' + (mine ? '#/sys' : '#/in-person') + '">' + ic('users') + '<span class="grow"><b>' + esc(mine ? 'מערכת ' + o.name : 'קורסים פרונטליים') + '</b><small>' +
      (mine ? 'המערכת של הקורס שלך: לוח הזמנים, הנוכחות והתרגול של הקורס' : 'לקורס שמתקיים בכיתה יש מערכת משלו, לחניכי הקורס ולסגל') + '</small></span>' + ic('chev') + '</a>';
  }
  function campus() {
    var s = state(), n = nowStep(s), pr = practice(s), started = anyStarted(s), out = away(C);   /* out: the only course of this account is learnt in its system */
    var line = out ? 'את ' + C.name + ' לומדים במערכת הקורס, יחד עם המחזור.'
      : !started ? 'הקורס הראשון שלך מחכה. שיעור ראשון: ' + minText(C.chapters[0].lessons[0].min) + '.'
      : n.L ? 'להיום: ' + (pr.k === 'due' ? 'חזרה קצרה, ועוד ' : '') + 'שיעור אחד ב' + C.name + ', בערך ' + minText(n.left) + '.' : 'כל השיעורים שעלו עד עכשיו מאחורייך. החזרה שומרת אותם בזיכרון.';
    var all = shownCourses(), mine = all.filter(function (o) { return mineOf(s, o); }), rest = all.filter(function (o) { return mine.indexOf(o) < 0; });
    if (!mine.length) { mine = rest; rest = []; }         /* nothing started yet: every open course is waiting for this learner */
    function cards(list) { return list.map(function (o) { return courseCard(s, o); }).join(''); }
    var ask = '<a class="cc ghost" href="#/request-course">' + ic('plus') + '<span><b>חסר כאן קורס?</b><small>בקשה לקורס חדש</small></span></a>';
    var wk = week(s), soft = pr.k === 'done' ? 'החזרה של היום הושלמה' : pr.k === 'new' ? 'מתחילה אחרי השיעור הראשון' : wk.today ? 'היום כבר נספר' : 'שיעור או חזרה היום שומרים על הרצף';
    APP.innerHTML = cbar('#/', s) +
      '<main class="wrap" id="main"><div class="hello home"><h1>' + esc(hello()) + '</h1><p>' + esc(line) + '</p>' + EMBLEMS + '</div>' +
      hook(s, pr, 'top') + (out ? awayHero() : hero(s, 'campus')) +
      (hook(s, pr, 'top') || (out && pr.k === 'new') ? '' : '<a class="tile wide" href="#/practice"><span class="tile-n" style="background:var(--suns);color:var(--suni)">' + ic(pr.k === 'done' ? 'check' : 'flame') + '</span><span class="grow"><b>החזרה היומית</b><small>' + esc(soft) + '</small></span>' +
        '<span class="week sm" role="img" aria-label="' + esc(wk.say) + '">' + wk.html + '</span></a>') +
      '<div class="sec-h"><h2>הקורסים שלי</h2></div><div class="courses" id="myCourses">' + cards(mine) + (rest.length ? '' : ask) + '</div>' +
      (rest.length ? '<div class="sec-h"><h2>עוד קורסים בקמפוס</h2></div><div class="courses" id="moreCourses">' + cards(rest) + ask + '</div>' : '') +
      systems() +
      '<a class="side-link only-m" href="#/contact">' + ic('mail') + '<span class="grow"><b>יצירת קשר</b><small>שאלה, תקלה או רעיון לצוות הקמפוס</small></span>' + ic('chev') + '</a>' +
      '</main>' + tabbar('#/', pr);
  }

  /* ---------- the in-person courses: apart from the campus, each with a system of its own ---------- */
  function inPerson() {
    var s = state(), pr = practice(s), h = hint() || {};
    var mine = !!(h.t || h.s || h.a);
    APP.innerHTML = cbar('', s) + '<main class="wrap narrow" id="main">' +
      '<a class="back" href="#/">' + ic('chev', 'flip') + 'לקורסים שלי</a>' +
      '<div class="hello"><h1>קורסים פרונטליים</h1><p>קורס שמתקיים בכיתה מקבל מערכת משלו: לוח הזמנים של הקורס, נוכחות, תרגול יומי של הקורס וחומרי הלימוד. כל מערכת נבנית יחד עם היחידה, ופתוחה לחניכי הקורס ולסגל.</p></div>' +
      '<a class="cc row-cc" href="#/sys">' + ART.system + '<span class="cc-b"><span class="chip pri">' + (mine ? 'הקורס שלך' : 'לחניכי הקורס ולסגל') + '</span><b>אפולו: לוויינות וחלל</b>' +
      '<small>מחזור י״ח. לוח הזמנים, נוכחות, תרגול יומי וחומרי הקורס המלאים.</small><span class="btn pri sm">' + (mine ? 'למערכת הקורס' : 'כניסה למערכת') + '</span></span></a>' +
      '<a class="card soon-card" href="#/request-course"><span class="row"><span class="mini-ic" style="background:var(--vios);color:var(--vioi)">' + ic('bulb') + '</span><span class="grow"><b>יש לכם קורס פרונטלי?</b><small>אפשר לבקש מכאן מערכת לקורס: מה הקורס צריך, ומי ילמד בו.</small></span><span class="chip vio">לבקשה</span></span></a>' +
      '</main>' + tabbar('#/', pr);
  }

  /* ---------- the course home ---------- */
  function course() {
    var s = state(), n = nowStep(s), pr = practice(s);
    /* the map of the course: the wheel of the chapters (below), on the phone and on the computer (the user, 2026-12-21).
       A press on a chapter goes straight into it, to the stage where it goes on (2026-12-20). */
    var pi = partOf(n.ch.id);
    function stState(ch) { if (ch.soon) return 'soon'; var p = progress(s, ch); return p.proven ? 'done' : ch.id === n.ch.id ? 'now' : 'todo'; }
    function stSmall(ch) {
      if (ch.soon) return 'בהכנה';
      var p = progress(s, ch), st = stState(ch), k = stageNow(s, ch);
      if (st === 'done') return 'הושלם';
      if (k === 'sum') { var xe = SP.sys ? exsOf(sysId(ch.id)) : null; return xe && xe.state !== 'free' ? exsText(xe) : 'נשאר מבחן התרגול'; }
      if (k === 'open') return st === 'now' ? 'מתחילים בפתיחה' : ch.lessons.length + ' נושאים';
      return 'נושא ' + (ch.lessons.map(function (L) { return L.id; }).indexOf(k) + 1) + ' מתוך ' + ch.lessons.length + (st !== 'now' && p.done ? ', ' + p.done + ' נעשו' : '');
    }
    function label(c) { return 'פרק ' + c.num + ': ' + c.short + ', ' + stSmall(c); }
    /* on a phone, the chapters of the WHOLE course on a wheel (the user, 2026-12-21: "instead of the buttons of the parts on
       top, I move the chapters themselves up and down, like a game on the phone, with the tick tick of a wheel of fortune;
       not the whole screen, the chapters themselves"). The wheel scrolls inside its own box, the chapter in the window in
       the middle is the chosen one, every chapter that passes the window ticks (wheel() below). A press on any chapter goes
       straight into it, as on the map of the computer. The parts are signs on the wheel and the name over it. */
    var wi = 0, here = -1, dets = [];
    var whl = C.parts.map(function (p, i) {
      var all = stations(p), dn = p.ids.filter(function (id) { var c = chapter(id); return c && progress(s, c).proven; }).length;
      return '<li class="wh-p" data-wp="' + i + '" aria-hidden="true"><b>' + esc(p.n.replace(' · ', ': ')) + '</b><small>' + (p.ids.length ? dn + ' מתוך ' + all.length : 'בהכנה') + '</small></li>' +
        all.map(function (c) {
          var st = c.soon ? 'soon' : stState(c), k = wi++;
          if (st === 'now' && here < 0) here = k;
          var body = '<span class="st-c">' + (st === 'now' ? '<span class="st-halo k-here"></span>' : '') + ic(c.soon ? 'soon' : c.id) + (st === 'done' ? '<span class="st-ok">' + ic('check') + '</span>' : '') + '</span>' +
            '<span class="wh-t">' + (st === 'now' ? '<span class="here">המיקום שלך</span>' : '') + '<b>' + esc('פרק ' + c.num + ': ' + c.short) + '</b><small>' + esc(stSmall(c)) + '</small></span>';
          dets.push('<div class="wh-d" data-wd="' + k + '"' + (k ? ' hidden' : '') + '><span class="st-c ' + st + '">' + ic(c.soon ? 'soon' : c.id) + '</span>' +
            '<small class="wh-dn">' + esc('פרק ' + c.num + ' · ' + p.n.replace(' · ', ': ')) + '</small><h3>' + esc(c.n || c.short) + '</h3>' + (c.why && !c.soon ? '<p class="wh-q">' + esc(c.why) + '</p>' : '') +
            (c.soon ? '<p class="wh-q">' + esc(c.why || 'הפרק בהכנה') + '</p><span class="chip">בהכנה</span>' :
              '<ol class="wh-ls">' + c.lessons.map(function (L, j) { var d = lessonRec(s, c.id, L.id).done;
                return '<li class="' + (d ? 'done' : '') + '"><a href="' + stageHref(c, L.id) + '"><i>' + (d ? ic('check') : j + 1) + '</i><span>' + esc(L.n) + '</span>' + (L.min ? '<small>' + L.min + ' דק׳</small>' : '') + '</a></li>'; }).join('') + '</ol>' +
              '<a class="btn pri" href="' + chHref(s, c) + '">' + (st === 'done' ? 'לחזור לפרק' : st === 'now' ? 'להמשיך מאיפה שעצרתי' : 'להיכנס לפרק') + '</a>') + '</div>');
          return '<li class="wh-s">' + (c.soon ? '<span class="wh-i soon" data-wi="' + k + '" data-pi="' + i + '" data-soon="' + c.num + '" title="' + esc(c.why || '') + '">' + body + '</span>'
            : '<a class="wh-i ' + st + '" href="' + chHref(s, c) + '" data-ch="' + c.id + '" data-wi="' + k + '" data-pi="' + i + '" aria-label="' + esc(label(c)) + '">' + body + ic('chev', 'wh-go') + '</a>') + '</li>';
        }).join('');
    }).join('');
    var nav = sideNav(pr);
    var wk = week(s), sn = streak(s);
    var rail = '<aside class="col-side only-d" aria-label="הרצף והחזרה">' + hook(s, pr, 'rail') +
      '<section class="card"><div class="card-h"><h2>הרצף שלך</h2><small>' + (SP.sys ? 'יום עם מפגש תרגול מלא נספר. שישי ושבת לא שוברים אותו' : 'יום עם שיעור או חזרה נספר') + '</small></div>' +
      '<div class="row" style="margin-bottom:12px"><span class="big">' + sn + '</span><span class="mut" style="font-size:14.5px;line-height:1.35">' + (sn === 1 ? 'יום ברצף' : 'ימים ברצף') + '<br>' + (wk.today ? 'היום כבר נספר' : SP.sys ? 'מפגש התרגול של היום שומר עליו' : 'שיעור או חזרה היום שומרים עליו') + '</span></div>' +
      '<div class="week" role="img" aria-label="' + esc(wk.say) + '">' + wk.html + '</div></section>' +
      (hook(s, pr, 'rail') ? '' : '<section class="card"><div class="mini first"><span class="mini-ic" style="background:var(--suns);color:var(--suni)">' + ic(pr.k === 'done' ? 'check' : 'repeat') + '</span><div class="grow"><b>' + (SP.sys ? 'התרגול היומי של הקורס' : 'החזרה היומית') + '</b><small>' + esc(pr.k === 'done' ? (SP.sys ? 'המפגש של היום הושלם. הבא מחר.' : 'הושלמה היום. הבאה מחר.') : SP.sys ? 'נפתח אחרי הבדיקה של השיעור הראשון' : 'מתחילה אחרי השיעור הראשון') + '</small></div><a class="btn ghost sm" href="' + SP.practice + '">' + (pr.k === 'done' ? 'לראות' : 'מה זה') + '</a></div></section>') +
      '</aside>';
    APP.innerHTML = '<div class="app">' + nav + '<main class="main" id="main">' +
      '<div class="topline only-d"><div class="grow"><h1>' + esc(hello()) + '</h1><p>' + esc(n.L ? 'להיום: נושא אחד, בערך ' + minText(n.left) + (pr.k === 'due' ? (SP.sys ? ', והתרגול של הקורס.' : ', וחזרה קצרה.') : '.') : 'כל הנושאים שעלו מאחורייך.') + '</p></div>' + streakPill(s) + avatar() + '</div>' +
      '<div class="mtop only-m"><a href="' + SP.home + '" class="mtop-b" aria-label="' + (SP.sys ? 'לבית המערכת' : 'לקמפוס') + '">' + MARK + '<b>' + (SP.sys ? 'אפולו' : esc(C.name)) + '</b></a><span class="grow"></span>' + streakPill(s, true) + avatar() + '</div>' +
      '<div class="cols"><div class="col-main">' +
      '<div class="only-d">' + hero(s, 'course') + '</div>' +
      '<div class="only-m">' + hook(s, pr, 'top') + '</div>' +
      (C.cat.building && !SP.sys ? '<p class="building" data-building><span class="chip sun">בבנייה</span><span>' + (C.cat.soon ? 'הפרקים באפור עוד בהכנה. כל פרק נדלק כאן במפה כשהוא מוכן.' : 'פרקים נוספים בדרך. כל פרק חדש יופיע כאן במפה כשיהיה מוכן.') + '</span></p>' : '') +
      '<section class="wheel" aria-label="הפרקים של הקורס"><div class="wh-head"><b data-wh-part></b><small data-wh-n></small></div>' +
      '<div class="wh-grid"><div class="wh-box"><span class="wh-win" aria-hidden="true"><i class="wh-flap"></i></span><ol class="wh-list" data-here="' + here + '">' + whl + '</ol></div>' +
      '<div class="wh-det only-d" aria-live="polite">' + dets.join('') + '</div></div>' +
      '<p class="wh-hint">' + (innerWidth > 760 ? 'מסובבים את הגלגל בגלגלת של העכבר או בחיצים, ולוחצים על פרק כדי להיכנס' : 'מסובבים את הגלגל ולוחצים על פרק כדי להיכנס') + '</p></section>' +
      (SP.sys ? C.parts.map(function (x, i) { return '<div class="px' + (i === pi ? '' : ' px-off') + '" data-px="' + i + '" hidden></div>'; }).join('') : '') +
      '</div>' + rail + '</div></main></div>' + tabbar(SP.sys ? '#/sys/course' : '#/course/' + C.id, pr);
    APP.onclick = null;
    partExamRows();
    wheel();
  }

  /* The wheel of the chapters on a phone (course() above): native scrolling inside the box, with a snap to every chapter,
     so it spins with the finger and the momentum of the phone. Each frame draws the chapters on a drum (they lean back
     and shrink away from the window), a chapter that enters the window ticks and shakes the flapper, and the name of its
     part goes over the wheel. Nothing here draws the screen again: the place of the wheel is kept for the next visit. */
  function wheel() {
    var box = document.querySelector('.wheel .wh-list');
    if (!box) return;
    var items = [].slice.call(box.querySelectorAll('.wh-i')), signs = [].slice.call(box.querySelectorAll('.wh-p'));
    var head = document.querySelector('[data-wh-part]'), cnt = document.querySelector('[data-wh-n]'), flap = document.querySelector('.wh-flap');
    var key = (SP.sys ? 'sys:' : '') + C.id, cur = -1, raf = 0, last = 0, touched = false;
    if (!items.length) return;
    function mid() { return box.scrollTop + box.clientHeight / 2; }
    function centerOf(el) { var li = el.tagName === 'LI' ? el : el.parentNode; return li.offsetTop + li.offsetHeight / 2; }
    function to(k) { var el = items[k]; if (el) box.scrollTop = centerOf(el) - box.clientHeight / 2; }
    function nearest() {
      var m = mid(), best = 0, bd = Infinity;
      items.forEach(function (el, k) { var d = Math.abs(centerOf(el) - m); if (d < bd) { bd = d; best = k; } });
      return best;
    }
    function tick() {
      var now = Date.now();
      if (now - last < 32 || !touched) return;      /* only a wheel that the learner turns ticks (not the first place) */
      last = now;
      if (window.CampusFx) { CampusFx.play('tick'); CampusFx.buzz && CampusFx.buzz(4); }
      if (flap) { flap.classList.remove('hit'); void flap.offsetWidth; flap.classList.add('hit'); }
    }
    function choose(k) {
      if (k === cur) return;
      if (cur >= 0) tick();
      cur = k;
      items.forEach(function (el, j) { el.classList.toggle('on', j === k); });
      [].forEach.call(document.querySelectorAll('.wh-d'), function (d) { d.hidden = +d.getAttribute('data-wd') !== k; });
      var pi = +items[k].getAttribute('data-pi'), P = C.parts[pi], all = stations(P), n = all.length;
      var pos = items.filter(function (el) { return +el.getAttribute('data-pi') === pi; }).indexOf(items[k]) + 1;
      if (head) head.textContent = P.n.replace(' · ', ': ');
      if (cnt) cnt.textContent = 'פרק ' + pos + ' מתוך ' + n + ' בחלק';
      VIEW.wheel = VIEW.wheel || {}; VIEW.wheel[key] = k;
      [].forEach.call(document.querySelectorAll('.px[data-px]'), function (x) { x.classList.toggle('px-off', +x.getAttribute('data-px') !== pi); });
    }
    function draw() {
      raf = 0;
      var m = mid(), h = items[0].parentNode.offsetHeight || 84, flat = !(window.CampusFx ? CampusFx.motion() : true);
      var R = h / 0.26;                                      /* the radius of the drum: a chapter turns it by 0.26 rad */
      function lean(el) {
        var px = centerOf(el) - m, d = px / h, a = px / R;
        if (flat) { el.style.transform = ''; el.style.opacity = Math.abs(d) > 3.2 ? '.45' : ''; return; }
        if (Math.abs(a) > 1.3) { el.style.opacity = '0'; return; }      /* behind the drum */
        var dy = 0.8 * (R * Math.sin(a) - px);               /* on a drum: closer together away from the window */
        el.style.transform = 'translateY(' + dy.toFixed(1) + 'px) rotateX(' + (-a * 57.3).toFixed(1) + 'deg) scale(' + (1 - Math.min(Math.abs(d), 3) * 0.05).toFixed(3) + ')';
        el.style.opacity = Math.max(0, Math.cos(a) * 1.3 - 0.3).toFixed(2);
      }
      items.forEach(lean); signs.forEach(lean);
      choose(nearest());
    }
    function ask() { if (!raf) raf = requestAnimationFrame(draw); }
    box.addEventListener('scroll', ask, { passive: true });
    ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (ev) { box.addEventListener(ev, function () { touched = true; }, { passive: true }); });
    window.addEventListener('resize', ask);
    var back = VIEW.back ? box.querySelector('.wh-i[data-ch="' + VIEW.back + '"]') : null; VIEW.back = null;
    var start = back ? +back.getAttribute('data-wi') : VIEW.wheel && VIEW.wheel[key] != null ? VIEW.wheel[key] : Math.max(0, +box.getAttribute('data-here'));
    to(Math.min(start, items.length - 1)); draw();
    box.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('.wh-i'); if (el) { touched = true; box.scrollTo({ top: centerOf(el) - box.clientHeight / 2, behavior: 'smooth' }); } });
  }

  /* ---------- questions: one at a time, the same in a lesson, an exam and the daily practice ---------- */
  function shuffled(n) { var o = []; for (var i = 0; i < n; i++) o.push(i); for (var j = n - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = o[j]; o[j] = o[r]; o[r] = t; } return o; }
  function numOf(v) { var x = parseFloat(String(v || '').replace(/[,\s׳']/g, '').replace(/[^\d.eE+-]/g, '')); return isFinite(x) ? x : NaN; }
  /* q: {type mcq|num, q, options, ok, why[], a, explain, answer, tol (a share of it) or abs (a distance), unit}. Draws into host */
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
      else { var x = numOf(self.picked), a = numOf(q.answer), tl = q.abs != null ? q.abs : Math.max(Math.abs(a) * (q.tol || 0.01), 1e-9); self.ok = isFinite(x) && Math.abs(x - a) <= tl + 1e-12; }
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
  /* after a guess: what will be seen in the simulation below, and why */
  function guessed(ok, w, reveal) {
    return '<div class="gfb" role="status"><b>' + (ok ? 'ניחוש נכון' : (reveal ? 'התשובה: ' : 'מפתיע, אבל לא: ') + esc(w.right)) + '</b>' + (w.text ? '<p>' + esc(w.text) + '</p>' : '') + '<p class="gfb-n">עכשיו בדקו את זה בסימולציה שמתחת.</p></div>';
  }

  /* ---------- the player: a lesson, an exam or the practice, one screen per step, full screen ---------- */
  function player(o) {
    /* o: {close, label, steps: [{kind, render(host) -> {q?}, next}], at, left(i), onStep(i), done()} */
    dropLeave();
    var i = Math.min(o.at || 0, o.steps.length - 1), cur = null, started = Date.now(), auto = null;
    document.body.classList.add('in-player');
    if (!o.gloss) GL.pk = null;
    LEAVE = function () { stopAuto(); document.body.classList.remove('in-player', 'gl-open'); document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', stopAuto); GL.pk = null; };
    /* after a right answer to a quiz that only checks (no result in the record), the next question comes by itself */
    function stopAuto() { if (auto) { clearTimeout(auto); auto = null; var b = document.querySelector('#pfoot .btn.auto'); if (b) b.classList.remove('auto'); } }
    document.addEventListener('pointerdown', stopAuto);
    function bar() {
      return o.steps.map(function (st, k) { return '<i class="' + (k < i ? 'd' : k === i ? 'c' : '') + '"></i>'; }).join('');
    }
    function draw() {
      var st = o.steps[i];
      flush();
      APP.innerHTML = '<div class="player">' +
        '<header class="ptop"><a class="iconbtn" href="' + o.close + '" aria-label="יציאה, ההתקדמות נשמרת">' + ic('x') + '</a>' +
        '<div class="steps" role="progressbar" aria-label="' + esc(o.label) + '" aria-valuemin="1" aria-valuemax="' + o.steps.length + '" aria-valuenow="' + (i + 1) + '">' + bar() + '</div>' +
        (o.gloss && GL.pk ? '<button type="button" class="glbtn" data-gl-toggle aria-pressed="' + GL.open + '" aria-controls="gl">' + ic('book') + '<span>מילון</span></button>' : '') +
        '<span class="left num">' + esc(o.left ? o.left(i) : (i + 1) + ' מתוך ' + o.steps.length) + '</span></header>' +
        '<main class="stage" id="main"></main>' +
        '<footer class="pfoot"><div class="pfoot-in" id="pfoot"></div></footer></div>' + (o.gloss ? glHtml() : '');
      cur = st.render(document.getElementById('main')) || {};
      if (o.gloss && GL.pk) { GL.step = glIds(document.getElementById('main')); glBody(); }
      foot();
      window.scrollTo(0, 0);
      var h = document.querySelector('.stage h1, .stage h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
    function foot() {
      var f = document.getElementById('pfoot'), st = o.steps[i], q = cur.q, tap = !!(o.tap && q && q.q.type === 'mcq');
      if (q && !q.checked) {
        f.innerHTML = '<button type="button" class="link" data-act="reveal">לא בטוח, להראות לי</button><span class="grow"></span>' +
          (tap ? '<span class="tap-h">' + (st.kind === 'idea' ? 'בוחרים תשובה, והיא נבדקת מיד' : 'בוחרים, ומיד רואים אם זה נכון') + '</span>' : '<button type="button" class="btn ok" data-act="check"' + (q.picked == null ? ' disabled' : '') + '>בדיקה</button>');
      } else if (q && q.checked) {
        f.innerHTML = feedback(q.ok, q.why(), q.revealed) + '<button type="button" class="btn ' + (q.ok ? 'ok' : 'pri') + '" data-act="next">' + esc(st.next || 'ממשיכים') + '</button>';
      } else {
        f.innerHTML = (st.back ? '<button type="button" class="link" data-act="back">' + esc(st.back) + '</button>' : '') + '<span class="grow"></span><button type="button" class="btn ' + (st.hot ? 'ok' : 'pri') + '" data-act="next">' + esc(st.next || 'ממשיכים') + '</button>';
      }
      function check(reveal) {
        q.revealed = reveal; q.check(reveal); st.answered && st.answered(q); foot();
        var nb = f.querySelector('[data-act="next"]'); if (nb) nb.focus({ preventScroll: true });
        /* one tap: a right answer in a quiz screen goes on by itself; in a step of a lesson the reading stays, so it waits */
        if (tap && q.ok && st.kind !== 'idea' && nb) { nb.classList.add('auto'); auto = setTimeout(function () { auto = null; go(st.jump != null ? st.jump : i + 1); }, 1600); }
      }
      f.onclick = function (e) {
        var b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
        var a = b.getAttribute('data-act');
        if (a === 'check' || a === 'reveal') check(a === 'reveal');
        else if (a === 'back') { st.backTo != null ? go(st.backTo) : go(i - 1); }
        else go(st.jump != null ? st.jump : i + 1);
      };
      if (q && !q.checked) q.wire(document.getElementById('main'), function () { if (tap) { if (q.picked != null && !q.checked) check(false); return; } var c = f.querySelector('[data-act="check"]'); if (c) c.disabled = q.picked == null; });
    }
    function go(k) {
      stopAuto();
      var mins = Math.min((Date.now() - started) / 60000, 4); started = Date.now();
      if (k >= o.steps.length) { o.done && o.done(mins); return; }
      i = Math.max(0, k);
      o.onStep && o.onStep(i, mins);
      draw();
    }
    function onKey(e) {                          /* Enter: check the answer, then go on; on an answer, choose it and check */
      if (e.key !== 'Enter' || e.target.closest('textarea, a, .link, #gl, .xt, [data-gl]')) return;
      var op = e.target.closest('.opt');
      if (op && !op.disabled && !op.classList.contains('sel')) { op.click(); if (o.tap) { e.preventDefault(); return; } }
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

  /* ---------- nlm-media [core]: what was made for a chapter in NotebookLM ----------
     A podcast of the whole chapter with its topics, a slide deck, and a link to the chapter's shared notebook at Google.
     An admin uploads them on /admin/media.html; assets/campus-media.js (window.CampusMedia) reads them for a signed-in,
     active account and signs a link to each file for a few hours. The chapter of the media is <course>-<NN> (ap01 ->
     apollo-01). The course screen shows them under the lessons of the chosen chapter ("בקרוב" until something is
     uploaded); each opens on its own full screen, #/media/<chapter>/<podcast|slides|notebook> (#/sys/media/... in the
     in-person system). Nothing here belongs to one course. */
  var MD = { podcast: ['פודקאסט הפרק', 'headphones'], slides: ['מצגת הפרק', 'slides'], notebook: ['המחברת של הפרק', 'chat'] };
  var MD_POS = 'campus-media-pos';               /* where each chapter podcast stopped, on this browser (not a campus:* key: not synced) */
  function mdKey(cid) { var o = CH_OF[cid] || C; return { course: o.id, chapter: o.id + '-' + String(cid).replace(/^\D+/, '') }; }
  function mdHref(cid, kind) { return (SP.sys ? '#/sys/media/' : '#/media/') + cid + '/' + kind; }
  function mdClock(sec) { sec = Math.max(0, Math.floor(sec || 0)); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), x = sec % 60; return (h ? h + ':' + p2(m) : m) + ':' + p2(x); }
  var MDK = {};                                  /* course -> the answer of CampusMedia.list (also when it was {} for a visitor) */
  function mdLive(cid) {                         /* what was uploaded for this chapter: {} when nothing, null before the first answer */
    var CM = window.CampusMedia, k = mdKey(cid), all;
    if (!CM) return {};
    all = CM.peek(k.course) || MDK[k.course];
    if (all) return all[k.chapter] || {};
    if (!MDK['?' + k.course]) {
      MDK['?' + k.course] = 1;
      try { CM.list(k.course).then(function (a) { MDK[k.course] = a || {}; mdRefresh(); }, function () { MDK[k.course] = {}; mdRefresh(); }); } catch (e) { return (MDK[k.course] = {}); }
    }
    return null;
  }
  function mdRefresh() {                         /* the answer arrived after the course screen was drawn */
    [].forEach.call(document.querySelectorAll('[data-md]'), function (el) { var ch = chapter(el.getAttribute('data-md')); if (ch) el.outerHTML = el.classList.contains('md-strip') ? mdStrip(ch) : mdBlock(ch); });
  }
  /* In the chapter screen: one quiet row at the foot of the contents, always in sight, never scrolled away (the user,
     2026-12-21: "easy to reach, but not too bold, they are not the main thing"). Small icons with a word; what was not
     uploaded yet is pale; the length and the number of slides are in the tip of each. */
  function mdStrip(ch) {
    var live = mdLive(ch.id), M = live || {}, pod = M.podcast, sl = M.slides, nb = M.notebook, slOut = sl && sl.url, any = pod || sl || nb;
    function chip(kind, word, tip, href, out) {
      var inner = ic(MD[kind][1]) + '<span>' + esc(word) + '</span>';
      if (!href) return '<span class="md-chip lock" data-media="' + kind + '" title="' + esc(MD[kind][0] + ' · ' + (live ? 'בקרוב' : 'רגע…')) + '">' + inner + '</span>';
      return '<a class="md-chip" data-media="' + kind + '" href="' + esc(href) + '" title="' + esc(tip) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
    }
    var nt = pod && pod.topics ? pod.topics.length : 0;
    var podTip = pod ? [MD.podcast[0], pod.seconds ? mdClock(pod.seconds) : '', nt > 1 ? nt + ' נושאים' : 'כל הפרק בהאזנה אחת'].filter(Boolean).join(' · ') : '';
    var slTip = sl ? MD.slides[0] + ' · ' + (slOut ? 'נפתחת באתר אחר' : (sl.pages || []).length + ' שקפים') : '';
    return '<div class="md-strip" data-md="' + ch.id + '"><b>חומרי הפרק' + (any ? '' : '<small>' + (live ? 'בקרוב' : 'רגע…') + '</small>') + '</b><div class="md-chips">' +
      chip('podcast', 'פודקאסט', podTip, pod ? mdHref(ch.id, 'podcast') : '') +
      chip('slides', 'מצגת', slTip, sl ? (slOut ? sl.url : mdHref(ch.id, 'slides')) : '', !!slOut) +
      (nb ? chip('notebook', 'NotebookLM', 'לשאול את המחברת של הפרק · נפתחת ב-Google', mdHref(ch.id, 'notebook')) : '') + '</div></div>';
  }
  function mdBlock(ch) {                         /* under the lessons of a chapter, in the course screen */
    var live = mdLive(ch.id), M = live || {}, pod = M.podcast, sl = M.slides, nb = M.notebook, soon = live ? 'בקרוב' : 'רגע…';
    function row(kind, sub, href, out) {
      var x = MD[kind], inner = '<span class="md-n">' + ic(x[1]) + '</span><span class="grow">' + esc(kind === 'notebook' ? 'לשאול את המחברת של הפרק' : x[0]) + '<small>' + esc(sub) + '</small></span>';
      if (!href) return '<div class="md-row lock" data-media="' + kind + '">' + inner + '</div>';
      return '<a class="md-row" data-media="' + kind + '" href="' + esc(href) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + '>' + inner + (out ? ic('ext', 'md-out') : '') + '</a>';
    }
    var nt = pod && pod.topics ? pod.topics.length : 0;
    var podSub = pod ? [pod.seconds ? mdClock(pod.seconds) : '', nt > 1 ? nt + ' נושאים' : 'כל הפרק בהאזנה אחת'].filter(Boolean).join(' · ') : soon;
    var slOut = sl && sl.url, slSub = sl ? (slOut ? 'נפתחת באתר אחר' : (sl.pages || []).length + ' שקפים') : soon;
    return '<div class="md-box" data-md="' + ch.id + '"><div class="md-h"><h3>חומרי הפרק</h3><small>כל הפרק בהאזנה, במצגת ובשאלות חופשיות</small></div><div class="md-list">' +
      row('podcast', podSub, pod ? mdHref(ch.id, 'podcast') : '') +
      row('slides', slSub, sl ? (slOut ? sl.url : mdHref(ch.id, 'slides')) : '', !!slOut) +
      (nb ? row('notebook', 'NotebookLM · נפתחת ב-Google', mdHref(ch.id, 'notebook')) : '') + '</div></div>';
  }
  function mdScreen(cid, kind) {
    var at0 = location.hash, ch = chapter(cid), close = SP.sys ? '#/sys/course' : '#/course/' + C.id;
    if (!ch || !MD[kind]) { location.replace(close); return; }
    close = stageHref(ch, 'open');               /* closing returns to the chapter, where its podcast and slides are chosen */
    var stop = null;
    dropLeave();
    document.body.classList.add('in-player');
    LEAVE = function () { document.body.classList.remove('in-player'); if (stop) stop(); };
    APP.innerHTML = '<div class="player"><header class="ptop"><a class="iconbtn" href="' + close + '" aria-label="סגירה">' + ic('x') + '</a><b class="ptop-t">' + esc('פרק ' + ch.num + ' · ' + MD[kind][0]) + '</b></header>' +
      '<main class="stage md-stage" id="main"><span class="kick">' + esc(MD[kind][0]) + '</span><h1 tabindex="-1">' + esc(ch.n) + '</h1><div class="md-host"><p class="mut">טוען…</p></div></main></div>';
    var host = APP.querySelector('.md-host'), CM = window.CampusMedia, k = mdKey(cid);
    function say(t) { host.innerHTML = '<div class="card md-say"><p>' + esc(t) + '</p><a class="btn ghost sm" href="' + close + '">חזרה לפרק</a></div>'; }
    if (!CM) { say('התוצרים של הפרק לא נטענו. כדאי לרענן את העמוד.'); return; }
    CM.list(k.course).then(function (all) {
      if (location.hash !== at0) return;
      var d = ((all || {})[k.chapter] || {})[kind];
      if (!d) { say(kind === 'notebook' ? 'לפרק הזה עוד אין מחברת.' : 'עוד לא הועלה ' + (kind === 'podcast' ? 'פודקאסט' : 'מצגת') + ' לפרק הזה. הוא יופיע כאן ברגע שיעלה.'); return; }
      if (kind === 'notebook') { mdNotebook(host, d.url); return; }
      return CM.resolve(kind, d).then(function (r) {
        if (location.hash !== at0) return;
        if (kind === 'podcast') stop = mdPodcast(host, r, k.chapter, { chapter: 'פרק ' + ch.num + ' · ' + ch.n, course: (CH_OF[cid] || C).n || (CH_OF[cid] || C).name || '', spotify: ((CH_OF[cid] || C).cat || {}).spotify || '' }); else if (r.link) { host.innerHTML = '<div class="card md-say"><p>המצגת נמצאת באתר אחר.</p><a class="btn pri" href="' + esc(r.link) + '" target="_blank" rel="noopener">לפתוח את המצגת ' + ic('ext') + '</a></div>'; } else stop = mdSlides(host, r);
      });
    }).catch(function (e) { if (location.hash === at0) say((e && e.text) || 'הקובץ לא נטען. אפשר לנסות שוב בעוד רגע.'); });
  }
  /* the podcast: play, 15 seconds back and on, speed, and the topics of the chapter as marks on the track and a list that
     jumps to each; the topic playing now has the sun ("where you are now"). It resumes where it stopped. On a phone it
     goes on with the screen locked, and the lock screen and earphones control it (mdSession); a link downloads the file
     for listening without a network. */
  function mdFileName(r, key) {                  /* an ASCII name for the downloaded file (a browser may drop a Hebrew one) */
    var ext = (/\.([a-z0-9]{2,4})(?:$|\?)/i.exec(String(r.file || '').split('?')[0]) || [])[1] || 'm4a';
    return key + '-podcast.' + ext.toLowerCase();
  }
  function mdDownload(r, key) {                  /* a file of the store: its signed link, asked to arrive as a download */
    var f = String(r.file || '');
    if (!/\/storage\/v1\/object\/sign\//.test(f)) return '';
    return f + (f.indexOf('?') < 0 ? '?' : '&') + 'download=' + encodeURIComponent(mdFileName(r, key));
  }
  /* The lock screen, a watch and earphones: what is playing (the topic now, the chapter, the course), play and pause, 15
     seconds back and on, a place on the track, and the topic before and after. Returns a function that hands them back. */
  function mdSession(A, T, info, jump) {
    var ms = navigator.mediaSession, last = -2, art;
    if (!ms || typeof window.MediaMetadata !== 'function') return { topic: function () {}, place: function () {}, off: function () {} };
    art = [192, 512].map(function (n) { return { src: new URL('../assets/img/campus-logo-' + n + '.png', location.href).href, sizes: n + 'x' + n, type: 'image/png' }; });
    function set(a, f) { try { ms.setActionHandler(a, f); } catch (e) { /* this browser has no such button */ } }
    function topic(k) {                          /* the title follows the topic playing now */
      if (k === last) return;
      last = k;
      try { ms.metadata = new window.MediaMetadata({ title: k >= 0 && T[k] ? T[k].n : info.chapter, artist: info.chapter, album: info.course || 'פודקאסט הפרק', artwork: art }); } catch (e) { /* ignore */ }
    }
    function place() {
      try { ms.playbackState = A.paused ? 'paused' : 'playing'; } catch (e) { /* ignore */ }
      var d = A.duration;
      if (ms.setPositionState && isFinite(d) && d > 0) { try { ms.setPositionState({ duration: d, playbackRate: A.playbackRate || 1, position: Math.min(Math.max(A.currentTime || 0, 0), d) }); } catch (e) { /* ignore */ } }
    }
    set('play', function () { A.play().catch(function () {}); });
    set('pause', function () { A.pause(); });
    set('seekbackward', function (d) { jump((A.currentTime || 0) - ((d && d.seekOffset) || 15)); });
    set('seekforward', function (d) { jump((A.currentTime || 0) + ((d && d.seekOffset) || 15)); });
    set('seekto', function (d) { if (d && isFinite(d.seekTime)) jump(d.seekTime); });
    if (T.length > 1) {
      set('previoustrack', function () {     /* to the start of this topic, or to the one before when it has just begun */
        var t = A.currentTime || 0, k = -1, i;
        for (i = 0; i < T.length; i++) if (T[i].t <= t + 0.5) k = i;
        jump(k > 0 && t - T[k].t < 3 ? T[k - 1].t : k >= 0 ? T[k].t : 0);
      });
      set('nexttrack', function () {
        var t = A.currentTime || 0, i;
        for (i = 0; i < T.length; i++) if (T[i].t > t + 0.5) { jump(T[i].t); return; }
      });
    }
    return { topic: topic, place: place, off: function () {
      ['play', 'pause', 'seekbackward', 'seekforward', 'seekto', 'previoustrack', 'nexttrack'].forEach(function (a) { set(a, null); });
      try { ms.metadata = null; ms.playbackState = 'none'; } catch (e) { /* ignore */ }
    } };
  }
  function mdPodcast(host, r, key, info) {
    var T = (r.topics || []).slice().sort(function (a, b) { return a.t - b.t; }), dur = r.seconds || 0, pos = ls(MD_POS) || {};
    host.innerHTML = '<section class="card md-pod">' +
      '<audio preload="metadata" src="' + esc(r.file) + '"></audio>' +
      '<div class="md-track"><input type="range" class="md-seek" min="0" max="' + (dur || 1) + '" step="1" value="0" aria-label="מיקום בפודקאסט">' +
      '<span class="md-marks" aria-hidden="true">' + (dur ? T.slice(1).map(function (t) { return '<i style="inset-inline-start:' + (t.t / dur * 100).toFixed(2) + '%"></i>'; }).join('') : '') + '</span></div>' +
      '<div class="md-times num"><span data-cur>0:00</span><span data-dur>' + (dur ? mdClock(dur) : '') + '</span></div>' +
      '<div class="md-ctl"><button type="button" class="iconbtn md-skip" data-skip="-15" aria-label="15 שניות אחורה">' + ic('fw') + '<b class="num">15</b></button>' +
      '<button type="button" class="md-play" data-play aria-label="להשמיע">' + ic('play') + '</button>' +
      '<button type="button" class="iconbtn md-skip" data-skip="15" aria-label="15 שניות קדימה">' + ic('rw') + '<b class="num">15</b></button></div>' +
      '<div class="seg md-speed" role="group" aria-label="מהירות">' + [1, 1.25, 1.5, 2].map(function (v) { return '<button type="button" data-rate="' + v + '" aria-pressed="' + (v === 1) + '"><span dir="ltr">' + v + '×</span></button>'; }).join('') + '</div>' +
      (mdDownload(r, key) || (info && info.spotify) ? '<p class="md-dl md-more">' +
        (mdDownload(r, key) ? '<a class="link" data-dl href="' + esc(mdDownload(r, key)) + '" download="' + esc(mdFileName(r, key)) + '">להורדת הפודקאסט, להאזנה בלי רשת</a>' : '') +
        (info && info.spotify ? '<a class="link" data-spotify href="' + esc(info.spotify) + '" target="_blank" rel="noopener">להאזנה בספוטיפיי ' + ic('ext') + '</a>' : '') + '</p>' : '') +
      (T.length ? '<h2 class="md-sub">הנושאים בפודקאסט</h2><ol class="md-topics">' + T.map(function (t, i) { return '<li><button type="button" class="md-topic" data-at="' + t.t + '" data-i="' + i + '"><span class="num">' + mdClock(t.t) + '</span><span class="grow">' + esc(t.n) + '</span></button></li>'; }).join('') + '</ol>' : '') +
      '</section>';
    var A = host.querySelector('audio'), seek = host.querySelector('.md-seek'), cur = host.querySelector('[data-cur]'), dl = host.querySelector('[data-dur]'), play = host.querySelector('[data-play]'), dragging = false, saved = 0;
    var start = +pos[key] || 0;
    function topicAt(t) { var k = -1; for (var i = 0; i < T.length; i++) if (T[i].t <= t + 0.5) k = i; return k; }
    function jump(t) { A.currentTime = Math.min(Math.max(t, 0), dur || 1e9); paint(); }
    var MS = mdSession(A, T, info || { chapter: '', course: '' }, jump);
    function paint() {
      var t = A.currentTime || 0, k = topicAt(t);
      MS.topic(k);
      if (!dragging) { seek.value = Math.round(t); seek.style.setProperty('--p', (dur ? Math.min(t / dur, 1) * 100 : 0).toFixed(2) + '%'); }
      cur.textContent = mdClock(t);
      [].forEach.call(host.querySelectorAll('.md-topic'), function (b, i) { if (i === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      play.innerHTML = ic(A.paused ? 'play' : 'pause'); play.setAttribute('aria-label', A.paused ? 'להשמיע' : 'לעצור');
      if (Math.abs(t - saved) >= 5 || A.paused) { saved = t; var p = ls(MD_POS) || {}; p[key] = Math.floor(t); put(MD_POS, p); }
    }
    A.addEventListener('loadedmetadata', function () {
      if (isFinite(A.duration) && A.duration > 0) { dur = A.duration; seek.max = Math.floor(dur); dl.textContent = mdClock(dur); }
      if (start > 5 && start < dur - 5) A.currentTime = start;
      paint(); MS.place();
    });
    ['timeupdate', 'play', 'pause', 'ended'].forEach(function (ev) { A.addEventListener(ev, paint); });
    ['play', 'pause', 'seeked', 'ratechange', 'ended'].forEach(function (ev) { A.addEventListener(ev, MS.place); });
    seek.addEventListener('input', function () { dragging = true; cur.textContent = mdClock(+seek.value); seek.style.setProperty('--p', (+seek.value / (+seek.max || 1) * 100).toFixed(2) + '%'); });
    seek.addEventListener('change', function () { dragging = false; A.currentTime = +seek.value; paint(); });
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-play')) { if (A.paused) A.play().catch(function () {}); else A.pause(); }
      else if (b.hasAttribute('data-skip')) { jump((A.currentTime || 0) + +b.getAttribute('data-skip')); }
      else if (b.hasAttribute('data-rate')) { A.playbackRate = +b.getAttribute('data-rate'); [].forEach.call(host.querySelectorAll('[data-rate]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }
      else if (b.hasAttribute('data-at')) { A.currentTime = +b.getAttribute('data-at'); if (A.paused) A.play().catch(function () {}); }
      paint();
    });
    return function () { try { A.pause(); } catch (e) {} MS.off(); };
  }
  /* the slide deck: one slide at a time, with arrows, the keyboard and a swipe; the thumbnails below; the PDF to download */
  function mdSlides(host, r) {
    var P = r.pages || [], i = 0, n = P.length, x0 = null;
    host.innerHTML = '<section class="md-deck"><figure class="md-slide"><img alt="" decoding="async"></figure>' +
      '<div class="md-nav"><button type="button" class="iconbtn" data-go="-1" aria-label="השקף הקודם">' + ic('chev', 'flip') + '</button><span class="num md-at" aria-live="polite"></span><button type="button" class="iconbtn" data-go="1" aria-label="השקף הבא">' + ic('chev') + '</button></div>' +
      (n > 1 ? '<div class="md-thumbs" role="group" aria-label="כל השקפים">' + P.map(function (u, k) { return '<button type="button" data-k="' + k + '" aria-label="שקף ' + (k + 1) + '"><img src="' + esc(u) + '" alt="" loading="lazy" decoding="async"></button>'; }).join('') + '</div>' : '') +
      (r.pdf ? '<p class="md-dl"><a class="link" href="' + esc(r.pdf) + '" target="_blank" rel="noopener">להורדת המצגת כקובץ PDF</a></p>' : '') + '</section>';
    var img = host.querySelector('.md-slide img'), at = host.querySelector('.md-at');
    function show(k) {
      i = Math.min(Math.max(k, 0), n - 1);
      img.src = P[i]; img.alt = 'שקף ' + (i + 1) + ' מתוך ' + n; at.textContent = (i + 1) + ' / ' + n;
      host.querySelector('[data-go="-1"]').disabled = i === 0; host.querySelector('[data-go="1"]').disabled = i === n - 1;
      [].forEach.call(host.querySelectorAll('[data-k]'), function (b, k2) { if (k2 === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      if (P[i + 1]) { var pre = new Image(); pre.src = P[i + 1]; }
    }
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-go')) show(i + +b.getAttribute('data-go')); else if (b.hasAttribute('data-k')) show(+b.getAttribute('data-k'));
    });
    function onKey(e) {                          /* right to left: the next slide is on the left */
      if (e.target.closest && e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowLeft') { show(i + 1); e.preventDefault(); } else if (e.key === 'ArrowRight') { show(i - 1); e.preventDefault(); }
    }
    var fig = host.querySelector('.md-slide');
    fig.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    fig.addEventListener('pointerup', function (e) { if (x0 == null) return; var dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) show(i + (dx > 0 ? 1 : -1)); });
    document.addEventListener('keydown', onKey);
    show(0);
    return function () { document.removeEventListener('keydown', onKey); };
  }
  /* the notebook lives at Google, outside the campus: before the link, where it leads, which account it needs, and where
     the questions go (the same care as with Riki: nothing personal or classified is typed there) */
  function mdNotebook(host, url) {
    host.innerHTML = '<p class="lead md-lead">מחברת של NotebookLM שמכירה את החומר של הפרק הזה. אפשר לשאול אותה שאלות חופשיות, ולראות בה את מפת המושגים של הפרק.</p>' +
      '<section class="card nbk"><h2 class="md-sub">לפני שפותחים</h2><ul class="nbk-l">' +
      '<li>הקישור נפתח באתר של Google, מחוץ לקמפוס.</li><li>כדי להיכנס צריך חשבון Google אישי.</li>' +
      '<li>כל שאלה שנכתבת שם נשלחת ל-Google ונשמרת בחשבון Google שממנו נכנסים. היא לא נשמרת אצלנו.</li>' +
      '<li class="nbk-no"><b>לא כותבים שם שום דבר אישי, מבצעי או מסווג.</b></li></ul>' +
      '<h2 class="md-sub">איך להפיק ממנה הכי הרבה</h2><p class="mut">המחברת עונה רק מתוך החומר של הפרק. היא מועילה אחרי שלמדתם, כדי להעמיק ולבדוק את עצמכם, ולא במקום ללמוד. שאלות שעובדות טוב:</p>' +
      '<ul class="nbk-q"><li>למה זה כך, ולא אחרת?</li><li>מה היה קורה אילו אחד הנתונים היה משתנה?</li><li>מה ההבדל בין שני מושגים שקל לבלבל ביניהם?</li><li>תנו לי שאלה על הפרק, ובדקו את התשובה שלי.</li></ul>' +
      '<a class="btn pri md-open" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">לפתוח את המחברת ב-Google ' + ic('ext') + '</a></section>';
  }

  /* ---------- the content of a lesson, from the campus pack ---------- */
  function pack(cid) {
    if (!PACKS[cid]) PACKS[cid] = fetch('../hub/packs/' + (CH_OF[cid] || C).id + '/' + cid + '.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    PACKS[cid].catch(function () { delete PACKS[cid]; });
    return PACKS[cid];
  }
  function fixHtml(h) { return String(h || '').replace(/src="([a-z][a-z0-9]*-sims)\//g, 'src="../hub/$1/'); }   /* <course>-sims/ of the pack */
  /* the simulations of a step: their frames take the height they report, and the links in the text set them.
     A simulation taller than a little over half the screen is drawn smaller, whole (the user, 2026-12-20: they filled the
     screen and were hard to use): the frame keeps its own width and height inside, and is scaled as one piece. */
  function simFit(x) {
    if (!x.h) return;
    var fr = x.f.parentNode, W = x.f.closest('.xsim').clientWidth, k = innerWidth > 760 ? Math.max(0.75, Math.min(1, innerHeight * 0.56 / x.h)) : 1;
    x.f.style.height = x.h + 'px';
    if (k < 0.99 && W) { x.f.style.width = W + 'px'; x.f.style.transform = 'scale(' + k.toFixed(3) + ')'; fr.style.width = Math.floor(W * k) + 'px'; fr.style.height = Math.floor(x.h * k) + 'px'; }
    else { x.f.style.width = ''; x.f.style.transform = ''; fr.style.width = ''; fr.style.height = ''; }
  }
  function wireSims(host) {
    var frames = {};
    function onSize() { Object.keys(frames).forEach(function (id) { simFit(frames[id]); }); }
    [].forEach.call(host.querySelectorAll('.xsim iframe'), function (f) { var id = f.closest('.xsim').getAttribute('data-sim'); frames[id] = { f: f, ready: false, wait: null }; f.loading = 'eager'; });
    function send(x, id, st) { try { x.f.contentWindow.postMessage({ apolloSimSet: id, state: st }, '*'); } catch (e) {} }
    function onMsg(e) {
      var d = e.data || {}, x = frames[d.apolloSim];
      if (!x || e.source !== x.f.contentWindow) return;
      if (d.h > 0) { x.h = Math.ceil(d.h); simFit(x); }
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
    window.addEventListener('message', onMsg); host.addEventListener('click', onClick); window.addEventListener('resize', onSize); window.addEventListener('maslul:fit', onSize);
    CLEAN.push(function () { window.removeEventListener('message', onMsg); window.removeEventListener('resize', onSize); window.removeEventListener('maslul:fit', onSize); });
  }
  /* ---------- the glossary of the chapter: tap a marked word in the text and its card opens at the side ----------
     The words come from the pack (pk.terms: t, en, d, id, k, l, f, s, a, r, v); the marks in the text are
     <span class="xt" data-term="id"> (tools/build_hub_apollo.py). The panel stays open from step to step until it is
     closed, so it goes along with the reading; on a phone it is a sheet from below.
     In a chapter (the user, 2026-12-20 19:21 IL and 2026-12-21: "back to how it looked, only in the colours and letters
     of the new design"): the glossary and the contents are built as the previous chapter page had them (engine/campus.js,
     buildGlossary / buildMap). On a wide screen the glossary always stands at the right of the reading and the contents
     at its left, with no button that opens or closes them. The glossary lists every word of the chapter in its order,
     each a full card with its drawing; a press on a word in the text rolls the glossary to its card and lights it. A
     word under the pointer shows a short explanation in a small window. On a narrow screen both are drawers, and a
     press on a word opens that small window beside it, so the reading stays in view. */
  var GL = { pk: null, cid: null, open: false, sel: null, q: '', f: 'all', step: [] };
  function sideWide() { return innerWidth >= 1200; }                     /* room for a card at each side of the reading */
  function chapOn() { return !!document.querySelector('.player.chap'); }
  function sideDocked() { return chapOn() && sideWide(); }
  function glTerm(id) { return GL.pk && (GL.pk.terms || []).filter(function (t) { return t.id === id; })[0]; }
  function glIds(host) {                           /* the words marked in a step, in order, once each */
    var seen = {}, out = [];
    [].forEach.call((host || document).querySelectorAll('.xt[data-term]'), function (x) { var id = x.getAttribute('data-term'); if (!seen[id] && glTerm(id)) { seen[id] = 1; out.push(id); } });
    return out;
  }
  function glWhere(t) {                            /* the lesson step that explains the word */
    if (!t.a || !GL.pk) return null;
    var L = (GL.pk.lessons || []).filter(function (l) { return (l.sections || []).indexOf(t.a) >= 0; })[0];
    return L ? (SP.sys ? '#/sys' : '#') + '/lesson/' + GL.cid + '/' + L.id + '/s' + (L.sections.indexOf(t.a) + 1) : null;
  }
  function glCard(t) {                             /* a word: name, English, the full explanation, formula, symbols, its drawing, where it is explained, the words beside it */
    var w = glWhere(t), rel = (t.r || []).map(glTerm).filter(Boolean);
    return '<article class="gl-card' + (t.id === GL.sel ? ' hit' : '') + '" data-gl-id="' + esc(t.id) + '" aria-label="' + esc(t.t) + '">' +
      '<div class="gl-h"><b class="gl-he">' + esc(t.t) + '</b>' + (t.en ? ' <bdi class="gl-en" dir="ltr">' + esc(t.en) + '</bdi>' : '') + '</div>' +
      '<p>' + (t.l || esc(t.d)) + '</p>' +
      (t.f ? '<div class="gl-f" dir="ltr">' + t.f + '</div>' : '') +
      (t.s && t.s.length ? '<ul class="gl-s">' + t.s.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
      (t.v && GL.pk.slug ? '<div class="gl-v" data-v="' + esc(t.v) + '" data-n="' + esc(t.t) + '"></div>' : '') +
      (w || rel.length ? '<div class="gl-l">' + (w ? '<a href="' + w + '">איפה זה מוסבר ←</a>' : '') +
        rel.map(function (r) { return '<button type="button" data-gl="' + esc(r.id) + '">' + esc(r.t) + '</button>'; }).join('') + '</div>' : '') +
      '</article>';
  }
  function glList() {
    var q = GL.q.trim().toLowerCase();
    var hit = ((GL.pk && GL.pk.terms) || []).filter(function (t) {
      return (GL.f === 'all' || (GL.f === 'formula') === (t.k === 'formula')) && (!q || (t.t + ' ' + (t.en || '') + ' ' + t.d).toLowerCase().indexOf(q) >= 0);
    });
    return hit.length ? hit.map(glCard).join('') : '<p class="gl-none">לא נמצא מונח כזה בפרק</p>';
  }
  function glHtml() {
    if (!GL.pk) return '';
    return '<div class="gl-scrim" data-gl-x' + (GL.open ? '' : ' hidden') + '></div><aside class="gl" id="gl" aria-label="מילון המושגים של הפרק"' + (GL.open ? '' : ' hidden') + '>' +
      '<div class="gl-top"><span class="gl-ic">' + ic('book') + '</span><div class="grow"><b>מילון המושגים</b><small>' + esc('פרק ' + GL.pk.num + ' · ' + ((GL.pk.terms || []).length) + ' מונחים') + '</small></div>' +
      '<button type="button" class="iconbtn" data-gl-x aria-label="סגירת המילון">' + ic('x') + '</button></div>' +
      '<div class="gl-tools"><label class="gl-search">' + ic('search') + '<span class="sr">חיפוש במילון</span><input type="search" placeholder="חיפוש מונח" value="' + esc(GL.q) + '" data-gl-q></label>' +
      '<div class="gl-chips" role="group" aria-label="סוג">' + [['all', 'הכל'], ['term', 'מונחים'], ['formula', 'נוסחאות']].map(function (x) { return '<button type="button" data-gl-f="' + x[0] + '" aria-pressed="' + (GL.f === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="gl-body" id="glBody">' + glList() + '</div></aside>';
  }
  /* the drawing of a word is a frame of the simulations page: it is put in when its card comes near the part of the
     glossary on the screen and taken out when it goes far, so a long glossary never runs dozens of drawings at once */
  var glIO = null;
  function glViz() {
    if (glIO) { glIO.disconnect(); glIO = null; }
    var b = document.getElementById('glBody'); if (!b || !GL.pk || !window.IntersectionObserver) return;
    /* the drawing stands straight on its card, in the colours of the theme (?gl=, tools/build_hub_apollo.py) */
    var src = '../hub/' + (GL.pk.domain || 'apollo') + '-sims/' + GL.pk.slug + '.html?gl=' + (R.getAttribute('data-theme') === 'light' ? 'light' : 'dark') + '#';
    glIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target, f = v.querySelector('iframe');
        if (e.isIntersecting && !f) v.innerHTML = '<iframe title="' + esc('ציור: ' + v.getAttribute('data-n')) + '" scrolling="no" src="' + esc(src + v.getAttribute('data-v')) + '"></iframe>';
        else if (!e.isIntersecting && f) { v.style.minHeight = v.offsetHeight + 'px'; v.classList.remove('on'); v.innerHTML = ''; }
      });
    }, { root: b, rootMargin: '400px 0px' });
    [].forEach.call(b.querySelectorAll('.gl-v[data-v]'), function (v) { glIO.observe(v); });
  }
  function glSync() {                              /* the panel, the button and the marks in the text agree */
    var g = document.getElementById('gl'), sc = document.querySelector('.gl-scrim'), b = document.querySelector('[data-gl-toggle]');
    if (g) g.hidden = !GL.open; if (sc) sc.hidden = !GL.open;
    if (b && b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', String(GL.open));
    document.body.classList.toggle('gl-open', !!GL.open && !!g); window.dispatchEvent(new Event('maslul:fit'));
    [].forEach.call(document.querySelectorAll('.xt[data-term]'), function (x) { x.classList.toggle('on', GL.open && x.getAttribute('data-term') === GL.sel); });
  }
  function glBody() { var b = document.getElementById('glBody'); if (b) { b.innerHTML = glList(); b.scrollTop = 0; } glViz(); glSync(); }
  function glOpen(id) {                            /* the glossary; with a word: rolled to its card, which is lit */
    var t = id && glTerm(id), g = document.getElementById('gl'), was = GL.open;
    GL.open = true;
    if (t) {
      GL.sel = id;
      if (GL.q || GL.f !== 'all') {                /* the card must be in the list */
        GL.q = ''; GL.f = 'all';
        if (g) { var q = g.querySelector('[data-gl-q]'); if (q) q.value = ''; [].forEach.call(g.querySelectorAll('[data-gl-f]'), function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-gl-f') === 'all')); }); }
        glBody();
      }
    }
    glSync();
    var b = document.getElementById('glBody'); if (!b || !t) return;
    [].forEach.call(b.querySelectorAll('.gl-card'), function (c) {
      var on = c.getAttribute('data-gl-id') === id; c.classList.toggle('hit', on);
      if (on) { var top = Math.max(0, c.offsetTop - 8); if (b.scrollTo) b.scrollTo({ top: top, behavior: was ? smooth() : 'auto' }); else b.scrollTop = top; }
    });
  }
  function glClose() {
    if (sideDocked()) return;                      /* at the side of the chapter: always there */
    var had = document.activeElement && document.activeElement.closest && document.activeElement.closest('#gl'); GL.open = false; glSync();
    if (had) { var b = document.querySelector('.ptop [data-gl-toggle], .ptop [data-toc-toggle]'); if (b) b.focus(); }
  }
  var XTSEL = '.xt[data-term],.xt[data-xt]';
  function termPress(x) {                          /* a marked word is pressed */
    var id = x.getAttribute('data-term');
    if (id && (sideDocked() || !chapOn())) { tipHide(); glOpen(id); }   /* the glossary is beside the reading: it rolls to the word */
    else if (tipFor === x && tipPin) tipHide();
    else tipShow(x, true);                         /* no glossary in view (a phone), or a word of another chapter: the small window */
  }
  document.addEventListener('click', function (e) {
    if (!GL.pk || !e.target.closest) return;
    var x = e.target.closest(XTSEL);
    if (x) { e.preventDefault(); termPress(x); return; }
    var t = e.target.closest('[data-gl],[data-gl-x],[data-gl-toggle],[data-gl-f]'); if (!t) return;
    if (t.hasAttribute('data-gl')) { tipHide(); glOpen(t.getAttribute('data-gl')); }
    else if (t.hasAttribute('data-gl-x')) glClose();
    else if (t.hasAttribute('data-gl-toggle')) { if (GL.open) glClose(); else { glOpen(null); var q = document.querySelector('#gl [data-gl-q]'); if (q && innerWidth > 760) q.focus(); } }
    else { GL.f = t.getAttribute('data-gl-f'); [].forEach.call(document.querySelectorAll('#gl [data-gl-f]'), function (b) { b.setAttribute('aria-pressed', String(b === t)); }); glBody(); }
  });
  document.addEventListener('input', function (e) { if (GL.pk && e.target.matches && e.target.matches('[data-gl-q]')) { GL.q = e.target.value; var b = document.getElementById('glBody'); if (b) { b.innerHTML = glList(); glViz(); } } });
  document.addEventListener('keydown', function (e) {
    if (!GL.pk) return;
    if (e.key === 'Escape' && tipFor) { tipHide(); return; }
    if (e.key === 'Escape' && GL.open && !sideDocked()) { glClose(); return; }
    var x = e.target.closest && e.target.closest(XTSEL);
    if (x && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); termPress(x); }
  }, true);
  window.addEventListener('message', function (e) {   /* the drawing of a word takes the height it reports */
    var d = e.data || {};
    [].forEach.call(document.querySelectorAll('#gl .gl-v iframe'), function (f) {
      if (e.source !== f.contentWindow) return;
      if (d.h > 0) { f.style.height = Math.ceil(d.h) + 'px'; f.parentNode.style.minHeight = ''; }
      if (d.ready) f.parentNode.classList.add('on');
    });
  });
  /* the small window of a marked word: its name, English and short explanation, as the previous chapter page showed it
     under the pointer. Under the pointer or the keyboard it only tells; pressed (a phone, or a word of another
     chapter) it stays until a press elsewhere, stands above the word so the next lines stay readable, and carries one
     way on: to the card in the glossary, or to the chapter that explains the word. It lies on the page, so it goes
     with the reading. Nothing is redrawn, no address changes. */
  var TIP = null, tipFor = null, tipPin = false;
  function tipHide() { if (TIP) TIP.hidden = true; tipPin = false; if (tipFor) { tipFor.removeAttribute('aria-describedby'); tipFor.classList.remove('tip'); tipFor = null; } }
  function tipOf(x) {
    var t = x.hasAttribute('data-term') ? glTerm(x.getAttribute('data-term')) : null;
    if (t) return { t: t.t, en: t.en, d: t.d, own: t };
    var o = (GL.xt || [])[+x.getAttribute('data-xt')], c = o && chapter(o.ch);
    return o ? { t: o.t, en: o.en, d: o.d, from: c, href: c ? stageHref(c, o.L || 'open', o.L ? o.s : 0) : '' } : null;
  }
  function tipShow(x, pin) {
    var d = tipOf(x); if (!d) return;
    if (!TIP) { TIP = document.createElement('div'); TIP.id = 'xtTip'; document.body.appendChild(TIP); }
    tipHide();
    var where = d.from ? 'מוסבר בפרק ' + d.from.num + ': ' + d.from.short : '';
    TIP.className = 'xt-tip' + (pin ? ' pin' : ''); TIP.setAttribute('role', pin ? 'group' : 'tooltip'); TIP.setAttribute('aria-label', d.t);
    TIP.innerHTML = '<div class="xt-tip-h"><b>' + esc(d.t) + '</b>' + (d.en ? '<i aria-hidden="true">·</i><bdi dir="ltr">' + esc(d.en) + '</bdi>' : '') + '</div><p>' + esc(d.d) + '</p>' +
      (d.own ? pin ? '<button type="button" class="xt-tip-a" data-gl="' + esc(d.own.id) + '">' + (d.own.v ? 'לפתוח במילון, עם המחשה' : 'לפתוח במילון') + '</button>'
                   : '<small>' + (d.own.v ? 'לחיצה פותחת את המונח במילון, עם המחשה' : 'לחיצה פותחת את המונח במילון') + '</small>'
             : where ? pin && d.href ? '<a class="xt-tip-a" href="' + d.href + '">' + esc(where) + ' ←</a>' : '<small>' + esc(where) + '</small>' : '');
    TIP.hidden = false; tipFor = x; tipPin = !!pin; x.setAttribute('aria-describedby', 'xtTip'); x.classList.add('tip');
    var r = x.getClientRects()[0] || x.getBoundingClientRect(), w = TIP.offsetWidth, h = TIP.offsetHeight, top = r.bottom + 8;
    var bar = document.querySelector('.ptop'), min = (bar ? bar.getBoundingClientRect().bottom : 0) + 8;
    /* a pinned window stands above the word, over lines already read, so the next lines stay in sight; with no room
       above, the page moves down by the little that is missing. A hovering one stands under the word, as it always did. */
    var gap = min - (r.top - h - 8);
    if (pin ? gap <= 0 || window.scrollY >= gap : top + h > innerHeight - 12 && gap <= 0) top = r.top - h - 8;
    TIP.style.left = Math.round(Math.max(12, Math.min(innerWidth - w - 12, r.right - w)) + window.scrollX) + 'px'; TIP.style.top = Math.round(top + window.scrollY) + 'px';
    if (pin && gap > 0 && top < r.top) window.scrollBy({ top: -gap, behavior: smooth() });
  }
  document.addEventListener('mouseover', function (e) {
    if (!GL.pk || tipPin) return;
    var x = e.target.closest && e.target.closest(XTSEL);
    if (!x) { if (tipFor && !(document.activeElement === tipFor && tipFor.matches(':focus-visible'))) tipHide(); return; }
    if (x !== tipFor && matchMedia('(hover: hover)').matches) tipShow(x, false);
  });
  document.addEventListener('focusin', function (e) { var x = GL.pk && !tipPin && e.target.closest && e.target.closest(XTSEL); if (x && x.matches(':focus-visible')) tipShow(x, false); });
  document.addEventListener('focusout', function (e) { if (tipFor && !tipPin && e.target === tipFor) tipHide(); });
  document.addEventListener('click', function (e) { if (tipFor && !(e.target.closest && e.target.closest(XTSEL))) tipHide(); }, true);
  window.addEventListener('scroll', function () { if (tipFor && !tipPin) tipHide(); }, { passive: true, capture: true });
  window.addEventListener('hashchange', tipHide);
  /* ---------- every word of the glossary is marked wherever it is read (the user, 2026-12-21) ----------
     The chapter pages marked a word only where its author did, mostly at its first appearance in the whole chapter. A
     topic is now a screen of its own, so a word met there for the first time often had no line under it. Here every word
     of the glossary of the chapter, and of the glossaries of the other chapters of the course (data/<course>-terms.json,
     tools/build_maslul.py), is marked at its first appearance in every sub-topic of the screen: as written, or after
     the short Hebrew prefixes (ה, ו, ב, ל, כ, ש, מה; never a bare מ, which makes another word: מחליפה, מרכיבים). A word of this chapter is a mark like the author's; a word of
     another chapter (.xx, data-xt) opens the small window with the way to the chapter that explains it. Headings,
     links, buttons, formulas, simulations and questions are left as they are. */
  var NOAUTO = { 'אות': 1, 'ריק': 1, 'נדיר': 1, 'מזין': 1 };   /* everyday words as well: marked only where the author marked them */
  /* words with an everyday sense as well as the one their chapter gives them: marked in their own chapter, not in the others */
  var XNO = {}; 'גל הד מתח חזית טווח מוקד ערוץ הטלה חידוד קיזוז קיפול רוויה נעילה דממה חליפה פיזור רכיבים גלגול התנגדות ליקוי שיוט דחיסה דגימה הכוון משקל אופק רעש פעימה השהיה שבח נפיצה העתק מחזיר'.split(' ').forEach(function (n) { XNO[n] = 1; });
  /* a word is also known by its name without the brackets (נטייה (אינקלינציה)), by an acronym inside them (SAR), and, in
     its own chapter, by the wording its author marked (גרר for גרר אטמוספרי); wordings that are plain words stay out */
  var ALNO = {}; 'נוסחה המחיר מצטבר דועך תיבה סילוק מאזן חלון חיתוך חיזוי פס פסים מפתח פקודה מקטעים קטלוג'.split(' ').forEach(function (n) { ALNO[n] = 1; });
  function nameAl(n) {
    var m = /^(.+?)\s*\(([^)]+)\)\s*$/.exec(n), out = [];
    if (m) { out.push(m[1]); if (/^[A-Za-z][A-Za-z0-9&.\-]+$/.test(m[2])) out.push(m[2]); }
    return out;
  }
  function aliases(pk) {
    if (pk._al) return pk._al;
    var al = {}, ids = {};
    function put(n, id) { if (n.length < 2 || ALNO[n] || NOAUTO[n]) return; if (al[n] == null) al[n] = id; else if (al[n] !== id) al[n] = 0; }
    (pk.terms || []).forEach(function (t) { ids[t.id] = 1; });
    (pk.terms || []).forEach(function (t) { nameAl(t.t).forEach(function (n) { put(n, t.id); }); });
    (function walk(o) {
      if (typeof o === 'string') {
        if (o.indexOf('data-term') < 0) return;
        var re = /data-term="([^"]+)"[^>]*>([^<]+)</g, m;
        while ((m = re.exec(o))) if (ids[m[1]]) put(m[2].replace(/\s+/g, ' ').trim(), m[1]);
      } else if (o && typeof o === 'object') for (var k in o) walk(o[k]);
    })([pk.lessons, pk.sections]);
    return (pk._al = al);
  }
  var XTERMS = {};
  function courseTerms(cid) {                      /* the words of every chapter of the course, in the order of the chapters; none if the file is not there */
    var co = (CH_OF[cid] || C).id;
    if (!XTERMS[co]) XTERMS[co] = fetch('data/' + co + '-terms.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : { terms: [] }; }).then(function (d) { return d.terms || []; }).catch(function () { delete XTERMS[co]; return []; });
    return XTERMS[co];
  }
  function markTerms(root, pk, xt, cid) {
    var by = {}, list = [], L = 'A-Za-z0-9\u05D0-\u05EA';
    (pk.terms || []).forEach(function (t) { if (!by[t.t]) { by[t.t] = { id: t.id }; list.push(t.t); } });
    var al = aliases(pk);
    Object.keys(al).forEach(function (n) { if (al[n] && !by[n]) { by[n] = { id: al[n] }; list.push(n); } });
    (xt || []).forEach(function (t, i) {
      if (t.ch === cid) return;
      [t.t].concat(nameAl(t.t)).forEach(function (n) { if (!by[n] && !XNO[n] && !ALNO[n]) { by[n] = { x: i }; list.push(n); } });
    });
    list = list.filter(function (n) { return n.length > 1 && !NOAUTO[n]; }).sort(function (a, b) { return b.length - a.length; });
    if (!list.length) return;
    var alt = list.map(function (n) { return n.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&').replace(/\s+/g, '\\s+'); }).join('|');
    var re = new RegExp('(^|[^' + L + '])(?:(' + alt + ')|([\u05D5\u05D4\u05D1\u05DC\u05DB\u05DE\u05E9]{1,2})(' + alt + '))(?![' + L + '])', 'g');
    var scope = 0, jobs = [], seen = {}, SKIP = /^(a|button|h1|h2|h3|h4|math|svg|iframe|script|style|code|kbd|summary|label|select|textarea|input|video|audio)$/i;
    (function walk(el) {
      for (var c = el.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) { if (c.nodeValue.length > 1) jobs.push([c, scope]); continue; }
        if (c.nodeType !== 1) continue;
        var cl = c.classList;
        if (cl.contains('x-sec')) { scope++; continue; }
        if (cl.contains('xt')) { if (c.getAttribute('data-term')) seen[scope + '|o' + c.getAttribute('data-term')] = 1; continue; }
        if (SKIP.test(c.tagName) || cl.contains('ck') || cl.contains('xsim') || cl.contains('ltr') || c.getAttribute('dir') === 'ltr') continue;
        walk(c);
      }
    })(root);
    jobs.forEach(function (j) {
      var node = j[0], s = node.nodeValue, m, last = 0, frag = null;
      re.lastIndex = 0;
      while ((m = re.exec(s))) {
        var name = m[2] || m[4], pf = m[2] ? '' : m[3], b = by[name.replace(/\s+/g, ' ')];
        if (!b || (pf && (/^[A-Za-z0-9]/.test(name) || /\u05DE$/.test(pf) || (name.length <= 3 && !/^(\u05D4|\u05D5|\u05D5\u05D4)$/.test(pf))))) { re.lastIndex = m.index + m[1].length + 1; continue; }
        var k = j[1] + '|' + (b.id != null ? 'o' + b.id : 'x' + b.x);
        if (seen[k]) continue;
        seen[k] = 1;
        var from = m.index + m[1].length, to = m.index + m[0].length, sp = document.createElement('span');
        if (!frag) frag = document.createDocumentFragment();
        frag.appendChild(document.createTextNode(s.slice(last, from)));
        sp.className = b.id != null ? 'xt' : 'xt xx'; sp.setAttribute(b.id != null ? 'data-term' : 'data-xt', b.id != null ? b.id : b.x);
        sp.setAttribute('role', 'button'); sp.setAttribute('tabindex', '0'); sp.textContent = s.slice(from, to);
        frag.appendChild(sp); last = to;
      }
      if (frag) { frag.appendChild(document.createTextNode(s.slice(last))); node.parentNode.replaceChild(frag, node); }
    });
  }
  function termsBox(ids) {                         /* the words of a step, under its reading or its question: each opens its card */
    var ts = ids.map(glTerm).filter(Boolean);
    if (!ts.length) return '';
    return '<div class="terms"><span class="terms-k">' + ic('book') + 'מילים בצעד הזה</span><div class="terms-c">' + ts.map(function (t) { return '<button type="button" class="chip" data-gl="' + esc(t.id) + '">' + esc(t.t) + '</button>'; }).join('') + '</div></div>';
  }
  function idsOf(html) {
    var seen = {}, out = [], re = /data-term="([^"]+)"/g, m;
    while ((m = re.exec(html))) if (!seen[m[1]]) { seen[m[1]] = 1; out.push(m[1]); }
    return out;
  }

  /* ---------- the contents, beside the chapter (the user, 2026-12-20, 2026-12-21) ----------
     Built as the chapter map of the previous chapter page (engine/campus.js, buildMap): a tree of the topics of the
     chapter, under each its sub-topics, all open; the mark at the end of a row folds a topic (▾ open, ◂ folded, · no
     more under it). One row is lit: the sub-topic at the top of the screen, or the topic itself above its first one. A
     topic that is done carries ✓. Under the tree, quietly: every chapter of the course (folded); at the foot of the card,
     never scrolled away, one small row with the podcast, the slides and the notebook of the chapter (mdStrip). On a wide screen it always stands at the left of the reading (the glossary at the right); on
     a narrow one it is a drawer that the one button at the top opens, and the glossary opens from a row in it. */
  var TOC = { open: false };
  function tocHtml(s, ch, key, parts) {
    var tree = ch.lessons.map(function (L, i) {
      var subs = ((parts.topics || {})[L.id] || []).filter(function (b) { return b.t === 'h' && b.sec; }), on = L.id === key, id = 'tocS' + (i + 1);
      return '<li class="lvl-1"><div class="node' + (on ? ' at current' : '') + (lessonRec(s, ch.id, L.id).done ? ' done' : '') + '">' + (subs.length ? '<button type="button" class="tw" data-toc-tw aria-expanded="true" aria-controls="' + id + '" aria-label="' + esc('תתי הנושאים של ' + L.n) + '">▾</button>' : '<span class="tw" aria-hidden="true">·</span>') +
        '<a href="' + stageHref(ch, L.id) + '"' + (on ? ' aria-current="step"' : '') + '>' + esc(L.n) + '</a></div>' +
        (subs.length ? '<ul id="' + id + '">' + subs.map(function (b, k) {
          return '<li class="lvl-2"><div class="node"><span class="tw" aria-hidden="true">·</span><a href="' + stageHref(ch, L.id, k + 1) + '"' + (on ? ' data-sec="' + (k + 1) + '"' : '') + '>' + esc(b.text) + '</a></div></li>';
        }).join('') + '</ul>' : '') + '</li>';
    }).join('');
    var keys = ['open'].concat(ch.lessons.map(function (L) { return L.id; })).concat(['sum']), ki = keys.indexOf(key);
    var place = key === 'open' ? 'פתיחה' : key === 'sum' ? 'סיכום ומבחן' : 'נושא ' + ki + ' מתוך ' + ch.lessons.length;
    var all = C.parts.map(function (P) {
      return '<section class="toc-p"><h3>' + esc(P.n.replace(' · ', ': ')) + '</h3><ol>' + stations(P).map(function (c) {
        /* a chapter still in preparation: grey, not a link, like its station on the course map */
        if (c.soon) return '<li><span class="toc-c soon" data-soon><span class="toc-n">' + esc(String(c.num)) + '</span><span class="toc-t">' + esc(c.short) + '<small>בהכנה</small></span></span></li>';
        var p = progress(s, c), here = c.id === ch.id, st = p.proven ? 'done' : here ? 'now' : p.started || p.done ? 'part' : 'todo';
        return '<li><a class="toc-c ' + st + (here ? ' here' : '') + '" href="' + (here ? stageHref(c, 'open') : chHref(s, c)) + '"' + (here ? ' aria-current="true"' : '') + '><span class="toc-n">' + (p.proven ? ic('check') : c.num) + '</span><span class="toc-t">' + esc(c.short) + (here ? '<small>' + esc('כאן נמצאים · ' + place) + '</small>' : p.proven ? '' : p.done ? '<small>' + p.done + ' מתוך ' + p.of + ' נושאים</small>' : '') + '</span></a></li>';
      }).join('') + '</ol></section>';
    }).join('');
    return '<div class="toc-scrim" data-toc-x' + (TOC.open ? '' : ' hidden') + '></div><aside class="toc' + (SP.sys ? '' : ' with-fab') + '" id="toc" aria-label="תוכן העניינים"' + (TOC.open ? '' : ' hidden') + '>' +
      '<div class="toc-top"><h2>תוכן עניינים</h2><button type="button" class="toc-x" data-toc-x aria-label="סגירת תוכן העניינים">×</button></div>' +
      '<nav class="toc-body" aria-label="נושאי הפרק"><ul class="toc-tree">' + tree + '</ul>' +
      '<div class="toc-more"><details class="toc-all"><summary><span>כל פרקי הקורס</span><i aria-hidden="true">◂</i></summary>' + all + '</details>' +
      (GL.pk ? '<button type="button" class="toc-glb" data-gl-toggle>' + ic('book') + '<span>מילון המושגים</span></button>' : '') +
      '</div></nav><div class="toc-foot">' + mdStrip(ch) + '</div></aside>';
  }
  function tocSync() {
    var t = document.getElementById('toc'), sc = document.querySelector('.toc-scrim'), b = document.querySelector('.ptop [data-toc-toggle]');
    if (t) t.hidden = !TOC.open; if (sc) sc.hidden = !TOC.open;
    if (b) b.setAttribute('aria-expanded', String(TOC.open));
    document.body.classList.toggle('toc-open', !!TOC.open && !!t); window.dispatchEvent(new Event('maslul:fit'));
    if (TOC.open && t) { var on = t.querySelector('.node.current'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' }); }
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !document.getElementById('toc')) return;
    var tw = e.target.closest('[data-toc-tw]');
    if (tw) {                                      /* the sub-topics of a topic fold and open in place */
      var was = tw.getAttribute('aria-expanded') === 'true';
      tw.setAttribute('aria-expanded', String(!was)); tw.textContent = was ? '◂' : '▾'; tw.closest('li').classList.toggle('closed', was);
      return;
    }
    var a = e.target.closest('#toc a[href], #gl a[href]');
    if (a) {                                       /* a place in the topic on the screen: the reading rolls to it, nothing is redrawn */
      var m = /^(#\/(?:sys\/)?lesson\/[^/]+\/[^/]+)\/s(\d+)$/.exec(a.getAttribute('href')), tg = m && document.getElementById('sec-' + m[2]);
      if (tg && location.hash.replace(/\/s\d+$/, '') === m[1]) {
        e.preventDefault();
        if (!sideWide()) { TOC.open = false; tocSync(); glClose(); }
        tg.scrollIntoView({ behavior: smooth(), block: 'start' });
      }
      return;
    }
    var t = e.target.closest('[data-toc-toggle],[data-toc-x],.toc-glb'); if (!t || sideDocked()) return;
    TOC.open = t.hasAttribute('data-toc-toggle') ? !TOC.open : false; tocSync();
    if (!TOC.open && t.hasAttribute('data-toc-x')) { var b = document.querySelector('.ptop [data-toc-toggle]'); if (b) b.focus(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && TOC.open && !sideDocked() && document.getElementById('toc')) { TOC.open = false; tocSync(); } });
  try {                                            /* the window crosses the width: the cards stand at the sides, or become drawers */
    matchMedia('(min-width:1200px)').addEventListener('change', function (m) { if (!chapOn()) return; GL.open = TOC.open = m.matches; glSync(); tocSync(); });
  } catch (e) { /* an old browser */ }

  /* ---------- Riki, the circle at the bottom corner ----------
     Locked for now (the user, 2026-12-20): a press opens a short note, and a second press, Escape or a press outside
     closes it. Only a class changes: no address, no redraw. One listener for every screen that shows it; the height
     from the bottom is --fab-bottom, so a screen with a tab bar can lift it. */
  function rikiFab() {
    /* her face, round, in place of the mark that looked like a message (the user, 2026-12-21). The same drawing as on her
       screens (rkFaceSvg), framed on the head and standing still: a locked door does not wave. */
    var face = rkFaceSvg('fab').replace(/^<svg [^>]*>/, '<svg viewBox="46 42 228 228" aria-hidden="true" focusable="false">');
    return '<div class="rk-fab" id="rkFab"><button type="button" class="rk-fab-b" aria-disabled="true" aria-expanded="false" aria-controls="rkFabNote" aria-label="ריקי, נעולה כרגע"><span class="rk-fab-p nova" data-emotion="happy">' + face + '</span><span class="rk-fab-l">' + ic('lock') + '</span></button>' +
      '<p class="rk-fab-n" id="rkFabNote" role="status" hidden><b>ריקי עוד לא כאן</b>בקרוב אפשר יהיה ללמד אותה את מה שלמדת.</p></div>';
  }
  function rikiFabSet(on) {
    var f = document.getElementById('rkFab'); if (!f) return;
    f.classList.toggle('on', on); f.querySelector('.rk-fab-n').hidden = !on; f.querySelector('.rk-fab-b').setAttribute('aria-expanded', String(on));
  }
  document.addEventListener('click', function (e) {
    var f = document.getElementById('rkFab'); if (!f) return;
    if (e.target.closest && e.target.closest('.rk-fab-b')) rikiFabSet(!f.classList.contains('on'));
    else if (f.classList.contains('on') && !(e.target.closest && e.target.closest('.rk-fab-n'))) rikiFabSet(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') rikiFabSet(false); });

  /* ---------- a chapter, stage by stage ----------
     The user (2026-12-20): the long chapter page of the previous system (a blog), cut into stages on one axis, one topic on
     a screen instead of the whole chapter: 1 the opening of the chapter, then one stage per topic (its video at the top,
     the reading with its checks, and at the end a short quiz, Riki and a way back up to the video), and last the summary
     with the practice exam of the chapter. The podcast and the slides of the chapter can be chosen in the opening and the
     summary. Address: #/lesson/<chapter>/<open|L<k>|sum>, a place in a topic /s<n> (#/sys/lesson/... in the system). */
  function smooth() { return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }
  function stageHref(ch, key, sec) { return SP.lesson + ch.id + '/' + key + (sec ? '/s' + sec : ''); }
  function openSeen() { return ls(SP.sys ? 'maslul:sys-open' : 'maslul:open') || {}; }    /* the openings seen, on this browser */
  function stageNow(s, ch) {                     /* where a chapter goes on: its opening, the first topic not done, the summary */
    var p = progress(s, ch);
    if (p.passed) return 'open';                 /* a chapter closed: from its beginning again, to go over it */
    if (!p.next) return 'sum';
    if (!p.done && !p.started && !openSeen()[ch.id]) return 'open';
    return p.next.id;
  }
  function chHref(s, ch) { return stageHref(ch, stageNow(s, ch)); }
  /* the blocks of the chapter: the opening (at the head of topic 1), each topic, the summary (at the end of the last topic) */
  function split(pk) {
    var Ls = pk.lessons || [], out = { open: [], topics: {}, sum: [] };
    Ls.forEach(function (L, i) {
      var bl = (L.deep && L.deep.blocks) || [], from = 0, end = bl.length;
      if (i === 0) for (var x = 0; x < bl.length; x++) if (bl[x].t === 'h' && !bl[x].sec && bl[x].text === L.n) { out.open = bl.slice(0, x); from = x + 1; break; }
      if (i === Ls.length - 1) for (var y = from; y < bl.length; y++) if (bl[y].t === 'h' && !bl[y].sec && bl[y].text === 'סיכום הפרק') { out.sum = bl.slice(y + 1); end = y; break; }
      out.topics[L.id] = bl.slice(from, end);
    });
    if (out.open[0] && out.open[0].t === 'h') out.open = out.open.slice(1);   /* "על מה הפרק": the stage has its own title */
    return out;
  }
  /* blocks -> the reading: a sub-topic is a heading with a place (#sec-<n>), its check stands where the page had it */
  function readOf(bl, pk) {
    var sections = {}, h = '', checks = [], n = 0;
    (pk.sections || []).forEach(function (x) { sections[x.id] = x; });
    bl.forEach(function (b) {
      if (b.t === 'h') h += b.sec ? '<h2 class="x-sec" id="sec-' + (++n) + '" data-sec="' + n + '">' + esc(b.text) + '</h2>' : '<h3 class="x-h">' + esc(b.text) + '</h3>';
      else if (b.t === 'html') h += b.html;
      else if (b.t === 'check') { var c = (sections[b.sec] || {}).check; if (c) { h += '<div class="ck" data-ckq="' + checks.length + '"></div>'; checks.push(c); } }
      else if (b.t === 'guess' && b.q) { h += '<div class="ck guess" data-ckq="' + checks.length + '"></div>'; checks.push(b.q); }
    });
    return { html: fixHtml(h), checks: checks, n: n };
  }
  /* one question inside the reading: an answer is checked the moment it is chosen (a number: with "בדיקה").
     A guess before a simulation (.ck.guess) is no test: it has no right-or-wrong colours or sounds, and nothing is recorded */
  function inlineQ(host, q, onDone) {
    var Q = Question(q), guess = host.classList.contains('guess');
    host.innerHTML = '<div class="q">' + Q.html() + '</div><div class="ck-f">' +
      '<button type="button" class="link" data-cka="reveal">לא בטוח, להראות לי</button>' + (q.type === 'mcq' ? '' : '<button type="button" class="btn ok sm" data-cka="check" disabled>בדיקה</button>') + '</div>';
    var f = host.querySelector('.ck-f');
    function done(reveal) { if (Q.checked) return; Q.check(reveal); f.innerHTML = guess ? guessed(Q.ok, Q.why(), reveal) : feedback(Q.ok, Q.why(), reveal); host.classList.add(guess ? 'done' : Q.ok ? 'ok' : 'no'); onDone && onDone(Q); }
    Q.wire(host.querySelector('.q'), function () {
      if (Q.checked) return;
      if (q.type === 'mcq') { if (Q.picked != null) done(false); }
      else { var c = f.querySelector('[data-cka="check"]'); if (c) c.disabled = Q.picked == null; }
    });
    f.addEventListener('click', function (e) { var b = e.target.closest('[data-cka]'); if (b && !b.disabled) done(b.getAttribute('data-cka') === 'reveal'); });
    var inp = host.querySelector('.numin input');
    if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && Q.picked != null) { e.preventDefault(); done(false); } });
    return Q;
  }
  function vidHtml(v, label) {
    if (!v || !v.file) return '';
    return '<figure class="vid" id="tvid"><video controls preload="metadata" playsinline' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + '><source src="' + esc(v.file) + '" type="video/mp4"></video>' +
      '<figcaption>' + ic('play') + '<span><b>' + esc(label) + '</b>' + esc(v.n + (v.length ? ' · ' + v.length : '')) + '</span></figcaption></figure>';
  }
  /* ---- the video "למה חמש דקות ביום?" (made with tools/video, streak_why): why the daily practice works ----
     The first time a learner opens the streak (#/practice) or the in-person daily practice (#/sys/practice) it waits on top
     of the screen; once played or put aside ("הבנתי") it lives in "how it works". Seen = on this browser
     (campus:streak:why); one video for both. While it plays the screen holds still (data-hold, see quiet()). */
  var WHY_V = { file: 'media/streak-why.mp4', poster: 'media/streak-why-poster.jpg', n: 'למה התרגול היומי עובד, ומה אומר המחקר', length: '1:54' };
  var WHY_KEY = 'campus:streak:why';
  function whySeen() { return !!ls(WHY_KEY); }
  function whyVid(lazy) {
    return vidHtml(WHY_V, 'סרטון קצר').replace('id="tvid"', 'data-why-v').replace('preload="metadata"', lazy ? 'preload="none"' : 'preload="metadata"');
  }
  function whyCard() {
    if (whySeen()) return '';
    return '<section class="card why" aria-label="למה חמש דקות ביום"><div class="card-h"><h2>למה חמש דקות ביום?</h2></div>' +
      '<p class="mut">פעם ראשונה כאן? שתי דקות על המחקר שמאחורי התרגול: למה שוכחים, למה שליפה מהזיכרון עובדת, ולמה החזרות מתרחקות.</p>' +
      whyVid(false) + '<div class="done-a"><button type="button" class="btn ghost sm" data-why="ok">הבנתי, אפשר להסתיר</button></div></section>';
  }
  function whyHow() { return whySeen() ? '<div class="why-in">' + whyVid(true) + '</div>' : ''; }
  function whyWire(again) {                        /* again: draws the screen anew after "הבנתי" (the user's own action) */
    var v = APP.querySelector('[data-why-v] video'), b = APP.querySelector('[data-why="ok"]');
    if (v) {
      v.addEventListener('play', function () { v.closest('figure').setAttribute('data-hold', ''); put(WHY_KEY, Date.now()); });
      ['pause', 'ended'].forEach(function (ev) { v.addEventListener(ev, function () { v.closest('figure').removeAttribute('data-hold'); }); });
    }
    if (b) b.addEventListener('click', function () { put(WHY_KEY, Date.now()); again(); });
  }
  /* the axis of the stages of a chapter: done, here, ahead; every stage can be opened */
  function axis(s, ch, key) {
    var p = progress(s, ch);
    var items = [{ k: 'open', n: 'פתיחה', d: !!openSeen()[ch.id] || p.done > 0 || p.started }]
      .concat(ch.lessons.map(function (L) { return { k: L.id, n: L.n, d: !!lessonRec(s, ch.id, L.id).done }; }))
      .concat([{ k: 'sum', n: 'סיכום ומבחן', d: p.passed }]);
    var at = 0; items.forEach(function (x, i) { if (x.k === key) at = i; });
    return '<nav class="stg" aria-label="השלבים בפרק"><ol>' + items.map(function (x, i) {
      var on = i === at;
      return '<li class="stg-i' + (x.d ? ' done' : '') + (on ? ' on' : '') + '"><a href="' + stageHref(ch, x.k) + '"' + (on ? ' aria-current="step"' : '') + ' aria-label="' + esc('שלב ' + (i + 1) + ': ' + x.n + (x.d ? ', הושלם' : '')) + '">' +
        '<span class="stg-n">' + (x.d && !on ? ic('check') : i + 1) + '</span><span class="stg-t">' + esc(x.n) + '</span></a></li>';
    }).join('') + '</ol><p class="stg-now only-m">' + esc('שלב ' + (at + 1) + ' מתוך ' + items.length + ': ' + items[at].n) + '</p></nav>';
  }
  function chapterScreen(cid, key, at) {
    var at0 = location.hash, ch = chapter(cid), close = SP.sys ? '#/sys/course' : '#/course/' + C.id;
    var Li = -1; if (ch) ch.lessons.forEach(function (L, i) { if (L.id === key) Li = i; });
    if (!ch || (key !== 'open' && key !== 'sum' && Li < 0)) { location.replace(close); return; }
    var L0 = Li >= 0 ? ch.lessons[Li] : null;
    VIEW.part = partOf(cid); VIEW.back = cid;     /* closing turns the wheel of the map to this chapter */
    shell(close, 'פרק ' + ch.num + ': ' + ch.short, '<p class="mut">טוען את הפרק…</p>');
    Promise.all([pack(cid), courseTerms(cid)]).then(function (got) {
      if (location.hash !== at0) return;
      var pk = got[0], parts = split(pk), s = state(), t0 = Date.now();
      dropLeave();
      document.body.classList.add('in-player');
      GL.pk = pk; GL.cid = cid; GL.xt = got[1]; if (GL.sel && !glTerm(GL.sel)) GL.sel = null;
      GL.open = TOC.open = sideWide();             /* cards at the sides on a wide screen, drawers (closed) on a narrow one */
      var keys = ['open'].concat(ch.lessons.map(function (L) { return L.id; })).concat(['sum']), ki = keys.indexOf(key);
      var nextK = keys[ki + 1];
      function stName(k) { return k === 'open' ? 'פתיחת הפרק' : k === 'sum' ? 'סיכום ומבחן' : ch.lessons.filter(function (L) { return L.id === k; })[0].n; }
      var body = '', R = null, pkL = L0 ? pk.lessons.filter(function (l) { return l.id === L0.id; })[0] : null;
      if (L0 && !pkL) throw new Error('no lesson');
      if (key === 'open') {
        R = readOf(parts.open, pk);
        var mins = ch.lessons.reduce(function (a, L) { return a + L.min; }, 0);
        body = '<span class="kick">' + esc('פרק ' + ch.num + ' · פתיחה') + '</span><h1>' + esc(ch.n) + '</h1>' +
          vidHtml((pk.stageVideos || {}).open, 'סרטון הפתיחה של הפרק') +
          '<div class="x-read">' + R.html + '</div>' +
          ((pk.cans || []).length ? '<div class="plan"><b>מה תדע לעשות בסוף הפרק</b><ul>' + pk.cans.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' : '') +
          '<p class="mut open-say">' + esc(ch.lessons.length + ' נושאים, ' + (mins >= 90 ? 'כ-' + Math.round(mins / 6) / 10 + ' שעות' : minText(mins)) + ' של לימוד. אפשר לעצור אחרי כל נושא, וההתקדמות נשמרת.') + '</p>';
        if (!openSeen()[ch.id]) lsSet(SP.sys ? 'maslul:sys-open' : 'maslul:open', Object.assign(openSeen(), (function () { var o = {}; o[ch.id] = 1; return o; })()));
      } else if (key === 'sum') {
        R = readOf(parts.sum, pk);
        var sp = progress(s, ch), xt = (s.topics[ch.id] || {}).test || {}, xr = xt.of ? xt.score + ' מתוך ' + xt.of : xt.pct != null ? 'תוצאה ' + xt.pct : '';
        var missing = ch.lessons.filter(function (L) { return !lessonRec(s, ch.id, L.id).done; }), ex = SP.sys ? exsOf(sysId(ch.id)) : null;
        if (SP.sys) exsLoad();                       /* a fresher state of the exam into its card (exsPaint) */
        var exam = ex && ex.state !== 'free'     /* opened by the staff (#/sys), whatever was read */
          ? exsCard(ex, SP.exam + ch.id, 'מבחן התרגול של הפרק', (pk.test || []).length + ' שאלות על כל הפרק. עוברים מ-70')
          : !missing.length
          ? '<a class="tp exam' + (sp.passed ? ' done' : ' now') + '" href="' + SP.exam + ch.id + '"><span class="tp-n">' + ic(sp.passed ? 'check' : 'trophy') + '</span><span>מבחן התרגול של הפרק<small>' + esc(sp.passed ? 'עברת' + (xr ? ': ' + xr : '') + '. אפשר לנסות שוב' : xr ? 'התוצאה האחרונה ' + xr + '. עוברים מ-70' : (pk.test || []).length + ' שאלות על כל הפרק. עוברים מ-70') + '</small></span></a>'
          : '<div class="tp exam lock"><span class="tp-n">' + ic('trophy') + '</span><span>מבחן התרגול של הפרק<small>' + esc('נפתח אחרי הבוחן של ' + ch.lessons.length + ' הנושאים. נשארו ' + missing.length) + '</small></span></div>' +
            '<p class="mut">' + missing.map(function (L) { return '<a class="link" href="' + lessonHref(ch, L) + '">' + esc(L.n) + '</a>'; }).join(' · ') + '</p>';
        var i = C.chapters.indexOf(ch), nx = C.chapters[i + 1];
        body = '<span class="kick">' + esc('פרק ' + ch.num + ' · סיכום ומבחן') + '</span><h1>סיכום הפרק</h1>' +
          vidHtml((pk.stageVideos || {}).sum, 'סרטון הסיכום של הפרק') +
          '<div class="x-read">' + R.html + '</div>' +
          '<section class="bq" aria-labelledby="xh"><h2 id="xh">מבחן התרגול של הפרק</h2><div class="topics one">' + exam + '</div></section>' +
          (sp.passed && nx ? '<a class="btn pri" href="' + chHref(s, nx) + '">' + esc('לפרק הבא: ' + nx.short) + '</a>' : '');
      } else {
        R = readOf(parts.topics[key] || [], pk);
        var vids = {}; (pk.videos || []).forEach(function (v) { vids[v.id] = v; });
        var v = pkL.video && vids[pkL.video.id];
        body = '<span class="kick">' + esc('פרק ' + ch.num + ' · נושא ' + (Li + 1) + ' מתוך ' + ch.lessons.length) + '</span><h1>' + esc(L0.n) + '</h1>' +
          '<p class="meta">' + esc(minText(pkL.minutes || L0.min) + ' בערך · ' + R.n + ' חלקים') + '</p>' +
          vidHtml(v, 'סרטון שמסכם את הנושא') +
          '<div class="x-read">' + R.html + '</div>' +
          '<section class="bq" aria-labelledby="bqh"><h2 id="bqh">בוחן קצר על הנושא</h2><div id="bqBody"></div></section>' +
          '<div class="tend">' + (SP.sys ? '<a class="tend-a" href="' + rkHref(sysId(ch.id), 't' + (Li + 1)) + '">' + ic('chat') + '<span><b>ללמד את ריקי את הנושא</b><small>מסבירים לסטודנטית וירטואלית, ורואים מה עוד חסר</small></span></a>' : '') +
          '<button type="button" class="tend-a" data-up>' + ic(v ? 'play' : 'arrow', 'up') + '<span><b>' + (v ? 'לחזור לסרטון של הנושא' : 'לחזור לתחילת הנושא') + '</b><small>' + (v ? 'למעלה, לצפות בו שוב' : 'לקרוא שוב מההתחלה') + '</small></span></button></div>';
      }
      APP.innerHTML = '<div class="player chap">' +
        '<header class="ptop chap-top"><a class="iconbtn backbtn" href="' + close + '" title="ההתקדמות נשמרת">' + ic('chev', 'flip') + '<span>חזרה למערכת</span></a><b class="ptop-t">' + esc('פרק ' + ch.num + ': ' + ch.short) + '</b><span class="grow"></span>' +
                '<button class="iconbtn" type="button" id="themeBtn" data-theme-flip aria-label="מעבר בין בהיר לכהה" title="בהיר / כהה">' + ic(document.documentElement.getAttribute('data-theme') === 'light' ? 'moon' : 'sun') + '</button>' +
        '<button type="button" class="iconbtn toc-btn" data-toc-toggle aria-expanded="' + TOC.open + '" aria-controls="toc" aria-label="תוכן העניינים והמילון" title="תוכן העניינים והמילון">' + ic('list') + '</button>' + axis(s, ch, key) + '</header>' +
        '<main class="stage" id="main"><article class="idea blog">' + body + '</article></main>' +
        (nextK ? '<footer class="chap-nav"><div class="chap-nav-in"><a class="btn pri" href="' + stageHref(ch, nextK) + '" data-next><span>' + esc(nextK === 'sum' ? 'לסיכום ולמבחן' : (key === 'open' ? 'לנושא הראשון: ' : 'לנושא הבא: ') + stName(nextK)) + '</span>' + ic('chev') + '</a></div></footer>' : '') + '</div>' + tocHtml(s, ch, key, parts) + glHtml() + (SP.sys ? '' : rikiFab());
      tocSync();
      var host = document.getElementById('main'), top = document.querySelector('.chap-top'), ro = null, spy = 0;
      function topH() { document.documentElement.style.setProperty('--chap-h', top.offsetHeight + 'px'); }   /* the cards stand under the top bar */
      topH(); if (window.ResizeObserver) { ro = new ResizeObserver(topH); ro.observe(top); }
      function onSpy() {                           /* one row of the contents is lit: the sub-topic at the top of the screen, or the topic above its first one */
        if (spy) return;
        spy = requestAnimationFrame(function () {
          spy = 0; var k = 0, edge = top.getBoundingClientRect().bottom + 60, here = document.querySelector('#toc .node.at');
          [].forEach.call(host.querySelectorAll('h2.x-sec[data-sec]'), function (h) { if (h.getBoundingClientRect().top < edge) k = +h.getAttribute('data-sec'); });
          [].forEach.call(document.querySelectorAll('#toc a[data-sec]'), function (a) { a.parentNode.classList.toggle('current', +a.getAttribute('data-sec') === k); });
          if (here) here.classList.toggle('current', !k);
        });
      }
      if (L0) { window.addEventListener('scroll', onSpy, { passive: true }); onSpy(); }
      [].forEach.call(host.querySelectorAll('.x-read'), function (r) { markTerms(r, pk, got[1], cid); });
      wireSims(host);
      GL.step = glIds(host); glBody();
      /* the checks inside the reading */
      [].forEach.call(host.querySelectorAll('.ck[data-ckq]'), function (el) {
        var q = R.checks[+el.getAttribute('data-ckq')];
        inlineQ(el, q, function (Q) { if (Q.ok && L0 && !el.classList.contains('guess')) change(function (st) { addEvidence(st, { topic: cid, kind: 'check', text: 'בדיקה: ' + q.q, ok: true }); }); });
      });
      var up = host.querySelector('[data-up]');
      if (up) up.addEventListener('click', function () { var tg = document.getElementById('tvid') || host.querySelector('h1'); tg.scrollIntoView({ behavior: smooth(), block: 'start' }); });
      var stop = L0 ? topicWire(ch, Li, L0, pkL, pk, R, host) : null;
      var vids = [].slice.call(host.querySelectorAll('video'));
      LEAVE = function () {
        if (stop) stop();
        /* a video that was drawn keeps its connection to the server after its screen is gone; six of them and the next chapter waits */
        vids.forEach(function (v) { try { v.pause(); [].forEach.call(v.querySelectorAll('source'), function (x) { x.remove(); }); v.removeAttribute('src'); v.load(); } catch (e) {} });
        if (ro) ro.disconnect(); if (glIO) { glIO.disconnect(); glIO = null; } window.removeEventListener('scroll', onSpy); tipHide();
        document.body.classList.remove('in-player', 'gl-open', 'toc-open'); GL.pk = null;
        var mins = Math.min((Date.now() - t0) / 60000, 60);
        if (mins >= 0.5) change(function (st) { st.topic = cid; st.course = C.id; addMinutes(st, mins); });
      };
      var aim = at ? document.getElementById('sec-' + at) : null;
      if (!aim && L0) { var rec = lessonRec(s, cid, L0.id); if (!rec.done && rec.mstep > 1) aim = document.getElementById('sec-' + Math.min(rec.mstep, R.n)); }
      if (aim) requestAnimationFrame(function () { aim.scrollIntoView({ block: 'start' }); });
      else window.scrollTo(0, 0);
      var h1 = host.querySelector('h1'); if (h1 && !aim) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    }).catch(function () {
      shell(close, 'הפרק', '<div class="empty"><h2>הפרק לא נטען</h2><p>אולי החיבור נפל לרגע. כדאי לנסות שוב.</p><a class="btn pri" href="">לנסות שוב</a></div>');
    });
  }
  /* a topic: where the reader is (the record of the lesson, as the steps of the player kept it), and the short quiz at its end */
  function topicWire(ch, Li, L0, pkL, pk, R, host) {
    var cid = ch.id, lid = L0.id, rec = lessonRec(state(), cid, lid), seen = Math.max(1, rec.mstep || 0), tick = null;
    change(function (s) { s.topic = cid; s.course = C.id; });
    function where() {                           /* the sub-topic at the top of the screen; past the reading: all of them */
      var hs = host.querySelectorAll('h2.x-sec[data-sec]'), k = 1, bq = document.getElementById('bqh');
      [].forEach.call(hs, function (h) { if (h.getBoundingClientRect().top < innerHeight * 0.4) k = +h.getAttribute('data-sec'); });
      if (bq && bq.getBoundingClientRect().top < innerHeight * 0.8) k = R.n + 1;
      return k;
    }
    function onScroll() {
      if (tick) return;
      tick = setTimeout(function () {
        tick = null;
        var k = where(); if (k <= seen) return;
        seen = k;
        change(function (s) {
          var t = topicOf(s, cid), r = t.lessons[lid] || (t.lessons[lid] = {});
          r.parts = r.parts || {}; r.parts.pos = r.parts.pos || {};
          r.parts.pos.maslul = Math.max(r.parts.pos.maslul || 0, Math.min(0.95, (k - 1) / Math.max(1, R.n + 1)));
          if (!r.done) r.mstep = k;
        });
      }, 400);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    var forms = (pkL.test && pkL.test.forms) || [], box = document.getElementById('bqBody');
    function quiz() {
      var r = lessonRec(state(), cid, lid), form = forms.length ? forms[(r.mtries || 0) % forms.length] : null;
      if (!form) {
        box.innerHTML = r.done ? '<p class="mut">' + ic('check') + ' הנושא הושלם.</p>' : '<button type="button" class="btn ok" data-fin>סיימתי את הנושא</button>';
        var fb = box.querySelector('[data-fin]'); if (fb) fb.addEventListener('click', function () { finish(0, 0, true); quiz(); });
        return;
      }
      /* one question on the screen at a time, with a way back to change an answer; nothing is marked and no result is
         shown until the last one is sent (the user, 2026-12-20). Then: the result, and every question with its answer. */
      var prev = r.test && r.test.of ? 'בפעם הקודמת: ' + r.test.score + ' מתוך ' + r.test.of + (r.test.pass ? ', עברת. ' : '. ') : '';
      var Qs = form.map(function (q) { return Question(q); }), at = 0;
      box.innerHTML = '<p class="bq-say">' + esc(prev + form.length + ' שאלות על כל הנושא, אחת בכל פעם. אפשר לחזור ולשנות תשובה, והתוצאה מוצגת בסוף. עוברים מ-' + pkL.test.pass + ' נכונות.') + '</p>' +
        '<div class="ck bq-q" id="bqQ"></div>';
      var card = document.getElementById('bqQ');
      function put(Q, el) {                      /* the answer chosen before, back on the screen */
        if (Q.picked == null) return;
        if (Q.q.type === 'mcq') [].forEach.call(el.querySelectorAll('[data-opt]'), function (x) { var on = +x.getAttribute('data-opt') === Q.picked; x.classList.toggle('sel', on); x.setAttribute('aria-checked', String(on)); });
        else { var inp = el.querySelector('.numin input'); if (inp) inp.value = Q.picked; }
      }
      function show(move) {
        var Q = Qs[at], last = at === form.length - 1;
        card.setAttribute('data-bq', at);
        card.innerHTML = '<div class="bq-h"><span class="kick">' + esc('שאלה ' + (at + 1) + ' מתוך ' + form.length) + '</span><span class="bq-dots" aria-hidden="true">' + Qs.map(function (x, i) { return '<i class="' + (i === at ? 'on' : x.picked != null ? 'got' : '') + '"></i>'; }).join('') + '</span></div>' +
          '<div class="q">' + Q.html() + '</div><div class="bq-f">' +
          (at ? '<button type="button" class="btn ghost sm" data-bqa="back">' + ic('chev', 'flip') + '<span>לשאלה הקודמת</span></button>' : '<span></span>') +
          '<button type="button" class="btn ' + (last ? 'ok' : 'pri') + ' sm" data-bqa="next"' + (Q.picked == null ? ' disabled' : '') + '><span>' + (last ? 'סיום הבוחן' : 'לשאלה הבאה') + '</span>' + (last ? '' : ic('chev')) + '</button></div>';
        var qh = card.querySelector('.q'), nb = card.querySelector('[data-bqa="next"]');
        Q.wire(qh, function () { nb.disabled = Q.picked == null; });
        put(Q, qh);
        var inp = qh.querySelector('.numin input');
        if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && Q.picked != null) { e.preventDefault(); go(1); } });
        if (move) { var t = card.querySelector('.q-t'); if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); } card.scrollIntoView({ behavior: smooth(), block: 'nearest' }); }
      }
      function go(d) {
        if (d > 0 && Qs[at].picked == null) return;
        if (d > 0 && at === form.length - 1) { end(); return; }
        at = Math.max(0, at + d); show(true);
      }
      card.addEventListener('click', function (e) { var b = e.target.closest('[data-bqa]'); if (b && !b.disabled) go(b.getAttribute('data-bqa') === 'back' ? -1 : 1); });
      function end() {
        var nx = ch.lessons[Li + 1];
        box.innerHTML = '<div class="bq-r" id="bqR"></div><h3 class="bq-k">השאלות והתשובות</h3>' +
          Qs.map(function (Q, k) { return '<div class="ck bq-q" data-bq="' + k + '"><span class="kick">' + esc('שאלה ' + (k + 1) + ' מתוך ' + form.length) + '</span><div class="q">' + Q.html() + '</div><div class="ck-f"></div></div>'; }).join('');
        Qs.forEach(function (Q, k) {
          var el = box.querySelector('[data-bq="' + k + '"]'), qh = el.querySelector('.q');
          Q.wire(qh); put(Q, qh); Q.check(false);
          el.querySelector('.ck-f').innerHTML = feedback(Q.ok, Q.why(), false); el.classList.add(Q.ok ? 'ok' : 'no');
        });
        var right = Qs.filter(function (Q) { return Q.ok; }).length, pass = right >= pkL.test.pass;
        finish(right, form.length, pass);
        var res = document.getElementById('bqR');
        res.className = 'bq-r ' + (pass ? 'ok' : 'no');
        res.innerHTML = '<span class="done-ic ' + (pass ? 'ok' : 'sun') + '">' + ic(pass ? 'check' : 'repeat') + '</span><div class="grow"><b class="num">' + right + ' מתוך ' + form.length + '</b>' +
          '<p>' + (pass ? 'הנושא הושלם. ' + (SP.sys ? 'הוא נכנס לתרגול היומי של הקורס.' : 'שאלות ממנו יחזרו בחזרה היומית, ביום שבו הן עומדות להישכח.') : 'הנושא נשמר. עוברים מ-' + pkL.test.pass + ': כדאי לחזור על מה שטעית בו ולנסות שאלות אחרות.') + '</p>' +
          '<div class="bq-a">' + (pass ? '' : '<button type="button" class="btn ok sm" data-again>לנסות שוב, שאלות אחרות</button>') +
          '<a class="btn ' + (pass ? 'pri' : 'ghost') + ' sm" href="' + (nx ? lessonHref(ch, nx) : stageHref(ch, 'sum')) + '">' + esc(nx ? 'לנושא הבא' : 'לסיכום ולמבחן') + '</a>' + (pass ? '<button type="button" class="link" data-again>לנסות שוב</button>' : '') + '</div></div>';
        [].forEach.call(res.querySelectorAll('[data-again]'), function (b) { b.addEventListener('click', function () { quiz(); box.scrollIntoView({ block: 'start' }); }); });
        document.getElementById('bqh').scrollIntoView({ behavior: smooth(), block: 'start' });
      }
      show(false);
    }
    function finish(right, of, pass) {
      change(function (s) {
        var t = topicOf(s, cid), r = t.lessons[lid] || (t.lessons[lid] = {});
        r.done = r.done || new Date().toISOString(); r.mstep = 0;
        if (of) { r.test = { pass: pass || !!(r.test && r.test.pass), score: right, of: of }; r.mtries = (r.mtries || 0) + 1; }
        r.parts = r.parts || {}; r.parts.pos = r.parts.pos || {}; r.parts.pos.maslul = 1;
        addEvidence(s, { topic: cid, kind: 'lesson', text: 'נושא: ' + L0.n, ok: pass });
      });
      if (!SP.sys) seedCards(pk, pkL);           /* the in-person system opens a topic in its own practice when the quiz is passed */
      var a = document.querySelector('.stg-i.on'); if (a) a.classList.add('done');
    }
    quiz();
    return function () { window.removeEventListener('scroll', onScroll); if (tick) clearTimeout(tick); };
  }

  /* ---------- the practice exam of a chapter ("מבחן תרגול", from 70) ---------- */
  function exam(cid) {
    var ch = chapter(cid), close = SP.sys ? '#/sys/course' : '#/course/' + C.id;
    if (!ch) { location.replace(close); return; }
    close = stageHref(ch, 'sum');                /* the exam is the last stage of its chapter */
    shell(close, 'מבחן תרגול, פרק ' + ch.num, '<p class="mut">טוען את המבחן…</p>');
    if (SP.sys && !PEEK) {                       /* the in-person system: checked on the server when the course says so */
      var at = location.hash, aid = sysId(cid);
      exsLoad(true).then(function () {
        if (location.hash !== at) return;
        if (!exsOf(aid)) return local();
        srvExam({ aid: aid, title: 'מבחן התרגול של פרק ' + ch.num, kick: 'פרק ' + ch.num + ': ' + ch.short, close: close, result: function (r, mins) {
          change(function (s) {
            var t = topicOf(s, cid), prev = t.test || {};
            t.test = { pass: !!r.passed || !!prev.pass, score: +r.right || 0, of: +r.total || 0, at: new Date().toISOString() };
            addMinutes(s, mins); addEvidence(s, { topic: cid, kind: 'exam', text: 'מבחן תרגול: ' + ch.short, ok: !!r.passed });
          });
        } });
      });
      return;
    }
    local();
    function local() { pack(cid).then(function (pk) {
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
          '<p class="mut small">' + esc(noteText()) + '</p>' +
          '<div class="done-a">' + (pass && nx ? '<a class="btn ok" href="' + chHref(state(), nx) + '">לפרק הבא: ' + esc(nx.short) + '</a>' : '<a class="btn ok" href="' + SP.exam + cid + '" data-again>לנסות שוב</a>') +
          '<a class="link" href="' + close + '">חזרה לפרק</a></div></div>');
        var again = document.querySelector('[data-again]'); if (again) again.addEventListener('click', function (e) { e.preventDefault(); route(true); });
      } });
    }).catch(function () { shell(close, 'מבחן תרגול', '<div class="empty"><h2>המבחן לא נטען</h2><p>כדאי לנסות שוב בעוד רגע.</p><a class="btn pri" href="">לנסות שוב</a></div>'); }); }
  }

  /* ---------- the practice exam of a part of the course (#/sys/exam/part/pN) ----------
     As the page of the previous system (tools/build.py build_part_exam, campus/exam.js): questions drawn from the exams of the
     part's chapters, opened once every chapter of the part is passed; the result in campus:apollo-pN:exam and :hist, the same
     keys the personal area and the commanders' system read. One question on a screen, with the answer right after it, as the
     exam of a chapter. [Apollo adaptation] */
  function partExam(pid) {
    var close = SYS.course, at = location.hash, aid = 'apollo-' + pid;
    shell(close, 'מבחן תרגול מסכם', '<p class="mut">טוען את המבחן…</p>');
    (PEEK ? Promise.resolve(null) : exsLoad(true)).then(function () {
      if (location.hash !== at) return;
      var e = exsOf(aid);
      if (!e) return local();
      srvExam({ aid: aid, title: e.title || 'מבחן תרגול מסכם', kick: 'מבחן מסכם של חלק מהקורס', close: close,
        unitName: function (u) { var c = chapter('ap' + String(u).slice(-2)); return c ? 'פרק ' + c.num + ' (' + c.short + ')' : ''; },
        result: function (r, mins) {
          var x = +r.score || 0, key = 'campus:' + aid + ':', prev = ls(key + 'exam') || {}, d0 = sysDay();
          put(key + 'exam', { score: x, day: d0, best: Math.max(x, +prev.best || 0), passed: !!r.passed || !!prev.passed });
          var hs = ls(key + 'hist') || {}; hs.exam = (hs.exam || []).concat([{ d: d0, s: x, c: r.breakdown || {} }]).slice(-12); put(key + 'hist', hs);
          change(function (s) { addMinutes(s, mins); addEvidence(s, { topic: 'ap' + (Object.keys(r.breakdown || {})[0] || '-01').slice(-2), kind: 'exam', text: e.title || 'מבחן תרגול מסכם', ok: !!r.passed }); });
        } });
    });
    function local() { meData().then(function (d) {
      var p = (d.parts || []).filter(function (x) { return x.x && x.x.id === 'apollo-' + pid; })[0];
      if (!p) throw new Error('no part');
      return Promise.all(p.ids.map(function (id) { return pack(id).then(function (pk) { return { id: id, pk: pk }; }, function () { return null; }); })).then(function (got) {
        var pools = got.filter(Boolean).map(function (g) {
          var q = (g.pk.test || []).filter(function (q) { return q.type === 'mcq' || q.type === 'num'; });
          return shuffled(q.length).map(function (i) { q[i].ch = g.id; return q[i]; });
        }).filter(function (q) { return q.length; });
        var want = p.x.n || 20, pool = [];
        for (var r = 0; pool.length < want && pools.some(function (q) { return q.length > r; }); r++) pools.forEach(function (q) { if (q[r] && pool.length < want) pool.push(q[r]); });
        if (!pool.length) throw new Error('no exam');
        pool = shuffled(pool.length).map(function (i) { return pool[i]; });
        var qs = [], steps = [], pass = p.x.pass || 0.7, title = p.x.t || 'מבחן תרגול מסכם';
        steps.push({ kind: 'open', next: 'מתחילים', render: function (host) {
          host.innerHTML = '<div class="idea"><span class="kick">' + esc(p.t) + '</span><h1>' + esc(title) + '</h1><p class="lead">' + pool.length + ' שאלות מכל הפרקים של החלק. עוברים מ-' + Math.round(pass * 100) + '. התוצאה נשמרת באזור האישי.</p>' +
            '<div class="plan"><b>לפני שמתחילים</b><ul><li>שאלה אחת בכל מסך, ואחרי כל תשובה רואים מה נכון ולמה.</li><li>אין הגבלת זמן. בערך ' + minText(pool.length * 1.2) + '.</li><li>יציאה באמצע לא שומרת תוצאה.</li></ul></div></div>';
          return {};
        } });
        pool.forEach(function (fq, k) {
          steps.push({ kind: 'quiz', next: k === pool.length - 1 ? 'לתוצאה' : 'לשאלה הבאה', render: function (host) {
            var q = qs[k] = Question(fq);
            host.innerHTML = '<div class="quizq"><span class="kick">' + esc('שאלה ' + (k + 1) + ' מתוך ' + pool.length + ' · פרק ' + (chapter(fq.ch) || {}).num) + '</span>' + q.html() + '</div>';
            return { q: q };
          } });
        });
        player({ close: close, label: 'ההתקדמות במבחן', steps: steps, at: 0, done: function (mins) {
          var right = 0, by = {};
          pool.forEach(function (fq, k) { var c = sysId(fq.ch), b = by[c] || (by[c] = [0, 0]); b[1]++; if (qs[k] && qs[k].ok) { b[0]++; right++; } });
          var x = right / pool.length, ok = x >= pass - 1e-9, key = 'campus:' + p.x.id + ':', prev = ls(key + 'exam') || {}, d0 = sysDay();
          put(key + 'exam', { score: x, day: d0, best: Math.max(x, +prev.best || 0), passed: ok || !!prev.passed });
          var hs = ls(key + 'hist') || {}; hs.exam = (hs.exam || []).concat([{ d: d0, s: x, c: by }]).slice(-12); put(key + 'hist', hs);
          change(function (s) { addMinutes(s, mins); addEvidence(s, { topic: p.ids[0], kind: 'exam', text: title, ok: ok }); });
          var weak = p.ids.filter(function (id) { var b = by[sysId(id)]; return b && b[0] / b[1] < pass; });
          shell(close, title, '<div class="done-s"><span class="done-ic ' + (ok ? 'ok' : 'sun') + '">' + ic(ok ? 'trophy' : 'repeat') + '</span><h1>' + (ok ? 'עברת את מבחן התרגול המסכם' : 'עוד לא הפעם') + '</h1>' +
            '<p class="score num">' + right + ' מתוך ' + pool.length + '</p>' +
            '<p>' + (weak.length ? 'כדאי לחזור על ' + weak.map(function (id) { var c = chapter(id); return 'פרק ' + c.num + ' (' + c.short + ')'; }).join(', ') + '.' : 'כל הפרקים של החלק עברו את הרף.') + '</p>' +
            '<p class="mut small">' + esc(noteText()) + '</p>' +
            '<div class="done-a"><a class="btn ok" href="' + close + '">חזרה למסלול</a><a class="link" href="' + SYS.exam + 'part/' + pid + '" data-again>לנסות שוב</a></div></div>');
          var again = document.querySelector('[data-again]'); if (again) again.addEventListener('click', function (e) { e.preventDefault(); route(true); });
        } });
      });
    }).catch(function () { shell(close, 'מבחן תרגול מסכם', '<div class="empty"><h2>המבחן לא נטען</h2><p>כדאי לנסות שוב בעוד רגע.</p><a class="btn pri" href="">לנסות שוב</a></div>'); }); }
  }
  /* the part exam on the path: open once every chapter of the part is passed, as on the course page of the previous system */
  function partExamRows() {
    if (!SP.sys || !document.querySelector('.px[data-px]')) return;
    Promise.all([meData(), exsLoad().catch(function () {})]).then(function (got) {
      var d = got[0], s = state();
      C.parts.forEach(function (P, pi) {
        var el = document.querySelector('.px[data-px="' + pi + '"]'), p = (d.parts || [])[pi];
        if (!el || !p || !p.x) return;
        var e = exsOf(p.x.id);
        if (e && e.state !== 'free') {                /* opened by the staff, whatever was passed */
          el.innerHTML = exsCard(e, SYS.exam + 'part/' + p.x.id.replace(/^apollo-/, ''), p.x.t, (p.x.n || 20) + ' שאלות מכל הפרקים של החלק');
          el.hidden = false;
          return;
        }
        var passed = P.ids.filter(function (id) { var c = chapter(id); return c && progress(s, c).proven; }).length, open = passed === P.ids.length;
        var res = ls('campus:' + p.x.id + ':exam'), pid = p.x.id.replace(/^apollo-/, '');
        var sm = res ? (res.passed ? 'עברת · ' : '') + 'התוצאה הטובה: ' + Math.round(100 * (+res.best || +res.score || 0)) : open ? (p.x.n || 20) + ' שאלות מכל הפרקים של החלק · עוברים מ-70' : 'נפתח אחרי מבחני התרגול של ' + P.ids.length + ' הפרקים (' + passed + ' עברו)';
        el.innerHTML = open || res
          ? '<a class="tp exam' + (res && res.passed ? ' done' : ' now') + '" href="' + SYS.exam + 'part/' + pid + '"><span class="tp-n">' + ic(res && res.passed ? 'check' : 'trophy') + '</span><span>' + esc(p.x.t) + '<small>' + esc(sm) + '</small></span></a>'
          : '<div class="tp exam lock"><span class="tp-n">' + ic('trophy') + '</span><span>' + esc(p.x.t) + '<small>' + esc(sm) + '</small></span></div>';
        el.hidden = false;
      });
    }, function () {});
  }

  /* ---------- exams that the staff open, checked on the server (#/sys) [Apollo adaptation] ----------
     The user, 2026-12-20: in the in-person system the staff open each chapter exam and part exam for the cohort, in a time
     window; a trainee takes it once, and a commander can give a second chance ("מועד ב"). Who may open, and when a trainee
     may start, is decided in the database (supabase/migrations/…_campus_exam_windows.sql, docs/practice-exams.md).
     When the course checks a kind of exam on the server (campus.grading_mode), the exam of that kind comes from the server:
     campus.attempt_start picks the questions (data/apollo-exams/<chapter>.json, tools/build_maslul.py), the answers are saved
     as they are picked (attempt_save) and checked only at the end (attempt_submit); the result and the explanations come after.
     Otherwise the exam stays the practice of the browser, as before. The state of each exam for the trainee is
     campus.my_exams(), kept on this browser (maslul:exs, not synced) so a screen draws it at once; a fresher answer is drawn
     into the exam cards ([data-exc]) of the screen that is open, never by drawing the screen again. */
  var EXS = { at: 0, p: null, d: ls('maslul:exs') };
  function exsLoad(force) {
    var A = window.CampusAuth;
    if (!SP.sys || !A || !A.rpc || !member() || PEEK) return Promise.resolve(null);
    if (EXS.p) return EXS.p;
    if (!force && EXS.at && Date.now() - EXS.at < 60000) return Promise.resolve(EXS.d);
    EXS.at = Date.now();
    EXS.p = Promise.resolve(A.rpc('grading_mode', { p_course: 'apollo' })).then(function (g) {
      if (!g || (g.unit_exam !== 'server' && g.part_exam !== 'server')) return { grading: g || {}, exams: [] };
      return A.rpc('my_exams', { p_course: 'apollo' });
    }).then(function (d) { EXS.d = d || null; lsSet('maslul:exs', EXS.d); return EXS.d; }, function () { EXS.at = 0; return EXS.d; })
      .then(function (d) { EXS.p = null; exsPaint(); return d; });
    return EXS.p;
  }
  function exsOf(aid) {                          /* the state of an exam for this trainee, when the server checks its kind */
    var d = EXS.d, e = d && d.exams ? d.exams.filter(function (x) { return x.assessment === aid; })[0] : null;
    return e && d.grading && d.grading[e.kind] === 'server' ? e : null;
  }
  function exsCan(e) { return !!e && (e.in_progress || e.state === 'free' || e.state === 'open' || e.state === 'retake'); }
  function exsWaits(e) { return !!e && !exsCan(e) && e.state !== 'free'; }      /* locked, not open yet, taken, closed */
  function exsMs(x) { return x ? new Date(x).getTime() : 0; }
  function exsText(e) {                          /* one line about the exam, for the path and the summary of a chapter */
    if (!e) return '';
    var last = e.last && e.last.score != null ? (e.last.passed ? 'עברת, ' : 'נבחנת, ') + 'תוצאה ' + pct(e.last.score) : '';
    if (e.in_progress) return 'התחלת את המבחן. אפשר להמשיך עד סוף הזמן';
    switch (e.state) {
      case 'locked': return 'הסגל יפתח את המבחן למחזור, ואז אפשר להיבחן';
      case 'scheduled': return 'ייפתח ' + whenOf(exsMs(e.opens_at)) + ' · ניסיון אחד';
      case 'open': return 'פתוח עד ' + whenOf(exsMs(e.closes_at)) + ' · ניסיון אחד';
      case 'retake': return 'מועד ב פתוח עד ' + whenOf(exsMs(e.closes_at));
      case 'retake_scheduled': return 'מועד ב ייפתח ' + whenOf(exsMs(e.opens_at));
      case 'used': return last || 'נבחנת במבחן הזה';
      case 'closed': return last ? last + ' · המבחן נסגר' : 'המבחן נסגר';
    }
    return '';
  }
  function exsCard(e, href, title, fallback) {   /* the exam on the path: a link when it can be taken or has a result, else locked */
    var done = !!(e.last && e.last.passed), d = ' data-exc="' + esc(e.assessment) + '" data-href="' + esc(href) + '" data-title="' + esc(title) + '" data-fb="' + esc(fallback || '') + '"';
    var t = '<span>' + esc(title) + '<small>' + esc(exsText(e) || fallback) + '</small></span>';
    return exsCan(e) || e.last
      ? '<a class="tp exam' + (done ? ' done' : exsCan(e) ? ' now' : '') + '" href="' + href + '"' + d + '><span class="tp-n">' + ic(done ? 'check' : 'trophy') + '</span>' + t + '</a>'
      : '<div class="tp exam lock"' + d + '><span class="tp-n">' + ic('trophy') + '</span>' + t + '</div>';
  }
  function exsPaint() {                          /* a fresher state into the cards that show it, on the screen that is open */
    [].forEach.call(document.querySelectorAll('[data-exc]'), function (el) {
      var e = exsOf(el.getAttribute('data-exc')), x;
      if (!e) return;
      x = exsCard(e, el.getAttribute('data-href'), el.getAttribute('data-title'), el.getAttribute('data-fb'));
      if (el.outerHTML !== x) el.outerHTML = x;
    });
  }
  /* a chapter whose topics are all done and whose exam waits for the staff: the path goes on to the next chapter meanwhile */
  function waitsExam(s, ch) { return SP.sys && !progress(s, ch).next && !progress(s, ch).proven && exsWaits(exsOf(sysId(ch.id))); }

  /* the exam itself. o: {aid, kind, title, kick, close, unitName(unit), result(r, mins)} */
  var EXB = {};                                  /* the questions of a chapter, as the server serves them */
  function exBank(unit) {
    if (!EXB[unit]) {
      EXB[unit] = fetch('data/apollo-exams/' + unit + '.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
      EXB[unit].catch(function () { delete EXB[unit]; });
    }
    return EXB[unit];
  }
  function srvExam(o) {
    var A = window.CampusAuth;
    shell(o.close, o.title, '<p class="mut">טוען את המבחן…</p>');
    function fail(e) {
      var c = String((e && e.message) || '');
      if (/exam_(locked|scheduled|closed|used|retake_scheduled)/.test(c)) { EXS.at = 0; exsLoad(true).then(function () { srvExam(o); }); return; }
      shell(o.close, o.title, '<div class="empty"><h2>המבחן לא נטען</h2><p>' + esc((e && e.text) || 'כדאי לנסות שוב בעוד רגע.') + '</p><a class="btn pri" href="" data-again>לנסות שוב</a></div>');
      var b = document.querySelector('[data-again]'); if (b) b.addEventListener('click', function (ev) { ev.preventDefault(); route(true); });
    }
    exsLoad(true).then(function () {
      var e = exsOf(o.aid);
      if (!e) throw new Error('no exam');
      if (!exsCan(e)) return info(e);
      intro(e);
    }).catch(fail);

    function info(e) {                           /* not now: why, and until when */
      var h = { locked: 'המבחן עוד סגור', scheduled: 'המבחן עוד לא נפתח', retake_scheduled: 'מועד ב עוד לא נפתח', used: e.last && e.last.passed ? 'עברת את המבחן' : 'נבחנת במבחן הזה', closed: 'המבחן נסגר' }[e.state] || 'המבחן סגור';
      var p = { locked: 'הסגל פותח כל מבחן למחזור בזמן שנקבע. כשהוא ייפתח, הוא יופיע כאן עם השעה שבה הוא נסגר.',
        scheduled: 'המבחן ייפתח ' + whenOf(exsMs(e.opens_at)) + ' ויהיה פתוח עד ' + whenOf(exsMs(e.closes_at)) + '. יש בו ניסיון אחד.',
        retake_scheduled: 'מועד ב ייפתח ' + whenOf(exsMs(e.opens_at)) + ' ויהיה פתוח עד ' + whenOf(exsMs(e.closes_at)) + '.',
        used: 'בכל מבחן יש ניסיון אחד. אם צריך עוד הזדמנות, המפקד יכול לתת מועד ב.',
        closed: e.last ? 'הזמן של המבחן עבר. אם צריך עוד הזדמנות, המפקד יכול לתת מועד ב.' : 'הזמן של המבחן עבר ולא נבחנת בו. כדאי לדבר עם המפקד על מועד ב.' }[e.state] || '';
      shell(o.close, o.title, '<div class="done-s"><span class="done-ic ' + (e.last && e.last.passed ? 'ok' : 'sun') + '">' + ic(e.last && e.last.passed ? 'trophy' : 'calendar') + '</span><h1>' + esc(h) + '</h1>' +
        (e.last && e.last.score != null ? '<p class="score num">' + pct(e.last.score) + '</p><p>התוצאה שלך' + (e.best != null && e.best > e.last.score ? ', והטובה ביותר ' + pct(e.best) : '') + '. עוברים מ-' + pct(e.pass_mark || 0.7) + '.</p>' : '') +
        '<p>' + esc(p) + '</p><p class="mut small">' + esc(noteText()) + '</p>' +
        '<div class="done-a"><a class="btn ok" href="' + o.close + '">חזרה</a></div></div>');
    }

    function intro(e) {
      var ctl = e.state === 'open' || e.state === 'retake', n = e.items || 20, pm = pct(e.pass_mark || 0.7);
      var li = ['המבחן נבדק בשרת: התוצאה וההסברים מגיעים בסוף, אחרי ההגשה.',
        e.minutes ? 'יש ' + minText(e.minutes) + ' מהרגע שמתחילים. השעון ממשיך גם כשיוצאים, וכשחוזרים ממשיכים מאותו מקום.' : 'אין הגבלת זמן.',
        'אפשר לדלג על שאלה ולחזור אליה לפני ההגשה.'];
      if (ctl) li.push(e.state === 'retake' ? 'זה מועד ב: ניסיון אחד נוסף, פתוח עד ' + whenOf(exsMs(e.closes_at)) + '.' : 'יש ניסיון אחד. המבחן פתוח עד ' + whenOf(exsMs(e.closes_at)) + '.');
      shell(o.close, o.title, '<div class="idea"><span class="kick">' + esc(o.kick) + '</span><h1>' + esc(o.title) + '</h1><p class="lead">' + n + ' שאלות. עוברים מ-' + pm + '.</p>' +
        '<div class="plan"><b>לפני שמתחילים</b><ul>' + li.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="done-a"><button type="button" class="btn ok" data-go>' + (e.in_progress ? 'ממשיכים במבחן' : 'מתחילים') + '</button><a class="link" href="' + o.close + '">לא עכשיו</a></div></div>');
      var b = document.querySelector('[data-go]');
      b.addEventListener('click', function () {
        b.disabled = true; b.textContent = 'רגע…';
        A.rpc('attempt_start', { p_assessment: o.aid }).then(run).catch(fail);
      });
    }

    function run(v) {
      var units = (v.items || []).map(function (x) { return x.unit; }).filter(function (u, i, a) { return a.indexOf(u) === i; });
      return Promise.all(units.map(exBank)).then(function (banks) {
        var B = {}; banks.forEach(function (b) { Object.keys(b.items).forEach(function (k) { B[k] = b.items[k]; }); });
        var Q = v.items.map(function (x) {
          var f = (B[x.id] || [])[x.v || 0];
          if (!f) throw new Error('missing question');
          return { id: x.id, unit: x.unit, q: f.t === 'mcq' ? { type: 'mcq', q: f.q, options: f.o } : { type: 'num', q: f.q, unit: f.u } };
        });
        play(v, Q);
      });
    }

    function play(v, Q) {
      var BK = 'maslul:exa', mine = ls(BK), ans = Object.assign({}, v.answers || {}, mine && mine.a === v.attempt ? mine.x || {} : {});
      var end = v.seconds_left != null ? Date.now() + v.seconds_left * 1000 : 0, saveT = null, tick = null, gone = false, sent = false, steps = [];
      function keep() { lsSet(BK, { a: v.attempt, x: ans }); clearTimeout(saveT); saveT = setTimeout(save, 1200); }
      function save() { saveT = null; return A.rpc('attempt_save', { p_attempt: v.attempt, p_answers: ans }).catch(function () {}); }
      function left(i) {
        if (!end) return i != null && i < Q.length ? (i + 1) + ' מתוך ' + Q.length : '';
        var s = Math.max(0, Math.round((end - Date.now()) / 1000));
        return 'נשארו ' + Math.floor(s / 60) + ':' + p2(s % 60);
      }
      function count() { return Q.filter(function (x) { return ans[x.id]; }).length; }
      Q.forEach(function (x, k) {
        steps.push({ kind: 'exam', next: k === Q.length - 1 ? 'לסיום' : 'לשאלה הבאה', back: k ? 'לשאלה הקודמת' : '', render: function (host) {
          var q = Question(x.q, { keep: true }), a = ans[x.id];      /* the order of the key: unrelated to the right one, and the same when coming back */
          host.innerHTML = '<div class="quizq"><span class="kick">' + esc('שאלה ' + (k + 1) + ' מתוך ' + Q.length + (o.unitName ? ' · ' + o.unitName(x.unit) : '')) + '</span>' + q.html() + '</div>';
          if (a && a.choice != null) { var ob = host.querySelector('[data-opt="' + a.choice + '"]'); if (ob) { ob.classList.add('sel'); ob.setAttribute('aria-checked', 'true'); q.picked = a.choice; } }
          if (a && a.value != null) { var inp = host.querySelector('.numin input'); if (inp) inp.value = String(a.value); }
          q.wire(host, function () {
            if (x.q.type === 'mcq') ans[x.id] = { choice: q.picked };
            else { var nv = numOf(q.picked); if (isFinite(nv)) ans[x.id] = { value: nv }; else delete ans[x.id]; }
            keep();
          });
          return {};
        } });
      });
      var last = { kind: 'open', next: 'הגשה', hot: true, back: 'חזרה לשאלות', backTo: 0, render: function (host) {
        var n = count(), miss = Q.map(function (x, k) { return ans[x.id] ? 0 : k + 1; }).filter(Boolean);
        last.backTo = miss.length ? miss[0] - 1 : Q.length - 1;          /* back to the first question without an answer */
        host.innerHTML = '<div class="idea"><span class="kick">' + esc(o.title) + '</span><h1>' + (miss.length ? 'כמעט סיימת' : 'סיימת לענות') + '</h1>' +
          '<p class="lead">ענית על ' + n + ' מתוך ' + Q.length + ' שאלות.' + (miss.length ? ' בלי תשובה: ' + miss.join(', ') + '.' : '') + '</p>' +
          '<div class="plan"><ul><li>אחרי ההגשה אי אפשר לשנות תשובות.</li><li>שאלה בלי תשובה נספרת כטעות.</li></ul></div></div>';
        return {};
      } };
      steps.push(last);
      player({ close: o.close, label: 'ההתקדמות במבחן', steps: steps, at: 0, left: left, done: function (mins) { submit(mins); } });
      var lv = LEAVE;
      LEAVE = function () { gone = true; clearInterval(tick); if (saveT) { clearTimeout(saveT); save(); } if (lv) lv(); };
      if (end) tick = setInterval(function () {
        var el = document.querySelector('.ptop .left'); if (el) el.textContent = left();
        if (Date.now() >= end && !gone) submit(0);                     /* the time is up: what was answered is sent */
      }, 1000);
      function submit(mins) {
        if (sent) return;
        sent = gone = true; clearInterval(tick); clearTimeout(saveT); saveT = null;
        shell(o.close, o.title, '<p class="mut">בודק את המבחן…</p>');
        A.rpc('attempt_submit', { p_attempt: v.attempt, p_answers: ans }).then(function (r) {
          lsSet(BK, null); EXS.at = 0; exsLoad(true);
          o.result(r, mins);
          result(r, Q);
        }).catch(function (e) {
          shell(o.close, o.title, '<div class="empty"><h2>ההגשה לא הגיעה לשרת</h2><p>' + esc((e && e.text) || 'התשובות שמורות. כדאי לבדוק את החיבור ולנסות שוב.') + '</p><button type="button" class="btn pri" data-again>לשלוח שוב</button></div>');
          var b = document.querySelector('[data-again]'); if (b) b.addEventListener('click', function () { sent = false; submit(mins); });
        });
      }
    }

    function result(r, Q) {
      var ok = !!r.passed, right = +r.right || 0, of = +r.total || Q.length, txt = {};
      Q.forEach(function (x) { txt[x.id] = x; });
      var weak = Object.keys(r.breakdown || {}).filter(function (k) { var b = r.breakdown[k]; return b && b[1] && b[0] / b[1] < (+r.pass_mark || 0.7); });
      var rows = (r.items || []).map(function (it, k) {
        var x = txt[it.id], q = x ? x.q : null, a = it.answer || {}, mine = '', key = '';
        if (q && q.type === 'mcq') { mine = a.choice != null && q.options[a.choice] != null ? q.options[a.choice] : ''; if (it.key && it.key.choice != null) key = q.options[it.key.choice] || ''; }
        else { mine = a.value != null ? String(a.value) + (q && q.unit ? ' ' + q.unit : '') : ''; if (it.key && it.key.answer != null) key = String(it.key.answer) + (it.key.unit ? ' ' + it.key.unit : ''); }
        return '<li class="' + (it.correct ? 'ok' : 'no') + '"><b>' + (k + 1) + '. ' + esc(q ? q.q : '') + '</b>' +
          '<small>' + (it.correct ? 'נכון' : mine ? 'התשובה שלך: ' + esc(mine) : 'בלי תשובה') + (key && !it.correct ? ' · התשובה: ' + esc(key) : '') + '</small>' +
          (it.why && !it.correct ? '<p>' + esc(it.why) + '</p>' : '') + (it.exp ? '<p>' + esc(it.exp) + '</p>' : '') + '</li>';
      }).join('');
      shell(o.close, o.title, '<div class="done-s"><span class="done-ic ' + (ok ? 'ok' : 'sun') + '">' + ic(ok ? 'trophy' : 'repeat') + '</span><h1>' + (ok ? 'עברת את ' + esc(o.title) : 'עוד לא הפעם') + '</h1>' +
        '<p class="score num">' + right + ' מתוך ' + of + '</p>' +
        '<p>' + (r.late ? 'הזמן נגמר, ונבדקו התשובות שנשמרו עד אז. ' : '') + (weak.length && o.unitName ? 'כדאי לחזור על ' + weak.map(function (u) { return o.unitName(u); }).join(', ') + '.' : ok ? 'התוצאה נשמרה, והסגל רואה אותה.' : 'התוצאה ' + pct(r.score) + ', ועוברים מ-' + pct(r.pass_mark || 0.7) + '. התוצאה נשמרה, והסגל רואה אותה.') + '</p>' +
        '<p class="mut small">' + esc(noteText()) + '</p>' +
        (rows ? '<details class="ex-rev"><summary>לעבור על השאלות וההסברים</summary><ol>' + rows + '</ol></details>' : '') +
        '<div class="done-a"><a class="btn ok" href="' + o.close + '">חזרה</a></div></div>');
    }
  }

  /* ---------- the daily practice of the campus: one practice for all the digital courses ---------- */
  function cards() {
    if (!CARDS) CARDS = Promise.all(digCourses().map(function (o) {      /* the questions of every digital course */
      return fetch('data/' + o.id + '-cards.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    })).then(function (ds) {
      var m = {}; ds.forEach(function (d) { (d.cards || []).forEach(function (c) { c.type = 'mcq'; m[c.id] = c; }); }); return m;
    });
    CARDS.catch(function () { CARDS = null; });
    return CARDS;
  }
  /* "סטריק" (#/practice), a screen of the campus: the streak and its week, what waits today, and what the practice holds
     of each course. One practice for every digital course the learner is in: a lesson that is finished adds its
     questions, and each comes back on the day it is about to be forgotten (FSRS, above), so the practice follows WHEN
     the material was learnt. The session itself runs on a focused screen (#/practice/go, #/practice/more). */
  function byCourse(s) {
    var now = Date.now(), ids = Object.keys(s.cards || {});
    return digCourses().map(function (o) {
      var r = { o: o, n: 0, due: 0, next: 0 };
      ids.forEach(function (id) { var c = s.cards[id]; if (!c || CH_OF[c.topic] !== o) return; r.n++; if (c.due <= now) r.due++; else if (!r.next || c.due < r.next) r.next = c.due; });
      return r;
    }).filter(function (r) { return r.n; });
  }
  function dueWord(ms) {
    var d = Math.round((new Date(dayKey(ms) + 'T12:00').getTime() - new Date(dayKey(Date.now()) + 'T12:00').getTime()) / DAY);
    return d <= 0 ? 'היום' : d === 1 ? 'מחר' : d === 2 ? 'בעוד יומיים' : 'בעוד ' + d + ' ימים';
  }
  function streakScreen() {
    var s = state(), pr = practice(s), n = streak(s), wk = week(s), n0 = nowStep(s), rows = byCourse(s), total = 0, head, text, act;
    rows.forEach(function (r) { total += r.n; });
    if (pr.k === 'new' && away(C)) {               /* [Apollo adaptation] the practice of that course is in its system */
      head = 'התרגול היומי שלך נמצא במערכת הקורס';
      text = 'את ' + C.name + ' לומדים במערכת הקורס, ושם גם התרגול היומי והרצף של הקורס. הסטריק שכאן שייך לקורסים הדיגיטליים של הקמפוס.';
      act = '<a class="btn ok" href="' + SYS_LINKS.practice + '">לתרגול היומי של הקורס</a>';
    } else if (pr.k === 'new') {
      head = 'הסטריק מתחיל אחרי השיעור הראשון';
      text = 'כל שיעור שמסיימים מוסיף לכאן שאלות קצרות. כל יום חוזרים רק על מה שעומד להישכח, כחמש דקות, ויום כזה שומר על הרצף.';
      act = n0.L ? '<a class="btn ok" href="' + lessonHref(n0.ch, n0.L) + '">' + (anyStarted(s) ? 'ממשיכים בשיעור' : 'לשיעור הראשון') + '</a>' : '';
    } else if (pr.k === 'due') {
      head = pr.n === 1 ? 'שאלה אחת מחכה לך היום' : pr.n + ' שאלות מחכות לך היום';
      text = 'אלה השאלות שעומדות להישכח, מכל הקורסים שלך. ' + (wk.today ? 'היום כבר נספר ברצף, והחזרה שומרת את החומר בזיכרון.' : 'החזרה של היום שומרת על הרצף.');
      act = '<a class="btn sun" href="#/practice/go">מתחילים, ' + minText(pr.min) + '</a>';
    } else if (pr.k === 'done') {
      head = 'החזרה של היום הושלמה';
      text = 'השאלות הבאות יחזרו ביום שבו הן עומדות להישכח.';
      act = '<a class="btn ghost" href="#/practice/more">עוד חמש שאלות</a>';
    } else {
      head = 'אין היום שאלות שעומדות להישכח';
      text = wk.today ? 'היום כבר נספר ברצף. מי שרוצה, חמש שאלות מהשיעורים שנלמדו.' : 'חמש שאלות מהשיעורים שלמדת שומרות על הרצף גם היום.';
      act = '<a class="btn ' + (wk.today ? 'ghost' : 'sun') + '" href="#/practice/more">' + (wk.today ? 'עוד חמש שאלות' : 'לחמש שאלות') + '</a>';
    }
    var soft = wk.today ? 'היום כבר נספר' : n ? 'שיעור או חזרה היום שומרים עליו' : 'יום עם שיעור או חזרה מתחיל רצף';
    APP.innerHTML = cbar('#/practice', s, pr) + '<main class="wrap narrow stk" id="main">' +
      '<div class="hello"><h1>סטריק</h1><p>חזרה יומית קצרה על מה שלמדת בכל הקורסים שלך, בדיוק כשהחומר עומד להישכח.</p></div>' + whyCard() +
      '<section class="card stk-c" aria-label="הרצף שלי"><div class="stk-top"><span class="done-ic sun big-flame">' + ic('flame') + '<b class="num">' + n + '</b></span>' +
        '<div class="grow"><b class="stk-n">' + (n ? daysWord(n) + ' ברצף' : 'עוד אין רצף') + '</b><small>' + esc(soft) + '</small></div></div>' +
        '<div class="week" role="img" aria-label="' + esc(wk.say) + '">' + wk.html + '</div>' +
        '<div class="stk-now" data-k="' + pr.k + '"><h2>' + esc(head) + '</h2><p>' + esc(text) + '</p>' + (act ? '<div class="done-a">' + act + '</div>' : '') + '</div></section>' +
      (rows.length ? '<section class="card" aria-label="החזרה לפי קורס"><div class="card-h"><h2>מה מחכה בכל קורס</h2><small class="num">' + total + ' שאלות בחזרה</small></div>' +
        rows.map(function (r, i) {
          return '<a class="mini' + (i ? '' : ' first') + '" href="' + courseHref(r.o) + '" data-stk="' + r.o.id + '"><span class="mini-ic" style="background:var(--pris);color:var(--prii)">' + ic('book') + '</span>' +
            '<span class="grow"><b>' + esc(r.o.n || r.o.name) + '</b><small class="num">' + r.n + ' שאלות מהשיעורים שסיימת' + (r.due ? ' · ' + r.due + ' מחכות היום' : '') + '</small></span>' +
            (r.due ? '<span class="chip sun">היום</span>' : r.next ? '<span class="chip">הבאה ' + dueWord(r.next) + '</span>' : '') + '</a>';
        }).join('') + '</section>' : '') +
      '<details class="card how"><summary>איך הסטריק עובד</summary><ul>' +
        '<li>כל שיעור שמסיימים מוסיף כמה שאלות קצרות לחזרה, מכל קורס שלומדים.</li>' +
        '<li>שאלה חוזרת ביום שבו היא עומדת להישכח: תשובה נכונה מרחיקה את החזרה הבאה, וטעות מקרבת אותה.</li>' +
        '<li>יום עם שיעור או עם חזרה נספר ברצף. כחמש דקות ביום מספיקות.</li></ul>' + whyHow() + '</details>' +
      '</main>' + tabbar('#/practice', pr);
    whyWire(streakScreen);
  }
  function practiceScreen(more) {                 /* more: five questions of what was learnt, also when nothing waits */
    var s = state(), pr = practice(s), close = PREV === '#/practice' ? '#/practice' : '#/';
    if (more && pr.k !== 'new' && pr.k !== 'due') pr = { k: 'free' };
    if (pr.k === 'new' || (!more && pr.k !== 'due')) { location.replace('#/practice'); return; }   /* no session now: the streak screen says why */
    shell(close, 'החזרה היומית', '<p class="mut">טוען את השאלות…</p>');
    cards().then(function (all) {
      if (!/^#\/practice\//.test(location.hash)) return;
      var st = state(), now = Date.now(), ids;
      var known = Object.keys(st.cards).filter(function (id) { return all[id]; });
      if (pr.k === 'due') ids = known.filter(function (id) { return st.cards[id].due <= now; }).sort(function (a, b) { return st.cards[a].due - st.cards[b].due; }).slice(0, REVIEW_CAP);
      else if (pr.k === 'free') ids = shuffled(known.length).map(function (k) { return known[k]; }).slice(0, 5);
      else ids = [];
      if (!ids.length) return practiceDone(0, 0, true);
      var qs = [], steps = ids.map(function (id, k) {
        return { kind: 'quiz', next: k === ids.length - 1 ? 'סיום' : 'לשאלה הבאה', render: function (host) {
          var c = all[id], q = qs[k] = Question(c), chp = chapter(c.ch), co = CH_OF[c.ch] || C;
          host.innerHTML = '<div class="quizq"><span class="kick">' + esc((chp ? co.name + ', פרק ' + chp.num + ': ' + chp.short : co.name)) + '</span>' + q.html() + '</div>';
          return { q: q };
        }, answered: function (q) { rateCard(all[id], q.ok ? 3 : 1, q.ok); } };
      });
      player({ close: close, label: 'ההתקדמות בחזרה', steps: steps, at: 0, tap: true, left: function (i) { return (i + 1) + ' מתוך ' + ids.length; }, done: function () {
        practiceDone(qs.filter(function (q) { return q && q.ok; }).length, ids.length, false, pr.k);
      } });
    }).catch(function () { shell(close, 'החזרה היומית', '<div class="empty"><h2>השאלות לא נטענו</h2><p>כדאי לנסות שוב בעוד רגע.</p><a class="btn pri" href="">לנסות שוב</a></div>'); });
  }
  function practiceDone(right, of, nothing, kind) {
    var s = state(), n = streak(s), wk = week(s), nw = nowStep(s), doneToday = practice(s).k === 'done';
    shell(PREV === '#/practice' ? '#/practice' : '#/', 'החזרה היומית', '<div class="done-s"><span class="done-ic sun big-flame">' + ic('flame') + '<b class="num">' + n + '</b></span>' +
      '<h1>' + (nothing ? (doneToday ? 'החזרה של היום הושלמה' : 'אין היום שאלות לחזרה') : kind === 'free' ? 'עוד חמש שאלות מאחורייך' : wk.today ? 'הרצף נשמר: ' + daysWord(n) : 'החזרה הושלמה') + '</h1>' +
      (of ? '<p class="score num">' + right + ' מתוך ' + of + '</p><p>' + (right === of ? 'כל השאלות ישבו. הן יחזרו בעוד כמה ימים.' : 'מה שלא ישב יחזור כבר מחר, ומה שישב יחזור בעוד כמה ימים.') + '</p>' : '<p>השאלות הבאות יחזרו ביום שבו הן עומדות להישכח.</p>') +
      '<div class="week" role="img" aria-label="' + esc(wk.say) + '">' + wk.html + '</div>' +
      '<div class="done-a">' + (away(C) ? '<a class="btn ok" href="#/sys">למערכת הקורס</a>' : nw.L ? '<a class="btn ok" href="' + lessonHref(nw.ch, nw.L) + '">ממשיכים בשיעור, ' + minText(nw.left) + '</a>' : '') +
      (Object.keys(s.cards).length ? '<a class="btn ghost" href="#/practice/more" data-more>עוד חמש שאלות</a>' : '') + '<a class="link" href="#/practice">לסטריק</a></div></div>');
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
  function sbar(on, s, pr) {                     /* the same for a screen of the in-person system */
    return sideNav(pr || practice(s)) + '<header class="cbar"><a class="cbrand" href="#/sys">' + MARK + '<b>אפולו</b>' + EMBLEMS + '</a>' +
      '<span class="grow"></span>' + streakPill(s) + userPill() + '</header>';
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
        (h.t || h.k ? '<a class="tile" href="' + SYS_LINKS.checkin + '">' + tileIn('pin', 'teal', '', 'הנוכחות שלי', 'סימון "אני כאן" והימים שסומנו') + '</a>' : '') +
        '<a class="tile" href="' + SYS_LINKS.me + '">' + tileIn('user', 'teal', '', 'האזור האישי', 'ההתקדמות שלך בקורס והפרטים שלך') + '</a>' +
        '<a class="tile" href="' + SYS_LINKS.riki + '">' + tileIn('chat', 'vio', '', 'מלמדים את ריקי', 'מסבירים לה נושא, ורואים איפה עוד יש פערים') + '</a>' +
        (h.s || h.a ? '<a class="tile" href="' + SYS_LINKS.staff + '">' + tileIn('users', 'coral', '', 'מערכת המפקדים', 'החניכים, הנוכחות וההערות') + '</a>' : '') +
        (h.a ? '<a class="tile" href="' + SYS_LINKS.admin + '">' + tileIn('chart', 'sun', '', 'לוח הבקרה', 'השימוש, הקורס ותקינות המערכת') + '</a>' : '') +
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

  /* ---------- the course schedule (#/sys/schedule) ----------
     Ported from the schedule page (campus/schedule.js) into the new screens: the same answer of /api/apollo-schedule (the
     course's Google Calendar), asked again every minute while the screen is open, Israel time whatever the device's zone,
     what changed in the calendar since this browser last looked, and a copy kept for a moment without a connection (never
     with the staff layer). The memory keys are the old page's, so the two agree while both exist. [Apollo adaptation] */
  var SCK = { last: 'apollo:schedule:last', seen: 'apollo:schedule:seen:', staff: 'apollo:schedule:nostaff', owner: 'apollo:schedule:owner', view: 'apollo:schedule:view' };
  var SC = { b: null, ev: [], at: 0, off: false, err: '', need: '', why: '', sample: false, ver: '', diff: null, seenKey: '', wk: '', day: '', open: '', busy: false, timer: 0, email: '', news: '', jump: '' };
  var SETUP = { setup_incomplete: 1, backend_schema_hidden: 1, auth_backend_unreachable: 1 };
  var NARROW = window.matchMedia('(max-width:760px)');
  function lsSet(k, v) { if (PEEK) return; try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode, a full disk */ } }

  /* Israel wall time, on day keys "YYYY-MM-DD" (dayOf above gives the key of a moment) */
  var JP = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  var DAYN = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'], DAYL = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
  var MONTHS = ['בינואר', 'בפברואר', 'במרץ', 'באפריל', 'במאי', 'ביוני', 'ביולי', 'באוגוסט', 'בספטמבר', 'באוקטובר', 'בנובמבר', 'בדצמבר'];
  function jp(ms) { var o = {}; JP.formatToParts(new Date(ms)).forEach(function (p) { o[p.type] = p.value; }); return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute }; }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function kOf(y, m, d) { var t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCFullYear() + '-' + p2(t.getUTCMonth() + 1) + '-' + p2(t.getUTCDate()); }
  function kp(k) { return { y: +k.slice(0, 4), m: +k.slice(5, 7), d: +k.slice(8, 10) }; }
  function kAdd(k, n) { var p = kp(k); return kOf(p.y, p.m, p.d + n); }
  function kWd(k) { var p = kp(k); return new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay(); }
  function kSun(k) { return kAdd(k, -kWd(k)); }
  function kGap(a, b) { var A = kp(a), B = kp(b); return Math.round((Date.UTC(B.y, B.m - 1, B.d) - Date.UTC(A.y, A.m - 1, A.d)) / DAY); }
  function offMin(ms) { var p = jp(ms); return Math.round((Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi) - Math.floor(ms / 60000) * 60000) / 60000); }
  function wall(k, h, mi) { var p = kp(k), g = Date.UTC(p.y, p.m - 1, p.d, h || 0, mi || 0); return g - offMin(g - offMin(g) * 60000) * 60000; }
  function kShort(k) { var p = kp(k); return p.d + '.' + p.m; }
  function kLong(k) { var p = kp(k); return 'יום ' + DAYN[kWd(k)] + ', ' + p.d + ' ' + MONTHS[p.m - 1]; }
  function durText(n) { return n < 60 ? n + ' דק׳' : n % 60 ? Math.floor(n / 60) + ':' + p2(n % 60) + ' שע׳' : n === 60 ? 'שעה' : n === 120 ? 'שעתיים' : n / 60 + ' שעות'; }
  function agoText(ms) { var s = Math.max(0, Math.round((Date.now() - ms) / 1000)); return s < 45 ? 'עכשיו' : s < 3600 ? 'לפני ' + durText(Math.round(s / 60)) : 'ב-' + hm(ms); }

  /* what kind of session (by its title, as the course plan writes them), and its chapter of the course */
  var KIND = { lecture: ['הרצאה', 'pri'], self: ['עבודה עצמית', 'teal'], exam: ['מבחן', 'coral'], practice: ['התנסות', 'vio'], debrief: ['תחקור', 'pink'],
    trip: ['סיור ופעילות חוץ', 'ok'], internal: ['מפגש פנימי', 'mut'], ceremony: ['מסדר', 'sun'], breaks: ['הפסקה', 'mut'] };
  var KRULES = [
    ['breaks', /^\s*(הפסקה|הפסקת|ארוחת|ארוחה|צהריים|זמן פנוי|פנוי\s*$)/], ['self', /ע"ע|ע״ע|עבודה עצמית|למידה עצמית|תרגול עצמי/], ['exam', /מבחן|בוחן|בחינה/],
    ['practice', /התנסות|סדנ|תרגיל/], ['debrief', /תחקור|משוב/], ['ceremony', /מסדר|טקס/], ['trip', /סיור|פעילות חוץ|פעילות חיצונית|יציאה/], ['internal', /מפגש פנימי|פנימי|מסווג/]
  ];
  var TOPICS = [
    [/קפלר|מאפייני מסלול|אלמנטים מסלוליים|האלמנטים המסלוליים/, 2], [/עקבת קרקע|עקבה|חליפות|כיסוי/, 3], [/סוגי מסלולים|מסלול גאו|מולניה/, 4],
    [/הפרעות מסלול|תמרונ|מסלול קפוא|סינכרוני לשמש/, 5], [/מערכות זמנים|מערכות צירים|זוויות שמש|הכוונת|גישה וזווית/, 6], [/מכניקה|כבידה|כוחות/, 1],
    [/סביבת (ה)?חלל|גרר|פעילות (ה)?שמש|קרינה/, 7], [/עיבוד תמונה|דחיסה|הדמא/, 12], [/אופטיקה|חישה מרחוק|מצלמ|אלקטרו.?אופט/, 8], [/מכ"ם|מכ״ם|מכ"מ|SAR|סאר/i, 10],
    [/GNSS|GPS|ניווט לווייני|איכון|אלינט/i, 11], [/תחנת (ה)?קרקע|תחנות קרקע|עקיבת אנטנות|עקיבה של אנטנות/, 13], [/שידור וקליטה|אנטנה|RF|דופלר|אותות/i, 9]
  ];
  function kindOf(t) { for (var i = 0; i < KRULES.length; i++) if (KRULES[i][1].test(t)) return KRULES[i][0]; return 'lecture'; }
  function chOf(e) {
    var m = /פרק\s*(\d{1,2})(?!\d)/.exec(e.title) || /פרק\s*(\d{1,2})(?!\d)/.exec(e.desc), n = m ? +m[1] : 0, i;
    /* an event written from the course plan says its category (and its chapter, when it has one): no guessing by the title */
    if (!n && !/^קטגוריה:/m.test(e.desc) && (e.kind === 'lecture' || e.kind === 'self')) for (i = 0; i < TOPICS.length; i++) if (TOPICS[i][0].test(e.title)) { n = TOPICS[i][1]; break; }
    for (i = 0; n && i < C.chapters.length; i++) if (C.chapters[i].num === n) return C.chapters[i];
    return null;
  }
  function prep(b) {
    return (b.events || []).map(function (x) {
      var e = { key: String(x.key || ''), title: String(x.title || ''), loc: String(x.location || ''), desc: String(x.desc || ''), allDay: !!x.allDay, staff: !!x.staff,
        cr: x.created ? Date.parse(x.created) : 0, up: x.updated ? Date.parse(x.updated) : 0 };
      if (e.allDay) { e.dS = x.start; e.dE = x.end; e.s = wall(x.start); e.e = wall(x.end); } else { e.s = Date.parse(x.start); e.e = Date.parse(x.end); }
      e.kind = kindOf(e.title); e.ch = chOf(e);
      return e;
    }).filter(function (e) { return e.s === e.s && e.e === e.e; }).sort(function (a, b) { return a.s - b.s || b.e - a.e; });
  }
  function kindName(e) { return e.staff && e.kind === 'lecture' ? 'מפגש סגל' : KIND[e.kind][0]; }   /* a staff meeting is not a lecture */
  function hideStaff() { return !!ls(SCK.staff); }
  function shown(e) { return !(e.staff && hideStaff()); }
  function byKey(k) { for (var i = 0; i < SC.ev.length; i++) if (SC.ev[i].key === k) return SC.ev[i]; return null; }
  function ofDay(k) { var a = wall(k), z = wall(kAdd(k, 1)); return SC.ev.filter(function (e) { return e.s < z && e.e > a && shown(e); }); }

  /* the staff layer stays on the device only for the visit; another account on this device starts clean */
  function forCache(b) {
    if (!b.staffLayer) return b;
    var c = {};
    Object.keys(b).forEach(function (k) { if (k !== 'staffLayer' && k !== '_st') c[k] = b[k]; });
    c.events = (b.events || []).filter(function (e) { return !e.staff; });
    return c;
  }
  function owned(who) {
    if (ls(SCK.owner) === who) return;
    lsSet(SCK.last, null); lsSet(SCK.seen + 'calendar', null); lsSet(SCK.seen + 'calendar:staff', null);
    lsSet(SCK.owner, who);
  }

  /* what changed since this browser last looked: kept until "ראיתי" */
  function seenKey() {
    var b = SC.b;
    if (!b) return '';
    if (b.source === 'sample') return SCK.seen + 'sample:' + ((b.course && b.course.start) || '');
    return SCK.seen + 'calendar' + (b.staffLayer ? ':staff' : '');
  }
  function snapshot(now) {
    var o = {};
    SC.ev.forEach(function (e) { if (e.e > now) o[e.key] = { t: e.title, s: e.s, e: e.e, l: e.loc, a: e.allDay ? 1 : 0 }; });
    return { at: now, events: o };
  }
  function diff() {
    var now = Date.now(), key = seenKey(), seen = ls(key), cur = {}, list = [];
    SC.seenKey = key;
    if (!seen || !seen.events) { lsSet(key, snapshot(now)); SC.diff = null; return; }
    SC.ev.forEach(function (e) {
      cur[e.key] = 1;
      if (e.e <= now) return;
      var o = seen.events[e.key];
      if (!o) list.push({ type: 'new', ev: e });
      else if (o.s !== e.s || o.e !== e.e) list.push({ type: 'moved', ev: e, from: o });
      else if (o.t !== e.title || (o.l || '') !== e.loc) list.push({ type: 'edited', ev: e, from: o });
    });
    Object.keys(seen.events).forEach(function (k) { var o = seen.events[k]; if (!cur[k] && o.e > now) list.push({ type: 'cancelled', key: k, from: o }); });
    list.sort(function (a, b) { return (a.ev ? a.ev.s : a.from.s) - (b.ev ? b.ev.s : b.from.s); });
    SC.diff = list.length ? list : null;
  }
  function changeOf(key) { for (var i = 0; SC.diff && i < SC.diff.length; i++) if (SC.diff[i].ev && SC.diff[i].ev.key === key) return SC.diff[i]; return null; }
  var CHW = { moved: ['הוזז', 'sun'], cancelled: ['בוטל', 'coral'], 'new': ['חדש', 'ok'], edited: ['עודכן', 'pri'] };

  /* ---- asking the calendar ---- */
  function schedLoad(poll) {
    var A = window.CampusAuth;
    if (SC.busy) return;
    SC.busy = true;
    Promise.resolve(A && A.session && !SC.sample ? A.session() : null).then(function (ss) {
      SC.email = String((ss && ss.user && ss.user.email) || '').toLowerCase();
      var hd = {};
      if (ss && ss.access_token) hd.Authorization = 'Bearer ' + ss.access_token;
      return fetch('../api/apollo-schedule' + (SC.sample ? '?sample=1' : ''), { headers: hd, cache: 'no-store' }).then(function (r) {
        return r.json().catch(function () { return { ok: false, error: 'bad_answer' }; }).then(function (b) { b._st = r.status; return b; });
      });
    }).then(function (b) { got(b, poll); }, function () { lost('offline'); }).then(function () {
      SC.busy = false;
      if (location.hash === '#/sys/schedule') paintSchedule();
    });
  }
  function got(b, poll) {
    var need = b.need || (b.needCode ? 'code' : '');
    if ((b._st === 401 || b._st === 403) && need) {
      SC.need = need; SC.why = b.reason || ''; SC.b = null; SC.ev = []; SC.off = false; SC.err = '';
      lsSet(SCK.last, null);                      /* a device that may not see the schedule keeps no copy of it */
      return;
    }
    if (!b.ok) return lost(b.error || 'error');
    SC.need = ''; SC.off = false; SC.err = '';
    SC.news = poll && SC.ver && b.version !== SC.ver ? 'הלוח עודכן עכשיו ביומן הקורס.' : '';
    SC.ver = b.version || ''; SC.b = b; SC.at = Date.now(); SC.ev = prep(b);
    if (b.source === 'calendar') owned(SC.email);
    lsSet(SCK.last, { at: SC.at, body: forCache(b) });
    diff();
  }
  function lost(code) {
    var c = ls(SCK.last);
    SC.err = code;
    if (SETUP[code]) { SC.off = false; SC.b = null; SC.ev = []; return; }
    if (!SC.b && c && c.body && c.body.events) { SC.b = c.body; SC.at = c.at; SC.ev = prep(c.body); SC.ver = c.body.version || ''; diff(); }
    SC.off = true;
  }
  function ack() { lsSet(SC.seenKey, snapshot(Date.now())); SC.diff = null; }

  /* ---- drawing ---- */
  function course5() {
    var c = SC.b && SC.b.course;
    return c && c.start ? { start: kSun(c.start), weeks: c.weeks || 4 } : null;
  }
  function weekNo(k) { var c = course5(); if (!c) return 0; var n = Math.floor(kGap(c.start, k) / 7) + 1; return n >= 1 && n <= c.weeks ? n : 0; }
  function trackOf(today) {
    var c = course5();
    if (!c) return '';
    var total = c.weeks * 5, done = 0, nowI = -1, w, d, k, html = '', label;
    for (w = 0; w < c.weeks; w++) {
      var ws = kAdd(c.start, w * 7);
      html += '<button type="button" class="tr-w' + (ws === SC.wk ? ' on' : '') + '" data-sc="week" data-v="' + ws + '" aria-label="' + esc('שבוע ' + (w + 1) + ', ' + kShort(ws) + ' עד ' + kShort(kAdd(ws, 4))) + '"' + (ws === SC.wk ? ' aria-current="true"' : '') + '><span class="tr-d">';
      for (d = 0; d < 5; d++) {
        k = kAdd(ws, d);
        if (k < today) done = w * 5 + d + 1;
        if (k === today) nowI = w * 5 + d;
        html += '<i class="' + (k < today ? 'p' : k === today ? 'n' : '') + '"></i>';
      }
      html += '</span><small>שבוע ' + (w + 1) + '</small></button>';
    }
    if (nowI >= 0) label = 'שבוע ' + (Math.floor(nowI / 5) + 1) + ' מתוך ' + c.weeks + ', יום ' + (nowI + 1) + ' מתוך ' + total;
    else if (today < c.start) label = 'הקורס מתחיל ב' + kLong(SC.b.course.start);
    else if (done >= total) label = 'הקורס הסתיים';
    else label = 'שבוע ' + (Math.floor(done / 5) + 1) + ' מתוך ' + c.weeks + ', סוף שבוע';
    return '<section class="sc-track" aria-label="השבועות של הקורס"><p>' + esc(label) + '</p><div class="tr">' + html + '</div></section>';
  }
  function tone(e) { return 't-' + KIND[e.kind][1]; }
  var STAFF_TAG = '<span class="st-tag">סגל</span>';
  function links(e) {
    var a = [];
    if (e.ch) a.push('<a class="lnk" href="' + chHref(state(), e.ch) + '">' + ic(e.ch.id) + esc('פרק ' + e.ch.num + ' במסלול: ' + e.ch.short) + '</a>');
    if (e.kind === 'self') a.push('<a class="lnk" href="' + SYS.practice + '">' + ic('flame') + 'לתרגול היומי</a>');
    return a.length ? '<p class="lnks">' + a.join('') + '</p>' : '';
  }
  function nowNext() {
    var now = Date.now(), timed = SC.ev.filter(function (e) { return !e.allDay && shown(e); });
    var session = function (e) { return e.kind !== 'breaks'; };
    var cur = timed.filter(function (e) { return e.s <= now && e.e > now; });
    /* what the class is doing comes before a staff meeting at the same hour */
    var nowE = cur.filter(function (e) { return session(e) && !e.staff; })[0] || cur.filter(session)[0] || cur[0] || null;
    var after = nowE ? Math.max(now, nowE.e - 1) : now;
    var nx = timed.filter(function (e) { return session(e) && e.s > after && (!nowE || e.key !== nowE.key); })[0] || null;
    var allNow = SC.ev.filter(function (e) { return e.allDay && shown(e) && e.s <= now && e.e > now; })[0];
    var out = '';
    if (nowE) {
      var pct = Math.min(100, Math.max(0, (now - nowE.s) / (nowE.e - nowE.s) * 100)), left = Math.max(0, Math.round((nowE.e - now) / 60000));
      out += '<article class="nn now ' + tone(nowE) + '"><p class="nn-k"><span class="kd"></span>' + (nowE.kind === 'breaks' ? 'עכשיו' : nowE.staff ? 'עכשיו' : 'עכשיו בכיתה') + (nowE.staff ? STAFF_TAG : '') + '</p>' +
        '<h2>' + esc(nowE.title) + '</h2><p class="nn-t"><span class="num">' + hm(nowE.s) + '–' + hm(nowE.e) + '</span>' + (nowE.loc ? ' · ' + esc(nowE.loc) : '') + '</p>' +
        '<div class="nn-bar" role="progressbar" aria-label="כמה עבר מהמפגש" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(pct) + '"><i style="width:' + pct.toFixed(1) + '%"></i></div>' +
        '<p class="nn-left">נשארו ' + durText(left) + '</p>' + links(nowE) + '</article>';
    } else if (allNow) {
      out += '<article class="nn now ' + tone(allNow) + '"><p class="nn-k"><span class="kd"></span>היום</p><h2>' + esc(allNow.title) + '</h2>' + (allNow.desc ? '<p class="nn-t">' + esc(allNow.desc) + '</p>' : '') + '</article>';
    }
    if (nx) {
      var dm = Math.max(0, Math.round((nx.s - now) / 60000)), same = dayOf(nx.s) === dayOf(now), pre = 'בעוד', big, post = '';
      if (same && dm < 1) { pre = ''; big = 'עכשיו'; }
      else if (same && dm < 100) { big = String(dm); post = dm === 1 ? 'דקה' : 'דקות'; }
      else if (same) { big = Math.floor(dm / 60) + ':' + p2(dm % 60); post = 'שעות'; }
      else { pre = dayOf(nx.s) === kAdd(dayOf(now), 1) ? 'מחר ב-' : 'ביום ' + DAYN[kWd(dayOf(nx.s))] + ' ב-'; big = hm(nx.s); }
      out += '<article class="nn ' + tone(nx) + '"><p class="nn-k"><span class="kd"></span>' + (nowE ? 'אחר כך' : 'הבא בתור') + (nx.staff ? STAFF_TAG : '') + '</p>' +
        '<p class="nn-c">' + (pre ? '<span>' + esc(pre) + '</span>' : '') + '<b class="num">' + esc(big) + '</b>' + (post ? '<span>' + post + '</span>' : '') + '</p>' +
        '<h3>' + esc(nx.title) + '</h3><p class="nn-t"><span class="num">' + hm(nx.s) + '–' + hm(nx.e) + '</span>' + (nx.loc ? ' · ' + esc(nx.loc) : '') + '</p>' + links(nx) + '</article>';
    }
    if (!out) out = '<article class="nn"><p class="nn-k">הבא בתור</p><h3>אין מפגשים קרובים בלוח</h3><p class="nn-t">כשיתווספו מפגשים ליומן הקורס, הם יופיעו כאן.</p></article>';
    return '<section class="sc-nn" aria-label="עכשיו והבא">' + out + '</section>';
  }
  function whenText(s, e) { return kLong(dayOf(s)).replace('יום ', '') + ', ' + hm(s) + '–' + hm(e); }
  function changes() {
    if (!SC.diff) return '';
    var n = SC.diff.length;
    return '<section class="card sc-ch" aria-label="שינויים בלוח"><div class="card-h"><h2>' + (n === 1 ? 'שינוי אחד בלוח' : n + ' שינויים בלוח') + ' מאז הביקור הקודם</h2>' +
      '<button type="button" class="btn ghost sm" data-sc="ack">ראיתי</button></div><ul>' + SC.diff.map(function (c) {
        var t, d;
        if (c.type === 'cancelled') { t = c.from.t; d = '<s>' + esc(whenText(c.from.s, c.from.e)) + '</s>'; }
        else if (c.type === 'moved') { t = c.ev.title; d = '<s>' + esc(whenText(c.from.s, c.from.e)) + '</s> ' + esc(whenText(c.ev.s, c.ev.e)); }
        else if (c.type === 'edited') { t = c.ev.title; d = esc(whenText(c.ev.s, c.ev.e)) + (c.from.t !== c.ev.title ? esc(' · היה: ' + c.from.t) : '') + ((c.from.l || '') !== c.ev.loc ? esc(' · מקום: ' + (c.ev.loc || 'לא צוין')) : ''); }
        else { t = c.ev.title; d = esc(c.ev.allDay ? kLong(c.ev.dS) : whenText(c.ev.s, c.ev.e)); }
        var inner = '<span class="chip ' + CHW[c.type][1] + '">' + CHW[c.type][0] + '</span><span class="grow"><b>' + esc(t) + (c.ev && c.ev.staff ? STAFF_TAG : '') + '</b><small>' + d + '</small></span>';
        return '<li>' + (c.ev ? '<button type="button" class="ch-i" data-sc="ev" data-v="' + esc(c.ev.key) + '">' + inner + ic('chev') + '</button>' : '<div class="ch-i">' + inner + '</div>') + '</li>';
      }).join('') + '</ul></section>';
  }
  function more(e) {
    var ch = changeOf(e.key), note = '', when;
    if (e.allDay) { var lastD = kAdd(e.dE, -1); when = lastD === e.dS ? kLong(e.dS) + ', כל היום' : kLong(e.dS) + ' עד ' + kLong(lastD); }
    else when = kLong(dayOf(e.s)) + ', ' + hm(e.s) + '–' + hm(e.e) + ' (' + durText(Math.round((e.e - e.s) / 60000)) + ')';
    if (ch && ch.type === 'moved') note = 'הוזז ביומן. היה: ' + whenText(ch.from.s, ch.from.e) + '.';
    else if (ch && ch.type === 'new') note = 'נוסף ליומן מאז הביקור הקודם.';
    else if (ch && ch.type === 'edited') note = 'עודכן ביומן' + (ch.from.t !== e.title ? '. השם הקודם: ' + ch.from.t : '') + ((ch.from.l || '') !== e.loc ? '. המקום הקודם: ' + (ch.from.l || 'לא צוין') : '') + '.';
    else if (e.up && e.cr && e.up - e.cr > 60000 && Date.now() - e.up < 2 * DAY) note = 'עודכן ביומן ' + agoText(e.up) + '.';
    /* the line that names the chapter is the link below, not shown twice */
    var desc = e.ch ? e.desc.replace(/^בחומרי הקורס: פרק \d+[ \t]*$/m, '').replace(/\n{2,}/g, '\n').trim() : e.desc.trim();
    return '<div class="ag-more" id="m-' + esc(e.key) + '"><p class="num">' + esc(when) + '</p>' + (e.loc ? '<p>' + esc(e.loc) + '</p>' : '') +
      (note ? '<p class="ag-note">' + esc(note) + '</p>' : '') + (desc ? '<p class="ag-desc">' + esc(desc) + '</p>' : '') + links(e) + '</div>';
  }
  /* ---- the board: a calendar like Google Calendar ----
     A time grid: an hour axis, one column per day (the week) or one wide column (the day, and always on a phone), the
     sessions as coloured blocks by kind and placed by their hours, sessions at the same time side by side, breaks as
     hatched bands, whole days in a row of their own above, and the now line across today. A session opens its card
     beside it (a sheet from the bottom on a phone), with its hours, room, notes and its chapter of the course. */
  function breakWord(t) { return /צהריים|ארוח/.test(t) ? 'צהריים' : /פנוי/.test(t) ? 'זמן פנוי' : 'הפסקה'; }
  function weekDays() {
    var out = [], i, k;
    for (i = 0; i < 7; i++) { k = kAdd(SC.wk, i); if (i < 5 || ofDay(k).length) out.push(k); }
    return out;
  }
  function lanes(list) {
    var out = [], cluster = [], end = 0;
    function flush() {
      var cols = [];
      cluster.forEach(function (e) { var c = 0; while (cols[c] && cols[c] > e.s) c++; cols[c] = e.e; e.lane = c; });
      cluster.forEach(function (e) { e.lanes = cols.length; out.push(e); });
      cluster = [];
    }
    list.slice().sort(function (a, b) { return a.s - b.s || b.e - a.e; }).forEach(function (x) {
      if (cluster.length && x.s >= end) { flush(); end = 0; }
      cluster.push(x); end = Math.max(end, x.e);
    });
    if (cluster.length) flush();
    return out;
  }
  function rangeText(a, z) {
    var A = kp(a), Z = kp(z);
    return A.m === Z.m ? A.d + '–' + Z.d + ' ' + MONTHS[A.m - 1] : A.d + ' ' + MONTHS[A.m - 1] + ' – ' + Z.d + ' ' + MONTHS[Z.m - 1];
  }
  function evLabel(e) {
    var ch = changeOf(e.key);
    return e.title + ', ' + (e.allDay ? 'כל היום' : DAYN[kWd(dayOf(e.s))] + ' ' + hm(e.s) + ' עד ' + hm(e.e)) + (e.loc ? ', ' + e.loc : '') + (e.staff ? ', סגל בלבד' : '') + (ch ? ', ' + CHW[ch.type][0] : '');
  }
  function evCard(e, top, side) {
    var k = kindName(e), sub = (e.title === k ? '' : k) + (e.ch ? (e.title === k ? '' : ' · ') + 'פרק ' + e.ch.num : '');
    return '<div class="sc-pop ' + tone(e) + (side ? ' ' + side : '') + '" role="dialog" aria-label="' + esc(e.title) + '" style="--top:' + Math.round(top) + 'px">' +
      '<div class="sc-pop-h"><span class="kd" aria-hidden="true"></span><small>' + esc(sub || k) + (e.staff ? STAFF_TAG : '') + '</small>' +
      '<button type="button" class="iconbtn sm" data-sc="close" aria-label="סגירה">' + ic('x') + '</button></div>' +
      '<h3>' + esc(e.title) + '</h3>' + more(e) + '</div>';
  }
  function cal(days, today, wide) {
    var now = Date.now(), n = days.length, timed = [], allDay = [], lo = 8 * 60, hi = 17 * 60, openE = SC.open && byKey(SC.open);
    days.forEach(function (k) {
      var a = wall(k);
      ofDay(k).forEach(function (e) {
        if (e.allDay) { if (allDay.indexOf(e) < 0) allDay.push(e); return; }
        timed.push({ k: k, e: e });
        lo = Math.min(lo, Math.max(0, (e.s - a) / 60000));
        hi = Math.max(hi, Math.min(1440, (e.e - a) / 60000));
      });
    });
    lo = Math.floor(lo / 60) * 60; hi = Math.ceil(hi / 60) * 60;
    var ppm = wide ? (NARROW.matches ? 1.3 : 1.25) : 1.1, H = Math.round((hi - lo) * ppm), hr = 60 * ppm;
    var adN = 0, popK = '';
    if (openE && shown(openE)) days.forEach(function (k) { if (!popK && (openE.allDay ? openE.dS <= k && openE.dE > k : dayOf(openE.s) === k)) popK = k; });
    days.forEach(function (k) { adN = Math.max(adN, allDay.filter(function (e) { return e.dS <= k && e.dE > k; }).length); });
    var ax = '<div class="sc-ax" aria-hidden="true"><div class="sc-ax-h"></div>' + (adN ? '<div class="sc-ax-ad">כל היום</div>' : '') + '<div class="sc-ax-t">', m, nm = -1;
    for (m = lo; m < hi; m += 60) ax += '<span style="top:' + Math.round((m - lo) * ppm) + 'px">' + p2(m / 60) + ':00</span>';
    if (days.indexOf(today) >= 0) { nm = (now - wall(today)) / 60000; if (nm >= lo && nm <= hi) ax += '<span class="now" style="top:' + Math.round((nm - lo) * ppm) + 'px">' + hm(now) + '</span>'; else nm = -1; }
    ax += '</div></div>';
    var cols = days.map(function (k, ci) {
      var a = wall(k), wd = DAYN[kWd(k)], p = kp(k), html = '', pop = '';
      var head = wide ? '<h3><span class="sc-dn">' + esc(kLong(k)) + '</span>' + (k === today ? '<span class="chip pri">היום</span>' : '') + '</h3>'
        : '<h3 aria-label="' + esc(kLong(k) + (k === today ? ', היום' : '')) + '"><small>' + wd + '</small><b class="num">' + p.d + '</b></h3>';
      var ads = allDay.filter(function (e) { return e.dS <= k && e.dE > k; });
      var adh = adN ? '<div class="sc-ad">' + ads.map(function (e) {
        var ch = changeOf(e.key);
        return '<button type="button" class="ad ag-ev ' + tone(e) + (e.staff ? ' st' : '') + (ch ? ' chg' : '') + (SC.open === e.key ? ' open' : '') + '" data-sc="ev" data-v="' + esc(e.key) + '" aria-expanded="' + (SC.open === e.key) + '" aria-label="' + esc(evLabel(e)) + '">' +
          (e.staff ? STAFF_TAG : '') + esc(e.title) + '</button>';
      }).join('') + '</div>' : '';
      timed.filter(function (x) { return x.k === k && x.e.kind === 'breaks'; }).forEach(function (x) {
        var t = Math.max(0, (x.e.s - a) / 60000 - lo) * ppm, h = Math.max(4, (x.e.e - x.e.s) / 60000 * ppm), d = Math.round((x.e.e - x.e.s) / 60000);
        html += '<div class="sc-brk' + (x.e.e <= now ? ' past' : '') + '" style="top:' + Math.round(t) + 'px;height:' + Math.round(h) + 'px" title="' + esc(x.e.title + ' ' + hm(x.e.s) + '–' + hm(x.e.e)) + '">' +
          (h >= 22 ? '<span>' + esc(breakWord(x.e.title) + (h >= 40 || wide ? ' · ' + durText(d) : '')) + '</span>' : '') + '</div>';
      });
      var ghosts = (SC.diff || []).filter(function (c) { return c.type === 'cancelled' && !c.from.a && dayOf(c.from.s) === k; })
        .map(function (c) { return { ghost: true, key: c.key, s: c.from.s, e: c.from.e, title: c.from.t }; });
      var items = lanes(timed.filter(function (x) { return x.k === k && x.e.kind !== 'breaks'; }).map(function (x) { return x.e; }).concat(ghosts));
      items.forEach(function (e) {
        var top = Math.max(0, (e.s - a) / 60000 - lo) * ppm, h = Math.max(20, (Math.min(e.e, a + DAY) - Math.max(e.s, a)) / 60000 * ppm - 2);
        var w = 100 / e.lanes, size = h < 34 ? ' xs' : h < 56 ? ' sm' : '';
        var pos = 'top:' + Math.round(top) + 'px;height:' + Math.round(h) + 'px;inset-inline-start:calc(' + (e.lane * w).toFixed(3) + '% + 2px);width:calc(' + w.toFixed(3) + '% - 4px)';
        if (e.ghost) {
          html += '<div class="ev ag-ev ghost' + size + '" style="' + pos + '"><span class="ev-t"><s>' + esc(e.title) + '</s></span><span class="ev-m num">' + hm(e.s) + '–' + hm(e.e) + '</span><span class="ev-x">בוטל</span></div>';
          return;
        }
        var ch = changeOf(e.key), live = e.s <= now && e.e > now, open = SC.open === e.key;
        var cls = 'ev ag-ev ' + tone(e) + size + (e.e <= now ? ' past' : '') + (live ? ' live' : '') + (ch ? ' chg' : '') + (e.staff ? ' st' : '') + (open ? ' open' : '') + (e.kind === 'internal' ? ' int' : '');
        html += '<button type="button" class="' + cls + '" data-sc="ev" data-v="' + esc(e.key) + '" aria-expanded="' + open + '" aria-controls="m-' + esc(e.key) + '" aria-label="' + esc(evLabel(e)) + '" style="' + pos + '">' +
          '<span class="ev-t">' + (e.staff ? STAFF_TAG : '') + esc(e.title) + '</span>' +
          '<span class="ev-m"><span class="num">' + hm(e.s) + '–' + hm(e.e) + '</span>' + (e.loc && (wide || h >= 76) ? '<span class="ev-l">' + esc(e.loc) + '</span>' : '') + (e.ch ? '<em>פרק ' + e.ch.num + '</em>' : '') + '</span>' +
          (ch ? '<span class="ev-x">' + CHW[ch.type][0] + '</span>' : '') + '</button>';
      });
      if (k === today && nm >= 0) html += '<i class="sc-nowl" style="top:' + Math.round((nm - lo) * ppm) + 'px" aria-label="' + esc('עכשיו, ' + hm(now)) + '" role="img"></i>';
      if (k === popK) {
        var et = openE.allDay ? 0 : Math.max(0, (openE.s - a) / 60000 - lo) * ppm;
        pop = evCard(openE, Math.max(0, Math.min(et, H - 250)), wide ? 'in' : ci >= n - 2 && n > 2 ? 'before' : 'after');
      }
      return '<div class="sc-col' + (k === today ? ' today' : '') + (k < today ? ' gone' : '') + '">' + head + adh + '<div class="sc-tm">' + html + pop + '</div></div>';
    }).join('');
    return '<div class="sc-cal ' + (wide ? 'sc-dv' : 'sc-wk') + '" style="--n:' + n + ';--h:' + H + 'px;--hr:' + hr.toFixed(2) + 'px;--adn:' + adN + '">' + ax + cols + '</div>';
  }
  function bounds() {
    var t = dayOf(Date.now()), a = SC.ev.length ? dayOf(SC.ev[0].s) : t, z = SC.ev.length ? dayOf(SC.ev[SC.ev.length - 1].s) : t, c = course5();
    if (c) { a = a < c.start ? a : c.start; z = z > kAdd(c.start, c.weeks * 7 - 1) ? z : kAdd(c.start, c.weeks * 7 - 1); }
    return { a: kSun(a < t ? a : t), z: kSun(z > t ? z : t) };
  }
  function anchor() {
    if (SC.wk) return;
    var t = dayOf(Date.now()), f = SC.ev.length ? dayOf(SC.ev[0].s) : t, l = SC.ev.length ? dayOf(SC.ev[SC.ev.length - 1].s) : t;
    var k = t < f ? f : t > l ? l : t;
    SC.wk = kSun(k); SC.day = k;
  }
  function viewNow() { return NARROW.matches ? 'day' : (ls(SCK.view) === 'day' ? 'day' : 'week'); }
  function board(today) {
    var days = weekDays(), v = viewNow(), wn = weekNo(SC.wk), b = bounds(), staff = SC.ev.some(function (e) { return e.staff; });
    if (days.indexOf(SC.day) < 0) SC.day = days.indexOf(today) >= 0 ? today : days[0];
    var kinds = {}, onWeek = kSun(today) === SC.wk && (v === 'week' || SC.day === today);
    SC.ev.forEach(function (e) { if (shown(e)) kinds[e.kind] = 1; });
    return '<section class="card sc-board" aria-label="הלוח של השבוע"><div class="sc-bh">' +
      '<button type="button" class="btn ghost sm sc-today" data-sc="today"' + (onWeek ? ' aria-disabled="true"' : '') + '>היום</button>' +
      '<span class="sc-arr"><button type="button" class="iconbtn" data-sc="wk" data-v="-1" aria-label="השבוע הקודם"' + (SC.wk <= b.a ? ' disabled' : '') + '>' + ic('chev', 'flip') + '</button>' +
      '<button type="button" class="iconbtn" data-sc="wk" data-v="1" aria-label="השבוע הבא"' + (SC.wk >= b.z ? ' disabled' : '') + '>' + ic('chev') + '</button></span>' +
      '<h2 class="grow">' + (wn ? 'שבוע ' + wn + ' ' : 'שבוע ') + '<small>' + esc(rangeText(SC.wk, kAdd(SC.wk, days.length - 1))) + '</small></h2>' +
      '<div class="seg only-d" role="group" aria-label="תצוגת הלוח"><button type="button" data-sc="view" data-v="day" aria-pressed="' + (v === 'day') + '">יום</button><button type="button" data-sc="view" data-v="week" aria-pressed="' + (v === 'week') + '">שבוע</button></div></div>' +
      (v === 'day' ? '<div class="sc-days" role="group" aria-label="הימים בשבוע">' + days.map(function (k) {
        var n = ofDay(k).filter(function (e) { return e.kind !== 'breaks'; }).length;
        return '<button type="button" data-sc="day" data-v="' + k + '" aria-pressed="' + (k === SC.day) + '" class="' + (k === today ? 'today' : '') + '" aria-label="' + esc(kLong(k) + (k === today ? ', היום' : '') + ', ' + (n ? n + ' מפגשים' : 'אין מפגשים')) + '">' +
          '<small>' + DAYL[kWd(k)] + '</small><b class="num">' + kp(k).d + '</b><i class="' + (n ? 'has' : '') + '"></i></button>';
      }).join('') + '</div>' + cal([SC.day], today, true) : cal(days, today, false)) +
      '<div class="sc-legend">' + Object.keys(KIND).filter(function (k) { return kinds[k]; }).map(function (k) { return '<span class="t-' + KIND[k][1] + (k === 'breaks' ? ' brk' : k === 'internal' ? ' int' : '') + '"><span class="kd"></span>' + KIND[k][0] + '</span>'; }).join('') +
      (staff ? '<button type="button" class="sc-stf" data-sc="staff" aria-pressed="' + !hideStaff() + '" title="כיבוי מציג את הלוח כפי שחניכים רואים אותו">' + STAFF_TAG + 'מפגשי סגל</button>' : '') + '</div></section>';
  }
  function scheduleFoot() {
    var b = SC.b, t = [];
    if (b.source === 'sample') t.push('זה לוח לדוגמה באותו קצב של תכנון הקורס, עם נושאי הספר בלבד.' + (b.connected ? '' : ' כשיומן הקורס יחובר, הלוח האמיתי יופיע כאן ויתעדכן מעצמו.'));
    else {
      t.push('הלוח נקרא מיומן הקורס בכל דקה שהמסך פתוח. שינוי ביומן מופיע כאן תוך דקה, ומסומן עד שלוחצים "ראיתי".');
      if (b.staffLayer === 'on') t.push('מפגשים עם התווית "סגל" מגיעים מיומן הסגל. רק סגל הקורס רואה אותם.');
      else if (b.staffLayer === 'error') t.push('יומן הסגל לא נקרא כרגע, ולכן מוצג כאן רק לוח החניכים.');
      else if (b.staffLayer === 'unset') t.push('יומן הסגל עוד לא חובר, ולכן מוצג כאן רק לוח החניכים.');
    }
    return '<p class="sc-foot">' + esc(t.join(' ')) + (SC.sample && b.connected ? ' <button type="button" class="link" data-sc="real">חזרה ללוח האמיתי</button>' : '') + '</p>';
  }
  function schedGate() {
    var w = SC.why, t, act = '';
    if (SC.need !== 'google') { t = 'הלוח פתוח לחניכי הקורס ולסגל.'; }
    else if (w === 'not_registered') { t = 'החשבון הזה עוד לא נכנס לקמפוס. נכנסים מדף החשבון, ומשם שולחים בקשת הצטרפות לקורס.'; act = '<a class="btn pri" href="../account/index.html#join">להיכנס לקמפוס</a>'; }
    else if (w === 'not_member' || w === 'not_invited') { t = 'החשבון הזה רשום בקמפוס, אבל עוד לא שייך לקורס הפרונטלי, ולכן הלוח האמיתי סגור בפניו. שולחים בקשת הצטרפות מהחשבון, וסגל הקורס מאשר אותה.'; act = '<a class="btn pri" href="../account/index.html#join">לבקשת הצטרפות</a>'; }
    else if (w === 'blocked') t = 'הגישה של החשבון הזה לקורס נחסמה. לשאלות פונים לצוות הקורס.';
    else { t = (w === 'expired' ? 'פג תוקף הכניסה. ' : '') + 'הלוח פתוח לחניכי הקורס ולסגל, אחרי כניסה עם חשבון Google.'; act = '<a class="btn pri" href="../account/index.html">לכניסה</a>'; }
    return '<div class="empty"><span class="done-ic sun">' + ic('calendar') + '</span><h2>לוח הזמנים של הקורס</h2><p>' + esc(t) + '</p><div class="row">' + act +
      '<button type="button" class="btn ghost" data-sc="sample">בינתיים, לוח לדוגמה</button></div></div>';
  }
  function scheduleBody() {
    var b = SC.b, today = dayOf(Date.now());
    if (!b) {
      if (SC.need) return schedGate();
      if (SETUP[SC.err]) return '<div class="empty"><span class="done-ic sun">' + ic('calendar') + '</span><h2>החיבור ליומן הקורס עוד בהגדרה</h2><p>לכן הלוח האמיתי לא מוצג כרגע. בינתיים אפשר לראות לוח לדוגמה באותו קצב של הקורס.</p><button type="button" class="btn pri" data-sc="sample">ללוח לדוגמה</button></div>';
      if (SC.off) return '<div class="empty"><span class="done-ic sun">' + ic('calendar') + '</span><h2>אין חיבור ליומן הקורס</h2><p>הלוח מתעדכן מיומן הקורס, ולכן צריך חיבור לאינטרנט. כשהחיבור יחזור, הלוח יופיע כאן מעצמו.</p><button type="button" class="btn ghost" data-sc="retry">לנסות שוב</button></div>';
      return '<div class="card sc-wait"><p class="mut">טוען את הלוח…</p></div>';
    }
    anchor();
    return (b.source === 'sample' ? '<p class="sc-note">' + ic('bulb') + '<span>לוח לדוגמה, לא היומן של הקורס.</span></p>' : '') +
      trackOf(today) + nowNext() + changes() + board(today) + scheduleFoot();
  }
  function schedStatus() {
    var b = SC.b, cls = '', t;
    if (!b) t = SC.need ? 'הלוח סגור לחשבון הזה' : SETUP[SC.err] ? 'הלוח האמיתי עוד בהגדרה' : SC.off ? 'אין חיבור ליומן' : 'טוען את הלוח…';
    else if (SC.off) { cls = 'off'; t = 'אין חיבור כרגע. מוצג עותק שמור מ-' + hm(SC.at); }
    else if (b.source === 'sample') { cls = 'sample'; t = b.connected ? 'לוח לדוגמה' : 'לוח לדוגמה. יומן הקורס עוד לא חובר'; }
    else { cls = 'live'; t = 'מחובר ליומן הקורס, עודכן ' + agoText(SC.at); }
    return '<span class="sc-dot ' + cls + '" aria-hidden="true"></span>' + esc(t);
  }
  function attrSel(n, v) { return '[' + n + '="' + String(v).replace(/["\\]/g, '\\$&') + '"]'; }
  function paintSchedule() {
    var st = document.getElementById('scSt'), box = document.getElementById('scBody'), nw = document.getElementById('scNews');
    if (!st || !box) return;
    var a = document.activeElement, keep = a && box.contains(a) && a.getAttribute('data-sc') ? attrSel('data-sc', a.getAttribute('data-sc')) + (a.hasAttribute('data-v') ? attrSel('data-v', a.getAttribute('data-v')) : '') : '';
    st.innerHTML = schedStatus();
    box.innerHTML = scheduleBody();
    if (nw && SC.news) { nw.textContent = SC.news; SC.news = ''; }
    var f = keep && box.querySelector(keep);
    if (SC.jump) {
      var j = box.querySelector('.sc-board [data-sc="ev"]' + attrSel('data-v', SC.jump));
      SC.jump = '';
      if (j) { j.focus({ preventScroll: true }); j.scrollIntoView({ block: 'center' }); return; }
    }
    if (f) f.focus({ preventScroll: true });
  }
  function schedTick() {
    if (location.hash !== '#/sys/schedule') { clearInterval(SC.timer); SC.timer = 0; return; }
    if (document.visibilityState === 'visible') schedLoad(true); else paintSchedule();
  }
  function scheduleScreen() {
    var s = state(), pr = practice(s);
    APP.innerHTML = sbar(SYS_LINKS.schedule, s) + '<main class="wrap" id="main"><div class="hello"><h1>לוח הזמנים</h1><p class="sc-st" id="scSt"></p><p class="sr" id="scNews" aria-live="polite"></p></div>' +
      '<div class="sc" id="scBody"></div></main>' + tabbar(SYS_LINKS.schedule, pr);
    APP.onclick = function (ev) {
      var t = ev.target.closest && ev.target.closest('[data-sc]');
      /* a press outside the card of a session puts the card away (as in a calendar) */
      if (!t && SC.open && !(ev.target.closest && ev.target.closest('.sc-pop'))) { SC.open = ''; paintSchedule(); return; }
      if (!t || t.disabled) return;
      var a = t.getAttribute('data-sc'), v = t.getAttribute('data-v'), today = dayOf(Date.now()), e;
      if (a !== 'ev' && a !== 'close') SC.open = '';
      if (a === 'wk' || a === 'week') {
        SC.wk = a === 'wk' ? kAdd(SC.wk, 7 * +v) : v;
        SC.day = kSun(today) === SC.wk ? today : SC.wk;
      } else if (a === 'today') { SC.wk = kSun(today); SC.day = today; }
      else if (a === 'close') { SC.jump = SC.open; SC.open = ''; }
      else if (a === 'day') SC.day = v;
      else if (a === 'view') lsSet(SCK.view, v);
      else if (a === 'ev' && (e = byKey(v))) {
        var inBoard = !!t.closest('.sc-board');
        SC.open = inBoard && SC.open === v ? '' : v;
        if (!inBoard) { SC.wk = kSun(dayOf(e.s)); SC.day = dayOf(e.s); SC.jump = v; }
      } else if (a === 'ack') ack();
      else if (a === 'staff') lsSet(SCK.staff, hideStaff() ? null : true);
      else if (a === 'sample' || a === 'real') { SC.sample = a === 'sample'; SC.b = null; SC.ev = []; SC.diff = null; SC.wk = ''; SC.need = ''; SC.err = ''; SC.ver = ''; schedLoad(); }
      else if (a === 'retry') schedLoad();
      paintSchedule();
    };
    APP.onkeydown = function (ev) {
      if (ev.key !== 'Escape' || !SC.open) return;
      SC.jump = SC.open; SC.open = ''; paintSchedule();
    };
    paintSchedule();
    schedLoad();
    clearInterval(SC.timer);
    SC.timer = setInterval(schedTick, 60000);
  }

  /* ---------- attendance (#/sys/checkin) ----------
     Ported from the attendance page (campus/checkin.js). "אני כאן" asks the device for its location ONCE, sends it to
     campus.check_in(), and the database answers whether it is inside the base area. Only that answer is kept: the location
     is not stored anywhere, and this screen never learns where the base is. Without consent to the location check, or
     outside the check-in window, the course staff marks by hand. [Apollo adaptation] */
  var CI = { at: null, t: 0, err: '', msg: '', busy: '', ask: false, how: false };   /* how: the details are open (kept when the screen is drawn again) */
  var SAID = {
    outside: 'המיקום שהתקבל מחוץ לאזור הבסיס, ולכן הנוכחות לא סומנה. אם המכשיר בבסיס: יוצאים לשטח פתוח, מוודאים שה-GPS פועל ומנסים שוב, או מבקשים מסגל הקורס לסמן ידנית.',
    low_accuracy: 'המכשיר לא הצליח לקבוע מיקום מדויק מספיק. מפעילים מיקום מדויק (GPS), יוצאים לשטח פתוח ומנסים שוב.',
    too_many: 'היו יותר מדי ניסיונות היום. סגל הקורס יכול לסמן את הנוכחות ידנית.',
    denied: 'הדפדפן לא קיבל הרשאה למיקום. מאשרים "מיקום" לאתר הזה בהגדרות הדפדפן, ואז מנסים שוב.',
    timeout: 'המכשיר לא הצליח לקבוע מיקום בזמן. בודקים שהמיקום (GPS) פועל ומנסים שוב.',
    unavailable: 'המכשיר לא הצליח לקבוע מיקום. בודקים שהמיקום (GPS) פועל ומנסים שוב.',
    unsupported: 'הדפדפן הזה לא תומך בבדיקת מיקום. סגל הקורס יכול לסמן את הנוכחות ידנית.'
  };
  var ATTW = { present: ['נוכחות', 'ok'], late: ['איחור', 'sun'], absent: ['חיסור', 'coral'], excused: ['היעדרות מוצדקת', 'pri'] };
  function locate() {
    return new Promise(function (res, rej) {
      if (!navigator.geolocation) return rej({ geo: 'unsupported' });
      navigator.geolocation.getCurrentPosition(function (p) { res(p.coords); },
        function (e) { rej({ geo: e.code === 1 ? 'denied' : e.code === 3 ? 'timeout' : 'unavailable' }); },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
    });
  }
  function ciLoad() {
    var A = window.CampusAuth;
    CI.t = Date.now();
    if (!A || !A.rpc) { CI.err = 'אין חיבור לחשבון כרגע. כדאי לרענן את המסך.'; paintCheckin(); return Promise.resolve(); }
    return A.rpc('my_attendance').then(function (x) { CI.at = x || { enrolled: false }; CI.err = ''; TODAY.att = CI.at; },
      function (e) { CI.err = (e && e.text) || 'הנוכחות לא נטענה. כדאי לנסות שוב בעוד רגע.'; }).then(paintCheckin);
  }
  function ciCard(icn, tone, title, text, act) {
    return '<section class="card ci-now"><span class="ci-ic ' + tone + '">' + ic(icn) + '</span><h2>' + esc(title) + '</h2>' + (text ? '<p>' + esc(text) + '</p>' : '') + (act || '') + '</section>';
  }
  function ciToday(at) {
    var w = at.window || {}, m = at.mark, busy = CI.busy, say, act = '';
    if (m) {
      var by = m.source === 'self' ? 'סומן ב-' + hm(Date.parse(m.at)) + ', באזור הבסיס.' : 'סומן על ידי סגל הקורס ב-' + hm(Date.parse(m.at)) + '.';
      if (m.status === 'present') return ciCard('check', 'ok', 'הנוכחות של היום סומנה', by);
      if (m.status === 'late') return ciCard('check', 'sun', 'הנוכחות של היום סומנה, באיחור', by);
      if (m.status === 'excused') return ciCard('check', 'pri', 'היעדרות מוצדקת', by);
      return ciCard('x', 'coral', 'נרשם חיסור', by + ' אם זו טעות, פונים לסגל הקורס.');
    }
    if (at.state === 'off') return ciCard('pin', 'mut', 'אין סימון נוכחות', 'סגל הקורס עוד לא הפעיל סימון נוכחות במחזור הזה.');
    if (at.state === 'not_course_day') return ciCard('calendar', 'mut', 'אין קורס היום', 'היום אין סימון נוכחות.');
    if (at.state === 'before') return ciCard('pin', 'pri', 'הסימון נפתח ב-' + w.from, 'מסמנים "אני כאן" כשמגיעים לבסיס. הסימון נסגר ב-' + (w.late_until || w.until) + '.');
    if (at.state === 'closed') return ciCard('pin', 'sun', 'חלון הסימון נסגר', 'הסימון העצמי היה פתוח עד ' + (w.late_until || w.until) + '. מי שבבסיס ולא סימן מבקש מסגל הקורס לסמן ידנית.');
    if (!at.area_set) return ciCard('pin', 'mut', 'הסימון עוד לא מוכן', 'סגל הקורס עוד לא הגדיר את אזור הבסיס. בינתיים הסגל מסמן את הנוכחות ידנית.');
    if (!at.consent) {
      return ciCard('pin', 'pri', 'רגע לפני הסימון הראשון', 'כדי לסמן נוכחות לבד, המערכת בודקת פעם אחת, ברגע הלחיצה, אם המכשיר באזור הבסיס. נשמרת רק התשובה, כן או לא. בלי ההסכמה, סגל הקורס מסמן ידנית.',
        '<button type="button" class="btn pri wide" data-ci="consent"' + (busy ? ' disabled' : '') + '>' + (busy === 'consent' ? 'שומר…' : 'מסכימים לבדיקת מיקום') + '</button>');
    }
    say = at.state === 'late' ? 'שעת ההתייצבות (' + w.until + ') עברה, ולכן הסימון יירשם כאיחור. אפשר לסמן עד ' + w.late_until + '.'
      : 'אפשר לסמן עד ' + w.until + (w.late_until ? ', ועם איחור עד ' + w.late_until : '') + '.';
    act = '<button type="button" class="btn ok wide ci-here" data-ci="here"' + (busy ? ' disabled' : '') + '>' + ic('pin') + (busy === 'here' ? 'בודק מיקום…' : 'אני כאן') + '</button>' +
      (at.tries_today ? '<p class="ci-tries num">ניסיונות היום: ' + at.tries_today + ' מתוך 12</p>' : '');
    return ciCard('pin', at.state === 'late' ? 'sun' : 'teal', at.state === 'late' ? 'מסמנים נוכחות, באיחור' : 'מסמנים נוכחות', say, act);
  }
  function ciHist(at) {
    var days = at.days || [];
    return '<section class="card ci-hist"><div class="card-h"><h2>הנוכחות שלי</h2><small>30 הימים האחרונים</small></div>' +
      (days.length ? '<ul class="hd">' + days.map(function (d) {
        var x = ATTW[d.status] || [d.status, 'mut'];
        return '<li class="' + x[1] + '"><b class="num">' + DAYL[kWd(d.day)] + ' ' + kShort(d.day) + '</b><span>' + esc(x[0]) + '</span></li>';
      }).join('') + '</ul>' : '<p class="mut">עוד אין ימים מסומנים.</p>') + '</section>';
  }
  function ciHow(at) {
    var off = '';
    if (at.consent) {
      off = CI.ask ? '<div class="ci-ask" role="group" aria-label="לבטל את ההסכמה?"><p>בלי ההסכמה אי אפשר לסמן נוכחות לבד, וסגל הקורס מסמן ידנית. אפשר להסכים שוב בכל רגע.</p>' +
          '<div class="row"><button type="button" class="btn ghost sm" data-ci="revoke-yes"' + (CI.busy ? ' disabled' : '') + '>לבטל את ההסכמה</button><button type="button" class="btn pri sm" data-ci="revoke-no">להשאיר</button></div></div>'
        : '<button type="button" class="link" data-ci="revoke">לבטל את ההסכמה לבדיקת מיקום</button>';
    }
    return '<details class="card ci-how"' + (CI.ask || CI.how ? ' open' : '') + '><summary>מה בדיוק נבדק ונשמר</summary><ul>' +
      '<li>המיקום נבדק פעם אחת, ברגע הלחיצה על "אני כאן". אין מעקב רציף, גם לא כשהמסך פתוח.</li>' +
      '<li>נשמר רק אם הסימון היה באזור הבסיס, ומתי. המיקום עצמו לא נשמר ולא מוצג לאף אחד.</li>' +
      '<li>ניסיון לסמן מחוץ לאזור הבסיס נרשם כניסיון, עם השעה ובלי המיקום, והסגל רואה שהיה כזה.</li>' +
      '<li>המפקדים והסגל הבכיר יכולים לסמן ולתקן נוכחות ידנית.</li></ul>' + off + '</details>';
  }
  function paintCheckin() {
    var box = document.getElementById('ciBody'), dl = document.getElementById('ciDay'), at = CI.at, h = hint() || {};
    if (!box) return;
    if (CI.err && !at) { box.innerHTML = ciCard('pin', 'coral', 'הנוכחות לא נטענה', CI.err, '<button type="button" class="btn pri" data-ci="retry">לנסות שוב</button>'); return; }
    if (!at) { box.innerHTML = '<section class="card ci-now"><p class="mut">בודקים את הנוכחות של היום…</p></section>'; return; }
    if (dl) dl.textContent = (at.today ? kLong(at.today) : '') + (at.cohort ? ', ' + at.cohort : '');
    if (!at.enrolled) {
      box.innerHTML = h.s || h.a
        ? ciCard('users', 'pri', 'הנוכחות כאן היא של חניכי הקורס', 'את הנוכחות של החניכים רואים ומסמנים במערכת המפקדים.', '<a class="btn pri" href="' + SYS_LINKS.staff + '/attendance">לנוכחות במערכת המפקדים</a>')
        : ciCard('users', 'pri', 'הנוכחות פתוחה לחניכי הקורס', 'החשבון הזה עוד לא שייך לקורס הפרונטלי. שולחים בקשת הצטרפות מהחשבון, וסגל הקורס מאשר אותה.', '<a class="btn pri" href="../account/index.html#join">לבקשת הצטרפות</a>');
      return;
    }
    box.innerHTML = ciToday(at) + (CI.msg && !at.mark ? '<div class="ci-msg" role="alert">' + ic('bulb') + '<span>' + esc(CI.msg) + '</span></div>' : '') + ciHist(at) + ciHow(at);
  }
  function checkIn() {
    var A = window.CampusAuth;
    CI.msg = ''; CI.busy = 'here'; paintCheckin();
    locate().then(function (c) { return A.rpc('check_in', { p_lat: c.latitude, p_lng: c.longitude, p_accuracy: c.accuracy }); }).then(function (r) {
      if (!r || r.result !== 'marked') CI.msg = SAID[r && r.result] || 'הנוכחות לא סומנה. כדאי לנסות שוב.';
      return ciLoad();
    }, function (e) { CI.msg = e && e.geo ? SAID[e.geo] : (e && e.text) || 'משהו לא עבד. כדאי לנסות שוב בעוד רגע.'; }).then(function () {
      CI.busy = ''; paintCheckin();
      var f = document.querySelector('#ciBody .ci-msg, #ciBody .ci-now h2');
      if (f) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
    });
  }
  function setConsent(on) {
    var A = window.CampusAuth;
    CI.busy = on ? 'consent' : 'revoke'; paintCheckin();
    A.rpc('set_location_consent', { p_enrollment: CI.at.enrollment_id, p_on: on }).then(function () { CI.at.consent = on; CI.ask = false; if (!on) CI.msg = ''; },
      function (e) { CI.msg = (e && e.text) || 'השינוי לא נשמר. כדאי לנסות שוב.'; }).then(function () {
      CI.busy = ''; paintCheckin();
      var f = document.querySelector(on ? '#ciBody [data-ci="here"]' : '#ciBody [data-ci="revoke"]') || document.querySelector('#ciBody .ci-now h2');
      if (f) { if (!/^(BUTTON|A)$/.test(f.tagName)) f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
    });
  }
  function checkinScreen() {
    var s = state(), pr = practice(s);
    APP.innerHTML = sbar(SYS_LINKS.checkin, s) + '<main class="wrap narrow" id="main"><div class="hello"><h1>נוכחות</h1><p id="ciDay"></p></div><div class="ci" id="ciBody"></div></main>' + tabbar(SYS_LINKS.checkin, pr);
    APP.onclick = function (ev) {
      var t = ev.target.closest && ev.target.closest('[data-ci]');
      if (!t || t.disabled) return;
      var a = t.getAttribute('data-ci');
      if (a === 'retry') { CI.err = ''; CI.at = null; paintCheckin(); ciLoad(); }
      else if (a === 'here') checkIn();
      else if (a === 'consent') setConsent(true);
      else if (a === 'revoke-yes') setConsent(false);
      else if (a === 'revoke' || a === 'revoke-no') {
        CI.ask = a === 'revoke'; paintCheckin();
        var f = document.querySelector(CI.ask ? '#ciBody [data-ci="revoke-no"]' : '#ciBody [data-ci="revoke"]'); if (f) f.focus();
      }
    };
    CI.msg = ''; CI.ask = false; CI.how = false;
    paintCheckin();
    if (!CI.at || Date.now() - CI.t > 20000) ciLoad();
  }
  document.addEventListener('toggle', function (e) { if (e.target.classList && e.target.classList.contains('ci-how')) CI.how = e.target.open; }, true);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible') return;
    if (location.hash === '#/sys/checkin' && CI.at && !CI.busy) ciLoad();
    else if (location.hash === '#/sys/schedule') schedLoad(true);
  });

  /* ---------- the daily practice of the in-person system (#/sys/practice) ----------
     Ported from the practice page (campus/practice.js) and its engine (campus/review.js), the method the user approved
     on 2026-12-08: an idea (atom) opens the day its topic's quiz is passed and returns after 3, 7, 14 and 30 days, then 90
     and 180; the question deepens at each station (1 recall then choose, 2 application, 3 explanation in words, 4 transfer).
     One mixed session a day of about 12 questions (up to 20 when much waits), at most 2 explanations. After a right answer:
     knew / hesitated / guessed; a guess never promotes, a miss brings the idea back tomorrow, two misses drop it a station,
     and a missed question returns once at the end. A day counts in the streak after the whole session; Friday and
     Saturday never break it; freezes as on the old page. Extra practice of one chapter never moves the schedule.
     The record is the old page's (campus:course:apollo:srs, :sessNow, :streak, :act, :time), so a session started on one
     design is resumed on the other, and the commanders see the same. The questions are the chapter pages' review items
     (data/apollo-review*.json, tools/build_maslul.py), read per chapter, only for the ideas that are open. [Apollo adaptation] */
  var RV = { I: null, idx: null, ch: {}, items: [], BY_ATOM: {}, BY_ID: {} };
  var STATIONS = [3, 7, 14, 30, 90, 180], RV_TARGET = 12, RV_CAP = 20, RV_OPEN = 2;
  var RKIND = { 1: 'נזכרים ובוחרים', 2: 'יישום', 3: 'הסבר במילים', 4: 'חיבור בין רעיונות' };
  var RDAYS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
  function getJson(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function rvIndex() {
    if (!RV.idx) { RV.idx = getJson('data/apollo-review.json').then(function (d) { RV.I = d; return d; }); RV.idx.catch(function () { RV.idx = null; }); }
    return RV.idx;
  }
  function rvChapter(ci) {                         /* the items of one chapter; the index of all items is rebuilt in chapter order */
    var c = RV.I.chapters[ci];
    if (!RV.ch[c.id]) {
      RV.ch[c.id] = getJson('data/apollo-review/' + c.id + '.json').then(function (d) {
        d.items.forEach(function (it) { it.c = ci; });
        RV.items[ci] = d.items; RV.BY_ATOM = {}; RV.BY_ID = {};
        RV.items.forEach(function (list) { (list || []).forEach(function (it) { RV.BY_ID[it.id] = it; it.a.forEach(function (a) { (RV.BY_ATOM[a] = RV.BY_ATOM[a] || []).push(it); }); }); });
      });
      RV.ch[c.id].catch(function () { delete RV.ch[c.id]; });
    }
    return RV.ch[c.id];
  }
  function rvWd(d) { return ((d + 4) % 7 + 7) % 7; }          /* 0 = Sunday; day 0 (1 Jan 1970) was a Thursday */
  function srs() { var s = ls(SK + 'srs'); if (!s || s.v !== 1) s = { v: 1, atoms: {}, days: {}, log: [] }; s.atoms = s.atoms || {}; s.days = s.days || {}; s.log = s.log || []; return s; }
  function srsSave(s) { put(SK + 'srs', s); }
  /* topics whose quiz was passed open their ideas; the day is recorded the first time it is seen */
  function rvSync(s) {
    var t = sysDay(), I = RV.I, done = {}, changed = false;
    Object.keys(I.atoms).forEach(function (a) {
      if (s.atoms[a]) return;
      var A = I.atoms[a], cid = I.chapters[A[0]].id, dn = done[cid] || (done[cid] = ls('campus:' + cid + ':done') || {});
      if (!dn[A[1]]) return;
      s.atoms[a] = { lvl: 0, learned: t, due: t + STATIONS[0], last: t, fails: 0, seen: 0 }; changed = true;
    });
    if (changed) srsSave(s);
    return s;
  }
  /* everything a screen of the practice needs: the index, the record, and the items of every open idea (and of a saved session) */
  function rvReady(extraCi) {
    return rvIndex().then(function () {
      var s = rvSync(srs()), need = {}, sv = ls(SK + 'sessNow');
      Object.keys(s.atoms).forEach(function (a) { var A = RV.I.atoms[a]; if (A) A[2].forEach(function (ci) { need[ci] = 1; }); });
      if (sv && sv.day === sysDay()) (sv.q || []).concat(sv.again || []).forEach(function (x) {
        var cid = String(x.id || '').split('/')[0]; RV.I.chapters.forEach(function (c, ci) { if (c.id === cid) need[ci] = 1; });
      });
      if (extraCi != null) need[extraCi] = 1;
      return Promise.all(Object.keys(need).map(function (ci) { return rvChapter(+ci); })).then(function () { return s; });
    });
  }
  function rvStreak(s) {
    var t = sysDay(), keys = Object.keys(s.days).map(Number).sort(function (a, b) { return a - b; });
    var out = { n: 0, best: 0, freezes: 1, today: !!s.days[t], t: t, frozen: {} };
    if (!keys.length) return out;
    var run = 0, earned = 0;
    for (var d = keys[0]; d < t; d++) {
      if (s.days[d]) { run++; earned++; if (earned % 7 === 0) out.freezes = Math.min(2, out.freezes + 1); }
      else if (!rest(d)) { if (out.freezes > 0) { out.freezes--; out.frozen[d] = 1; } else run = 0; }
      out.best = Math.max(out.best, run);
    }
    if (s.days[t]) run++;
    out.n = run; out.best = Math.max(out.best, run);
    return out;
  }
  function recall(st, t) { var half = [4, 8, 16, 32, 90, 200, 400][Math.min(st.lvl, 6)]; return Math.pow(0.5, Math.max(0, t - st.last) / half); }
  function rvInfo(ci, s) {                         /* one chapter: its ideas, how many are open, due, the next day, memory strength, stations */
    var t = sysDay(), ids = Object.keys(RV.I.atoms).filter(function (a) { return RV.I.atoms[a][0] === ci; }), on = ids.filter(function (a) { return s.atoms[a]; });
    if (!on.length) return { total: ids.length, open: 0 };
    var lv = on.map(function (a) { return s.atoms[a].lvl; }), minL = Math.min.apply(null, lv);
    return { total: ids.length, open: on.length, minLvl: on.length === ids.length ? minL : 0, due: on.filter(function (a) { return s.atoms[a].due <= t; }).length,
      next: Math.min.apply(null, on.map(function (a) { return s.atoms[a].due; })), strength: on.reduce(function (x, a) { return x + recall(s.atoms[a], t); }, 0) / on.length,
      perStation: [1, 2, 3, 4].map(function (n) { return on.filter(function (a) { return s.atoms[a].lvl >= n; }).length; }) };
  }
  function mix(a) { return shuffled(a.length).map(function (i) { return a[i]; }); }
  function rvPick(a, want, used, openLeft) {
    var list = (RV.BY_ATOM[a] || []).filter(function (it) { return !used[it.id] && (it.k !== 'o' || openLeft > 0); });
    if (!list.length) return null;
    var exact = list.filter(function (it) { return it.s === want; });
    if (exact.length) return mix(exact)[0];
    list.sort(function (x, y) { return Math.abs(x.s - want) - Math.abs(y.s - want) || (y.s <= want) - (x.s <= want); });
    return list[0];
  }
  function rvOrder(entries) {                      /* two easy items first, explanations spread out, a two-idea item last */
    entries = mix(entries).sort(function (x, y) { return x.it.s - y.it.s; });
    var head = entries.slice(0, 2), tail = mix(entries.slice(2));
    for (var k = 0; k < tail.length; k++) if (tail[k].it.a.length > 1) { tail.push(tail.splice(k, 1)[0]); break; }
    return head.concat(tail);
  }
  function rvDes(list) { return (list || []).map(function (x) { return RV.BY_ID[x.id] ? { it: RV.BY_ID[x.id], atom: x.a, kind: x.k } : null; }).filter(Boolean); }
  function rvSaved() {
    var v = ls(SK + 'sessNow');
    if (!v || v.day !== sysDay()) return null;
    var q = rvDes(v.q), again = rvDes(v.again);
    if (!q.length && !again.length) return null;
    return { day: v.day, entries: q, due: v.due || 0, fill: v.fill || 0, resume: { again: again, total: v.total, idx: v.idx, res: v.res, up: v.up } };
  }
  function rvBuild(s) {
    var sv = rvSaved(); if (sv) return sv;
    var t = sysDay(), learned = Object.keys(s.atoms).filter(function (a) { return RV.I.atoms[a]; });
    if (!learned.length) return null;
    var due = learned.filter(function (a) { return s.atoms[a].due <= t; }).sort(function (x, y) { return s.atoms[x].due - s.atoms[y].due; });
    var take = due.length <= RV_CAP ? due : due.slice(0, RV_TARGET + 4), used = {}, open = RV_OPEN, entries = [];
    take.forEach(function (a) {
      var it = rvPick(a, Math.min(4, s.atoms[a].lvl + 1), used, open); if (!it) return;
      used[it.id] = 1; if (it.k === 'o') open--;
      entries.push({ it: it, atom: a, kind: 'due' });
    });
    if (entries.length < RV_TARGET) {               /* fill with the weakest learned ideas: practice that never promotes */
      var rest2 = learned.filter(function (a) { return due.indexOf(a) < 0; }).sort(function (x, y) { return recall(s.atoms[x], t) - recall(s.atoms[y], t); });
      for (var i = 0; i < rest2.length && entries.length < RV_TARGET; i++) {
        var it2 = rvPick(rest2[i], Math.max(1, s.atoms[rest2[i]].lvl), used, open); if (!it2) continue;
        used[it2.id] = 1; if (it2.k === 'o') open--;
        entries.push({ it: it2, atom: rest2[i], kind: 'fill' });
      }
    }
    return { day: t, entries: rvOrder(entries), due: due.length, fill: entries.filter(function (e) { return e.kind === 'fill'; }).length };
  }
  function rvExtra(s, ci, n) {                     /* extra practice of one chapter: its weakest ideas first, about 10 questions */
    var t = sysDay(), want = n || 10, used = {}, open = 1, entries = [];
    var ids = Object.keys(s.atoms).filter(function (a) { return RV.I.atoms[a] && RV.I.atoms[a][0] === ci; }).sort(function (x, y) { return recall(s.atoms[x], t) - recall(s.atoms[y], t); });
    if (!ids.length) return null;
    for (var round = 0; round < 3 && entries.length < want; round++) {
      ids.forEach(function (a) {
        if (entries.length >= want) return;
        var it = rvPick(a, Math.max(1, Math.min(4, s.atoms[a].lvl + round)), used, open); if (!it) return;
        used[it.id] = 1; if (it.k === 'o') open--;
        entries.push({ it: it, atom: a, kind: 'fill' });
      });
    }
    return entries.length ? { day: t, entries: rvOrder(entries), due: 0, fill: entries.length, extra: ci } : null;
  }
  function rvSched(st, t, hesitated) {             /* st.lvl is the station just passed (1..6) */
    if (st.lvl >= STATIONS.length) { st.due = t + 180; return; }
    var gap = STATIONS[st.lvl] - STATIONS[st.lvl - 1];
    st.due = hesitated ? t + Math.ceil(gap / 2) : Math.max(st.learned + STATIONS[st.lvl], t + Math.ceil(gap * 0.6));
  }
  function rvApply(s, e, out, t) {
    (e.it.a.length > 1 && e.kind === 'due' ? e.it.a : [e.atom]).forEach(function (a) {
      var st = s.atoms[a]; if (!st) return;
      st.seen++; st.last = t;
      if (out === 'knew' || out === 'hes') {
        st.fails = 0;
        if (e.kind === 'due' && st.due <= t) { st.lvl++; rvSched(st, t, out === 'hes'); }
      } else {
        st.fails++; if (st.fails >= 2) { st.lvl = Math.max(0, st.lvl - 1); st.fails = 0; }
        st.due = t + 1;
      }
    });
  }
  function rvAct(pts, xp) { var a = ls(SK + 'act') || { days: {}, xp: 0 }, d = sysDay(); a.days = a.days || {}; a.days[d] = (+a.days[d] || 0) + pts; a.xp = (+a.xp || 0) + (xp || 0); put(SK + 'act', a); }
  function rvTime(sec) {                           /* time in a session, counted as the chapter pages count it (bucket "review") */
    if (!(sec > 0)) return;
    var tm = ls(SK + 'time') || {}, d = sysDay(); tm.days = tm.days || {}; tm.by = tm.by || {};
    tm.days[d] = (+tm.days[d] || 0) + sec; tm.by.review = (+tm.by.review || 0) + sec; put(SK + 'time', tm);
  }
  function inDays(n) { return n <= 0 ? 'היום' : n === 1 ? 'מחר' : n === 2 ? 'בעוד יומיים' : 'בעוד ' + n + ' ימים'; }
  function agoDays(n) { return n <= 0 ? 'היום' : n === 1 ? 'אתמול' : n === 2 ? 'שלשום' : 'לפני ' + n + ' ימים'; }
  function nDays(n) { return n === 1 ? 'יום אחד' : n === 2 ? 'יומיים' : n + ' ימים'; }
  function rvMin(n) { return Math.max(3, Math.round(n * 0.45)); }
  function lessonOfTopic(ci, tk) {                 /* the lesson of a topic in the new screens: chapter apollo-NN, topic tK -> apNN/LK */
    var ch = chapter('ap' + RV.I.chapters[ci].id.slice(-2)), k = +String(tk || '').slice(1);
    return ch && ch.lessons[k - 1] ? '#/sys/lesson/' + ch.id + '/' + ch.lessons[k - 1].id : '#/sys/course';
  }

  /* ---- the screen: today's session, the streak, what waits, memory per chapter, recent sessions, a reminder, the method ---- */
  function rvShell(body) {
    var s = state(), pr = practice(s);
    APP.innerHTML = sbar(SYS.practice, s) + '<main class="wrap rv" id="main"><div class="hello"><h1>התרגול היומי</h1><p>כמה דקות ביום של שליפה מהזיכרון, כדי שמה שלמדת יישאר גם בעוד חודש.</p></div>' + body + '</main>' + tabbar(SYS.practice, pr);
  }
  function rvMission(s, st, sess, t) {
    var learned = Object.keys(s.atoms).length, n0;
    if (sess && sess.resume) {
      var left = sess.entries.length + sess.resume.again.length;
      return '<section class="rv-go" aria-label="המפגש של היום"><span class="rv-eb">מפגש באמצע</span><h2>נשארו <b class="num">' + left + '</b> ' + (left === 1 ? 'שאלה' : 'שאלות') + '</h2>' +
        '<p>' + (sess.resume.idx ? esc(sess.resume.idx + ' מתוך ' + sess.resume.total + ' כבר נענו, והתשובות נשמרו. ') : '') + 'רק מפגש שלם נספר ברצף.</p>' +
        '<a class="btn sun" href="#/sys/practice/go">' + ic('play') + 'להמשיך</a></section>';
    }
    if (!learned) {
      n0 = nowStep(state());
      return '<section class="rv-go start" aria-label="המפגש של היום"><span class="rv-eb">נקודת ההתחלה</span><h2>התרגול מתחיל אחרי השיעור הראשון</h2>' +
        '<p>בסוף כל שיעור יש בדיקה קצרה. מהיום שעוברים אותה, הרעיונות של השיעור נכנסים לכאן וחוזרים אחרי 3, 7, 14 ו-30 ימים. כל יום מחכה כאן מפגש אחד של כ-' + RV_TARGET + ' שאלות, כחמש דקות.</p>' +
        (n0.L ? '<a class="btn pri" href="' + lessonHref(n0.ch, n0.L) + '">' + (anyStarted(state()) ? 'ממשיכים בשיעור' : 'לשיעור הראשון') + '</a>' : '') + '</section>';
    }
    if (st.today) {
      var tomorrow = Object.keys(s.atoms).filter(function (a) { return s.atoms[a].due <= t + 1; }).length;
      return '<section class="rv-go done" aria-label="המפגש של היום"><span class="rv-eb ok">' + ic('check') + 'הושלם</span><h2>המפגש של היום מאחורייך</h2>' +
        '<p>' + esc('הרצף עומד על ' + nDays(st.n) + '. ' + (tomorrow ? 'מחר ' + (tomorrow === 1 ? 'מחכה רעיון אחד' : 'מחכים ' + tomorrow + ' רעיונות') + ' לחזרה.' : 'מחר המפגש יחזק את הרעיונות החלשים ביותר.') + ' אפשר גם לתרגל פרק מסוים, בזיכרון לפי פרק.') + '</p>' +
        '<a class="btn ghost" href="#/sys/practice/go">עוד סבב, בשביל הכיף</a></section>';
    }
    var n = sess ? sess.entries.length : 0, isRest = rest(t), dueN = sess ? sess.entries.filter(function (e) { return e.kind === 'due'; }).length : 0, fillN = n - dueN;
    var chips = (dueN ? '<span class="chip sun" title="רעיונות שהגיע זמן החזרה שלהם"><b class="num">' + dueN + '</b> חזרות בזמן</span>' : '') +
      (fillN ? '<span class="chip pri" title="רעיונות חלשים שמשלימים את המפגש. לא משנים את לוח החזרות."><b class="num">' + fillN + '</b> חיזוק</span>' : '') +
      (sess && sess.due > dueN ? '<span class="chip coral" title="יותר מדי חזרות ליום אחד: השאר עוברות למחר"><b class="num">' + (sess.due - dueN) + '</b> יחכו למחר</span>' : '');
    return '<section class="rv-go' + (isRest ? ' rest' : '') + '" aria-label="המפגש של היום"><span class="rv-eb">' + (isRest ? 'יום מנוחה' : 'המשימה של היום') + '</span>' +
      '<h2><b class="num">' + n + '</b> שאלות · כ-<b class="num">' + rvMin(n) + '</b> דקות</h2>' + (chips ? '<div class="rv-chips">' + chips + '</div>' : '') +
      '<p>' + (isRest ? 'שישי ושבת לא שוברים את הרצף. אפשר לתרגל בכל זאת, וזה ייספר.' : (dueN ? '' : 'אין היום רעיון שהגיע זמנו, אז המפגש מחזק את הרעיונות החלשים ביותר. ') + 'רק מפגש שלם נספר ברצף.') + '</p>' +
      '<a class="btn sun" href="#/sys/practice/go">' + ic('play') + (isRest ? 'לתרגל בכל זאת' : 'להתחיל') + '</a></section>';
  }
  function rvStats(s, st, infos) {
    var open = 0, w = 0;
    infos.forEach(function (i) { if (i.open) { open += i.open; w += i.strength * i.open; } });
    var ready = open ? Math.round(100 * w / open) : null;
    return '<section class="rv-stats" aria-label="במבט אחד">' +
      '<div class="rv-st fl"><b class="num">' + ic('flame') + st.n + '</b><span>' + (st.n === 1 ? 'יום ברצף' : 'ימים ברצף') + '</span><small>שיא ' + st.best + '</small></div>' +
      '<div class="rv-st" title="הערכה של כמה מהרעיונות שנכנסו לחזרות אפשר לשלוף היום מהזיכרון. יורדת עם הזמן ועולה אחרי כל חזרה."><b class="num">' + (ready == null ? '–' : ready + '%') + '</b><span>כשירות</span><small>זמין לשליפה היום</small></div>' +
      '<div class="rv-st"><b class="num">' + open + '<small> מתוך ' + Object.keys(RV.I.atoms).length + '</small></b><span>רעיונות בחזרות</span><small>נכנסים אחרי בדיקת שיעור</small></div></section>';
  }
  function rvWeeks(s, st, t) {
    var keys = Object.keys(s.days).map(Number), first = keys.length ? Math.min.apply(null, keys) : null, w0 = t - rvWd(t);
    function strip(start, label) {
      var out = '';
      for (var i = 0; i < 7; i++) {
        var d = start + i, k;
        if (s.days[d]) k = 'done'; else if (d > t) k = 'fut'; else if (d === t) k = 'today'; else if (first == null || d < first) k = 'pre';
        else if (st.frozen[d]) k = 'freeze'; else if (rest(d)) k = 'rest'; else k = 'miss';
        var name = { done: 'תרגול', freeze: 'הקפאה שמרה על הרצף', miss: 'פספוס', rest: 'מנוחה', today: 'היום', fut: '', pre: '' }[k];
        out += '<span class="rv-d ' + k + (d === t ? ' now' : '') + '" role="listitem" aria-label="' + esc('יום ' + RDAYS[i] + (name ? ': ' + name : '')) + '" title="' + esc(name) + '"><small>' + RDAYS[i] + '</small><i>' +
          (k === 'done' ? ic('check') : k === 'freeze' ? ic('snow') : k === 'miss' ? ic('x') : '') + '</i></span>';
      }
      return '<div class="rv-wrow"><span class="rv-wl">' + label + '</span><div class="rv-wk" role="list" aria-label="' + label + '">' + out + '</div></div>';
    }
    return '<section class="card"><div class="card-h"><h2>הרצף</h2><small>שישי ושבת לא שוברים רצף</small></div>' + strip(w0 - 7, 'שבוע שעבר') + strip(w0, 'השבוע') +
      '<div class="rv-legend"><span><i class="done"></i>תרגול</span><span><i class="freeze"></i>הקפאה</span><span><i class="rest"></i>מנוחה</span><span><i class="miss"></i>פספוס</span></div>' +
      '<div class="rv-frz"><span class="rv-frz-ic">' + [0, 1].map(function (i) { return '<i class="' + (i < st.freezes ? 'on' : '') + '">' + ic('snow') + '</i>'; }).join('') + '</span>' +
      '<p>' + (st.freezes ? 'יש לך ' + (st.freezes === 1 ? 'הקפאה אחת' : 'שתי הקפאות') + '. ' : 'אין כרגע הקפאות. ') + 'הקפאה נשרפת לבד ביום חול שמפספסים, והרצף נשמר. מקבלים אחת על כל 7 ימי תרגול, עד שתיים.</p></div></section>';
  }
  function rvForecast(s, t) {
    var days = [], mx = 1;
    for (var i = 0; i < 10; i++) {
      var d = t + i, n = Object.keys(s.atoms).filter(function (a) { return i === 0 ? s.atoms[a].due <= d : s.atoms[a].due === d; }).length;
      days.push([d, n]); mx = Math.max(mx, n);
    }
    return '<section class="card"><div class="card-h"><h2>מה מחכה ב-10 הימים הקרובים</h2></div><div class="rv-bars" role="img" aria-label="' + esc('מספר הרעיונות לחזרה בכל אחד מעשרת הימים הקרובים: ' + days.map(function (x) { return x[1]; }).join(', ')) + '">' +
      days.map(function (x, k) { return '<div class="rv-bar' + (k === 0 ? ' now' : '') + (rest(x[0]) ? ' we' : '') + '"><b class="num">' + (x[1] || '') + '</b><i style="height:' + Math.round(4 + 64 * x[1] / mx) + 'px"></i><span>' + (k === 0 ? 'היום' : RDAYS[rvWd(x[0])]) + '</span></div>'; }).join('') +
      '</div><p class="rv-dim">כמה רעיונות מגיעים לחזרה בכל יום. כשיש פחות מ-' + RV_TARGET + ', המפגש מתמלא ברעיונות החלשים ביותר. כשיש הרבה, חלק עובר למחר.</p></section>';
  }
  function rvBoard(s, infos, t) {
    var later = RV.I.chapters.filter(function (c, ci) { return !infos[ci].open; });
    var rows = RV.I.chapters.map(function (c, ci) {
      var i = infos[ci], on = i.open > 0, sub, ch = chapter('ap' + c.id.slice(-2));
      if (!on) return '';
      if (!on) sub = 'עוד לא בחזרות. נכנס אחרי הבדיקה של השיעור הראשון בפרק.';
      else if (i.due) sub = (i.due === 1 ? 'רעיון אחד מחכה' : i.due + ' רעיונות מחכים') + ' לחזרה היום';
      else sub = 'החזרה הבאה ' + inDays(i.next - t);
      if (on && i.open < i.total) sub += ' · ' + i.open + ' מתוך ' + i.total + ' רעיונות בחזרות';
      if (on && i.minLvl >= 4) sub += ' · שליטה';
      var pips = [0, 1, 2, 3].map(function (j) {
        var k = on ? i.perStation[j] : 0, full = on && i.open === i.total && k === i.total;
        return '<i class="' + (full ? 'full' : k ? 'half' : '') + '" title="' + esc('יום ' + STATIONS[j] + (on ? ': ' + k + ' מתוך ' + i.total + ' רעיונות עברו' : '')) + '"></i>';
      }).join('');
      return '<li class="rv-row' + (on ? ' on' : '') + (i.due ? ' due' : '') + '"><span class="rv-num num" aria-hidden="true">' + (ch ? ic(ch.id) : c.n) + '</span>' +
        '<span class="grow"><b>' + esc('פרק ' + c.n + ': ' + (ch ? ch.short : c.title)) + '</b><small>' + esc(sub) + '</small></span>' +
        '<span class="rv-pips" role="img" aria-label="' + esc(on ? 'תחנות שעברו: ' + i.perStation.map(function (k, j) { return 'יום ' + STATIONS[j] + ' ' + k + ' מתוך ' + i.total; }).join(', ') : 'עוד לא בחזרות') + '">' + pips + '</span>' +
        (on ? '<span class="rv-mem" title="חוזק הזיכרון: יורד עם הזמן ועולה אחרי חזרה"><i style="width:' + Math.round(i.strength * 100) + '%"></i></span>' +
          '<a class="btn ghost sm" href="#/sys/practice/ch/' + c.id + '" aria-label="' + esc('תרגול נוסף של פרק ' + c.n) + '">לתרגל</a>' : '<span class="rv-mem off"></span><span class="rv-ph"></span>') + '</li>';
    }).join('');
    return '<section class="card"><div class="card-h"><h2>הזיכרון לפי פרק</h2><small>תחנות: יום 3 · 7 · 14 · 30</small></div><ul class="rv-rows">' + rows + '</ul>' +
      (later.length ? '<p class="rv-later">' + ic('path') + '<span>' + esc((later.length === 1 ? 'פרק ' + later[0].n + ' ייכנס' : 'עוד ' + later.length + ' פרקים ייכנסו') + ' לכאן אחרי הבדיקה של השיעור הראשון ' + (later.length === 1 ? 'בו.' : 'בכל אחד מהם.')) + '</span></p>' : '') +
      '<p class="rv-dim">"לתרגל" פותח כעשר שאלות על הרעיונות החלשים של הפרק, למשל לפני מבחן. זה לא מזיז את לוח החזרות ולא נספר ברצף.</p></section>';
  }
  function rvRecent(s, t) {
    var log = (s.log || []).slice(0, 6);
    if (!log.length) return '<section class="card"><div class="card-h"><h2>המפגשים האחרונים</h2></div><p class="rv-dim">כאן יופיעו המפגשים: כמה שאלות, כמה נשלפו נכון בפעם הראשונה וכמה רעיונות עלו תחנה.</p></section>';
    return '<section class="card"><div class="card-h"><h2>המפגשים האחרונים</h2></div><ul class="rv-log">' + log.map(function (x) {
      var pct = x.n ? Math.round(100 * x.ok / x.n) : 0;
      return '<li><span class="rv-when">' + agoDays(t - x.d) + '</span><span class="grow"><b class="num">' + x.ok + '/' + x.n + '</b> נכון בפעם הראשונה' + (x.up ? ' · ' + (x.up === 1 ? 'רעיון אחד עלה תחנה' : x.up + ' עלו תחנה') : '') +
        (x.x ? ' <span class="chip pri">תרגול נוסף</span>' : '') + '</span><span class="rv-pct num" style="--p:' + pct + '%">' + pct + '%</span></li>';
    }).join('') + '</ul></section>';
  }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()); }
  function rvWhen(v) {
    var m = /^(\d{1,2}):(\d{2})/.exec(v || '20:00') || [0, 20, 0], h = +m[1], mi = +m[2], now = new Date(), d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, mi);
    if (d <= now) d.setDate(d.getDate() + 1);
    var e = new Date(d.getTime() + 10 * 60000);
    return { s: ymd(d) + 'T' + two(h) + two(mi) + '00', e: ymd(e) + 'T' + two(e.getHours()) + two(e.getMinutes()) + '00' };
  }
  function rvLink() { return location.href.split('#')[0] + '#/sys/practice/go'; }
  function rvGcal(v) {
    var w = rvWhen(v), tz = 'Asia/Jerusalem', body = 'כחמש דקות של שליפה מהזיכרון, כדי שהחומר יישאר. לפתוח את המפגש של היום:\n' + rvLink();
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) {}
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('תרגול יומי · אפולו') + '&details=' + encodeURIComponent(body) +
      '&dates=' + w.s + '/' + w.e + '&ctz=' + encodeURIComponent(tz) + '&recur=' + encodeURIComponent('RRULE:FREQ=DAILY;BYDAY=SU,MO,TU,WE,TH');
  }
  function rvIcs(v) {
    var w = rvWhen(v), stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''), title = 'תרגול יומי · אפולו', body = 'כחמש דקות של שליפה מהזיכרון, כדי שהחומר יישאר. לפתוח את המפגש של היום:\n' + rvLink();
    function e(x) { return x.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\;'); }
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Campus//Daily practice//HE', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:practice-apollo-' + stamp + '@campus', 'DTSTAMP:' + stamp,
      'DTSTART:' + w.s, 'DTEND:' + w.e, 'RRULE:FREQ=DAILY;BYDAY=SU,MO,TU,WE,TH', 'SUMMARY:' + e(title), 'DESCRIPTION:' + e(body), 'URL:' + rvLink(),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + e(title), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })); a.download = 'daily-practice.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function rvRemind() {
    var at = ls(SK + 'remindAt') || '20:00';
    return '<section class="card"><div class="card-h"><h2>תזכורת יומית</h2></div><p class="rv-p">הרגל נבנה מאותה שעה בכל יום. בוחרים שעה ומוסיפים ליומן אירוע חוזר של 10 דקות בימים א׳ עד ה׳, עם קישור ישר למפגש.</p>' +
      '<div class="rv-rem"><label>' + ic('bell') + '<span>שעה</span><input type="time" id="rvAt" value="' + esc(at) + '" dir="ltr"></label>' +
      '<a class="btn ghost sm" id="rvG" target="_blank" rel="noopener" href="' + esc(rvGcal(at)) + '">ליומן גוגל</a><button type="button" class="btn ghost sm" data-rv="ics">קובץ ליומן (אייפון, אאוטלוק)</button></div></section>';
  }
  function rvHow(open) {
    var lad = [['✓', 'בדיקת השיעור', 'השעון מתחיל'], ['3', 'יום 3', RKIND[1]], ['7', 'יום 7', RKIND[2]], ['14', 'יום 14', RKIND[3]], ['30', 'יום 30', RKIND[4]], ['90', '90 ו-180', 'תחזוקה']];
    return '<details class="card rv-how"' + (open ? ' open' : '') + '><summary>איך התרגול עובד</summary><ol class="rv-lad" aria-label="סולם החזרות">' + lad.map(function (x, i) { return '<li class="' + (i === 0 ? 'zero' : i === 5 ? 'keep' : '') + '"><i class="num">' + x[0] + '</i><b>' + x[1] + '</b><span>' + x[2] + '</span></li>'; }).join('') + '</ol><ul>' + [
      'כל רעיון חוזר אחרי 3, 7, 14 ו-30 ימים מהיום שעברת את הבדיקה של השיעור, ואחר כך ביום 90 וביום 180. בכל תחנה השאלה מעמיקה.',
      'קודם מנסים להיזכר בלי לראות אפשרויות. הניסיון להיזכר הוא מה שמחזק את הזיכרון, יותר מקריאה חוזרת.',
      'אחרי תשובה נכונה מסמנים: ידעתי, התלבטתי או ניחשתי. ניחוש לא מקדם, והתלבטות מקרבת את החזרה הבאה.',
      'רעיון שלא נשלף חוזר מחר. שני פספוסים ברצף מורידים אותו תחנה אחת.',
      'יום נספר ברצף אחרי מפגש שלם של כ-' + RV_TARGET + ' שאלות, כחמש דקות. מפגש שנקטע נשמר, ואפשר להמשיך אותו באותו יום.',
      SEEN_NOTE
    ].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' + whyHow() + '</details>';
  }
  function rvFail(retry) {
    return '<div class="empty"><h2>התרגול לא נטען</h2><p>השאלות לא הגיעו. כדאי לנסות שוב בעוד רגע.</p><a class="btn pri" href="' + retry + '">לנסות שוב</a></div>';
  }
  function practiceSys() {
    rvShell('<p class="mut">טוען את התרגול…</p>');
    var at = location.hash;
    rvReady().then(function (s) {
      if (location.hash !== at) return;
      var t = sysDay(), st = rvStreak(s), sess = rvBuild(s), infos = RV.I.chapters.map(function (c, ci) { return rvInfo(ci, s); });
      put(SK + 'streak', { n: st.n, best: st.best, day: st.today ? t : t - 1 });     /* the home pages read this */
      if (!Object.keys(s.atoms).length && !Object.keys(s.days).length) rvShell('<div class="cols"><div class="col-main">' + whyCard() + rvMission(s, st, sess, t) + rvHow(true) + '</div></div>');
      else rvShell('<div class="cols"><div class="col-main">' + whyCard() + rvMission(s, st, sess, t) + rvStats(s, st, infos) + rvBoard(s, infos, t) + rvHow() + '</div>' +
        '<div class="col-side">' + rvWeeks(s, st, t) + rvForecast(s, t) + rvRecent(s, t) + rvRemind() + '</div></div>');
      var inp = document.getElementById('rvAt'), g = document.getElementById('rvG');
      if (inp) {
        inp.addEventListener('input', function () { g.href = rvGcal(inp.value); });
        inp.addEventListener('change', function () { if (inp.value) put(SK + 'remindAt', inp.value); g.href = rvGcal(inp.value); });
      }
      APP.onclick = function (e) { var b = e.target.closest && e.target.closest('[data-rv="ics"]'); if (b) rvIcs(inp ? inp.value : ''); };
      whyWire(practiceSys);
    }).catch(function () { if (location.hash === at) rvShell(rvFail('#/sys/practice')); });
  }

  /* ---- a session: one question per screen, as the lessons; the old page's rules ---- */
  function rvQ(it) {                               /* an item of the chapter pages, in the shape of Question() */
    if (it.k === 'm') return { type: 'mcq', q: it.q, options: it.o.map(function (o) { return o[0]; }), ok: it.o.map(function (o) { return o[1]; }).indexOf(1), why: it.o.map(function (o) { return o[2]; }), explain: it.x || '' };
    if (it.k === 'n') return { type: 'num', q: it.q, answer: it.n, unit: it.u || '', abs: it.tol != null ? it.tol : Math.abs(it.n) * 0.05, explain: it.x || '' };
    return null;
  }
  function practiceRun(cid) {                      /* cid: extra practice of one chapter (apollo-NN); else today's session */
    var close = '#/sys/practice', ci = null;
    shell(close, 'התרגול היומי', '<p class="mut">טוען את השאלות…</p>');
    var at = location.hash;
    rvIndex().then(function () {
      RV.I.chapters.forEach(function (c, i) { if (c.id === cid) ci = i; });
      return rvReady(ci);
    }).then(function (s) {
      if (location.hash !== at) return;
      if (cid && ci == null) { location.replace(close); return; }
      var sess = ci != null ? rvExtra(s, ci) : rvBuild(s);
      if (!sess || !sess.entries.length && !(sess.resume && sess.resume.again.length)) { location.replace(close); return; }
      rvRun(sess);
    }).catch(function () { if (location.hash === at) shell(close, 'התרגול היומי', rvFail(at)); });
  }
  function rvRun(sess) {
    var close = '#/sys/practice', extra = sess.extra != null, rs = sess.resume || {}, s = srs(), queue = sess.entries.slice(), total = rs.total || queue.length;
    var again = (rs.again || []).slice(), res = rs.res || { knew: 0, hes: 0, guess: 0, miss: 0 }, up = rs.up || 0, idx = rs.idx || 0, steps = idx, cur = null, t0 = Date.now();
    dropLeave();
    document.body.classList.add('in-player');
    LEAVE = function () { document.body.classList.remove('in-player'); document.removeEventListener('keydown', onKey); };
    function persist() {                           /* what is left, the question on screen too if it was not answered yet */
      if (extra) return;
      var q = queue.slice(), ag = again.slice();
      if (cur && !cur.done) (cur.retry ? ag : q).unshift(cur.e);
      function ser(e) { return { id: e.it.id, a: e.atom, k: e.kind }; }
      put(SK + 'sessNow', { day: sess.day, q: q.map(ser), again: ag.map(ser), total: total, idx: idx, res: res, up: up, due: sess.due, fill: sess.fill });
    }
    function tick() { var sec = Math.min(240, Math.round((Date.now() - t0) / 1000)); t0 = Date.now(); rvTime(sec); }
    function settle(out) {
      if (cur.done) return;
      cur.done = true;
      var e = cur.e;
      if (!cur.retry) {
        res[out]++;
        s = srs(); var before = (s.atoms[e.atom] || {}).lvl; rvApply(s, e, out, sess.day); if ((s.atoms[e.atom] || {}).lvl > before) up++; srsSave(s);
        if (out === 'miss' || out === 'guess') again.push(e);
        idx++;
      }
      steps++; tick(); persist();
    }
    function step() {
      var e = queue.shift(), retry = false;
      if (!e && again.length) { e = again.shift(); retry = true; }
      if (!e) { cur = null; return end(); }
      cur = { e: e, retry: retry, done: false, gate: e.it.s === 1 && e.it.k === 'm' && !retry, shown: false };
      persist();
      var it = e.it, c = RV.I.chapters[it.c], ch = chapter('ap' + c.id.slice(-2)), q = rvQ(it), left = queue.length + again.length;
      cur.q = q ? Question(q) : null;
      var pct = Math.min(100, Math.round(100 * steps / (steps + left + 1)));
      APP.innerHTML = '<div class="player rvp">' +
        '<header class="ptop"><a class="iconbtn" href="' + close + '" aria-label="יציאה, התשובות נשמרות">' + ic('x') + '</a>' +
        '<div class="rv-prog" role="progressbar" aria-label="ההתקדמות במפגש" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
        '<span class="left num">' + esc(retry ? 'שוב, לסגור את הפער' : (extra ? 'תרגול נוסף · ' : '') + (idx + 1) + ' מתוך ' + total) + '</span></header>' +
        '<main class="stage" id="main"><div class="quizq">' +
        '<div class="rv-meta"><span class="chip ' + ['', 'pri', 'teal', 'vio', 'coral'][it.s] + '">' + esc(RKIND[it.s] || 'שליפה') + '</span><span>' + esc('פרק ' + c.n + ' · ' + (ch ? ch.short : c.title)) + '</span>' +
        (e.kind === 'fill' ? '<span class="chip sun" title="תרגול שלא משנה את לוח החזרות">חיזוק</span>' : '') + '</div>' +
        (cur.q ? cur.q.html() : '<h3 class="q-t">' + esc(it.q) + '</h3><label class="guess"><span>התשובה שלך</span><textarea rows="4" placeholder="כותבים במילים שלך, ואז משווים לתשובה לדוגמה"></textarea></label><div id="rvModel"></div>') +
        '</div></main><footer class="pfoot"><div class="pfoot-in" id="pfoot"></div></footer></div>';
      if (cur.gate) {                              /* stage 1: first recall in the head; the options are there, one tap away (no extra button) */
        document.querySelector('#main .opts').insertAdjacentHTML('beforebegin', '<div class="rv-recall" id="rvRecall">' + ic('bulb') + '<span>קודם מנסים להיזכר בראש, ורק אז מסתכלים על האפשרויות.</span></div>');
        cur.gate = false;
      }
      if (cur.q) cur.q.wire(document.getElementById('main'), function () { if (cur.q.q.type !== 'mcq') foot(); else if (cur.q.picked != null && !cur.q.checked) rvCheck(); });
      foot();
      window.scrollTo(0, 0);
      var h = document.querySelector('.stage .q-t'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
    function idk() {                               /* "no idea": the answer, at once; the idea comes back */
      var q = cur.q, it = cur.e.it;
      if (q) { if (cur.gate) { document.querySelector('#main .opts').hidden = false; var r = document.getElementById('rvRecall'); if (r) r.remove(); cur.gate = false; } q.revealed = true; q.check(true); }
      else { var ta = document.querySelector('#main textarea'); if (ta) ta.disabled = true; showModel(); }
      cur.idk = true; settle('miss'); foot();
    }
    function showModel() {
      var it = cur.e.it, box = document.getElementById('rvModel'); cur.shown = true;
      if (box) box.innerHTML = '<div class="rv-model"><b>תשובה לדוגמה</b><p>' + esc(it.m) + '</p>' + (it.sc && it.sc.length ? '<b>מה צריך להופיע</b><ul>' + it.sc.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    }
    function foot() {
      var f = document.getElementById('pfoot'), q = cur.q, it = cur.e.it, nextB = '<button type="button" class="btn ' + (q && q.ok ? 'ok' : 'pri') + '" data-rv="next">' + (queue.length + again.length ? 'לשאלה הבאה' : 'סיום') + '</button>';
      var noIdea = '<button type="button" class="link" data-rv="idk">אין לי מושג</button><span class="grow"></span>';
      if (!q) {                                    /* an explanation in words: write, compare with the model answer, say how it went */
        if (cur.done) f.innerHTML = (cur.idk ? '<div class="fb no" role="status"><span class="fb-i no">' + ic('x') + '</span><div class="grow"><b>בסדר, זה בדיוק הזמן ללמוד</b>' + (it.x ? '<p>' + esc(it.x) + '</p>' : '') + '</div></div>' : '<span class="grow"></span>') + nextB;
        else if (cur.shown) f.innerHTML = '<div class="rv-cf" role="group" aria-label="איך יצא?"><span>איך יצא?</span><button type="button" class="btn ghost sm" data-out="knew">ידעתי</button><button type="button" class="btn ghost sm" data-out="hes">חלקית</button><button type="button" class="btn ghost sm" data-out="miss">לא ידעתי</button></div>';
        else f.innerHTML = noIdea + '<button type="button" class="btn pri" data-rv="model">להציג תשובה לדוגמה</button>';
      } else if (!q.checked) {
        f.innerHTML = noIdea + (q.q.type === 'mcq' ? '<span class="tap-h">בוחרים, ומיד רואים אם זה נכון</span>' : '<button type="button" class="btn ok" data-rv="check"' + (q.picked == null ? ' disabled' : '') + '>בדיקה</button>');
      } else {
        var w = q.why(), fb = feedback(q.ok, w, q.revealed);
        if (cur.idk) fb = '<div class="fb no" role="status"><span class="fb-i no">' + ic('x') + '</span><div class="grow"><b>' + esc('בסדר, זה בדיוק הזמן ללמוד. התשובה: ' + w.right) + '</b>' + (w.text ? '<p>' + esc(w.text) + '</p>' : '') + '</div></div>';
        if (q.ok && !cur.done) f.innerHTML = fb + '<div class="rv-cf" role="group" aria-label="איך הגעת לתשובה?"><span>איך הגעת לתשובה?</span><button type="button" class="btn ghost sm" data-out="knew">ידעתי</button><button type="button" class="btn ghost sm" data-out="hes">התלבטתי</button><button type="button" class="btn ghost sm" data-out="guess">ניחשתי</button></div>';
        else f.innerHTML = fb + nextB;
      }
      f.onclick = function (ev) {
        var b = ev.target.closest('[data-rv],[data-out]'); if (!b || b.disabled) return;
        var a = b.getAttribute('data-rv'), out = b.getAttribute('data-out');
        if (out) { if (!cur.done) settle(out); return step(); }
        if (a === 'next') return step();
        if (a === 'idk') return idk();
        if (a === 'model') { var ta = document.querySelector('#main textarea'); if (ta) ta.readOnly = true; showModel(); foot(); var g = f.querySelector('[data-out]'); if (g) g.focus(); return; }
        if (a === 'show') { document.querySelector('#main .opts').hidden = false; var r = document.getElementById('rvRecall'); if (r) r.remove(); cur.gate = false; foot(); var o = document.querySelector('#main .opt'); if (o) o.focus(); return; }
        if (a === 'check') rvCheck();
      };
    }
    function rvCheck() {                           /* the answer is checked the moment it is chosen */
      var q = cur.q, f = document.getElementById('pfoot');
      q.check(false);
      if (!q.ok) settle('miss'); else if (cur.retry) settle('knew');
      foot(); var nb = f.querySelector('[data-out], [data-rv="next"]'); if (nb) nb.focus({ preventScroll: true });
    }
    function onKey(e) {                            /* Enter: choose the answer in focus (it is checked at once), then go on */
      if (e.key !== 'Enter' || e.target.closest('textarea, a, .link, [data-out]')) return;
      var o = e.target.closest('.opt');
      if (o && !o.disabled && !o.classList.contains('sel')) { o.click(); e.preventDefault(); return; }
      var b = document.querySelector('#pfoot [data-rv="check"]:not([disabled]), #pfoot [data-rv="next"], #pfoot [data-rv="show"]');
      if (b) { e.preventDefault(); b.click(); }
    }
    function end() {
      var t = sess.day, first = res.knew + res.hes;
      LEAVE && LEAVE(); LEAVE = null;
      s = srs();
      if (extra) {
        s.log.unshift({ d: t, n: total, ok: first, up: 0, x: 1 }); if (s.log.length > 60) s.log.length = 60; srsSave(s); rvAct(0, first * 5);
        var missed = res.miss + res.guess, c = RV.I.chapters[sess.extra];
        shell(close, 'תרגול נוסף', '<div class="done-s"><span class="done-ic ok">' + ic('check') + '</span><h1>התרגול הנוסף הושלם</h1>' +
          '<p class="score num">' + first + ' מתוך ' + total + '</p><p>' + esc((missed ? (missed === 1 ? 'רעיון אחד שלא נשלף או נוחש יחזור' : missed + ' רעיונות שלא נשלפו או נוחשו יחזרו') + ' מחר במפגש היומי. ' : '') + 'תרגול נוסף לא מזיז את לוח החזרות ולא נספר ברצף.') + '</p>' +
          '<div class="done-a"><a class="btn pri" href="' + close + '">לתרגול היומי</a><a class="link" href="#/sys/practice/ch/' + c.id + '">עוד סבב בפרק ' + c.n + '</a></div></div>');
        return;
      }
      put(SK + 'sessNow', null);
      s.days[t] = 1; s.log.unshift({ d: t, n: total, ok: first, up: up }); if (s.log.length > 60) s.log.length = 60; srsSave(s);
      var st = rvStreak(s); put(SK + 'streak', { n: st.n, best: st.best, day: t });
      rvAct(3, first * 10 + 20);
      var tomorrow = Object.keys(s.atoms).filter(function (a) { return s.atoms[a].due <= t + 1; }).length, wk = week(state()), nw = nowStep(state());
      shell('#/sys', 'התרגול היומי', '<div class="done-s"><span class="done-ic sun big-flame">' + ic('flame') + '<b class="num">' + st.n + '</b></span>' +
        '<h1>המפגש של היום הושלם</h1><p class="score num">' + first + ' מתוך ' + total + '</p>' +
        '<p>' + esc('נשלפו נכון בפעם הראשונה' + (up ? ', ו-' + (up === 1 ? 'רעיון אחד עלה תחנה.' : up + ' רעיונות עלו תחנה.') : '.') + ' ' + (res.miss + res.guess ? 'מה שלא נשלף או נוחש יחזור מחר. ' : '') +
          (tomorrow ? 'מחר מחכים ' + tomorrow + ' רעיונות לחזרה.' : 'מחר יש מפגש חיזוק קצר.') + (st.freezes ? ' יש לך ' + (st.freezes === 1 ? 'הקפאה אחת' : st.freezes + ' הקפאות') + ' ליום שמפספסים.' : '')) + '</p>' +
        '<div class="week" role="img" aria-label="' + esc(wk.say) + '">' + wk.html + '</div>' +
        '<div class="done-a">' + (nw.L ? '<a class="btn ok" href="' + lessonHref(nw.ch, nw.L) + '">ממשיכים בשיעור, ' + minText(nw.left) + '</a>' : '') +
        '<a class="btn ghost" href="' + close + '">לדף התרגול</a><a class="link" href="#/sys">לבית</a></div></div>');
    }
    document.addEventListener('keydown', onKey);
    step();
  }

  /* ---------- the personal area (#/sys/me) ----------
     Ported from the personal-area page of the chapter pages (campus/me.js) into the new screens: the same record (the keys
     above, the practice record srs, Riki's results campus:course:apollo:riki), the same levels of understanding and the same
     rules. The text of the ideas, the pass marks and the part exams come from data/apollo-me.json (tools/build_maslul.py).
     The details come from the campus account (campus-auth.js). Nothing is written here, except the practice opening the ideas
     of newly passed lessons (rvSync), as on the practice screen. A commander's read-only view of a trainee stays on the old
     page until the commanders' screens move. [Apollo adaptation] */
  var ME = { d: null, p: null, open: null, acct: { st: 'load', me: null } };
  var LEVELS = [
    ['עוד לא התחלתי', 'עוד לא נפתח ולא נענה כלום בשיעור.'],
    ['התחלתי', 'התחלת את השיעור, או ניסית את הבדיקה הקצרה שלו.'],
    ['קראתי', 'עברת את רוב השלבים של השיעור. הבדיקה הקצרה עוד מחכה.'],
    ['עברתי את הבדיקה', 'עברת את הבדיקה של השיעור, והרעיונות שלו נכנסו לתרגול היומי.'],
    ['בזיכרון', 'כל הרעיונות של השיעור עברו את החזרה של יום 7.'],
    ['שליטה', 'כל הרעיונות של השיעור עברו את החזרה של יום 30.']
  ];
  var STATION = ['לפני החזרה הראשונה', 'עברו את יום 3', 'עברו את יום 7', 'עברו את יום 14', 'עברו את יום 30'];
  var PRACTICE_NOTE = 'לתרגול בלבד. התוצאה אינה ציון רשמי בקורס.';
  /* the line under every result. In the in-person system the staff see every result of every trainee and use it in their
     assessment (the user's choice in the UX research, 20.12), so there it says so; in the digital campus nobody else sees them */
  var SEEN_NOTE = 'הסגל רואה את כל התוצאות, גם של התרגול היומי, ונעזר בהן בהערכה. אף אחת מהן אינה ציון רשמי בקורס.';
  function noteText() { return SP.sys ? 'התוצאה אינה ציון רשמי בקורס. הסגל רואה אותה ונעזר בה בהערכה.' : PRACTICE_NOTE; }
  function meData() {
    if (!ME.p) { ME.p = getJson('data/apollo-me.json').then(function (d) { ME.d = d; return d; }); ME.p.catch(function () { ME.p = null; }); }
    return ME.p;
  }
  function pct(x) { return Math.round((x || 0) * 100); }
  function avg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function durMin(sec) { var m = Math.round((sec || 0) / 60); return m < 60 ? m + ' דק׳' : Math.floor(m / 60) + ':' + p2(m % 60) + ' שע׳'; }
  function num(v) { return typeof v === 'number' && isFinite(v) ? v : null; }

  /* everything the screen shows, read once per drawing */
  function meModel() {
    var d = ME.d, t = sysDay(), S = srs(), mm = ls(SK + 'maslul') || {}, time = ls(SK + 'time') || {}, riki = ((ls(SK + 'riki') || {}).topics) || {};
    time.days = time.days || {}; time.by = time.by || {};
    var M = { t: t, S: S, st: rvStreak(S), chs: [], tops: [], exams: [], parts: [], atoms: {} };
    C.chapters.forEach(function (ch) {
      var cd = d.ch[ch.id]; if (!cd) return;
      var k = 'campus:' + sysId(ch.id) + ':', read = ls(k + 'read') || {}, done = ls(k + 'done') || {}, hist = ls(k + 'hist') || {}, ex = ls(k + 'exam');
      var eh = hist.exam || [], lastEx = eh[eh.length - 1] || null;
      var c = { ch: ch, cd: cd, exam: ex && typeof ex === 'object' ? ex : null, examHist: eh, time: +time.by[sysId(ch.id)] || 0, pos: ls(k + 'pos'), ls: [] };
      ch.lessons.forEach(function (L, i) {
        var tk = 't' + (i + 1), tp = cd.t[i] || { q: null, a: [] }, m = mm[ch.id + '/' + L.id] || {}, x = { ch: ch, L: L, i: i, tk: tk, c: c }, fs = [], j;
        for (j = 1; j <= L.steps; j++) fs.push(Math.max(0, Math.min(1, +read[tk + '-s' + j] || 0)));
        x.fs = fs; x.readN = fs.filter(function (f) { return f >= 1; }).length; x.readF = avg(fs) || 0;
        x.best = num(ls(k + 'quiz:' + tk));
        x.hist = hist['quiz:' + tk] || [];
        x.tries = Math.max(x.hist.length, x.best != null ? 1 : 0);
        x.pass = tp.q || 0.8;
        x.passed = !!done[tk];
        x.examPart = (lastEx && lastEx.t && lastEx.t[tk]) || null;
        x.atoms = tp.a.map(function (a) { var z = { id: a[0], x: a[1], st: S.atoms[a[0]] || null, x0: x }; if (!M.atoms[z.id]) M.atoms[z.id] = z; return z; });
        var on = x.atoms.filter(function (z) { return z.st; });
        x.on = on.length;
        x.minLvl = on.length && on.length === x.atoms.length ? Math.min.apply(null, on.map(function (z) { return z.st.lvl; })) : 0;
        x.strength = on.length ? avg(on.map(function (z) { return recall(z.st, t); })) : null;
        var rk = riki[sysId(ch.id) + '/' + tk];
        x.riki = rk && (rk.best != null || rk.self != null) ? { ai: rk.best != null ? +rk.best : null, self: rk.self != null ? +rk.self : null, proven: !!rk.proven, gaps: rk.gaps || [] } : null;
        var w = 0, tot = 0;
        x.why = [];
        if (x.best != null) { w += 2; tot += 2 * x.best; x.why.push('הבדיקה של השיעור, התוצאה הטובה: ' + pct(x.best)); }
        if (x.examPart && x.examPart[1]) { w += 2; tot += 2 * x.examPart[0] / x.examPart[1]; x.why.push('מבחן התרגול האחרון של הפרק: ' + x.examPart[0] + ' מתוך ' + x.examPart[1]); }
        if (x.riki && x.riki.ai != null) { w += 2; tot += 2 * x.riki.ai; x.why.push('לימדת את ריקי, התוצאה הטובה: ' + pct(x.riki.ai)); }
        else if (x.riki && x.riki.self != null) { w += 1; tot += x.riki.self; x.why.push('תרגול עצמי עם ריקי: ' + pct(x.riki.self)); }
        x.score = w ? tot / w : null;
        var started = x.readF > 0 || x.tries > 0 || (+m.st || 0) > 1, all = x.atoms.length && x.on === x.atoms.length;
        x.lvl = x.passed ? (all && x.minLvl >= 4 ? 5 : all && x.minLvl >= 2 ? 4 : 3) : L.steps && x.readN / L.steps >= 0.8 ? 2 : started ? 1 : 0;
        c.ls.push(x); M.tops.push(x);
        if (x.best != null) M.exams.push({ kind: 'quiz', t: L.n, where: 'פרק ' + ch.num + ' · הבדיקה של שיעור ' + (i + 1), best: x.best, n: x.tries, pass: x.pass, passed: x.passed || x.best >= x.pass, href: lessonHref(ch, L), hist: x.hist });
      });
      var steps = c.ls.reduce(function (a, x) { return a + x.fs.length; }, 0);
      c.readF = steps ? c.ls.reduce(function (a, x) { return a + x.fs.reduce(function (p, f) { return p + f; }, 0); }, 0) / steps : 0;
      c.nPassed = c.ls.filter(function (x) { return x.passed; }).length;
      c.passed = !!(c.exam && c.exam.passed) || !!ls(k + 'rv');
      c.started = !!c.pos || c.ls.some(function (x) { return x.lvl > 0; }) || !!c.exam;
      var minT = Math.min.apply(null, c.ls.map(function (x) { return x.lvl; }));
      c.medal = c.passed ? (minT >= 5 ? 'gold' : minT >= 4 ? 'silver' : 'bronze') : null;
      if (c.exam) M.exams.push({ kind: 'exam', t: ch.short, where: 'פרק ' + ch.num + ' · מבחן התרגול של הפרק', best: c.exam.best != null ? +c.exam.best : +c.exam.score || 0,
        n: Math.max(eh.length, 1), pass: cd.x ? cd.x.pass : 0.7, passed: !!c.exam.passed, href: SYS.exam + ch.id, hist: eh });
      M.chs.push(c);
    });
    (d.parts || []).forEach(function (p) {
      var res = p.x ? ls('campus:' + p.x.id + ':exam') : null, h = p.x ? (((ls('campus:' + p.x.id + ':hist') || {}).exam) || []) : [];
      var list = M.chs.filter(function (c) { return p.ids.indexOf(c.ch.id) >= 0; });
      M.parts.push({ p: p, res: res, list: list, passed: list.filter(function (c) { return c.passed; }).length });
      if (res) M.exams.push({ kind: 'part', t: p.x.t, where: p.t, best: res.best != null ? +res.best : +res.score || 0, n: Math.max(h.length, 1), pass: p.x.pass, passed: !!res.passed, href: SYS.exam + 'part/' + p.x.id.replace(/^apollo-/, ''), hist: h });
    });
    var all = Object.keys(M.atoms).map(function (a) { return M.atoms[a]; });
    M.nAtoms = all.length; M.on = all.filter(function (z) { return z.st; });
    M.strength = M.on.length ? avg(M.on.map(function (z) { return recall(z.st, t); })) : null;
    M.nPassed = M.tops.filter(function (x) { return x.passed; }).length;
    var steps = M.tops.reduce(function (a, x) { return a + x.fs.length; }, 0);
    M.readN = M.tops.reduce(function (a, x) { return a + x.readN; }, 0); M.steps = steps;
    M.readF = steps ? M.tops.reduce(function (a, x) { return a + x.fs.reduce(function (p, f) { return p + f; }, 0); }, 0) / steps : 0;
    M.weekSec = 0; for (var d0 = t - 6; d0 <= t; d0++) M.weekSec += +time.days[d0] || 0;
    M.allSec = Object.keys(time.days).reduce(function (a, k2) { return a + (+time.days[k2] || 0); }, 0);
    M.days = time.days;
    M.examAvg = M.exams.length ? avg(M.exams.map(function (e) { return e.best; })) : null;
    M.examPassed = M.exams.filter(function (e) { return e.passed; }).length;
    M.reviewOk = (S.log || []).reduce(function (a, l) { return a + (+l.ok || 0); }, 0);
    M.reviewN = (S.log || []).reduce(function (a, l) { return a + (+l.n || 0); }, 0);
    M.any = M.tops.some(function (x) { return x.lvl > 0; }) || M.exams.length > 0 || M.on.length > 0 || M.allSec > 0;
    return M;
  }

  /* ---- one clear thing to do now ---- */
  function meNext(M) {
    var pr = sysPractice();
    if (pr.k === 'due' && M.on.length) return { k: 'היום', t: 'התרגול היומי מחכה', d: 'כחמש דקות של שאלות קצרות מהשיעורים שעברת. רק מפגש שלם נספר ברצף.', href: SYS.practice, b: 'לתרגול' };
    var failed = M.tops.filter(function (x) { return !x.passed && x.tries > 0; })[0];
    if (failed) return { k: 'בדיקה קצרה', t: 'לנסות שוב את הבדיקה של השיעור', d: 'פרק ' + failed.ch.num + ' · ' + failed.L.n + '. התוצאה הטובה שלך ' + pct(failed.best) + ', ועוברים מ-' + pct(failed.pass) + '.', href: lessonHref(failed.ch, failed.L), b: 'לשיעור' };
    var n = nowStep(state());
    if (n.L) return { k: n.f > 0 ? 'ממשיכים' : 'השיעור הבא', t: n.L.n, d: 'פרק ' + n.ch.num + ' · שיעור ' + n.i + ' מתוך ' + n.ch.lessons.length + ', בערך ' + minText(n.left) + '.', href: lessonHref(n.ch, n.L), b: n.f > 0 ? 'להמשיך' : 'להתחיל' };
    if (waitsExam(state(), n.ch)) return { k: 'מחכים למבחן', t: 'מבחן התרגול של פרק ' + n.ch.num, d: exsText(exsOf(sysId(n.ch.id))) + '. בינתיים, התרגול היומי שומר את החומר טרי.', href: SYS.practice, b: 'לתרגול' };
    if (courseDone(state()) < C.chapters.length) return { k: 'מבחן תרגול', t: 'מבחן התרגול של פרק ' + n.ch.num, d: 'כל השיעורים בפרק מאחורייך. המבחן סוגר אותו, ועוברים מ-70.', href: SYS.exam + n.ch.id, b: 'למבחן' };
    return { k: 'מצוין', t: 'עברת את כל מה שעלה עד עכשיו', d: 'התרגול היומי שומר את החומר טרי עד הפרקים הבאים.', href: SYS.practice, b: 'לתרגול היומי' };
  }

  /* ---- what to strengthen, most important first ---- */
  function meGaps(M) {
    var out = [], t = M.t;
    M.tops.forEach(function (x) {
      var where = 'פרק ' + x.ch.num + ' · שיעור ' + (x.i + 1);
      if (!x.passed && x.tries > 0) out.push({ p: 1, k: 'בדיקה קצרה', icn: 'repeat', t: x.L.n, where: where, d: 'התוצאה הטובה שלך ' + pct(x.best) + ', ועוברים מ-' + pct(x.pass) + '. כדאי לעבור שוב על מה שטעית בו ולנסות שוב.', href: lessonHref(x.ch, x.L), b: 'לשיעור' });
      if (x.examPart && x.examPart[1] && x.examPart[0] / x.examPart[1] < 0.6) out.push({ p: 2, k: 'מבחן התרגול של הפרק', icn: 'trophy', t: x.L.n, where: where, d: 'במבחן האחרון של הפרק ענית נכון על ' + x.examPart[0] + ' מתוך ' + x.examPart[1] + ' השאלות בשיעור הזה.', href: lessonHref(x.ch, x.L), b: 'לשיעור' });
    });
    M.on.filter(function (z) { return recall(z.st, t) < 0.5 || z.st.fails > 0 || z.st.due < t - 1; })
      .sort(function (a, b) { return recall(a.st, t) - recall(b.st, t); }).slice(0, 3).forEach(function (z) {
        var x = z.x0, now = z.st.due <= t;
        out.push({ p: 3, k: 'רעיון שנחלש', icn: 'bulb', t: z.x, where: 'פרק ' + x.ch.num + ' · ' + x.L.n,
          d: 'חוזק הזיכרון ' + pct(recall(z.st, t)) + '%' + (z.st.fails ? ', ובחזרה האחרונה הוא לא נשלף' : '') + (now ? '. הוא כבר בתרגול של היום.' : '. אפשר לחזק אותו בתרגול של הפרק.'),
          href: now ? SYS.practice : '#/sys/practice/ch/' + sysId(x.ch.id), b: 'לתרגול' });
      });
    var rg = [];
    M.tops.forEach(function (x) { if (x.riki && !x.riki.proven) x.riki.gaps.forEach(function (g) { if (g && g.text && !rg.some(function (o) { return o.x === x && o.g.text === g.text; })) rg.push({ x: x, g: g }); }); });
    rg.slice(0, 2).forEach(function (r) {
      var hole = r.g.kind === 'hole';
      out.push({ p: 3.5, k: hole ? 'טעות שריקי עוד מחזיקה בה' : 'שאלה שריקי לא ידעה', icn: 'chat', t: r.g.text, where: 'פרק ' + r.x.ch.num + ' · ' + r.x.L.n,
        d: hole ? 'אחרי ההסבר שלך ריקי עדיין חושבת כך. כדאי לחזור לשיעור ולנסות ללמד אותה שוב.' : 'ריקי לא ידעה לענות עליה רק ממה שרשמה מההסבר שלך.', href: rkLessonHref(sysId(r.x.ch.id), r.g.anchor), b: 'לשיעור' });
    });
    M.tops.forEach(function (x) {
      if (x.passed || x.readF === 0 || x.readN === x.fs.length) return;     /* only lessons begun and left in the middle */
      out.push({ p: 5, k: 'שיעור באמצע', icn: 'book', t: x.L.n, where: 'פרק ' + x.ch.num + ' · שיעור ' + (x.i + 1), d: 'עברת ' + x.readN + ' מתוך ' + x.fs.length + ' שלבים.', href: lessonHref(x.ch, x.L), b: 'להמשיך' });
    });
    return out.sort(function (a, b) { return a.p - b.p; });
  }

  /* ---- achievements: the old page's, without the ones of the chapter pages alone (checks in the text, videos) ---- */
  function meBadges(M) {
    var on = M.on;
    return [
      { n: 'הצעד הראשון', how: 'לעבור את הבדיקה של שיעור ראשון', icn: 'check', got: M.nPassed >= 1 },
      { n: 'שיעור שלם', how: 'לעבור את כל השלבים של שיעור', icn: 'book', got: M.tops.some(function (x) { return x.fs.length && x.readN === x.fs.length; }) },
      { n: 'בדיקה מושלמת', how: '100 בבדיקה של שיעור', icn: 'star', got: M.tops.some(function (x) { return x.best != null && x.best >= 1; }) },
      { n: 'פרק שלם', how: 'לעבור את מבחן התרגול של פרק', icn: 'trophy', got: M.chs.some(function (c) { return c.passed; }) },
      { n: '90 ומעלה', how: '90 ומעלה במבחן התרגול של פרק', icn: 'star', got: M.exams.some(function (e) { return e.kind !== 'quiz' && e.best >= 0.9; }) },
      { n: '20 שליפות', how: '20 תשובות נכונות בתרגול היומי', icn: 'repeat', got: M.reviewOk >= 20, prog: [M.reviewOk, 20] },
      { n: '3 ימים ברצף', how: 'שלושה ימי תרגול ברצף', icn: 'flame', got: M.st.best >= 3, prog: [M.st.n, 3] },
      { n: 'שבוע ברצף', how: 'שבעה ימי תרגול ברצף', icn: 'calendar', got: M.st.best >= 7, prog: [M.st.n, 7] },
      { n: 'תחנת 30', how: 'רעיון שעבר את החזרה של יום 30', icn: 'path', got: on.some(function (z) { return z.st.lvl >= 4; }) },
      { n: 'מורה לריקי', how: 'ללמד את ריקי שיעור עד שהיא עוברת את הבוחן רק ממה שרשמה', icn: 'chat', got: M.tops.some(function (x) { return x.riki && x.riki.proven; }) },
      { n: 'סוגרים חלק', how: 'לעבור את מבחן התרגול של חלק בקורס', icn: 'users', got: M.parts.some(function (p) { return p.res && p.res.passed; }) }
    ];
  }
  function mePatch(i) {
    var L = ['א', 'ב', 'ג', 'ד', 'ה', 'ו'][i] || String(i + 1);
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" class="p-out"/><circle cx="50" cy="50" r="39" class="p-in"/>' +
      '<ellipse class="p-orbit" cx="50" cy="56" rx="33" ry="10" transform="rotate(-16 50 56)"/><circle class="p-sat" cx="80" cy="45.5" r="3.6"/>' +
      '<text x="50" y="68" text-anchor="middle" class="p-l">' + L + '</text>' +
      '<path class="p-star" d="M50 15l1.6 3.4 3.7.4-2.8 2.5.8 3.6L50 23.1l-3.3 1.8.8-3.6-2.8-2.5 3.7-.4z"/></svg>';
  }

  /* ---- drawing ---- */
  function meCard(id, title, side, body) {
    return '<section class="card me-card" id="' + id + '" aria-labelledby="' + id + '-h"><div class="card-h"><h2 id="' + id + '-h">' + title + '</h2>' + (side ? '<small>' + side + '</small>' : '') + '</div>' + body + '</section>';
  }
  function meHero(M) {
    var ns = meNext(M), of = M.tops.length, f = of ? M.nPassed / of : 0;
    var lead = M.any
      ? 'עברת ' + M.nPassed + ' מתוך ' + of + ' שיעורים, ועברת ' + pct(M.readF) + '% מהשלבים.' + (M.on.length ? ' ' + M.on.length + ' רעיונות כבר בתרגול היומי.' : '')
      : 'כאן רואים הכול: אילו שיעורים עברת, התוצאות של הבדיקות והמבחנים, ועד כמה החומר יושב בזיכרון. הכול מתמלא תוך כדי הלימוד.';
    return '<section class="me-hero card" aria-label="ההתקדמות שלי">' +
      '<div class="me-ring" style="--p:' + Math.round(f * 100) + '" role="img" aria-label="' + esc(M.nPassed + ' מתוך ' + of + ' שיעורים עברו') + '"><span><b class="num">' + M.nPassed + '</b><small>מתוך ' + of + '</small><em>שיעורים עברו</em></span></div>' +
      '<div class="me-hero-t"><p>' + esc(lead) + '</p>' +
      '<a class="me-next" href="' + ns.href + '"><span class="grow"><small>' + esc('הצעד הבא · ' + ns.k) + '</small><b>' + esc(ns.t) + '</b><span>' + esc(ns.d) + '</span></span><span class="btn pri sm">' + esc(ns.b) + '</span></a></div></section>';
  }
  function meStats(M) {
    var st = M.st, sun = M.t - rvWd(M.t), dots = '';
    for (var i = 0; i < 7; i++) dots += '<i class="' + (M.S.days[sun + i] ? 'on' : '') + (sun + i === M.t ? ' now' : '') + (i >= 5 ? ' rest' : '') + '"></i>';
    function tile(cls, icn, v, l, s, extra) { return '<div class="me-st ' + cls + '">' + ic(icn) + '<b class="num">' + v + '</b><span>' + l + '</span><small>' + esc(s) + '</small>' + (extra || '') + '</div>'; }
    return '<section class="me-stats" aria-label="במבט אחד">' +
      tile('fl', 'flame', st.n, st.n === 1 ? 'יום ברצף' : 'ימים ברצף', 'שיא ' + st.best + (st.today ? ' · היום נספר' : ''), '<span class="me-dots" aria-hidden="true">' + dots + '</span>') +
      tile('pri', 'calendar', esc(durMin(M.weekSec)), 'זמן למידה השבוע', 'מתחילת הקורס: ' + durMin(M.allSec)) +
      tile('teal', 'book', pct(M.readF) + '%', 'מהשלבים עברת', M.readN + ' מתוך ' + M.steps + ' שלבים') +
      tile('sun', 'check', M.examAvg == null ? '–' : pct(M.examAvg), 'תוצאה ממוצעת', M.exams.length ? 'עברת ' + M.examPassed + ' מתוך ' + M.exams.length + ' שניסית' : 'עוד אין תוצאות') +
      tile('vio', 'bulb', M.on.length, 'רעיונות בתרגול', M.strength == null ? 'נכנסים אחרי הבדיקה של השיעור' : 'חוזק זיכרון ממוצע ' + pct(M.strength) + '%') +
      '</section>';
  }
  function meCells(c) {
    return '<span class="me-cells" role="img" aria-label="' + esc(c.ls.map(function (x) { return 'שיעור ' + (x.i + 1) + ': ' + LEVELS[x.lvl][0]; }).join(', ')) + '">' +
      c.ls.map(function (x) { return '<i class="lv' + x.lvl + '" title="' + esc('שיעור ' + (x.i + 1) + ': ' + x.L.n + ' · ' + LEVELS[x.lvl][0]) + '">' + (x.i + 1) + '</i>'; }).join('') + '</span>';
  }
  function meLesson(x) {
    var dots = x.fs.map(function (f, j) { return '<i class="' + (f >= 1 ? 'on' : f > 0 ? 'half' : '') + '" title="' + esc('שלב ' + (j + 1) + ': ' + (f >= 1 ? 'עברת' : f > 0 ? 'באמצע' : 'עוד לא')) + '"></i>'; }).join('');
    var check = x.best != null
      ? '<span class="chip ' + (x.passed ? 'ok' : 'coral') + '">' + (x.passed ? ic('check') : '') + 'תוצאה <b class="num">' + pct(x.best) + '</b></span><small>' + (x.passed ? 'עברת' : 'עוד לא, עוברים מ-' + pct(x.pass)) + (x.tries > 1 ? ' · ' + x.tries + ' ניסיונות' : '') + '</small>'
      : '<small class="mut">' + (x.passed ? 'עברת' : 'עוד לא ניסית') + '</small>';
    var mem;
    if (!x.atoms.length) mem = '<small class="mut">אין רעיונות לתרגול</small>';
    else if (!x.on) mem = '<small class="mut">' + (x.atoms.length === 1 ? 'רעיון אחד ייכנס' : x.atoms.length + ' רעיונות ייכנסו') + ' לתרגול אחרי הבדיקה</small>';
    else {
      var top = Math.min.apply(null, x.atoms.map(function (z) { return z.st ? Math.min(4, z.st.lvl) : 0; }));
      mem = '<span class="me-mtr" role="img" aria-label="' + esc('חוזק זיכרון ' + pct(x.strength) + '%') + '"><i style="width:' + pct(x.strength) + '%"></i></span><small>' + esc('חוזק ' + pct(x.strength) + '% · ' + STATION[top]) + '</small>';
    }
    var rk = '';
    if (ME.d.riki && (x.riki || x.passed)) {
      var r = x.riki, best = r ? (r.ai != null ? r.ai : r.self) : null;
      rk = '<a class="me-riki' + (r && r.proven ? ' ok' : '') + '" href="' + rkHref(sysId(x.ch.id), x.tk) + '">' + ic('chat') + esc(r && r.proven ? 'לימדת את ריקי' : r ? 'ריקי ' + pct(best) + '%' + (r.ai == null ? ' (תרגול עצמי)' : '') : 'ללמד את ריקי') + '</a>';
    }
    return '<li class="me-l">' +
      '<a class="me-l-t" href="' + lessonHref(x.ch, x.L) + '"><small>שיעור ' + (x.i + 1) + '</small><b>' + esc(x.L.n) + '</b></a>' +
      '<span class="me-l-c" data-h="שלבים"><span class="me-steps" aria-label="' + esc('עברת ' + x.readN + ' מתוך ' + x.fs.length + ' שלבים') + '">' + dots + '</span><small>' + x.readN + ' מתוך ' + x.fs.length + '</small></span>' +
      '<span class="me-l-c" data-h="בדיקה">' + check + '</span>' +
      '<span class="me-l-c" data-h="זיכרון">' + mem + '</span>' +
      '<span class="me-l-c" data-h="רמה"><span class="me-lv lv' + x.lvl + '" title="' + esc(LEVELS[x.lvl][1]) + '"><i></i>' + LEVELS[x.lvl][0] + '</span>' +
        (x.score != null ? '<small title="' + esc(x.why.join(' · ')) + '">מדד הבנה <b class="num">' + pct(x.score) + '</b></small>' : '') + rk + '</span></li>';
  }
  function meChapter(c, open) {
    var ch = c.ch, ex = c.exam, x = ch.lessons.length;
    var foot = (ex ? '<span>' + ic('trophy') + 'מבחן התרגול של הפרק: תוצאה <b class="num">' + pct(ex.best != null ? ex.best : ex.score) + '</b>' + (c.examHist.length > 1 ? ' · ' + c.examHist.length + ' ניסיונות' : '') + ' · ' + (ex.passed ? 'עברת' : 'עוד לא') + '</span>'
      : '<span>' + ic('trophy') + 'מבחן התרגול של הפרק: עוד לא' + (c.cd.x ? ' · ' + c.cd.x.n + ' שאלות, עוברים מ-' + pct(c.cd.x.pass) : '') + '</span>') +
      (c.time ? '<span>' + ic('calendar') + esc(durMin(c.time) + ' של למידה בפרק') + '</span>' : '');
    var go = c.nPassed < x ? (function () { var L = c.ls.filter(function (y) { return !y.passed; })[0].L; return '<a class="btn ghost sm" href="' + lessonHref(ch, L) + '">' + (c.started ? 'להמשיך בפרק' : 'לפתוח את הפרק') + '</a>'; })()
      : '<a class="btn ghost sm" href="' + SYS.exam + ch.id + '">' + (c.passed ? 'למבחן התרגול, שוב' : 'למבחן התרגול') + '</a>';
    return '<details class="me-ch' + (c.passed ? ' done' : '') + '" data-ch="' + ch.id + '"' + (open ? ' open' : '') + '><summary>' +
      '<span class="me-n' + (c.passed ? ' ok' : '') + '">' + (c.passed ? ic('check') : ch.num) + '</span>' +
      '<span class="grow me-ch-t"><b>' + esc(ch.short) + '</b><small>' + esc(c.nPassed + ' מתוך ' + x + ' שיעורים' + (c.time ? ' · ' + durMin(c.time) : '')) + '</small></span>' +
      meCells(c) + (c.medal ? '<span class="me-medal ' + c.medal + '">' + { bronze: 'ארד', silver: 'כסף', gold: 'זהב' }[c.medal] + '</span>' : '') + ic('chev', 'me-chev') + '</summary>' +
      '<div class="me-ch-b"><ul class="me-ls">' + c.ls.map(meLesson).join('') + '</ul><div class="me-ch-f">' + foot + go + '</div></div></details>';
  }
  function meUnderstanding(M) {
    if (ME.open == null) { var auto = M.chs.filter(function (c) { return c.started && !c.passed; })[0] || M.chs.filter(function (c) { return c.started; })[0]; ME.open = {}; if (auto) ME.open[auto.ch.id] = 1; }
    var legend = '<div class="me-legend" aria-label="מקרא הרמות">' + LEVELS.map(function (L, k) { return '<span title="' + esc(L[1]) + '"><i class="lv' + k + '"></i>' + L[0] + '</span>'; }).join('') + '</div>';
    var body = M.parts.map(function (p) {
      if (!p.list.length) return '';
      return '<div class="me-part"><b>' + esc(p.p.t) + '</b><small>' + esc(p.passed + ' מתוך ' + p.list.length + ' פרקים עברו') + '</small></div>' + p.list.map(function (c) { return meChapter(c, !!ME.open[c.ch.id]); }).join('');
    }).join('');
    return meCard('me-und', 'ההבנה שלי, שיעור אחרי שיעור', null, '<p class="rv-dim">כל משבצת היא שיעור. הצבע מעמיק ככל שמתקדמים: משלבי השיעור, דרך הבדיקה הקצרה, ועד רעיונות שנשמרים בזיכרון גם אחרי חודש. לחיצה על פרק פותחת את הפירוט.</p>' + legend + body);
  }
  function meResults(M) {
    var note = '<p class="practice-note">' + esc(noteText()) + '</p>';
    if (!M.exams.length) return meCard('me-res', 'התוצאות שלי', null, '<p class="rv-dim">עוד אין תוצאות. בסוף כל שיעור יש בדיקה קצרה, ובסוף כל פרק מבחן תרגול. אפשר לנסות כל אחד כמה פעמים.</p>' + note);
    function row(e) {
      return '<li><a class="me-x' + (e.kind !== 'quiz' ? ' big' : '') + '" href="' + e.href + '" title="' + esc(e.hist.length > 1 ? 'הניסיונות לפי הסדר: ' + e.hist.map(function (a) { return pct(a.s); }).join(' ← ') : '') + '">' +
        '<span class="me-x-t"><small>' + esc(e.where) + '</small><b>' + esc(e.t) + '</b></span>' +
        '<span class="me-x-bar" style="--pass:' + pct(e.pass) + '%" role="img" aria-label="' + esc('תוצאה ' + pct(e.best) + ', עוברים מ-' + pct(e.pass)) + '"><i style="width:' + pct(e.best) + '%"></i><em></em></span>' +
        '<b class="num me-x-v">' + pct(e.best) + '</b><span class="me-x-ok ' + (e.passed ? 'ok' : 'no') + '" aria-label="' + (e.passed ? 'עברת' : 'עוד לא') + '">' + ic(e.passed ? 'check' : 'x') + '</span></a></li>';
    }
    var big = M.exams.filter(function (e) { return e.kind !== 'quiz'; }), small = M.exams.filter(function (e) { return e.kind === 'quiz'; });
    var key = '<div class="me-x-key" aria-hidden="true"><span><i class="bar"></i>התוצאה הטובה</span><span><i class="tick"></i>מכאן עוברים</span></div>';
    return meCard('me-res', 'התוצאות שלי', 'עברת ' + M.examPassed + ' מתוך ' + M.exams.length, key +
      (big.length ? '<ul class="me-xs">' + big.map(row).join('') + '</ul>' : '') +
      (small.length ? '<details class="me-more"' + (big.length ? '' : ' open') + '><summary>' + esc('הבדיקות של השיעורים (' + small.length + ')') + '</summary><ul class="me-xs">' + small.map(row).join('') + '</ul></details>' : '') + note);
  }
  function meGapsCard(M) {
    var G = meGaps(M), body;
    if (!M.any) body = '<p class="rv-dim">כאן יופיעו השיעורים, הרעיונות והבדיקות שכדאי לחזק, ברגע שמתחילים ללמוד ולענות.</p>';
    else if (!G.length) body = '<p class="me-ok">' + ic('check') + 'כרגע אין פערים. כל מה שלמדת יושב טוב.</p>';
    else {
      var item = function (g) {
        return '<li><a class="me-g" href="' + g.href + '"><span class="mini-ic">' + ic(g.icn) + '</span><span class="grow"><small>' + esc(g.k + ' · ' + g.where) + '</small><b>' + esc(g.t) + '</b><span>' + esc(g.d) + '</span><em class="me-g-go">' + esc(g.b) + ic('chev') + '</em></span></a></li>';
      };
      body = '<ul class="me-gs">' + G.slice(0, 4).map(item).join('') + '</ul>' + (G.length > 4 ? '<details class="me-more"><summary>' + esc('ועוד ' + (G.length - 4)) + '</summary><ul class="me-gs">' + G.slice(4).map(item).join('') + '</ul></details>' : '');
    }
    return meCard('me-gaps', 'מה כדאי לחזק', null, body);
  }
  function meMemory(M) {
    var t = M.t, b = [0, 0, 0, 0, 0], body;
    M.on.forEach(function (z) { b[Math.min(4, z.st.lvl)]++; });
    if (!M.on.length) body = '<p class="rv-dim">' + esc('כל רעיון נכנס לתרגול היומי ביום שעוברים את הבדיקה של השיעור שלו, וחוזר אחרי 3, 7, 14 ו-30 ימים. ' + M.nAtoms + ' רעיונות מחכים בשיעורים של הקורס.') + '</p>';
    else {
      var due = M.on.filter(function (z) { return z.st.due <= t; }).length, wk = M.on.filter(function (z) { return z.st.due > t && z.st.due <= t + 7; }).length;
      body = '<div class="me-seg" role="img" aria-label="' + esc('הרעיונות לפי תחנה: ' + b.map(function (n, k) { return STATION[k] + ' ' + n; }).join(', ')) + '">' +
        b.map(function (n, k) { return n ? '<span class="st' + k + '" style="flex:' + n + ' 1 0">' + (n / M.on.length >= 0.09 ? n : '') + '</span>' : ''; }).join('') + '</div>' +
        '<div class="me-seg-key">' + b.map(function (n, k) { return '<span' + (n ? '' : ' class="zero"') + '><i class="st' + k + '"></i>' + STATION[k] + ' <b class="num">' + n + '</b></span>'; }).join('') + '</div>' +
        '<div class="me-mst"><div><b class="num">' + Object.keys(M.S.days).length + '</b><small>מפגשים שהושלמו</small></div>' +
        '<div><b class="num">' + (M.reviewN ? pct(M.reviewOk / M.reviewN) + '%' : '–') + '</b><small>נשלפו נכון בפעם הראשונה</small></div>' +
        '<div><b class="num">' + due + '</b><small>מחכים היום</small></div><div><b class="num">' + wk + '</b><small>יחזרו בשבוע הקרוב</small></div></div>' +
        (M.nAtoms > M.on.length ? '<p class="rv-dim">' + esc('עוד ' + (M.nAtoms - M.on.length) + ' רעיונות ייכנסו לתרגול אחרי הבדיקות של השיעורים שלהם.') + '</p>' : '') +
        '<a class="btn ghost sm" href="' + SYS.practice + '">לתרגול היומי</a>';
    }
    return meCard('me-mem', 'הזיכרון שלי', M.strength != null ? 'חוזק ממוצע ' + pct(M.strength) + '%' : null, body);
  }
  function meWeek(M) {
    var days = [], k, t = M.t;
    for (k = 6; k >= 0; k--) { var d = t - k; days.push({ d: d, m: Math.round((+M.days[d] || 0) / 60) }); }
    var peak = Math.max.apply(null, days.map(function (x) { return x.m; })), mx = Math.max(20, peak);
    return meCard('me-week', 'השבוע שלי', esc(durMin(M.weekSec) + ' השבוע'),
      '<div class="rv-bars me-bars" role="img" aria-label="' + esc('דקות למידה בשבעת הימים האחרונים: ' + days.map(function (x) { return x.m; }).join(', ')) + '">' +
      days.map(function (x) { return '<div class="rv-bar' + (x.d === t ? ' now' : '') + (rest(x.d) ? ' we' : '') + '"><b class="num">' + (x.m && (x.d === t || x.m === peak) ? x.m : '') + '</b><i style="height:' + (x.m ? Math.round(4 + 64 * x.m / mx) : 2) + 'px"></i><span>' + (x.d === t ? 'היום' : RDAYS[rvWd(x.d)]) + '</span></div>'; }).join('') +
      '</div><p class="rv-dim">' + (M.weekSec ? 'דקות של למידה פעילה ביום: שיעורים, בדיקות, מבחני תרגול והתרגול היומי.' : 'עוד אין דקות השבוע. כל דקה של שיעור, בדיקה או תרגול נספרת כאן.') + '</p>');
  }
  function meAch(M) {
    var B = meBadges(M), got = B.filter(function (b) { return b.got; }).length;
    var grid = '<ul class="me-bdg">' + B.map(function (b) {
      return '<li class="' + (b.got ? 'got' : '') + '" aria-label="' + esc(b.n + ': ' + (b.got ? 'הושג' : 'עוד לא. ' + b.how)) + '"><span class="mini-ic">' + ic(b.icn) + '</span><b>' + esc(b.n) + '</b><small>' +
        esc(b.got ? 'הושג' : b.how + (b.prog && b.prog[0] ? ' · ' + Math.min(b.prog[0], b.prog[1]) + '/' + b.prog[1] : '')) + '</small></li>';
    }).join('') + '</ul>';
    var patches = '<div class="me-patches">' + M.parts.map(function (p, i) {
      var exOk = !p.p.x || (p.res && p.res.passed), ok = p.list.length && p.passed === p.list.length && exOk;
      return '<div class="me-patch' + (ok ? ' got' : '') + '" role="img" aria-label="' + esc('טלאי ' + p.p.t + ': ' + (ok ? 'הושג' : p.passed + ' מתוך ' + p.list.length + ' פרקים עברו')) + '">' + mePatch(i) +
        '<b>' + esc(p.p.t.replace(/^חלק\s+\S+\s*·\s*/, '')) + '</b><small>' + esc(ok ? 'הושג' : p.passed + '/' + p.list.length + ' פרקים' + (p.p.x && !(p.res && p.res.passed) ? ' + מבחן החלק' : '')) + '</small></div>';
    }).join('') + '</div>';
    return meCard('me-ach', 'הישגים', got + ' מתוך ' + B.length, grid + '<div class="card-h sub"><h3>טלאי משימה</h3><small>טלאי לכל חלק בקורס: כל הפרקים שלו ומבחן החלק</small></div>' + patches);
  }
  function meHow() {
    return '<details class="card me-how"><summary>איך זה נמדד?</summary><ul>' +
      '<li><b>שלבים. </b>שלב בשיעור נספר כשעוברים אותו במסך השיעור. מה שנקרא עד הסוף בדפי הפרקים נספר גם הוא.</li>' +
      '<li><b>זמן למידה. </b>נספר רק כשהמסך פתוח מולך ועשית משהו בשתי הדקות האחרונות: בשיעורים, בבדיקות, במבחני התרגול ובתרגול היומי.</li>' +
      '<li><b>רמת הבנה. </b>' + esc(LEVELS.slice(1).map(function (L) { return L[0] + ': ' + L[1]; }).join(' ')) + '</li>' +
      '<li><b>מדד הבנה. </b>ממוצע של התוצאה הטובה בבדיקה של השיעור, חלק השיעור במבחן התרגול האחרון של הפרק, והתוצאה כשלימדת את ריקי את השיעור. תרגול עצמי עם ריקי, בלי בדיקת AI, שווה חצי.</li>' +
      (SP.sys ? '<li><b>בדיקות ומבחני תרגול. </b>' + (EXS.d && EXS.d.control
          ? 'הבדיקה בסוף כל שיעור ומבחני התרגול של הנושאים: אפשר לנסות כמה פעמים. מבחן הפרק ומבחן החלק: הסגל פותח אותם למחזור, עם ניסיון אחד, ומועד ב נותן המפקד. '
          : 'הבדיקה בסוף כל שיעור, מבחן התרגול בסוף כל פרק ומבחן לכל חלק בקורס. אפשר לנסות כל אחד כמה פעמים. ') + esc(SEEN_NOTE) + '</li>'
        : '<li><b>בדיקות ומבחני תרגול. </b>כולם לתרגול: הבדיקה בסוף כל שיעור, מבחן התרגול בסוף כל פרק ומבחן לכל חלק בקורס. אפשר לנסות כל אחד כמה פעמים, והתוצאה היא לתרגול בלבד.</li>') +
      '<li><b>חוזק זיכרון. </b>הערכה של הסיכוי לשלוף רעיון היום. הוא יורד עם הזמן ועולה בכל חזרה מוצלחת, ולכן כל תחנה (3, 7, 14, 30 ימים) מחזיקה זמן רב יותר.</li>' +
      '</ul></details>';
  }

  /* ---- my details: the campus account (the account page edits them) ---- */
  var ENR = { requested: ['ממתינה לאישור', 'sun'], approved: ['אושרה', 'ok'], rejected: ['לא אושרה', 'coral'], withdrawn: ['בוטלה', ''], removed: ['הוסרה על ידי סגל הקורס', 'coral'], staff: ['בסגל הקורס', 'ok'] };
  var STAFF_W = { admin: 'מנהל/ת', lead: 'סגל בכיר', commander: 'מפקד/ת אישי/ת', lecturer: 'מרצה' };
  var ROLE_W = { trainee: 'חניך/ה', commander: 'מפקד/ת', lecturer: 'מרצה', lead: 'מפקד/ת בכיר/ה' };
  function meAcct() {
    var a = ME.acct, m = a.me, p = (m && m.profile) || {}, name = String(p.full_name || p.display_name || '').trim() || (hint() || {}).n || '';
    var out = '<button class="btn ghost sm" type="button" data-me="out">יציאה מהחשבון</button>', acct = '../account/index.html';
    if (a.st === 'load') return '<p class="rv-dim">טוען את הפרטים מהחשבון…</p>';
    if (a.st === 'err') return '<p><b>הפרטים לא נטענו</b></p><p class="rv-dim">לא הצלחנו להגיע לחשבון כרגע. ההתקדמות נשמרת כרגיל.</p><div class="me-acts"><button class="btn ghost sm" type="button" data-me="again">לנסות שוב</button><a class="btn ghost sm" href="' + acct + '">לדף החשבון</a></div>';
    if (a.st === 'out' || !m) return '<p><b>עוד לא נכנסת לחשבון</b></p><p class="rv-dim">בלי חשבון, ההתקדמות נשמרת רק בדפדפן הזה.</p><div class="me-acts"><a class="btn pri sm" href="' + acct + '">כניסה</a></div>';
    var mail = '<bdi>' + esc(m.email || '') + '</bdi>';
    if (!p.registered_at || p.status !== 'active') {
      var txt = p.status === 'blocked' ? 'הגישה של החשבון הזה נחסמה.' : !p.registered_at ? 'נשאר רק להיכנס לקמפוס מדף החשבון.' : m.registration_mode === 'open' ? 'ההרשמה לקמפוס נפתחה, ונשאר רק להיכנס מדף החשבון.' : 'ההרשמה התקבלה ומחכה לאישור של מנהלי הקמפוס.';
      return '<p><b>נכנסת עם ' + mail + '</b></p><p class="rv-dim">' + esc(txt) + '</p><div class="me-acts"><a class="btn ' + (p.registered_at ? 'ghost' : 'pri') + ' sm" href="' + acct + '">' + (p.registered_at ? 'לדף החשבון' : 'להיכנס לקמפוס') + '</a>' + out + '</div>';
    }
    var kv = p.phone ? [['טלפון', '<bdi>' + esc(p.phone) + '</bdi>']] : [];
    ((m.forms && m.forms.profile) || []).forEach(function (f) { var v = (p.org || {})[f.key]; if (v != null && v !== '') kv.push([esc(f.label), esc(String(v))]); });
    var rows = [];
    (m.enrollments || []).forEach(function (e) {
      var s = ENR[e.status] || [e.status, ''], role = e.requested_role || 'trainee';
      if (e.status === 'staff' && (m.staff || []).some(function (r) { return r.cohort_id === e.cohort_id; })) return;
      rows.push([role === 'trainee' ? 'הקורס הפרונטלי · ' + e.cohort : 'סגל · ' + e.cohort + ' · ' + (ROLE_W[role] || role), s[0], s[1]]);
    });
    if (m.is_admin) rows.push(['קמפוס חלל', STAFF_W.admin, 'sun']);
    (m.staff || []).forEach(function (r) { rows.push(['סגל · ' + r.cohort, STAFF_W[r.role] || r.role, 'sun']); });
    return '<div class="me-id"><span class="av big" aria-hidden="true">' + esc(name.trim().charAt(0) || '·') + '</span><span class="grow"><b>' + esc(name) + '</b><small>' + mail + '</small></span></div>' +
      (kv.length ? '<dl class="me-kv">' + kv.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>' : '') +
      (rows.length ? '<div class="me-in"><small>הקורסים והתפקידים שלי</small><ul>' + rows.map(function (r) { return '<li><span>' + esc(r[0]) + '</span><span class="chip ' + r[2] + '">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul></div>' : '') +
      '<div class="me-acts"><a class="btn ghost sm" href="' + acct + '">עריכת הפרטים</a>' + out + '</div>' +
      '<p class="rv-dim">את הפרטים רואים מנהלי הקמפוס ומפקדי הקורס שלך. עריכה ובקשת הצטרפות נעשות בדף החשבון.</p>';
  }
  function paintAcct() { var n = document.getElementById('meAcct'); if (n) n.innerHTML = meAcct(); }
  function loadAcct(force) {
    var A = window.CampusAuth;
    if (!A || !A.me || (A.wanted && !A.wanted())) { ME.acct = { st: 'out', me: null }; return paintAcct(); }
    A.me(force).then(function (m) { ME.acct = m ? { st: 'ok', me: m } : { st: 'out', me: null }; paintAcct(); }, function () { ME.acct = { st: 'err', me: ME.acct.me }; paintAcct(); });
  }
  function meSave() {                              /* a copy of the whole record of this browser, as the old page gives it */
    var data = {}, k;
    try { for (var i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (k && k.indexOf('campus:') === 0) data[k] = JSON.parse(localStorage.getItem(k)); } } catch (e) { /* a value that is not JSON */ }
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ course: 'apollo', saved: new Date().toISOString(), data: data }, null, 2)], { type: 'application/json' }));
    a.download = 'apollo-progress.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  function meShell(body, view) {
    var s = state(), pr = practice(s), h = hint() || {};
    var head = view
      ? '<div class="hello"><h1>' + esc('ההתקדמות של ' + (view.name || 'החניך')) + '</h1><p>' + esc('צפייה בלבד, מהחשבון של החניך' + (view.at ? '. עודכן ' + whenAgo(view.at) : '') + '.') + '</p></div>' +
        '<div class="peek" role="note">' + ic('cmd') + '<span class="grow">' + esc('זו ההתקדמות של ' + (view.name || 'החניך') + ' כפי שנשמרה בחשבון שלו. שום דבר כאן לא משתנה.') + '</span><a class="btn ghost sm" href="' + esc(view.back) + '">חזרה למערכת המפקדים</a></div>'
      : '<div class="hello"><h1>האזור האישי</h1><p>' + esc((h.n ? h.n + ', ' : '') + 'ההתקדמות שלך באפולו, מחזור י״ח, והפרטים שלך.') + '</p></div>';
    APP.innerHTML = sbar(SYS_LINKS.me, s) + '<main class="wrap me" id="main">' + head + body + '</main>' + tabbar(view ? SYS_LINKS.staff : SYS_LINKS.me, pr);
  }
  function whenAgo(at) { var t = Date.parse(at); return isFinite(t) ? whenOf(t) : ''; }
  /* the trainee's progress, opened by a commander from the commanders' system (#/sys/me/view): the same screen, read from the
     record the commanders' system fetched (sessionStorage campus-view, as the page /apollo/me/?view=1 of the previous system) */
  var VIEW_HASH = '#/sys/me/view';
  function peekOf() {
    try { var v = JSON.parse(sessionStorage.getItem('campus-view') || 'null'); if (v && v.state && typeof v.state === 'object') return { name: String(v.name || ''), state: v.state, at: v.at || '', back: /^#\/sys\/staff/.test(v.back || '') || /\/maslul\/#\/sys\/staff/.test(v.back || '') ? v.back : SYS_LINKS.staff + '/trainees' }; } catch (e) {}
    return null;
  }
  function meScreen(peek) {
    var view = peek ? peekOf() : null;
    if (peek && !view) { location.replace(SYS_LINKS.staff + '/trainees'); return; }
    meShell('<p class="mut">טוען את ההתקדמות…</p>', view);
    var at = location.hash;
    Promise.all([meData(), rvIndex()]).then(function () {
      if (location.hash !== at) return;
      var body;
      PEEK = view ? { state: view.state } : null;
      try {
        rvSync(srs());
        var M = meModel();
        body = '<div class="cols"><div class="col-main">' + meHero(M) + meStats(M) + meUnderstanding(M) + meResults(M) + meAch(M) + '</div>' +
          '<div class="col-side">' + meGapsCard(M) + meMemory(M) + meWeek(M) + (view ? '' : meCard('me-det', 'הפרטים שלי', null, '<div id="meAcct">' + meAcct() + '</div>')) + meHow() +
          (view ? '' : '<p class="me-foot">ההתקדמות נשמרת בחשבון שלך ועוברת איתך בין מכשירים. מפקדי הקורס רואים את ההתקדמות ואת התוצאות.</p>' +
          '<button class="btn ghost sm" type="button" data-me="save">לשמור עותק של ההתקדמות</button>') + '</div></div>';
      } finally { PEEK = null; }
      meShell(body, view);
      [].forEach.call(APP.querySelectorAll('details.me-ch'), function (d) {
        d.addEventListener('toggle', function () { if (d.open) ME.open[d.getAttribute('data-ch')] = 1; else delete ME.open[d.getAttribute('data-ch')]; });
      });
      if (view) {                                /* the trainee's links (a lesson, a practice) are theirs: a commander stays on this screen */
        [].forEach.call(APP.querySelectorAll('#main a[href^="#/sys/"]'), function (a) { if (a.closest('.peek')) return; a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.classList.add('off'); });
        return;
      }
      APP.onclick = function (e) {
        var b = e.target.closest && e.target.closest('[data-me]'); if (!b) return;
        var w = b.getAttribute('data-me');
        if (w === 'save') meSave();
        else if (w === 'again') { ME.acct = { st: 'load', me: ME.acct.me }; paintAcct(); loadAcct(true); }
        else if (w === 'out' && window.CampusAuth && window.CampusAuth.signOut) { b.disabled = true; window.CampusAuth.signOut(); }
      };
      loadAcct(false);
    }).catch(function () {
      if (location.hash !== at) return;
      meShell('<div class="empty"><h2>ההתקדמות לא נטענה</h2><p>הנתונים של הקורס לא הגיעו. כדאי לנסות שוב בעוד רגע.</p><button class="btn pri" type="button" data-me="retry">לנסות שוב</button></div>', view);
      APP.onclick = function (e) { if (e.target.closest && e.target.closest('[data-me="retry"]')) meScreen(peek); };
    });
  }

  /* ---------- Riki: learning by teaching (#/sys/riki, #/sys/riki/<apollo-NN>/<tk>) ----------
     The same Riki as campus/riki.js, in these screens: the learner explains a lesson to a virtual student who starts with
     the lesson's common mistakes, writes in her notebook only what she understood from them, and at the end answers a short
     quiz only from that notebook. A separate judge reads the whole talk. Both run in the service supabase/functions/riki,
     which answers only a signed-in, registered account; without it (not signed in, no key, the daily quota used) Riki asks
     scripted questions and the learner checks their own answers ("self", stored apart and marked as such).
     Record: campus:course:apollo:riki = { v:1, topics: { "<apollo-NN>/<tk>": { best, self, n, proven, last, hist, gaps } } },
     the key the old page, the personal area and the staff screens read (docs/riki.md). Data: ../apollo/riki/data.json, the
     file the service itself reads. A finished talk counts for the day, as on the old page. */
  var RK = { d: null, p: null, be: { ready: null, why: '' }, at: 0, chk: null, S: null, open: {}, u: 0 };
  var RK_KEY = SK + 'riki';
  /* said before the first word is typed: where the text goes, and what not to write */
  var RK_PRIVACY = 'כשריקי מחוברת, מה שכותבים לה נשלח לעיבוד בשירות בינה מלאכותית חיצוני (Claude של Anthropic) כדי שתוכל לענות. השיחה לא נשמרת בשרת של הקורס: היא נשארת במכשיר הזה. אל תכתבו לריקי מידע אישי, מסווג או מבצעי. היא צריכה רק את ההסבר שלכם על חומר הלימוד.';
  var RK_ACCOUNT = {
    sign_in: 'כדי לדבר עם ריקי צריך להיכנס עם Google.',
    expired: 'פג תוקף הכניסה. צריך להיכנס שוב עם Google כדי לדבר עם ריקי.',
    register: 'כדי לדבר עם ריקי צריך להיכנס קודם לקמפוס מדף החשבון.',
    blocked: 'הגישה של החשבון הזה נחסמה, ולכן ריקי לא זמינה בו.',
    not_member: 'ריקי פתוחה כרגע לחניכי הקורס ולסגל בלבד.'
  };
  var RK_ERR = {
    no_backend: 'ריקי עוד לא מחוברת לשרת.',
    not_configured: 'השרת של ריקי עוד לא הוגדר (חסר מפתח).',
    quota_device: 'הגעתם לתקרה היומית של שיחות עם ריקי. אפשר להמשיך מחר, או עכשיו במצב תרגול עצמי.',
    quota_ip: 'הגעתם לתקרה היומית של הרשת הזאת. אפשר להמשיך מחר, או עכשיו במצב תרגול עצמי.',
    quota_day: 'ריקי עייפה: התקרה היומית של כל הקורס נוצלה. נסו שוב מחר.',
    quota_month: 'התקציב החודשי של ריקי נוצל. אפשר להמשיך במצב תרגול עצמי.',
    refused: 'ריקי לא יכולה לענות על זה. נסו לנסח מחדש, ולהישאר בנושא.',
    timeout: 'ריקי חשבה יותר מדי זמן. נסו שוב.',
    network: 'אין חיבור לשרת של ריקי. בדקו את החיבור ונסו שוב.',
    upstream: 'תקלה זמנית בשירות של ריקי. נסו שוב בעוד רגע.',
    unknown_topic: 'השרת עוד לא מכיר את השיעור הזה (הוא מתעדכן כמה דקות אחרי כל עדכון של האתר).'
  };
  function rkIsAccount(code) { return Object.prototype.hasOwnProperty.call(RK_ACCOUNT, code || ''); }
  function rkErr(e) { var c = e && e.code || e; return RK_ACCOUNT[c] || RK_ERR[c] || 'משהו השתבש (' + (c || 'שגיאה') + ').'; }
  function rkData() {
    if (RK.d) return Promise.resolve(RK.d);
    return RK.p || (RK.p = getJson('../apollo/riki/data.json').then(function (d) { RK.d = d; return d; }, function (e) { RK.p = null; throw e; }));
  }
  function rkLoad() { var s = ls(RK_KEY); return s && s.topics ? s : { v: 1, topics: {} }; }
  function rkHref(cid, tk) { return '#/sys/riki/' + cid + '/' + tk; }
  function rkCh(cid) { return chapter('ap' + String(cid).slice(-2)); }                  /* apollo-NN -> the chapter of these screens */
  /* a place in a lesson: "t3-s2" -> the second step of lesson 3 of that chapter, "t3" -> the lesson */
  function rkLessonHref(cid, anchor) {
    var m = /^t(\d+)(?:-s(\d+))?/.exec(anchor || ''), ch = rkCh(cid), L = m && ch && ch.lessons[m[1] - 1];
    return L ? SYS.lesson + ch.id + '/' + L.id + (m[2] ? '/s' + m[2] : '') : SYS.course;
  }
  function rkFind(cid, tk) {
    var c = RK.d && RK.d.chapters.filter(function (x) { return x.id === cid && x.built; })[0], t = c && c.topics.filter(function (x) { return x.id === tk; })[0];
    return t ? { c: c, t: t } : null;
  }
  function rkPersona(id) { var P = RK.d.personas; return P.filter(function (p) { return p.id === id; })[0] || P[0]; }
  function rkHoles(t, pid) {
    return ((t.personas || {})[pid] || []).map(function (id) { return t.holes.filter(function (h) { return h.id === id; })[0]; }).filter(Boolean);
  }
  function rkSub(t, anchor) { var s = (t.subs || []).filter(function (x) { return x.anchor === anchor; })[0]; return s ? s.title : t.title; }
  function rkDate(iso) { try { return new Date(iso).toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' }); } catch (e) { return ''; } }
  function rkDevice() {
    var id = ls('campus:device');
    if (!id) {
      var b = new Uint8Array(12);
      if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(b); else for (var i = 0; i < b.length; i++) b[i] = Math.random() * 256;
      id = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); put('campus:device', id);
    }
    return id;
  }

  /* the service: every call carries the sign-in token of the account (campus-auth.js, a deferred script) */
  function rkToken() {
    return new Promise(function (res) { if (window.CampusAuth || document.readyState !== 'loading') res(); else document.addEventListener('DOMContentLoaded', function () { res(); }); })
      .then(function () { var A = window.CampusAuth; return A && A.session ? A.session().then(function (s) { return (s && s.access_token) || ''; }) : ''; })
      .catch(function () { return ''; });
  }
  function rkCall(action, body, ms) {
    var D = RK.d;
    if (!D || !D.backend) return Promise.reject({ code: 'no_backend' });
    return rkToken().then(function (token) {
      if (!token) throw { code: 'sign_in' };                       /* the service answers only a signed-in account: do not even ask */
      var ctl = window.AbortController ? new AbortController() : null, timer = ctl && setTimeout(function () { ctl.abort(); }, ms || 60000);
      return fetch(D.backend, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
        body: JSON.stringify(Object.assign({ action: action, course: D.course.id, device: rkDevice() }, body || {})), signal: ctl ? ctl.signal : undefined })
        .then(function (r) { return r.json().catch(function () { return { error: 'bad_response' }; }).then(function (j) { if (!r.ok || j.error) throw { code: j.error || ('http_' + r.status), message: j.message }; return j; }); })
        .catch(function (e) { throw e && e.code ? e : { code: e && e.name === 'AbortError' ? 'timeout' : 'network' }; })
        .then(function (j) { if (timer) clearTimeout(timer); return j; }, function (e) { if (timer) clearTimeout(timer); throw e; });
    });
  }
  /* is Riki connected? Asked once, and again after half a minute while she is not (the learner may have signed in since) */
  function rkCheck() {
    if (RK.chk || RK.be.ready === true || (RK.be.ready === false && Date.now() - RK.at < 30000)) return RK.chk || Promise.resolve();
    RK.chk = rkCall('status', {}, 9000).then(function (j) { RK.be = { ready: !!j.ready, why: j.ready ? '' : (j.why || 'not_configured') }; },
      function (e) { RK.be = { ready: false, why: (e && e.code) || 'network' }; })
      .then(function () { RK.at = Date.now(); RK.chk = null; rkPaintStatus(); });
    return RK.chk;
  }
  function rkStep(code) {
    if (code === 'sign_in' || code === 'expired') return '<button class="btn sm ghost" type="button" data-rk="signin">כניסה עם Google</button>';
    if (code === 'register') return '<a class="btn sm ghost" href="../account/index.html">להיכנס לקמפוס</a>';
    return '';
  }
  function rkStatusHtml() {
    var b = RK.be, t, step = '';
    if (b.ready === null) t = 'בודקים אם ריקי מחוברת…';
    else if (b.ready) t = '<b>ריקי מחוברת.</b> היא מבינה את מה שכותבים לה, ושופט נפרד בודק בסוף.';
    else if (rkIsAccount(b.why)) { t = '<b>' + esc(RK_ACCOUNT[b.why]) + '</b> בינתיים אפשר לתרגל לבד: ריקי שואלת שאלות קבועות, ובודקים את עצמכם מול ההסבר הנכון.'; step = rkStep(b.why); }
    else t = '<b>ריקי במצב תרגול עצמי.</b> ' + (b.why === 'not_configured' || b.why === 'no_backend' ? 'השרת שלה עוד לא הופעל, אז היא שואלת שאלות קבועות, ובודקים את עצמכם מול ההסבר הנכון.' : esc(rkErr(b.why)) + ' בינתיים היא שואלת שאלות קבועות, ובודקים את עצמכם.');
    return '<div class="rk-status ' + (b.ready === null ? 'wait' : b.ready ? 'on' : 'off') + '" data-rk-status role="status"><i aria-hidden="true"></i><p>' + t + '</p>' + (step ? '<span class="rk-status-a">' + step + '</span>' : '') + '</div>';
  }
  function rkPaintStatus() { Array.prototype.forEach.call(document.querySelectorAll('[data-rk-status]'), function (n) { n.outerHTML = rkStatusHtml(); }); }
  function rkSignIn(b) {
    if (b) b.disabled = true;
    Promise.resolve().then(function () { if (!window.CampusAuth || !CampusAuth.signIn) throw new Error('auth'); return CampusAuth.signIn(); })
      .catch(function () { if (b) b.disabled = false; location.href = '../account/index.html'; });
  }

  /* Riki's face: the figure of the original Space Campus, on a night stage in day mode too, so the drawing keeps its colours */
  function rkFaceSvg(u) {
    return '<svg viewBox="0 0 320 380" role="img" aria-label="ריקי, הסטודנטית הווירטואלית"><defs><radialGradient id="ng' + u + '"><stop class="sg0" offset="0"/><stop class="sg1" offset=".26"/><stop class="sg2" offset=".6"/><stop class="sg3" offset="1"/></radialGradient><linearGradient id="nf' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="nm' + u + '" maskUnits="userSpaceOnUse" x="-40" y="0" width="400" height="382"><rect x="-40" y="0" width="400" height="382" fill="url(#nf' + u + ')"/></mask></defs><g class="star"><circle class="star-glow" cx="160" cy="170" r="205" fill="url(#ng' + u + ')"/><path class="star-rays" d="M160 -70 L162 167 L400 170 L162 173 L160 410 L158 173 L-80 170 L158 167 Z"/></g><g><circle class="o-ticks" cx="160" cy="170" r="150"/><circle class="o-track" cx="160" cy="170" r="150"/><g class="sat-arm"><circle class="sat-halo" cx="160" cy="20" r="9"/><circle class="sat" cx="160" cy="20" r="4"/></g></g><g mask="url(#nm' + u + ')"><path class="hair hair-back" d="M84 152 Q80 58 160 54 Q240 58 236 152 L241 236 Q239 262 213 264 L107 264 Q81 262 79 236 Z"/><g class="body-group"><path class="suit" d="M54 380 Q56 304 104 284 Q132 273 160 273 Q188 273 216 284 Q264 304 266 380 Z"/><path class="suit-deep" d="M54 380 Q55 330 76 304 L92 380 Z"/><path class="suit-deep" d="M266 380 Q265 330 244 304 L228 380 Z"/><path class="skin-shade" d="M139 232 L139 282 Q160 298 181 282 L181 232 Z"/><path class="skin" d="M139 252 L139 282 Q160 298 181 282 L181 252 Q160 266 139 252 Z"/><path class="suit-deep" d="M124 279 L160 316 L196 279 L186 271 L160 297 L134 271 Z"/><path class="suit-seam" d="M124 279 L160 316 L196 279"/><path class="suit-stripe" d="M78 300 L98 289 L104 300 L84 312 Z"/><circle class="patch-ring" cx="214" cy="334" r="15"/><ellipse class="patch-orbit" cx="214" cy="334" rx="11" ry="4.5" transform="rotate(-28 214 334)"/><circle class="patch-dot" cx="214" cy="334" r="3.4"/></g><g class="head-tilt"><g class="head-sway"><ellipse class="skin" cx="91" cy="176" rx="9" ry="14"/><ellipse class="skin" cx="229" cy="176" rx="9" ry="14"/><path class="skin" d="M92 152 Q92 96 160 92 Q228 96 228 152 Q228 208 196 234 Q178 248 160 248 Q142 248 124 234 Q92 208 92 152 Z"/><path class="hair" d="M89 160 Q82 70 160 64 Q238 70 231 160 Q226 120 199 103 Q207 122 200 132 Q176 96 138 101 Q106 107 98 142 Q94 150 89 160 Z"/><g><ellipse class="eye-white" cx="132" cy="166" rx="14" ry="15"/><g class="gaze"><circle class="iris" cx="132" cy="167" r="8.6"/><circle class="pupil" cx="132" cy="167" r="4.4"/><circle class="glint" cx="135.4" cy="163.2" r="2.5"/></g><rect class="lid" x="116" y="148" width="32" height="36" rx="13"/><path class="lash" d="M117 159 Q132 146 148 159"/></g><g><ellipse class="eye-white" cx="188" cy="166" rx="14" ry="15"/><g class="gaze"><circle class="iris" cx="188" cy="167" r="8.6"/><circle class="pupil" cx="188" cy="167" r="4.4"/><circle class="glint" cx="191.4" cy="163.2" r="2.5"/></g><rect class="lid" x="172" y="148" width="32" height="36" rx="13"/><path class="lash" d="M172 159 Q188 146 203 159"/></g><path class="brow brow-l" d="M115 141 Q131 132 148 140"/><path class="brow brow-r" d="M172 140 Q189 132 205 141"/><path class="nose" d="M156 186 Q158 197 166 193"/><ellipse class="cheek" cx="115" cy="200" rx="10" ry="6"/><ellipse class="cheek" cx="205" cy="200" rx="10" ry="6"/><path class="mouth-line" d="M145 213 Q160 222 175 213"/><g class="mouth-open"><ellipse class="mouth-inner" cx="160" cy="216" rx="13.5" ry="11"/><ellipse class="mouth-tongue" cx="160" cy="222" rx="8" ry="4.5"/><path class="mouth-teeth" d="M150.5 209.5 Q160 213.5 169.5 209.5"/></g></g></g></g></svg>';
  }
  function rkReduced() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function rkFace(host) {
    if (!host) return null;
    host.classList.add('nova'); host.innerHTML = rkFaceSvg(++RK.u); host.dataset.emotion = host.dataset.emotion || 'curious';
    (function blink() { setTimeout(function () { if (!host.isConnected) return; host.classList.add('blink'); setTimeout(function () { host.classList.remove('blink'); }, 130); blink(); }, 2200 + Math.random() * 3400); })();
    if (!rkReduced()) (function gaze() {
      setTimeout(function () {
        if (!host.isConnected) return;
        var x = Math.random() < 0.55 ? 0 : Math.random() * 9 - 4.5, y = Math.random() < 0.55 ? 0 : Math.random() * 4.5 - 2.5;
        host.style.setProperty('--gx', x.toFixed(1) + 'px'); host.style.setProperty('--gy', y.toFixed(1) + 'px'); gaze();
      }, 1400 + Math.random() * 2200);
    })();
    return host;
  }
  function rkTalk(host, ms) {
    if (!host || rkReduced() || !window.requestAnimationFrame) return;
    var t0 = performance.now(); ms = ms || 1400;
    (function f(t) { var k = (t - t0) / ms; if (k > 1 || !host.isConnected) { host.style.setProperty('--mouth', 0); return; } host.style.setProperty('--mouth', (Math.abs(Math.sin(t / 90)) * 0.7 * (1 - k * 0.3)).toFixed(2)); requestAnimationFrame(f); })(t0);
  }

  /* voice: dictation in, and Riki's voice out if the learner turns it on (in the browser only, no cost) */
  function rkHeVoice() { try { return (speechSynthesis.getVoices() || []).filter(function (v) { return /^he|^iw/i.test(v.lang); })[0] || null; } catch (e) { return null; } }
  function rkSpeak(text) {
    if (!ls('campus:riki:voice') || !window.speechSynthesis) return;
    var v = rkHeVoice(); if (!v) return;
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 1.02; u.pitch = 1.15; speechSynthesis.speak(u); } catch (e) {}
  }
  function rkMic(ta) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return null;
    var rec = null, on = false, base = '';
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'rk-mic'; b.setAttribute('aria-pressed', 'false'); b.title = 'להסביר בקול (הדפדפן ממיר לטקסט)';
    b.innerHTML = '<span class="rk-mic-dot" aria-hidden="true"></span><span>לדבר</span>';
    function stop() { on = false; b.setAttribute('aria-pressed', 'false'); b.lastChild.textContent = 'לדבר'; try { if (rec) rec.stop(); } catch (e) {} }
    b.addEventListener('click', function () {
      if (on) { stop(); return; }
      rec = new SR(); rec.lang = 'he-IL'; rec.interimResults = true; rec.continuous = true; base = ta.value ? ta.value.replace(/\s*$/, ' ') : '';
      rec.onresult = function (e) { var s = ''; for (var i = 0; i < e.results.length; i++) s += e.results[i][0].transcript; ta.value = base + s; ta.dispatchEvent(new Event('input')); };
      rec.onerror = function () { stop(); }; rec.onend = function () { if (on) stop(); };
      try { rec.start(); on = true; b.setAttribute('aria-pressed', 'true'); b.lastChild.textContent = 'מקשיב… לחצו לעצירה'; } catch (e) { stop(); }
    });
    b._stop = stop;
    return b;
  }
  function rkStop() {
    if (RK.S && RK.S.mic && RK.S.mic._stop) RK.S.mic._stop();
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }

  /* ---------- the screens ---------- */
  function rkShell(body) {
    var s = state(), pr = practice(s);
    APP.innerHTML = sbar('#/sys/riki', s) + '<main class="wrap rk" id="main">' + body + '</main>' + tabbar('#/sys/riki', pr);
    rkFace(APP.querySelector('[data-rk-face]'));
  }
  function rkScreen(cid, tk) {
    RK.S = null;
    rkShell('<div class="hello"><h1>מלמדים את ריקי</h1></div><p class="mut">טוען את ריקי…</p>');
    var at = location.hash;
    rkData().then(function () {
      if (location.hash !== at) return;
      var f = cid ? rkFind(cid, tk) : null;
      if (cid && !f) { location.replace('#/sys/riki'); return; }
      if (f) rkChoose(f.c, f.t); else rkHome();
      rkCheck();
    }).catch(function () {
      if (location.hash !== at) return;
      rkShell('<div class="empty"><h1>ריקי לא נטענה</h1><p>אולי החיבור נפל לרגע. כדאי לנסות שוב.</p><button class="btn pri" type="button" data-rk="retry">לנסות שוב</button></div>');
      APP.onclick = function (e) { if (e.target.closest('[data-rk="retry"]')) rkScreen(cid, tk); };
    });
  }
  /* one topic of Riki: what was taught, as the personal area shows it */
  function rkVal(r) { return r ? (r.best != null ? +r.best : r.self != null ? +r.self : null) : null; }
  function rkHome() {
    RK.S = null;
    var D = RK.d, st = rkLoad(), s = state(), agent = (D.agents || [])[0] || { name: 'ריקי', intro: '' };
    var all = 0, taught = 0, sum = 0, pick = null, low = null;
    var chs = D.chapters.map(function (c) {
      var ch = rkCh(c.id), rows = [];
      (c.topics || []).forEach(function (t, i) {
        var r = st.topics[c.id + '/' + t.id] || null, L = ch && ch.lessons[i], done = !!(L && lessonRec(s, ch.id, L.id).done), v = rkVal(r);
        all++; if (r && r.best != null) { taught++; sum += +r.best; }
        var x = { c: c, t: t, i: i, r: r, v: v, done: done, ch: ch };
        if (done && !r) pick = x;                                             /* the last lesson passed and never taught */
        if (done && r && !r.proven && (!low || v < low.v)) low = x;           /* else the weakest one not proven yet */
        rows.push(x);
      });
      return { c: c, ch: ch, rows: rows };
    });
    pick = pick || low;
    var openCh = pick ? pick.c.id : (chs[0] && chs[0].c.id);
    var next = pick
      ? '<div class="rk-next"><div class="grow"><span class="chip vio">' + ic('chat') + 'כדאי ללמד עכשיו</span><b>' + esc(pick.t.title) + '</b><small>' + esc('פרק ' + pick.c.n + ', שיעור ' + (pick.i + 1) + ' · ' + (pick.r ? 'ריקי עוד לא עברה את הבוחן מההסבר שלך' : 'עברת את השיעור, ועוד לא לימדת את ריקי')) + '</small></div>' +
        '<a class="btn pri" href="' + rkHref(pick.c.id, pick.t.id) + '">' + (pick.r ? 'ללמד אותה שוב' : 'ללמד את ריקי') + '</a></div>'
      : '<div class="rk-next"><div class="grow"><b>ריקי לומדת ממך שיעורים שכבר עברת</b><small>אחרי הבדיקה של שיעור, הוא יחכה כאן. אפשר גם לבחור כל שיעור מהרשימה.</small></div><a class="btn ghost" href="#/sys/course">למסלול של הקורס</a></div>';
    var list = chs.map(function (g) {
      var c = g.c, n = g.rows.filter(function (x) { return x.r; }).length, pv = g.rows.filter(function (x) { return x.r && x.r.proven; }).length;
      var open = RK.open[c.id] != null ? RK.open[c.id] : c.id === openCh;
      if (!c.built) return '<div class="rk-ch off"><span class="rk-ch-ic">' + ic('ap' + String(c.id).slice(-2)) + '</span><span class="grow"><b>' + esc('פרק ' + c.n + ' · ' + c.title) + '</b><small>הפרק עוד בבנייה</small></span></div>';
      return '<details class="rk-ch" data-ch="' + esc(c.id) + '"' + (open ? ' open' : '') + '><summary><span class="rk-ch-ic">' + ic('ap' + String(c.id).slice(-2)) + '</span>' +
        '<span class="grow"><b>' + esc('פרק ' + c.n + ' · ' + c.title) + '</b><small>' + esc(n ? 'לימדת ' + n + ' מתוך ' + g.rows.length + (pv ? ' · ' + pv + ' הוכחו' : '') : g.rows.length + ' שיעורים') + '</small></span>' + ic('chev', 'rk-chev') + '</summary>' +
        '<div class="rk-rows">' + g.rows.map(function (x) {
          var r = x.r, v = x.v, say = r ? r.n + (r.n === 1 ? ' שיחה' : ' שיחות') + (r.last && r.last.t ? ' · אחרונה ' + rkDate(r.last.t) : '') + (r.best == null && r.self != null ? ' · הערכה עצמית' : '') + (r.proven ? ' · הוכח' : '')
            : x.done ? 'עברת את השיעור. ' + x.t.holes.length + ' טעויות נפוצות מחכות' : 'עוד לא עברת את השיעור';
          return '<a class="rk-row' + (r && r.proven ? ' ok' : '') + (!x.done && !r ? ' later' : '') + '" href="' + rkHref(c.id, x.t.id) + '">' +
            '<span class="rk-n num">' + (r && r.proven ? ic('check') : c.n + '.' + (x.i + 1)) + '</span>' +
            '<span class="rk-t"><b>' + esc(x.t.title) + '</b><small>' + esc(say) + '</small></span>' +
            '<span class="rk-bar" role="img" aria-label="' + esc(v != null ? 'הבנה ' + pct(v) + ' אחוז' : 'עוד לא נבדק') + '"><i style="width:' + (v != null ? pct(v) : 0) + '%"></i></span>' +
            '<span class="rk-p num">' + (v != null ? pct(v) + '%' : '·') + '</span>' +
            '<span class="rk-go">' + (r ? 'ללמד שוב' : 'ללמד') + ic('chev') + '</span></a>';
        }).join('') + '</div></details>';
    }).join('');
    rkShell('<div class="hello"><h1>מלמדים את ' + esc(agent.name) + '</h1><p>מסבירים לה שיעור במילים שלכם, ורואים מה עוד לא יושב.</p></div>' +
      '<section class="card rk-hero" aria-label="איך זה עובד"><div class="rk-av big" data-rk-face></div><div class="rk-hero-t">' +
        '<p class="rk-lead">' + esc(agent.intro) + '</p>' + next +
        '<ol class="rk-how"><li><span><b>בוחרים שיעור</b> שכבר עברתם, ודמות שתלמד מכם.</span></li>' +
          '<li><span><b>מסבירים במילים שלכם</b>, בכתב או בקול. ריקי מגיעה עם הטעויות הנפוצות של השיעור, ומתעקשת עליהן עד שההסבר באמת סותר אותן.</span></li>' +
          '<li><span><b>רואים מה עבר</b>: אילו טעויות תיקנתם, מה ריקי יודעת לענות רק מהמחברת שלה, ולאיזה צעד בשיעור כדאי לחזור.</span></li></ol>' +
        rkStatusHtml() + '</div></section>' +
      '<section class="card rk-list" aria-label="ההבנה לפי שיעור"><div class="card-h"><h2>רמת ההבנה שלך לפי שיעור</h2><small>' +
        esc(taught ? 'לימדת את ריקי ' + taught + ' מתוך ' + all + ' שיעורים · ממוצע ' + pct(sum / taught) + '%' : 'עוד לא לימדת את ריקי. כדאי להתחיל בשיעור שעברת.') + '</small></div>' + list + '</section>' +
      '<p class="rk-foot mut">למה זה עובד: מי שמסביר לאחר לומד לעומק ומגלה לבד איפה לא הבין (אפקט החונך ושיטת פיינמן). ' + esc(RK_PRIVACY) + '</p>');
    Array.prototype.forEach.call(APP.querySelectorAll('details.rk-ch'), function (d) { d.addEventListener('toggle', function () { RK.open[d.getAttribute('data-ch')] = d.open; }); });
    APP.onclick = function (e) { var b = e.target.closest('[data-rk="signin"]'); if (b) rkSignIn(b); };
  }
  function rkChoose(c, t, pick) {
    RK.S = null;
    var D = RK.d, last = (rkLoad().topics[c.id + '/' + t.id] || {}).last, P = D.personas, pid = pick || P[0].id, k = +t.id.slice(1) || 1;
    if (!pick && last && last.persona) { var i = P.map(function (p) { return p.id; }).indexOf(last.persona); pid = P[(i + 1) % P.length].id; }   /* next time, someone new */
    function note() {
      var n = rkHoles(t, pid).length, min = D.minTurns || 3;
      return 'ריקי מגיעה עם ' + (n === 1 ? 'טעות אחת' : n + ' טעויות') + ' בשיעור, ולא תגלה לכם מה הן. תסבירו לה עד שההסבר שלכם יסתור אותן. אפשר לסיים אחרי ' + min + ' הסברים, וכדאי להמשיך עד שהיא מבינה.';
    }
    rkShell('<a class="back" href="#/sys/riki">' + ic('chev', 'flip') + 'כל השיעורים</a>' +
      '<div class="hello"><span class="kick">' + esc('פרק ' + c.n + ' · ' + c.title + ' · שיעור ' + k) + '</span><h1>' + esc(t.title) + '</h1>' + (t.summary ? '<p>' + esc(t.summary) + '</p>' : '') + '</div>' +
      '<section class="card rk-choose"><div class="rk-choose-h"><div class="rk-av" data-rk-face></div><h2>מי לומדת ממך היום?</h2></div>' +
        '<div class="rk-pers" role="radiogroup" aria-label="הדמות שלומדת ממך">' + P.map(function (p) {
          return '<button class="rk-per" type="button" role="radio" aria-checked="' + (p.id === pid) + '" data-rk-p="' + esc(p.id) + '"><b>' + esc('ריקי · ' + p.n) + '</b><span>' + esc(p.card || p.who) + '</span></button>';
        }).join('') + '</div>' +
        '<p class="rk-note" data-rk-note>' + esc(note()) + '</p>' + rkStatusHtml() + '<p class="rk-privacy">' + esc(RK_PRIVACY) + '</p>' +
        '<div class="rk-acts"><button class="btn pri" type="button" data-rk="start">להתחיל ללמד</button><a class="btn ghost" href="' + rkLessonHref(c.id, t.anchor) + '">לקרוא שוב את השיעור</a></div></section>');
    APP.onclick = function (e) {
      var p = e.target.closest('[data-rk-p]'), b = e.target.closest('[data-rk]');
      if (p) {
        pid = p.getAttribute('data-rk-p');
        Array.prototype.forEach.call(APP.querySelectorAll('[data-rk-p]'), function (x) { x.setAttribute('aria-checked', String(x === p)); });
        APP.querySelector('[data-rk-note]').textContent = note();
      } else if (b && b.getAttribute('data-rk') === 'start') rkTeach(c, t, pid);
      else if (b && b.getAttribute('data-rk') === 'signin') rkSignIn(b);
    };
  }
  /* the scripted Riki of the self-check: one question per mistake, then "why?" about the steps of the lesson */
  function rkScript(t, holes) {
    var lines = holes.map(function (h, i) { return (i ? 'רשמתי. ועוד משהו שאני חושבת: ' : '') + h.belief + ' נכון?'; });
    var subs = (t.subs || []).slice(0, 3).map(function (s) { return 'ואיך זה מתחבר ל' + s.title + '? תסבירו לי כאילו אני שומעת על זה בפעם הראשונה.'; });
    return lines.concat(subs, ['ולמה זה ככה? מה היה קורה אם זה לא היה נכון?', 'תודה! יש עוד משהו שחשוב שאדע?']);
  }
  function rkTeach(c, t, pid) {
    rkStop();
    var D = RK.d, MIN = D.minTurns || 3, persona = rkPersona(pid), holes = rkHoles(t, pid), mode = RK.be.ready ? 'ai' : 'self';
    var S = RK.S = { c: c, t: t, persona: persona, holes: holes, mode: mode, transcript: [], notebook: [], script: rkScript(t, holes), step: 0, asked: [], mic: null };
    LEAVE = function () { rkStop(); RK.S = null; };
    /* on a touch keyboard Enter is the only way to start a new line, so there only the button sends */
    var touch = !!(window.matchMedia && matchMedia('(pointer:coarse)').matches && !matchMedia('(hover:hover)').matches);
    var voiceOk = !!(window.speechSynthesis && rkHeVoice());
    rkShell('<div class="hello rk-th"><span class="kick">' + esc('פרק ' + c.n + ' · מלמדים את ריקי · ' + persona.n) + '</span><h1>' + esc(t.title) + '</h1></div>' +
      (mode === 'self' ? '<div class="rk-status off"><i aria-hidden="true"></i><p><b>מצב תרגול עצמי.</b> ריקי לא קוראת את התשובות שלכם: היא שואלת שאלות קבועות על הטעויות הנפוצות, ובסוף בודקים את עצמכם מול ההסבר הנכון.</p></div>' : '') +
      '<section class="rk-stage"><aside class="rk-side"><div class="rk-av" data-rk-face></div>' +
        '<details class="rk-nb"' + (window.innerWidth > 760 ? ' open' : '') + '><summary>המחברת של ריקי <span class="num" data-rk-nbn></span></summary><ol data-rk-nb></ol>' +
          (mode === 'self' ? '<p class="rk-nb-note">במצב תרגול ריקי רושמת את מה שכתבתם כמו שהוא.</p>' : '') + '</details></aside>' +
        '<div class="rk-main"><div class="rk-chat" data-rk-chat aria-live="polite"></div>' +
          '<form class="rk-form" data-rk-form><label class="sr" for="rk-in">מה אתם אומרים לריקי</label><textarea id="rk-in" rows="3"' + (touch ? ' enterkeyhint="enter"' : '') + ' placeholder="' + (touch ? 'תסבירו לריקי…' : 'תסבירו לריקי… (Enter שולח, Shift+Enter שורה חדשה)') + '"></textarea>' +
            '<div class="rk-form-row"><span data-rk-mic></span>' + (voiceOk ? '<button class="rk-voice" type="button" data-rk="voice" aria-pressed="' + !!ls('campus:riki:voice') + '">ריקי מדברת</button>' : '') + '<span class="grow"></span><button class="btn pri sm" type="submit" data-rk-send>שליחה</button></div></form>' +
          '<div class="rk-finish"><p class="rk-hint" data-rk-hint></p><button class="btn ghost sm" type="button" data-rk="finish" disabled>סיימתי ללמד</button></div></div></section>');
    var av = APP.querySelector('[data-rk-face]'), chat = APP.querySelector('[data-rk-chat]'), nb = APP.querySelector('[data-rk-nb]'), nbn = APP.querySelector('[data-rk-nbn]');
    var form = APP.querySelector('[data-rk-form]'), ta = form.querySelector('textarea'), send = form.querySelector('[data-rk-send]'), hint = APP.querySelector('[data-rk-hint]'), finish = APP.querySelector('[data-rk="finish"]');
    var mic = S.mic = rkMic(ta); if (mic) APP.querySelector('[data-rk-mic]').appendChild(mic);
    function bubble(who, text, cls) {
      var b = document.createElement('div');
      b.className = 'rk-bub ' + (who === 'riki' ? 'n' : 'me') + (cls ? ' ' + cls : ''); b.textContent = text;
      chat.appendChild(b); b.scrollIntoView({ block: 'nearest', behavior: rkReduced() ? 'auto' : 'smooth' });
      if (who === 'riki' && !cls) { rkTalk(av, Math.min(2600, text.length * 45)); rkSpeak(text); }
      return b;
    }
    function says(text) { bubble('riki', text); S.transcript.push({ who: 'riki', text: text }); }
    function paintNb() {
      nb.innerHTML = S.notebook.length ? S.notebook.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') : '<li class="faint">(ריקה)</li>';
      nbn.textContent = S.notebook.length ? '(' + S.notebook.length + ')' : '';
    }
    function mine() { return S.transcript.filter(function (x) { return x.who === 'me'; }).length; }
    function upd() {
      var k = mine(); finish.disabled = k < MIN;
      hint.textContent = k >= MIN ? 'אפשר לסיים, או להמשיך להסביר.' : 'עוד ' + (MIN - k) + (MIN - k === 1 ? ' הסבר' : ' הסברים') + ' לפחות, ואז אפשר לסיים.';
    }
    function extra(node) { chat.appendChild(node); return node; }
    var hello = mode === 'self' ? 'היי, אני ריקי. שמעתי ש' + (holes[0] ? holes[0].belief.replace(/\.$/, '') : 'זה נושא מסובך') + '. נכון?'
      : 'היי, אני ריקי, ' + persona.who.replace(/,.*$/, '') + '. ' + (holes[0] ? 'שמעתי ש' + holes[0].belief.replace(/\.$/, '') + '. ' : '') + 'מה תלמדו אותי על ' + t.title.replace(/[:,].*$/, '') + '?';
    if (mode === 'self') { S.asked.push({ hole: holes[0] ? holes[0].id : null, q: hello }); S.step = 1; }
    paintNb(); says(hello);
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !touch && !e.isComposing) { e.preventDefault(); if (form.requestSubmit) form.requestSubmit(); else send.click(); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = ta.value.trim(); if (!msg || send.disabled || RK.S !== S) return;
      if (msg.length > 1200) { hint.textContent = 'ארוך מדי. נסו לחלק לכמה הסברים קצרים יותר.'; return; }
      if (mic && mic._stop) mic._stop();
      ta.value = ''; bubble('me', msg);
      var history = S.transcript.slice(); S.transcript.push({ who: 'me', text: msg });
      if (S.mode === 'self') {
        var lastQ = S.asked[S.asked.length - 1]; if (lastQ && !lastQ.a) lastQ.a = msg;
        S.notebook.push(msg.length > 140 ? msg.slice(0, 137) + '…' : msg); paintNb();
        var nx = S.script[S.step++] || 'הבנתי. משהו נוסף?', hole = S.step - 1 < holes.length ? holes[S.step - 1] : null;
        S.asked.push({ hole: hole ? hole.id : null, q: nx });
        setTimeout(function () { if (RK.S !== S) return; says(nx); av.dataset.emotion = S.step > holes.length ? 'happy' : 'curious'; upd(); }, 450);
        return;
      }
      send.disabled = true;
      var th = extra(document.createElement('p')); th.className = 'rk-thinking'; th.innerHTML = 'ריקי חושבת<i></i><i></i><i></i>';
      av.dataset.emotion = 'curious';
      rkCall('turn', { chapter: c.id, topic: t.id, persona: persona.id, history: history.slice(-20), notebook: S.notebook, message: msg }, 70000)
        .then(function (r) {
          if (RK.S !== S) return;
          th.remove();
          says(String(r.say || '').trim() || 'אה. ספרו עוד?');
          if (r.note && String(r.note).trim()) { S.notebook.push(String(r.note).trim()); paintNb(); }
          av.dataset.emotion = r.emotion || (S.notebook.length > 2 ? 'happy' : 'curious');
        }, function (e) {
          if (RK.S !== S) return;
          th.remove(); S.transcript.pop();                               /* the message did not reach Riki: it can be sent again */
          ta.value = msg; bubble('riki', '(' + rkErr(e) + ')', 'err');
          var act = document.createElement('div'); act.className = 'rk-err-a';
          if (rkIsAccount(e.code)) act.innerHTML = rkStep(e.code);
          if (/^quota_/.test(e.code || '') || e.code === 'not_configured' || rkIsAccount(e.code)) act.innerHTML += '<button class="btn sm ghost" type="button" data-rk="toself">להמשיך במצב תרגול עצמי</button>';
          if (act.innerHTML) extra(act);
          if (rkIsAccount(e.code) || e.code === 'not_configured') { RK.be = { ready: false, why: e.code }; RK.at = Date.now(); }
        })
        .then(function () { if (RK.S !== S) return; send.disabled = false; upd(); ta.focus(); });
    });
    APP.onclick = function (e) {
      var b = e.target.closest('[data-rk]'); if (!b) return;
      var k = b.getAttribute('data-rk');
      if (k === 'finish') { if (mic && mic._stop) mic._stop(); if (S.mode === 'ai') rkReportAI(); else rkReportSelf(); }
      else if (k === 'voice') { var v = !ls('campus:riki:voice'); put('campus:riki:voice', v); b.setAttribute('aria-pressed', String(v)); if (!v) try { speechSynthesis.cancel(); } catch (x) {} }
      else if (k === 'toself') { RK.be = { ready: false, why: RK.be.why || 'network' }; RK.at = Date.now(); rkTeach(c, t, pid); }
      else if (k === 'signin') rkSignIn(b);
    };
    upd();
    if (!touch) ta.focus();
  }

  /* ---------- the report ---------- */
  function rkReportShell(sub, body) {
    var S = RK.S;
    rkShell('<div class="hello"><span class="kick">' + esc('פרק ' + S.c.n + ' · ' + S.t.title) + '</span><h1>מה ריקי למדה ממך</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' + body);
  }
  function rkGauge(score, prev, label) {
    var d = prev != null ? (score > prev ? '<span class="rk-d up">' + esc('▲ ' + (pct(score) - pct(prev)) + ' נקודות מעל השיא הקודם (' + pct(prev) + '%)') + '</span>'
      : score < prev ? '<span class="rk-d">' + esc('השיא שלך נשאר ' + pct(prev) + '%') + '</span>' : '<span class="rk-d">בדיוק כמו השיא הקודם</span>') : '<span class="rk-d">הפעם הראשונה בשיעור הזה</span>';
    return '<div class="rk-gauge"><span class="rk-ring" style="--p:' + pct(score) + '" role="img" aria-label="' + esc(label + ' ' + pct(score) + ' אחוז') + '"><b class="num">' + pct(score) + '%</b></span><span class="rk-g"><b>' + esc(label) + '</b>' + d + '</span></div>';
  }
  function rkRecord(res) {
    var S = RK.S, st = rkLoad(), k = S.c.id + '/' + S.t.id, r = st.topics[k] || { n: 0, hist: [] }, now = new Date().toISOString(), prev = r.best != null ? +r.best : null;
    var entry = { d: now, score: res.score, holes: [res.holesFixed, res.holesTotal], quiz: [res.quizOk, res.quizTotal], persona: S.persona.id, mode: S.mode, pass: !!res.pass };
    r.n = (r.n || 0) + 1; r.hist = (r.hist || []).concat([entry]).slice(-12); r.last = { t: now, persona: S.persona.id, mode: S.mode, score: res.score };
    if (S.mode === 'ai') { r.best = Math.max(r.best || 0, res.score); if (res.pass && !r.proven) r.proven = now; } else r.self = res.score;
    r.gaps = res.gaps || [];
    st.topics[k] = r; put(RK_KEY, st);
    rvAct(3, Math.round(res.score * 40) + (res.pass ? 20 : 0));           /* a whole talk is retrieval practice: it counts for the day */
    return prev;
  }
  function rkGapLinks(gaps) {
    var S = RK.S, seen = {}, li = [];
    gaps.forEach(function (g) { if (seen[g.anchor]) return; seen[g.anchor] = 1; li.push('<li><a href="' + rkLessonHref(S.c.id, g.anchor) + '">' + ic('book') + esc('לקרוא שוב: ' + rkSub(S.t, g.anchor)) + '</a></li>'); });
    return li.length ? '<section class="card rk-back-to"><div class="card-h"><h2>לאן לחזור בשיעור</h2></div><ul>' + li.join('') + '</ul></section>' : '';
  }
  function rkEnd() {
    var S = RK.S, P = RK.d.personas, i = P.map(function (p) { return p.id; }).indexOf(S.persona.id), other = P[(i + 1) % P.length];
    return '<div class="rk-acts"><button class="btn pri" type="button" data-rk="again" data-rk-to="' + esc(other.id) + '">' + esc('ללמד שוב (' + other.n + ')') + '</button><a class="btn ghost" href="#/sys/riki">כל השיעורים</a></div>';
  }
  function rkEndClicks() {
    var S = RK.S;
    APP.onclick = function (e) { var b = e.target.closest('[data-rk="again"]'); if (b) rkChoose(S.c, S.t, b.getAttribute('data-rk-to')); };
  }
  function rkItem(ok, mark, lines) { return '<li class="rk-it' + (ok === true ? ' ok' : ok === false ? ' no' : '') + '"><i aria-hidden="true">' + mark + '</i><div>' + lines.join('') + '</div></li>'; }
  function rkReportAI() {
    var S = RK.S, D = RK.d, PASS = D.pass || { holes: 0.6, quiz: 0.75 }, transcript = S.transcript.slice(), notebook = S.notebook.slice();
    function wait(t) { rkReportShell('ריקי נבחנת רק ממה שרשמה במחברת, ושופט נפרד קורא את כל השיחה.', '<p class="rk-thinking" role="status">' + esc(t) + '<i></i><i></i><i></i></p>'); }
    function run() {
      wait('ריקי נבחנת מהמחברת, והשופט קורא את השיחה');
      rkCall('judge', { chapter: S.c.id, topic: S.t.id, persona: S.persona.id, history: transcript.slice(-40), notebook: notebook }, 150000).then(function (r) {
        if (RK.S !== S) return;
        var holes = r.holes || [], quiz = r.quiz || [];
        var res = { score: +r.score || 0, pass: !!r.pass, holesFixed: holes.filter(function (h) { return h.closed; }).length, holesTotal: holes.length, quizOk: quiz.filter(function (q) { return q.ok; }).length, quizTotal: quiz.length };
        res.gaps = holes.filter(function (h) { return !h.closed; }).map(function (h) { return { kind: 'hole', text: h.belief, anchor: h.anchor }; })
          .concat(quiz.filter(function (q) { return !q.ok; }).map(function (q) { return { kind: 'quiz', text: q.q, anchor: q.anchor }; }));
        var prev = rkRecord(res);
        var words = [r.worked ? '<p><b>מה עבד: </b>' + esc(r.worked) + '</p>' : '', r.missing ? '<p><b>מה חסר: </b>' + esc(r.missing) + '</p>' : '', r.next ? '<p><b>הצעד הבא: </b>' + esc(r.next) + '</p>' : ''].join('');
        rkReportShell('ריקי נבחנת רק ממה שרשמה במחברת, ושופט נפרד קורא את כל השיחה.',
          '<section class="card rk-top' + (res.pass ? ' pass' : '') + '">' + rkGauge(res.score, prev, 'רמת ההבנה בשיעור') + '<div class="rk-verdict"><h2>' + (res.pass ? 'השיעור הוכח' : 'עוד לא') + '</h2>' +
            '<p>' + esc(res.holesFixed + ' מתוך ' + res.holesTotal + ' טעויות תוקנו · ' + res.quizOk + ' מתוך ' + res.quizTotal + ' בבוחן המחברת') + '</p>' +
            '<p class="mut">' + esc(res.pass ? 'תיקנתם את רוב הטעויות של ריקי, והיא עברה את הבוחן רק ממה שרשמה מכם.' : 'כדי להוכיח צריך לתקן ' + pct(PASS.holes) + '% מהטעויות לפחות, ושריקי תעבור ' + pct(PASS.quiz) + '% מהבוחן רק מהמחברת שלה.') + '</p></div></section>' +
          '<section class="card"><div class="card-h"><h2>הטעויות של ריקי</h2></div><ul class="rk-its">' + holes.map(function (h) {
            return rkItem(!!h.closed, h.closed ? '✓' : '·', ['<span>' + esc('ריקי חשבה: ' + h.belief) + '</span>', h.closed ? '<q>' + esc(h.quote) + '</q>' : '<span class="rk-fix">' + esc('לא תוקן. הנכון: ' + h.fix) + ' <a href="' + rkLessonHref(S.c.id, h.anchor) + '">לצעד בשיעור</a></span>']);
          }).join('') + '</ul></section>' +
          '<section class="card"><div class="card-h"><h2>ריקי נבחנת מהמחברת שלה</h2></div><ul class="rk-its">' + quiz.map(function (q) {
            return rkItem(!!q.ok, q.ok ? '✓' : '✗', ['<span>' + esc(q.q) + '</span>', '<span class="mut">' + esc('ריקי: ' + (q.riki || '(אין במחברת)')) + '</span>', q.ok ? '' : '<span class="rk-fix">' + esc('התשובה: ' + q.a) + ' <a href="' + rkLessonHref(S.c.id, q.anchor) + '">לצעד בשיעור</a></span>']);
          }).join('') + '</ul></section>' +
          (words ? '<section class="card rk-words">' + words + '</section>' : '') + rkGapLinks(res.gaps) + rkEnd());
        rkEndClicks();
      }, function (e) {
        if (RK.S !== S) return;
        rkReportShell('', '<div class="card rk-fail"><p>' + esc(rkErr(e)) + '</p><p class="mut">השיחה שלכם שמורה במסך הזה. אפשר לנסות שוב את הבדיקה.</p>' +
          '<div class="rk-acts"><button class="btn pri" type="button" data-rk="rejudge">לבדוק שוב</button><button class="btn ghost" type="button" data-rk="selfcheck">לבדוק את עצמי במקום</button></div></div>');
        APP.onclick = function (ev) { var b = ev.target.closest('[data-rk]'); if (!b) return; if (b.getAttribute('data-rk') === 'rejudge') run(); else if (b.getAttribute('data-rk') === 'selfcheck') rkReportSelf(); };
      });
    }
    run();
  }
  /* self-check: the learner compares their own words with the right explanation, then tries Riki's quiz from memory */
  function rkReportSelf() {
    var S = RK.S; S.mode = 'self';
    var marks = {}, qm = {};
    function seg(kind, id, opts) { return '<div class="rk-mk" role="group">' + opts.map(function (o) { return '<button type="button" aria-pressed="false" data-rk-m="' + kind + '" data-id="' + esc(id) + '" data-v="' + o[1] + '">' + esc(o[0]) + '</button>'; }).join('') + '</div>'; }
    var said = function (h) {
      var a = (S.asked.filter(function (x) { return x.hole === h.id; })[0] || {}).a;
      if (!a && S.transcript.length) a = S.transcript.filter(function (x) { return x.who === 'me'; }).map(function (x) { return x.text; }).join(' / ').slice(0, 400);
      return a;
    };
    rkReportShell('בודקים את עצמכם: ליד כל טעות של ריקי מופיע מה עניתם לה ומה ההסבר הנכון.',
      '<section class="card"><div class="card-h"><h2>הטעויות של ריקי</h2></div><ul class="rk-its">' + S.holes.map(function (h) {
        var a = said(h);
        return rkItem(null, '?', ['<span>' + esc('ריקי חשבה: ' + h.belief) + '</span>', a ? '<q>' + esc(a) + '</q>' : '<span class="mut">(לא עניתם על זה)</span>',
          '<span class="rk-fix">' + esc('ההסבר הנכון: ' + h.fix) + ' <a href="' + rkLessonHref(S.c.id, h.anchor) + '">לצעד בשיעור</a></span>', '<span class="mut">ההסבר שלכם תיקן את הטעות?</span>', seg('h', h.id, [['כן', 1], ['חלקית', 0.5], ['לא', 0]])]);
      }).join('') + '</ul></section>' +
      '<section class="card"><div class="card-h"><h2>אם ריקי הייתה נבחנת: מה הייתם עונים לה?</h2></div><ul class="rk-its">' + S.t.quiz.map(function (q) {
        return rkItem(null, '?', ['<span>' + esc(q.q) + '</span>', '<button class="rk-show" type="button" data-rk-show="' + esc(q.id) + '">לחשוב, ואז להציג תשובה</button>',
          '<span class="rk-fix" data-rk-ans="' + esc(q.id) + '" hidden>' + esc('התשובה: ' + q.a) + '</span>', '<span data-rk-qm="' + esc(q.id) + '" hidden>' + seg('q', q.id, [['ידעתי', 1], ['לא ידעתי', 0]]) + '</span>']);
      }).join('') + '</ul></section>' +
      '<div class="rk-acts"><button class="btn pri" type="button" data-rk="sum" disabled>לסיכום</button><span class="mut" data-rk-left></span></div>');
    var done = APP.querySelector('[data-rk="sum"]'), left = APP.querySelector('[data-rk-left]');
    function ready() {
      var n = S.holes.length - Object.keys(marks).length + S.t.quiz.length - Object.keys(qm).length;
      done.disabled = n > 0; left.textContent = n > 0 ? 'עוד ' + n + ' לסמן' : '';
    }
    ready();
    APP.onclick = function (e) {
      var m = e.target.closest('[data-rk-m]'), sh = e.target.closest('[data-rk-show]'), b = e.target.closest('[data-rk="sum"]');
      if (m) {
        (m.getAttribute('data-rk-m') === 'h' ? marks : qm)[m.getAttribute('data-id')] = +m.getAttribute('data-v');
        Array.prototype.forEach.call(m.parentNode.children, function (x) { x.setAttribute('aria-pressed', String(x === m)); });
        ready();
      } else if (sh) {
        var id = sh.getAttribute('data-rk-show');
        APP.querySelector('[data-rk-ans="' + id + '"]').hidden = false; APP.querySelector('[data-rk-qm="' + id + '"]').hidden = false; sh.remove();
      } else if (b && !b.disabled) {
        var hv = S.holes.map(function (h) { return marks[h.id] || 0; }), qv = S.t.quiz.map(function (q) { return qm[q.id] || 0; });
        var hs = hv.length ? hv.reduce(function (a, x) { return a + x; }, 0) / hv.length : 0, qs = qv.length ? qv.reduce(function (a, x) { return a + x; }, 0) / qv.length : 0;
        var res = { score: (hs + qs) / 2, pass: false, holesFixed: hv.filter(function (x) { return x >= 1; }).length, holesTotal: hv.length, quizOk: qv.filter(function (x) { return x >= 1; }).length, quizTotal: qv.length };
        res.gaps = S.holes.filter(function (h) { return (marks[h.id] || 0) < 1; }).map(function (h) { return { kind: 'hole', text: h.belief, anchor: h.anchor }; })
          .concat(S.t.quiz.filter(function (q) { return !qm[q.id]; }).map(function (q) { return { kind: 'quiz', text: q.q, anchor: q.anchor }; }));
        var prevSelf = (rkLoad().topics[S.c.id + '/' + S.t.id] || {}).self;
        rkRecord(res);
        rkReportShell('הערכה עצמית. כשריקי תהיה מחוברת, שופט נפרד יבדוק את ההסבר שלכם, והתוצאה תיכנס לרמת ההבנה.',
          '<section class="card rk-top">' + rkGauge(res.score, prevSelf != null ? +prevSelf : null, 'הערכה עצמית בשיעור') + '<div class="rk-verdict"><h2>' + (res.score >= 0.75 ? 'נראה טוב' : 'יש מה לחזק') + '</h2>' +
            '<p>' + esc(res.holesFixed + ' מתוך ' + res.holesTotal + ' טעויות תוקנו לדעתכם · ' + res.quizOk + ' מתוך ' + res.quizTotal + ' שאלות ידעתם') + '</p></div></section>' +
          rkGapLinks(res.gaps) + rkEnd());
        rkEndClicks();
      }
    };
  }

  /* ---------- the commanders' system (#/sys/staff) ----------
     The system of its page, /apollo-system/staff/ (campus/staff.js, built into commanders.js by tools/build_maslul.py), drawn
     inside these screens: their top bar and tab bar around it, its own tabs and screens under #/sys/staff/<screen>, its own
     look in staff.css. One code for both, so nothing a commander can do there is missing here. It routes its own screens
     (it listens to the address), so while it is open the router leaves it alone. [Apollo adaptation] */
  var STF = { root: null, p: null };
  function stfOpen() { return !!(STF.root && STF.root.isConnected); }
  function stfLoad() {
    if (window.StaffSystem) return Promise.resolve();
    if (STF.p) return STF.p;
    window.STAFF_CFG = window.STAFF_CFG || {};
    window.STAFF_CFG.base = SYS_LINKS.staff + '/'; window.STAFF_CFG.site = '../'; window.STAFF_CFG.dash = SYS_LINKS.admin; window.STAFF_CFG.view = VIEW_HASH;
    if (!document.querySelector('link[data-stf]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'staff.css'; l.setAttribute('data-stf', ''); document.head.appendChild(l); }
    STF.p = new Promise(function (ok, no) {
      var sc = document.createElement('script'); sc.src = 'commanders.js';
      sc.onload = function () { if (window.StaffSystem) ok(); else no(new Error('commanders')); };
      sc.onerror = function () { sc.remove(); no(new Error('commanders')); };
      document.head.appendChild(sc);
    });
    STF.p.catch(function () { STF.p = null; });
    return STF.p;
  }
  function staffScreen() {
    if (stfOpen()) return;
    var s = state(), pr = practice(s);
    APP.innerHTML = sbar(SYS_LINKS.staff, s) + '<main class="wrap stf" id="main"><div id="stf" aria-busy="true"><p class="app-load">טוען את מערכת המפקדים…</p></div></main>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>' + tabbar(SYS_LINKS.staff, pr);
    var el = STF.root = document.getElementById('stf');
    stfLoad().then(function () { if (el.isConnected) window.StaffSystem.mount(el); }, function () {
      if (!el.isConnected) return;
      el.removeAttribute('aria-busy');
      el.innerHTML = '<div class="empty"><h1>מערכת המפקדים לא נטענה</h1><p>כדאי לבדוק את החיבור ולנסות שוב.</p><button type="button" class="btn pri" data-stf-retry>לנסות שוב</button></div>';
      el.querySelector('[data-stf-retry]').addEventListener('click', function () { STF.root = null; staffScreen(); });
    });
  }

  /* ---------- the dashboard (#/sys/admin) ----------
     The dashboard of /admin/ (admin/admin.js, built into dashboard.js by tools/build_maslul.py), drawn inside these screens the
     same way as the commanders' system: usage, course statistics, health and the backend for an admin; the course statistics
     of their own trainees for the course staff. Who sees what is decided by the database, as on its page. [Apollo adaptation] */
  var ADM = { root: null, p: null };
  function admOpen() { return !!(ADM.root && ADM.root.isConnected); }
  function admLoad() {
    if (window.AdminDash) return Promise.resolve();
    if (ADM.p) return ADM.p;
    window.ADMIN_CFG = { base: SYS_LINKS.admin + '/', site: '../', staff: SYS_LINKS.staff + '/' };
    if (!document.querySelector('link[data-adm]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'dashboard.css'; l.setAttribute('data-adm', ''); document.head.appendChild(l); }
    ADM.p = new Promise(function (ok, no) {
      var sc = document.createElement('script'); sc.src = 'dashboard.js';
      sc.onload = function () { if (window.AdminDash) ok(); else no(new Error('dashboard')); };
      sc.onerror = function () { sc.remove(); no(new Error('dashboard')); };
      document.head.appendChild(sc);
    });
    ADM.p.catch(function () { ADM.p = null; });
    return ADM.p;
  }
  function adminScreen() {
    if (admOpen()) return;
    var s = state(), pr = practice(s), on = (hint() || {}).a ? SYS_LINKS.admin : SYS_LINKS.staff;   /* the course staff come here from the commanders' system */
    APP.innerHTML = sbar(on, s) + '<main class="wrap adm" id="main"><div id="adm" aria-busy="true"><p class="app-load">טוען את לוח הבקרה…</p></div></main>' + tabbar(SYS_LINKS.staff, pr);
    var el = ADM.root = document.getElementById('adm');
    admLoad().then(function () { if (el.isConnected) { el.removeAttribute('aria-busy'); window.AdminDash.mount(el); } }, function () {
      if (!el.isConnected) return;
      el.removeAttribute('aria-busy');
      el.innerHTML = '<div class="empty"><h1>לוח הבקרה לא נטען</h1><p>כדאי לבדוק את החיבור ולנסות שוב.</p><button type="button" class="btn pri" data-adm-retry>לנסות שוב</button></div>';
      el.querySelector('[data-adm-retry]').addEventListener('click', function () { ADM.root = null; adminScreen(); });
    });
  }

  /* ---------- the campus account, as these screens read it [core] ----------
     campus.me() through campus-auth.js: the profile, the forms kept in the database, the roles. Read once and kept; the
     screens paint what they hold and ask again only when something was saved. */
  var MY = { st: 'load', me: null, p: null, edit: false, said: null };
  function acct(force) {
    var A = window.CampusAuth;
    if (!A || !A.me || (A.wanted && !A.wanted())) { MY.st = 'out'; MY.me = null; return Promise.resolve(null); }
    if (MY.p && !force) return MY.p;
    MY.p = A.me(force).then(function (m) { MY.st = m ? 'ok' : 'out'; MY.me = m || null; return MY.me; }, function () { MY.st = 'err'; return null; });
    MY.p.then(function () { MY.p = null; });
    return MY.p;
  }
  function rpc(fn, args) {
    var A = window.CampusAuth;
    if (!A || !A.rpc) { var e = new Error('no account'); e.text = 'אין חיבור לחשבון כרגע. כדאי לנסות שוב בעוד רגע.'; return Promise.reject(e); }
    return A.rpc(fn, args);
  }
  function errText(e) { var A = window.CampusAuth; return (e && e.text) || (A && A.explain ? A.explain(e) : 'משהו לא עבד. כדאי לנסות שוב בעוד רגע.'); }
  function dateOf(at) { var t = Date.parse(at); return isFinite(t) ? fmtT(t, { day: 'numeric', month: 'numeric', year: 'numeric' }) : ''; }

  /* ---------- forms: the fields of a questionnaire kept in the database, in the shape of the registration form ----------
     [{key, label, type: text | textarea | number | select, required, options, max, min, help}] (campus_private.check_form).
     fField draws one, fRead returns the answers or marks what is missing, fFail shows the server's answer by its field. */
  function fField(d, v, pre) {
    var id = pre + d.key, a = ' id="' + esc(id) + '" name="' + esc(d.key) + '"' + (d.required ? ' aria-required="true"' : '') + (d.help ? ' aria-describedby="' + esc(id) + 'h"' : '');
    var inp = d.type === 'select'
      ? '<select class="in"' + a + '><option value="">בחירה…</option>' + (d.options || []).map(function (o) { return '<option' + (String(v) === String(o) ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>'
      : d.type === 'textarea' ? '<textarea class="in" rows="4" maxlength="' + (+d.max || 1000) + '"' + a + '>' + esc(v == null ? '' : v) + '</textarea>'
      : '<input class="in" type="' + (d.type === 'number' ? 'number' : d.input || 'text') + '"' + (d.type === 'number' ? ' inputmode="numeric"' : ' maxlength="' + (+d.max || 120) + '"') +
        (d.dir ? ' dir="' + esc(d.dir) + '"' : '') + (d.autocomplete ? ' autocomplete="' + esc(d.autocomplete) + '"' : '') + (d.placeholder ? ' placeholder="' + esc(d.placeholder) + '"' : '') + ' value="' + esc(v == null ? '' : v) + '"' + a + '>';
    return '<div class="f-row" data-f="' + esc(d.key) + '"><label for="' + esc(id) + '">' + esc(d.label) + (d.required ? '<span class="req" aria-hidden="true"> *</span>' : '') + '</label>' + inp +
      (d.help ? '<small class="f-help" id="' + esc(id) + 'h">' + esc(d.help) + '</small>' : '') + '<small class="f-err" role="alert" hidden></small></div>';
  }
  function fMark(form, key, msg) {
    var row = null; [].forEach.call(form.querySelectorAll('.f-row'), function (r) { if (r.getAttribute('data-f') === key) row = r; });
    if (!row) return false;
    var er = row.querySelector('.f-err'), inp = row.querySelector('.in');
    er.hidden = !msg; er.textContent = msg || '';
    if (inp) { if (msg) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); }
    return true;
  }
  function fRead(form, defs) {
    var out = {}, bad = null;
    (defs || []).forEach(function (d) {
      var inp = form.elements[d.key], v = inp ? String(inp.value || '').trim() : '';
      fMark(form, d.key, '');
      if (!v) { if (d.required) { fMark(form, d.key, 'שדה חובה'); bad = bad || inp; } return; }
      if (d.type === 'number') {
        var n = +v;
        if (!isFinite(n) || n !== Math.floor(n) || (d.min != null && n < d.min) || (d.max != null && n > d.max)) { fMark(form, d.key, 'מספר שלם' + (d.min != null && d.max != null ? ' בין ' + d.min + ' ל-' + d.max : '')); bad = bad || inp; return; }
        out[d.key] = n;
      } else out[d.key] = v;
    });
    if (bad) { try { bad.focus(); } catch (e) {} return null; }
    return out;
  }
  function fFail(form, e, say) {                 /* the server's answer: beside its field when it names one, else in the form's line */
    var A = window.CampusAuth, k = A && A.fieldOf ? A.fieldOf(e) : '', msg = errText(e);
    if (k && fMark(form, k, msg)) { var inp = form.elements[k]; try { inp.focus(); } catch (x) {} return; }
    fSay(form, msg, 'bad');
  }
  function fSay(form, msg, tone) { var n = form.querySelector('.f-msg'); if (n) { n.hidden = !msg; n.textContent = msg || ''; n.className = 'f-msg' + (tone ? ' ' + tone : ''); } }
  function fBusy(form, on) { [].forEach.call(form.querySelectorAll('button'), function (b) { b.disabled = !!on; }); }

  /* ---------- the personal area of the campus (#/me) [core] ----------
     Everything about the learner in one place (the user, 2026-12-20): the progress in every course, and the personal
     details with their editing. The progress is read from the campus record of this browser; the details from the
     account, and saved to it (campus.register, as on the account page). */
  function myStats(s) {
    var L = 0, of = 0, X = 0, cards = 0, all = digCourses(), mine = all.filter(function (o) { return mineOf(s, o); });
    (mine.length ? mine : all).forEach(function (o) {      /* "your courses": the ones this screen lists as the learner's; all the open ones while none is started */
      if (away(o) && !inCourse(o, function () { return anyStarted(s); })) return;      /* learnt in its system, and nothing of it in the campus: not counted here */
      o.chapters.forEach(function (ch) { var p = progress(s, ch); L += p.done; of += p.of; if (p.passed) X++; });
    });
    Object.keys(s.cards || {}).forEach(function (id) { if (s.cards[id] && CH_OF[s.cards[id].topic]) cards++; });
    return { lessons: L, of: of, exams: X, cards: cards };
  }
  function myCourse(s, o) {
    return inCourse(o, function () {
      var done = 0, of = 0, st = anyStarted(s), nn = nowStep(s), dn = courseDone(s);
      var rows = C.chapters.map(function (ch) {
        var p = progress(s, ch), t = (s.topics[ch.id] || {}).test, res = t && t.of ? Math.round(100 * t.score / t.of) : t && t.pct != null ? t.pct : null;
        done += p.done; of += p.of;
        return '<li class="my-ch' + (p.passed ? ' ok' : p.started ? ' now' : '') + '"><span class="my-n num">' + (p.passed ? ic('check') : esc(ch.num)) + '</span>' +
          '<span class="grow"><b>' + esc(ch.short || ch.name || '') + '</b><small class="num">' + p.done + ' מתוך ' + p.of + ' שיעורים' + (res != null ? ' · תוצאה במבחן התרגול: ' + res : '') + '</small></span>' +
          (p.passed ? '<span class="chip ok">הושלם</span>' : p.started ? '<span class="chip sun">בלמידה</span>' : '') + '</li>';
      }).join('');
      var pct = of ? Math.round(100 * done / of) : 0, go = nn.L ? lessonHref(nn.ch, nn.L) : '#/course/' + C.id;
      if (away(o)) {                               /* [Apollo adaptation] learnt in its system: the progress that counts is there; what was learnt here before stays */
        return '<section class="card my-c" data-my="' + C.id + '" data-away><div class="my-h"><span class="grow"><b>' + esc(C.n || C.name) + '</b>' +
          '<small>לומדים במערכת הקורס. ההתקדמות שלך בקורס נמצאת באזור האישי של המערכת.</small></span>' +
          '<a class="btn pri sm" href="' + SYS_LINKS.me + '">להתקדמות במערכת הקורס</a></div>' +
          (st ? '<details class="my-d"><summary>מה שלמדת כאן בקמפוס</summary><ul class="my-l">' + rows + '</ul>' +
            '<p class="practice-note">מה שלמדת כאן לפני ההצטרפות למחזור נשמר בחשבון שלך. סגל הקורס רואה רק את מה שלומדים במערכת הקורס.</p></details>' : '') + '</section>';
      }
      return '<section class="card my-c" data-my="' + C.id + '"><div class="my-h"><span class="grow"><b>' + esc(C.n || C.name) + '</b>' +
        '<small class="num">' + (st ? done + ' מתוך ' + of + ' שיעורים · ' + dn + ' מתוך ' + C.chapters.length + ' פרקים הושלמו' : 'עוד לא התחלת') + '</small></span>' +
        '<a class="btn ' + (st ? 'pri' : 'ghost') + ' sm" href="' + (st ? go : '#/course/' + C.id) + '">' + (st ? (nn.L ? 'ממשיכים' : 'למפת הקורס') : 'לקורס') + '</a></div>' +
        '<span class="meter" role="img" aria-label="' + pct + ' אחוז מהשיעורים"><i style="width:' + pct + '%"></i></span>' +
        (st ? '<details class="my-d"' + (digCourses().filter(function (x) { return mineOf(s, x); }).length === 1 ? ' open' : '') + '><summary>פרק אחרי פרק</summary><ul class="my-l">' + rows + '</ul>' +
          '<p class="practice-note">' + PRACTICE_NOTE + '</p></details>' : '') + '</section>';
    });
  }
  function myRoles(m) {
    var rows = [], z = (m && m.campus) || {};
    if (m.is_admin) rows.push(['קמפוס חלל', 'מנהל/ת מערכת', 'sun']);
    (z.owner_of || []).forEach(function (id) { var o = COURSES[id]; rows.push([o ? o.n || o.name : id, 'אחראי/ת קורס', 'pri']); });
    if (z.commander) rows.push(['קמפוס חלל', 'מפקד/ת' + (+z.team ? ' · ' + (+z.team === 1 ? 'אדם אחד' : +z.team + ' אנשים') : ''), 'teal']);
    (m.staff || []).forEach(function (r) { rows.push(['קורס פרונטלי · ' + r.cohort, STAFF_W[r.role] || r.role, 'sun']); });
    (m.enrollments || []).forEach(function (e) {
      var st = ENR[e.status] || [e.status, ''];
      if (e.status === 'staff' && (m.staff || []).some(function (r) { return r.cohort_id === e.cohort_id; })) return;
      rows.push(['קורס פרונטלי · ' + e.cohort, st[0], st[1]]);
    });
    return rows.length ? '<div class="me-in"><small>התפקידים שלי</small><ul>' + rows.map(function (r) { return '<li><span>' + esc(r[0]) + '</span><span class="chip ' + r[2] + '">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul></div>' : '';
  }
  /* who is shown my progress (the user chose commanders in the campus, 2026-12-20): the learner is told who they are */
  function myCommanders(m) {
    var names = (((m && m.campus) || {}).commanders || []).map(function (c) { return String((c && c.name) || '').trim(); }).filter(Boolean);
    return names.length ? '<div class="me-in" id="myCmd"><small>' + (names.length === 1 ? 'המפקד/ת שלי בקמפוס' : 'המפקדים שלי בקמפוס') + '</small><p class="my-cmd"><b>' + esc(names.join(', ')) + '</b></p>' +
      '<p class="rv-dim">' + (names.length === 1 ? 'רואה' : 'רואים') + ' את ההתקדמות שלך בקורסים הדיגיטליים: שיעורים ופרקים שהושלמו, ימי הלימוד האחרונים והרצף. לא תשובות ולא תוצאות.</p></div>' : '';
  }
  var MY_BASE = [{ key: 'full_name', label: 'שם מלא', required: true, max: 80, autocomplete: 'name' },
    { key: 'phone', label: 'טלפון נייד (לא חובה)', max: 20, input: 'tel', dir: 'ltr', autocomplete: 'tel', placeholder: '0501234567' }];
  function myAcct() {
    var m = MY.me, p = (m && m.profile) || {}, name = String(p.full_name || p.display_name || '').trim() || (hint() || {}).n || '', page = '../account/index.html';
    var out = '<button class="btn ghost sm" type="button" data-my="out">יציאה מהחשבון</button>';
    if (MY.st === 'load') return '<p class="rv-dim">טוען את הפרטים מהחשבון…</p>';
    if (MY.st === 'err') return '<p><b>הפרטים לא נטענו</b></p><p class="rv-dim">לא הצלחנו להגיע לחשבון כרגע. ההתקדמות נשמרת כרגיל.</p><div class="me-acts"><button class="btn ghost sm" type="button" data-my="again">לנסות שוב</button></div>';
    if (MY.st === 'out' || !m) return '<p><b>עוד לא נכנסת לחשבון</b></p><p class="rv-dim">הפרטים האישיים נשמרים בחשבון. נכנסים עם Google.</p><div class="me-acts"><a class="btn pri sm" href="' + page + '">כניסה</a></div>';
    var mail = '<bdi>' + esc(m.email || '') + '</bdi>';
    if (!p.registered_at || p.status !== 'active') {
      var txt = p.status === 'blocked' ? 'הגישה של החשבון הזה נחסמה.' : !p.registered_at ? 'נשאר רק להיכנס לקמפוס מדף החשבון.' : m.registration_mode === 'open' ? 'ההרשמה לקמפוס נפתחה, ונשאר רק להיכנס מדף החשבון.' : 'ההרשמה התקבלה ומחכה לאישור של מנהלי הקמפוס.';
      return '<p><b>נכנסת עם ' + mail + '</b></p><p class="rv-dim">' + esc(txt) + '</p><div class="me-acts"><a class="btn ' + (p.registered_at ? 'ghost' : 'pri') + ' sm" href="' + page + '">' + (p.registered_at ? 'לדף החשבון' : 'להיכנס לקמפוס') + '</a>' + out + '</div>';
    }
    var org = (m.forms && m.forms.profile) || [];
    if (MY.edit) {
      return '<form class="cf" id="myForm" novalidate data-hold>' + MY_BASE.map(function (d) { return fField(d, p[d.key], 'my-'); }).join('') +
        org.map(function (d) { return fField(d, (p.org || {})[d.key], 'my-o-'); }).join('') +
        '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn pri sm" type="submit">לשמור</button><button class="btn ghost sm" type="button" data-my="cancel">ביטול</button></div></form>';
    }
    var kv = p.phone ? [['טלפון', '<bdi>' + esc(p.phone) + '</bdi>']] : [];
    org.forEach(function (f) { var v = (p.org || {})[f.key]; if (v != null && v !== '') kv.push([esc(f.label), esc(String(v))]); });
    return '<div class="me-id"><span class="av big" aria-hidden="true">' + esc(name.charAt(0) || '·') + '</span><span class="grow"><b>' + esc(name) + '</b><small>' + mail + '</small></span></div>' +
      (kv.length ? '<dl class="me-kv">' + kv.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>' : '') + myRoles(m) + myCommanders(m) +
      '<div class="me-acts"><button class="btn ghost sm" type="button" data-my="edit">' + ic('edit') + 'עריכת הפרטים</button>' + out + '</div>' +
      '<p class="rv-dim">את הפרטים רואים מנהלי הקמפוס. אחראי/ת של קורס ומפקד/ת בקמפוס רואים רק שם, מייל והתקדמות.</p>';
  }
  /* The line that says the details were saved is kept for a few seconds, not only painted once. Saving asks the account
     again (the name in the navigation follows), that answer draws the screen again (campus:acct), and the line was gone
     some 40 ms after it came: nobody saw it. Now every drawing inside those seconds carries it. */
  function mySaid() { return MY.said && !MY.edit && Date.now() - MY.said.at < 6000 ? '<p class="f-msg ok" role="status">' + esc(MY.said.t) + '</p>' : ''; }
  function paintMy(note) {
    var n = document.getElementById('myAcct'); if (!n) return;
    if (note) MY.said = { t: note, at: Date.now() };
    n.innerHTML = mySaid() + myAcct();
    var f = document.getElementById('myForm'); if (!f) return;
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var m = MY.me, org = (m.forms && m.forms.profile) || [], b = fRead(f, MY_BASE), o = fRead(f, org);
      if (!b || !o) return;
      fBusy(f, true); fSay(f, 'שומר…');
      rpc('register', { p_full_name: b.full_name, p_phone: b.phone || '', p_org: o, p_accept: false }).then(function (nm) {
        nm.email = m.email; MY.me = nm; MY.edit = false; paintMy('הפרטים עודכנו.');
        var A = window.CampusAuth; if (A && A.me) A.me(true).catch(function () {});          /* the name in the navigation follows */
      }, function (e) {
        fBusy(f, false); fSay(f, '');
        if (/invalid phone/.test(e.message)) fMark(f, 'phone', errText(e)); else if (/invalid name/.test(e.message)) fMark(f, 'full_name', errText(e)); else fFail(f, e);
      });
    });
    var first = f.querySelector('.in'); if (first) try { first.focus(); } catch (e) {}
  }
  function myScreen() {
    var s = state(), pr = practice(s), st = myStats(s), n = streak(s), wk = week(s), h = hint() || {}, all = digCourses();
    var mine = all.filter(function (o) { return mineOf(s, o); }), rest = all.filter(function (o) { return mine.indexOf(o) < 0; });
    function stat(tone, icn, big, label, sm) { return '<div class="me-st ' + tone + '">' + ic(icn) + '<b class="num">' + big + '</b><span>' + label + '</span><small>' + sm + '</small></div>'; }
    MY.edit = false;
    APP.innerHTML = cbar('#/me', s, pr) + '<main class="wrap me my" id="main">' +
      '<div class="hello"><h1>האזור האישי</h1><p>' + esc((h.n ? h.n + ', ' : '') + 'ההתקדמות שלך בכל הקורסים, והפרטים שלך.') + '</p></div>' +
      '<div class="cols"><div class="col-main">' +
      '<section class="me-stats my-stats" aria-label="הלמידה שלי במספרים">' +
        stat('fl', 'flame', n, n === 1 ? 'יום ברצף' : 'ימים ברצף', wk.today ? 'היום כבר נספר' : 'שיעור או חזרה היום') +
        stat('pri', 'book', st.lessons, 'שיעורים שסיימת', st.of ? 'מתוך ' + st.of + ' בקורסים שלך' : 'בקורסים הדיגיטליים') +
        stat('teal', 'trophy', st.exams, 'פרקים שהושלמו', 'עם מבחן התרגול שלהם') +
        stat('sun', 'repeat', st.cards, 'שאלות בחזרה', pr.k === 'due' ? pr.n + ' מחכות היום' : 'חוזרות כשצריך') + '</section>' +
      '<div class="sec-h"><h2>ההתקדמות שלי בקורסים</h2></div>' +
      (mine.length ? mine.map(function (o) { return myCourse(s, o); }).join('')
        : '<section class="card my-none"><b>עוד לא התחלת קורס</b><p class="rv-dim">בוחרים קורס מהרשימה, והשיעור הראשון לוקח כמה דקות.</p><a class="btn pri sm" href="#/">לקורסים שלי</a></section>') +
      (mine.length && rest.length ? '<a class="side-link" href="#/">' + ic('book') + '<span class="grow"><b>עוד קורסים בקמפוס</b><small>' + rest.length + (rest.length === 1 ? ' קורס שעוד לא התחלת' : ' קורסים שעוד לא התחלת') + '</small></span>' + ic('chev') + '</a>' : '') +
      '</div><div class="col-side">' +
      '<section class="card me-card" id="me-week"><div class="card-h"><h2>השבוע שלי</h2></div><div class="week" role="img" aria-label="' + esc(wk.say) + '">' + wk.html + '</div>' +
        '<p class="rv-dim">' + esc(wk.say) + '.</p><a class="link" href="#/practice">לסטריק</a></section>' +
      '<section class="card me-card" id="me-det"><div class="card-h"><h2>הפרטים שלי</h2></div><div id="myAcct">' + mySaid() + myAcct() + '</div></section>' +
      '<p class="me-foot">ההתקדמות בקורסים הדיגיטליים והפרטים האישיים נשמרים בחשבון שלך, ולכן הם איתך בכל מכשיר שנכנסים ממנו.</p>' +
      '</div></div></main>' + tabbar('#/me', pr);
    APP.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-my]'); if (!b || !b.hasAttribute('type')) return;
      var w = b.getAttribute('data-my');
      if (w === 'edit') { MY.edit = true; MY.said = null; paintMy(); }
      else if (w === 'cancel') { MY.edit = false; MY.said = null; paintMy(); }
      else if (w === 'again') { MY.st = 'load'; MY.said = null; paintMy(); acct(true).then(function () { paintMy(); }); }
      else if (w === 'out' && window.CampusAuth && window.CampusAuth.signOut) { b.disabled = true; window.CampusAuth.signOut(); }
    };
    var at = location.hash;
    acct(false).then(function () { if (location.hash === at && !MY.edit) paintMy(); });
  }

  /* ---------- the settings (#/settings, and #/sys/settings in the in-person system) [core] ----------
     What an account sets for itself, and the ways out: how the screens look, the account, writing to the team, and what
     is kept about the learner. Opened by the gear attached to the user button. */
  var PRIVACY = [
    'השם וכתובת המייל של חשבון Google, וטלפון אם הוספת. רואים אותם מנהלי הקמפוס.',
    'אחראי/ת של קורס דיגיטלי רואה את השם, המייל וההתקדמות של מי שרשום לקורס שלו, ולא יותר.',
    'מפקד/ת בקמפוס רואה את השם, המייל וההתקדמות בקורסים הדיגיטליים של האנשים שצורפו אליו: שיעורים ופרקים שהושלמו, ימי הלימוד האחרונים והרצף. מי המפקדים שלך כתוב באזור האישי.',
    'אחרי אישור לקורס פרונטלי: המפקד/ת האישי/ת והסגל הבכיר רואים את כל התוצאות, גם של התרגול היומי, את ההתקדמות ואת הנוכחות, ונעזרים בהן בהערכה. אף תוצאה אינה ציון רשמי בקורס. הם יכולים גם לרשום הערות, כמו פטורים ואישורים.',
    'ההתקדמות, בקורסים הדיגיטליים ובמערכת של קורס פרונטלי, נשמרת בחשבון ועוברת בין מכשירים.',
    'פנייה לצוות ובקשה לקורס חדש: רואים אותן מנהלי הקמפוס.',
    'אין במערכת מידע מסווג, ואסור להזין כזה.',
    'למחיקת החשבון והמידע שנשמר עליו כותבים לצוות, דרך "יצירת קשר".'];
  function setRow(href, icn, title, sm) { return '<a class="rowl" href="' + href + '">' + ic(icn) + '<span class="grow"><b>' + esc(title) + '</b>' + (sm ? '<small>' + esc(sm) + '</small>' : '') + '</span>' + ic('chev') + '</a>'; }
  function settingsScreen() {
    var s = state(), pr = practice(s), h = hint() || {}, sys = SP.sys, me = sys ? SYS_LINKS.me : '#/me';
    APP.innerHTML = (sys ? sbar(setHref(), s, pr) : cbar(setHref(), s, pr)) + '<main class="wrap narrow set" id="main">' +
      '<div class="hello"><h1>הגדרות</h1><p>העיצוב שלי, החשבון והדרך לפנות לצוות הקמפוס.</p></div>' +
      '<section class="card" id="mylook" aria-label="העיצוב שלי"><div class="card-h"><h2>העיצוב שלי</h2></div>' +
        '<div class="set-l set-any"><span class="grow"><b>עולמות</b><small>צבעים ורקע שמתאימים זה לזה, בלחיצה אחת.</small></span><button type="button" class="btn ghost sm" data-pick-any>' + ic('mix') + 'הפתעה</button></div>' + worldTiles() +
        '<div class="set-l"><span class="grow"><b>צבעים</b></span></div>' + lookTiles() +
        '<div class="set-l"><span class="grow"><b>רקע</b><small>מאחורי המסכים. בשיעור ובמבחן הרקע נשאר חלק.</small></span></div>' + skyTiles() +
        '<div class="set-l"><span class="grow"><b>מצב תצוגה</b><small>בהיר ליום, כהה ללילה. נשמר במכשיר הזה.</small></span>' + themeSeg() + '</div>' +
        '<div class="set-l"><span class="grow"><b>גופן</b></span></div>' + fontTiles() +
        '<p class="set-src">העיצוב נשמר בחשבון ומופיע בכל מכשיר. הצילומים ונתוני הרקעים: נאס״א. מפת הכוכבים: <bdi>d3-celestial</bdi>. מפת העולם: <bdi>Natural Earth</bdi>.</p></section>' +
        /* the sounds of the site (maslul/fx.js): its switch lives here; the layer keeps the choice and paints the button */
        (window.CampusFx ? '<section class="card" aria-label="צלילים"><div class="set-l set-sw"><span class="grow"><b>צלילים</b><small>צליל קצר בלחיצה, בתשובה ובסיום נושא. הבחירה נשמרת במכשיר הזה.</small></span>' +
          '<button type="button" class="sw" data-fx-sound aria-pressed="' + (window.CampusFx.sound() ? 'true' : 'false') + '" aria-label="' + (window.CampusFx.sound() ? 'צלילים: פועלים' : 'צלילים: כבויים') + '"><i aria-hidden="true"></i></button></div></section>' : '') +
      '<section class="card" aria-label="החשבון"><div class="card-h"><h2>החשבון</h2></div>' +
        '<div class="me-id"><span class="av big" aria-hidden="true">' + (h.n ? esc(h.n.trim().charAt(0)) : ic('user')) + '</span><span class="grow"><b>' + esc(h.n || 'החשבון שלי') + '</b><small id="setMail">' + esc(roleWord()) + '</small></span></div>' +
        setRow(me, 'user', 'האזור האישי', 'ההתקדמות שלי, הפרטים שלי ועריכה שלהם') +
        (sys ? '' : setRow('#/in-person', 'users', 'קורסים פרונטליים', 'בקשת הצטרפות למערכת של קורס שמתקיים בכיתה')) +
        '<div class="me-acts"><button class="btn ghost sm" type="button" data-set="out">' + ic('out') + 'יציאה מהחשבון</button></div></section>' +
      '<section class="card" aria-label="פנייה לצוות"><div class="card-h"><h2>פנייה לצוות הקמפוס</h2></div>' +
        setRow('#/contact', 'mail', 'יצירת קשר', 'שאלה, תקלה באתר, חשבון והרשאות, רעיון לשיפור') +
        setRow('#/request-course', 'plus', 'בקשה לקורס חדש', 'שאלון קצר על הקורס שרוצים להוסיף לקמפוס') + '</section>' +
      '<details class="card how"><summary>מה נשמר עליי, ומי רואה את זה</summary><ul>' + PRIVACY.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></details>' +
      '</main>' + tabbar(sys ? SYS_LINKS.me : '#/me', pr);
    APP.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-set="out"]');
      if (b && window.CampusAuth && window.CampusAuth.signOut) { b.disabled = true; window.CampusAuth.signOut(); }
    };
    var at = location.hash;
    acct(false).then(function (m) { var n = document.getElementById('setMail'); if (n && m && m.email && location.hash === at) n.innerHTML = '<bdi>' + esc(m.email) + '</bdi>' + (roleWord() ? ' · ' + esc(roleWord()) : ''); });
  }

  /* ---------- writing to the campus team: a message (#/contact), the request for a new course (#/request-course) [core] ----------
     New courses are built by the campus team, so whoever wants one fills a short questionnaire (which unclassified course,
     its field, the unit, who learns). Both questionnaires are kept in the database (settings form:contact and
     form:course_request, edited by an admin with no change of code) and sent with campus.send_inquiry; the answer of the
     team shows in the list under the form (campus.my_inquiries). */
  var INQ_ST = { 'new': ['התקבלה', 'sun'], in_work: ['בטיפול', 'pri'], done: ['טופלה', 'ok'] };
  var INQ_OK = 'הקורס שאני מבקש/ת בלתי מסווג (בלמ״ס), ולא כתבתי כאן מידע מסווג, מספרי יחידות או שמות מבצעיים.';
  function inqTitle(q) {
    var d = q.details || {};
    return q.kind === 'course' ? String(d.title || 'בקשה לקורס חדש') : String(d.topic || 'פנייה') + (d.text ? ': ' + String(d.text).slice(0, 70) + (String(d.text).length > 70 ? '…' : '') : '');
  }
  function inqList(list, kind) {
    var mine = (list || []).filter(function (q) { return q.kind === kind; });
    if (!mine.length) return '';
    return '<section class="card" aria-label="הפניות שלי"><div class="card-h"><h2>' + (kind === 'course' ? 'הבקשות שלי' : 'הפניות שלי') + '</h2></div><ul class="inq-l">' + mine.map(function (q) {
      var st = INQ_ST[q.status] || [q.status, ''];
      return '<li data-inq="' + (+q.id || 0) + '"><div class="row"><b class="grow">' + esc(inqTitle(q)) + '</b><span class="chip ' + st[1] + '">' + esc(st[0]) + '</span></div><small class="num">' + esc('נשלחה ב-' + dateOf(q.created_at)) + '</small>' +
        (q.reply ? '<p class="inq-r"><b>תשובת הצוות: </b>' + esc(q.reply) + '</p>' : '') + '</li>';
    }).join('') + '</ul></section>';
  }
  function inquiryScreen(kind) {
    var s = state(), pr = practice(s), at = location.hash, course = kind === 'course';
    APP.innerHTML = cbar(at, s, pr) + '<main class="wrap narrow inq" id="main">' +
      '<div class="hello"><h1>' + (course ? 'בקשה לקורס חדש' : 'יצירת קשר') + '</h1><p>' + (course
        ? 'קורסים חדשים בקמפוס נבנים יחד עם צוות הקמפוס. כמה שאלות קצרות על הקורס, והצוות חוזר אליך עם תשובה כאן.'
        : 'שאלה, תקלה או רעיון: כותבים כאן לצוות הקמפוס, והתשובה מופיעה בעמוד הזה.') + '</p></div>' +
      '<div id="inq"><p class="mut">טוען את הטופס…</p></div><div id="inqMine"></div></main>' + tabbar('', pr);
    var box = document.getElementById('inq'), mineBox = document.getElementById('inqMine');
    function gone() { return location.hash !== at || !box.isConnected; }
    function note(title, text, more) { box.innerHTML = '<section class="card inq-n"><b>' + esc(title) + '</b><p class="rv-dim">' + esc(text) + '</p>' + (more || '') + '</section>'; }
    function list() { return rpc('my_inquiries').then(function (l) { if (!gone()) mineBox.innerHTML = inqList(l, kind); }, function () {}); }
    function form(m) {
      var defs = (m.forms && m.forms[course ? 'course_request' : 'contact']) || [], p = m.profile || {};
      if (!defs.length) return note('הטופס ייפתח בקרוב', 'תיבת הפניות של הקמפוס עוד בהקמה. בינתיים אפשר לפנות לצוות בדרך שבה קיבלת את הקישור לאתר.');
      if (p.status === 'blocked') return note('החשבון חסום', 'אי אפשר לשלוח פניות מהחשבון הזה.');
      if (course && (p.status !== 'active' || !p.registered_at)) return note('הבקשה נפתחת לחשבון רשום', 'בקשה לקורס חדש שולחים אחרי שהחשבון פעיל. שאלות אפשר לשלוח כבר עכשיו.', '<div class="me-acts"><a class="btn ghost sm" href="#/contact">ליצירת קשר</a></div>');
      box.innerHTML = '<form class="card cf" id="inqForm" novalidate data-hold>' + defs.map(function (d) { return fField(d, '', 'inq-'); }).join('') +
        (course ? '<label class="f-check" data-f="_ok"><input type="checkbox" name="_ok"><span>' + esc(INQ_OK) + '</span></label><small class="f-err" role="alert" id="inqOkErr" hidden></small>' : '') +
        '<p class="f-msg" role="status" hidden></p><div class="f-actions"><button class="btn pri" type="submit">' + (course ? 'לשלוח את הבקשה' : 'לשלוח') + '</button></div>' +
        '<p class="rv-dim">' + (course ? 'הבקשה מגיעה למנהלי הקמפוס, יחד עם השם והמייל שלך.' : 'הפנייה מגיעה למנהלי הקמפוס, יחד עם השם והמייל שלך.') + '</p></form>';
      var f = document.getElementById('inqForm');
      f.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var ans = fRead(f, defs), okErr = document.getElementById('inqOkErr'), ok = !course || f.elements._ok.checked;
        if (okErr) { okErr.hidden = ok; okErr.textContent = ok ? '' : 'כדי לשלוח צריך לסמן את האישור.'; }
        if (!ans || !ok) { if (ans && !ok) f.elements._ok.focus(); return; }
        fBusy(f, true); fSay(f, 'שולח…');
        rpc('send_inquiry', { p_kind: kind, p_answers: ans, p_confirm: !!course }).then(function () {
          if (gone()) return;
          box.innerHTML = '<section class="card inq-ok" role="status"><span class="done-ic ok">' + ic('check') + '</span><b>' + (course ? 'הבקשה נשלחה' : 'הפנייה נשלחה') + '</b>' +
            '<p class="rv-dim">' + (course ? 'צוות הקמפוס יעבור על הבקשה ויחזור אליך. התשובה תופיע כאן, ברשימת הבקשות שלך.' : 'צוות הקמפוס יענה כאן, ברשימת הפניות שלך.') + '</p>' +
            '<div class="me-acts"><button class="btn ghost sm" type="button" id="inqMore">' + (course ? 'בקשה נוספת' : 'פנייה נוספת') + '</button><a class="btn ghost sm" href="#/">לקורסים שלי</a></div></section>';
          document.getElementById('inqMore').addEventListener('click', function () { form(m); });
          list();
        }, function (e) { if (gone()) return; fBusy(f, false); fSay(f, ''); fFail(f, e); });
      });
    }
    acct(false).then(function (m) {
      if (gone()) return;
      if (MY.st === 'err') return note('הטופס לא נטען', 'לא הצלחנו להגיע לחשבון כרגע.', '<div class="me-acts"><a class="btn ghost sm" href="">לנסות שוב</a></div>');
      if (!m) return note('כדי לכתוב לצוות צריך להיכנס לחשבון', 'הפנייה נשלחת מהחשבון שלך, כדי שנדע למי לענות.', '<div class="me-acts"><a class="btn pri sm" href="../account/index.html">כניסה</a></div>');
      form(m); list();
    });
  }

  /* ---------- the management of the campus (#/manage/…) [core] ----------
     For an admin: people and permissions, the courses, the inquiries. For who is responsible for a course: the learners
     of that course. For a commander of the campus: their own people and the progress of each. The screens are maslul/manage.js, loaded only for who manages and drawn inside these screens; it routes
     its own tabs under #/manage (it listens to the address), so while it is open the router leaves it alone. Who may do
     what is decided by the database (docs/campus-roles.md); the account note only decides whether the row is shown. */
  var MNG = { root: null, p: null };
  function mngOpen() { return !!(MNG.root && MNG.root.isConnected); }
  function mngLoad() {
    if (window.CampusManage) return Promise.resolve();
    if (MNG.p) return MNG.p;
    MNG.p = new Promise(function (ok, no) {
      var sc = document.createElement('script'); sc.src = 'manage.js';
      sc.onload = function () { if (window.CampusManage) ok(); else no(new Error('manage')); };
      sc.onerror = function () { sc.remove(); no(new Error('manage')); };
      document.head.appendChild(sc);
    });
    MNG.p.catch(function () { MNG.p = null; });
    return MNG.p;
  }
  /* the management screens handled something: the number beside their row follows, in place (nothing is drawn again),
     and the account note is read again so the next screen shows the same number */
  function inboxShow(n) {
    [].forEach.call(document.querySelectorAll('#sideNav .nav-i[href="#/manage"],.tabbar .tab[href="#/manage"]'), function (a) {
      var b = a.querySelector('.badge');
      if (!n) { if (b) b.remove(); return; }
      if (!b) { b = document.createElement('span'); b.className = 'badge'; a.appendChild(b); }
      if (b.textContent !== String(n)) { b.textContent = n; b.setAttribute('aria-label', n + ' מחכים לטיפול'); }
    });
    var h = hint() || {}, A = window.CampusAuth;
    if ((+h.ib || 0) !== n && A && A.me) A.me(true).catch(function () {});
  }
  function manageScreen() {
    if (mngOpen()) return;
    var s = state(), pr = practice(s);
    if (!manages()) {            /* the address without the role: say so, with the way back (the database would refuse anyway) */
      APP.innerHTML = cbar('#/manage', s, pr) + '<main class="wrap narrow" id="main"><div class="empty"><span class="done-ic sun">' + ic('key') + '</span><h1>מסכי הניהול פתוחים למנהלי הקמפוס, לאחראי קורס ולמפקדים</h1>' +
        '<p>אם קיבלת תפקיד כזה ועוד לא רואים אותו כאן, יציאה וכניסה מחדש לחשבון מרעננת את ההרשאות.</p><a class="btn pri" href="#/">לקורסים שלי</a></div></main>' + tabbar('', pr);
      return;
    }
    APP.innerHTML = cbar('#/manage', s, pr) + '<main class="wrap mng" id="main"><div id="mng" aria-busy="true"><p class="app-load">טוען את מסכי הניהול…</p></div></main>' + tabbar('#/manage', pr);
    var el = MNG.root = document.getElementById('mng');
    mngLoad().then(function () {
      if (!el.isConnected) return;
      el.removeAttribute('aria-busy');
      window.CampusManage.mount(el, { esc: esc, ic: ic, hint: hint, rpc: rpc, errText: errText, dateOf: dateOf, acct: acct, waiting: inboxShow,
        courseName: function (id) { var o = COURSES[id]; return o ? o.n || o.name : ''; }, built: function (id) { return !!COURSES[id]; },
        courseIds: function () { return CAT.map(function (e) { return e.id; }); }, day: dayKey });
    }, function () {
      if (!el.isConnected) return;
      el.removeAttribute('aria-busy');
      el.innerHTML = '<div class="empty"><h1>מסכי הניהול לא נטענו</h1><p>כדאי לבדוק את החיבור ולנסות שוב.</p><button type="button" class="btn pri" data-mng-retry>לנסות שוב</button></div>';
      el.querySelector('[data-mng-retry]').addEventListener('click', function () { MNG.root = null; manageScreen(); });
    });
  }

  /* ---------- the router ---------- */
  function route(force) {
    var h = location.hash || '#/', m, sys = /^#\/sys(\/|$)/.test(h), was = SP, wasC = C, ch;
    dropLeave();
    APP.onclick = null; APP.onkeydown = null;
    SP = sys ? SYS : DIG;
    /* the course of the screen: the in-person system is Apollo's; a chapter, an exam or media belong to the course of
       their chapter, a course home to its course, and the rest of the campus to the course the learner is in */
    use(sys ? COURSES[SYS_COURSE] : courseNow(digState()));
    if ((m = /^#\/(?:sys\/)?(?:lesson|exam|media)\/([a-z]{2,3}\d\d)\//.exec(h + '/'))) {
      ch = CH_OF[m[1]];
      if (!sys && away(ch)) { location.replace('#/sys' + h.slice(1)); return; }      /* [Apollo adaptation] learnt in its system: the same screen there */
      if (sys ? ch !== COURSES[SYS_COURSE] : !seen(ch) || locked(ch)) { location.replace(sys ? '#/sys/course' : '#/'); return; }   /* a chapter of no course here */
      use(ch);
    } else if ((m = /^#\/course\/([a-z][a-z0-9]*)$/.exec(h))) {
      if (away(COURSES[m[1]])) { location.replace('#/sys/course'); return; }         /* [Apollo adaptation] the map of the course, in its system */
      if (!seen(COURSES[m[1]]) || locked(COURSES[m[1]])) { location.replace('#/'); return; }
      use(COURSES[m[1]]);
    }
    if (SP !== was || C !== wasC) VIEW = { part: null, chapter: null };
    if (sys && !member()) { SP = DIG; use(courseNow(digState())); sysGate(); }
    else if ((m = /^#\/(?:sys\/)?lesson\/([a-z]{2,3}\d\d)\/(open|sum|L\d+)(?:\/s(\d+))?$/.exec(h))) chapterScreen(m[1], m[2], m[3] ? +m[3] : null);
    else if ((m = /^#\/(?:sys\/)?exam\/([a-z]{2,3}\d\d)$/.exec(h))) exam(m[1]);
    else if ((m = /^#\/(?:sys\/)?media\/([a-z]{2,3}\d\d)\/(podcast|slides|notebook)$/.exec(h))) mdScreen(m[1], m[2]);   /* nlm-media */
    else if (h === '#/sys/course') course();
    else if (h === '#/sys/schedule') scheduleScreen();
    else if (h === '#/sys/checkin') checkinScreen();
    else if (h === '#/sys/practice') practiceSys();
    else if (h === '#/sys/practice/go') practiceRun(null);
    else if ((m = /^#\/sys\/practice\/ch\/(apollo-\d\d)$/.exec(h))) practiceRun(m[1]);
    else if (h === '#/sys/me') meScreen(false);
    else if (h === VIEW_HASH) meScreen(true);
    else if ((m = /^#\/sys\/exam\/part\/(p\d)$/.exec(h))) partExam(m[1]);
    else if (h === '#/sys/riki') rkScreen(null, null);
    else if ((m = /^#\/sys\/riki\/(apollo-\d\d)\/(t\d+)$/.exec(h))) rkScreen(m[1], m[2]);
    else if (h === SYS_LINKS.staff || h.indexOf(SYS_LINKS.staff + '/') === 0) staffScreen();
    else if (h === SYS_LINKS.admin || h.indexOf(SYS_LINKS.admin + '/') === 0) adminScreen();
    else if (h === '#/settings' || h === '#/sys/settings') settingsScreen();
    else if (sys) sysHome();
    else if (h === '#/practice') streakScreen();
    else if (h === '#/practice/go' || h === '#/practice/more') practiceScreen(h === '#/practice/more');
    else if (h === '#/me') myScreen();
    else if (h === '#/contact') inquiryScreen('contact');
    else if (h === '#/request-course') inquiryScreen('course');
    else if (h === '#/manage' || h.indexOf('#/manage/') === 0) manageScreen();
    else if (h === '#/in-person') inPerson();
    else if (/^#\/course\/[a-z][a-z0-9]*$/.test(h)) course();
    else campus();
    markNav();
    APP.removeAttribute('aria-busy');
  }
  var lastHash = null, PREV = '';                 /* PREV: the screen before this one (a practice session closes back to it) */
  function go() {
    var h = location.hash; if (h !== lastHash) { PREV = lastHash || ''; lastHash = h; window.scrollTo(0, 0); }
    if (lookRaw() !== LOOK_SEEN) lookShow();                                  /* picked on another device, and arrived with the sync */
    route();
  }
  /* a lesson, a talk with Riki, the commanders' system, the dashboard or the management of the campus in the middle is not
     drawn again, and neither is a screen with a form somebody is filling (data-hold) */
  function quiet() { return !document.body.classList.contains('in-player') && !RK.S && !stfOpen() && !admOpen() && !mngOpen() && !document.querySelector('[data-hold]'); }
  /* The screens hold no course material; data/ does, and the server's door opens it only with a current sign-in. A browser
     that signed in before gets these screens at once, also after the door's cookie ran out (an hour), and the cookie is
     renewed here, in the background, instead of a trip through the account page and back. */
  function authReady() {
    return new Promise(function (ok) {
      var t = Date.now();
      (function wait() { if (window.CampusAuth && window.CampusAuth.door) ok(window.CampusAuth); else if (Date.now() - t > 8000) ok(null); else setTimeout(wait, 30); })();
    });
  }
  /* to the account page, which signs in, or says why the account is not open (waiting for approval, blocked), and then
     comes back to this screen; it stops after two returns that the door refused, and explains (campus/account.js) */
  function toAccount() { location.replace('../account/?next=' + encodeURIComponent(location.pathname + location.hash)); }
  function loadData() {
    function get() { return fetch('data/catalog.json', { cache: 'no-cache', credentials: 'same-origin' }); }
    return get().then(function (r) {
      if (r.status !== 401 && r.status !== 403) return r;
      return authReady().then(function (A) { return A ? A.door() : false; }).then(function (inside) {
        if (!inside) { toAccount(); return new Promise(function () {}); }        /* not signed in (any more): sign in, then back here */
        return get().then(function (r2) {
          if (r2.status === 401 || r2.status === 403) { toAccount(); return new Promise(function () {}); }   /* 403: signed in, but the account is not open (yet) */
          return r2;
        });
      });
    }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (cat) {
      LOOKS = LOOKS.slice(0, 1).concat(cat.looks || []); SKIES = SKIES.slice(0, 1).concat(cat.skies || []); WORLDS = cat.worlds || [];
      /* then the outline of every course in it (a few KB each) */
      return Promise.all((cat.courses || []).map(function (e) {
        return fetch('data/' + e.id + '.json', { cache: 'no-cache', credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
          .then(function (o) { return { e: e, o: o }; });
      }));
    }).then(function (all) {
      all.forEach(function (x) {
        x.o.cat = x.e; COURSES[x.e.id] = x.o; CAT.push(x.e);
        x.o.chapters.forEach(function (ch) { ch.course = x.e.id; CH_OF[ch.id] = x.o; });
      });
      if (!COURSES[SYS_COURSE]) throw new Error('no ' + SYS_COURSE);
      lookShow();
      return all;
    });
  }
  /* ---------- a new version of the site (asked 2026-12-21) ----------
     The app is one page that never loads again by itself, so a tab opened before a deploy kept showing the old code.
     The build writes its id into <meta name="campus-build"> (tools/build_web.sh). When the tab comes back to the front,
     and now and then on a change of screen, the page's own address is asked again (no-store) and the two ids compared.
     A new version is never applied under the hand: the page loads again only on a change of screen that lands on a
     regular screen (quiet(): no lesson, exam or practice session open, nothing held), after the progress is sent. */
  var FRESH = { id: (document.querySelector('meta[name="campus-build"]') || {}).content || '', at: 0, stale: false, busy: false, going: false };
  function freshCheck(gap) {
    if (!FRESH.id || FRESH.id === 'dev' || FRESH.stale || FRESH.busy || Date.now() - FRESH.at < gap) return;
    FRESH.busy = true; FRESH.at = Date.now();
    fetch('./?build=' + FRESH.at, { cache: 'no-store', credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var m = /<meta name="campus-build" content="([\w.-]+)"/.exec(t || '');
      if (m && m[1] !== FRESH.id && m[1] !== 'dev') FRESH.stale = true;
    }).catch(function () {}).then(function () { FRESH.busy = false; });
  }
  function freshApply() {
    if (!FRESH.stale || FRESH.going || !quiet()) return false;
    FRESH.going = true;
    var sent = window.CampusSync && window.CampusSync.flush ? window.CampusSync.flush() : null;
    Promise.race([Promise.resolve(sent).catch(function () {}), new Promise(function (ok) { setTimeout(ok, 1500); })]).then(function () { location.reload(); });
    return true;
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') freshCheck(30000); });
  function start() {
    loadData().then(function (d) {
      digBind(); use(courseNow(digState())); go();
      window.addEventListener('hashchange', function () { go(); if (!freshApply()) freshCheck(180000); });
      document.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-theme-set],[data-theme-flip]'); if (!b) return;
        setTheme(b.hasAttribute('data-theme-flip') ? (R.getAttribute('data-theme') === 'light' ? 'dark' : 'light') : b.getAttribute('data-theme-set'));
      });
      document.addEventListener('click', function (e) {                       /* the settings, "העיצוב שלי" */
        var b = e.target.closest && e.target.closest('[data-pick],[data-pick-any]'); if (!b) return;
        var q = b.getBoundingClientRect(), x = e.clientX || q.left + q.width / 2, y = e.clientY || q.top + q.height / 2, v, k = lookNow();
        if (b.hasAttribute('data-pick')) { v = b.getAttribute('data-pick').split(':'); lookPick(v[0], v[1], x, y); return; }
        function any(list, not) { var o = list.filter(function (l) { return l.id !== not; }); return o[Math.floor(Math.random() * o.length)].id; }
        lookSet({ c: any(LOOKS, k.c), b: any(SKIES.slice(1), k.b), f: k.f }, null, x, y);          /* a surprise: colours and a sky */
      });
      document.addEventListener('campus:acct', function () { if (quiet()) route(); });          /* the account note arrived: the name */
      /* the progress of the account arrived on a new device (campus-sync.js): the screen is drawn again from it, never
         reloaded under the hand; a lesson in the middle holds the record it opened with, so it alone starts again from it */
      document.addEventListener('campus:restored', function () { lookShow(); digBind(); if (quiet()) route(); else if (document.body.classList.contains('in-player')) location.reload(); });
      window.addEventListener('pageshow', function (e) { if (e.persisted && quiet()) route(); });
      window.addEventListener('storage', function (e) {
        if (e.key === 'campus:theme' && e.newValue) setTheme(e.newValue);
        else if (e.key === LOOK_KEY) lookShow();
        else if ((e.key === STATE_KEY || e.key === DIG_KEY || (SP.sys && /^campus:/.test(e.key || ''))) && quiet()) route();
      });
    }).catch(function (e) { console.error(e && e.stack);
      APP.innerHTML = '<main class="wrap"><div class="empty"><h1>הקמפוס לא נטען</h1><p>כדאי לרענן את העמוד בעוד רגע.</p><a class="btn pri" href="">לרענן</a></div></main>';
      APP.removeAttribute('aria-busy');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
