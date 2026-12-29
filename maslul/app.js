/* The campus: ONE app for everything behind the sign-in. The digital courses are at #/, the in-person system of Apollo at #/sys.
   Every screen is one address (#/...), registered only in route(). The names of the places stand only in places() and
   menuRows(); bar() and tabbar() draw them. The rules for every change: CLAUDE.md. The lesson: docs/lesson.md.
     #/                       "הקורסים": the photograph of the chosen course fills the screen, with where it goes on, the round
                              windows of the courses, and the daily practice. The first visit asks one question (firstVisit)
     #/courses                all the courses, when they are many for the row at home
     #/course/<course>        a course: the wheel of its chapters, each a round window; the chosen one fills the screen
     #/lesson/<chapter>/<place>   a chapter in one scroll at a time (lesson.js): open (its film and the whole of it at a
                              glance), L<k> (one topic: film, steps, challenge, three things to take, a quiz of five; /s<n>
                              is a step in it), sum (the summary, the concept map, the task, the way to the exam), and
                              fast, the fast track: the film of every topic and what to take from it, on one page (/s<n>: topic n)
     #/exam/<chapter>         the practice exam of a chapter ("מבחן תרגול", from 70), and /gaps, the round on what was missed
     #/practice               "תרגול יומי": one daily practice for all the digital courses, and the launcher that its days build (PADS);
                              /go runs today's session, /more five more questions, /launchers all seven of them
     #/me                     "ההתקדמות שלי": how far I am in every course, a star for every chapter
     #/settings               the daily practice, films and sounds, my account
     #/settings/look          the look of the campus (docs/looks.md): light or dark, background, colours, font, how a topic is read
     #/contact, #/request-course   a message to the campus team, and the request for a new course (a short questionnaire)
     #/messages               what the campus team or the learner's manager wrote to them (sent from #/manage/messages)
     #/manage                 for admins, course owners and commanders: people and permissions, courses, a commander's people, inquiries (maslul/manage.js)
     #/in-person              the in-person courses, kept apart: each has its own system (schedule, attendance, practice)
   The in-person system of Apollo is "a campus of one course" in the same screens:
     #/sys                    its home: what is on now (the course calendar), today's attendance, and where the course goes on
     #/sys/course, #/sys/lesson/<chapter>/<place>, #/sys/exam/<chapter>   the same screens, on the record of the in-person
                              system (the keys its chapter pages keep), so its commanders see the progress
     #/sys/schedule, #/sys/checkin   the course calendar and the trainee's attendance
     #/sys/practice           the course's own daily practice (the ladder of 3, 7, 14, 30 days); /go runs today's
                              session, /ch/<apollo-NN> extra practice of one chapter
     #/sys/me                 the same "ההתקדמות שלי" on the record of the system: a star for every chapter, what is worth
                              strengthening, and rows that open (every topic, the exams, the memory, the time)
     #/sys/riki               Riki: teach a topic to a virtual student and see what is still missing; /<apollo-NN>/<tk> is one
                              topic, and /go after it the talk itself
     #/sys/staff, #/sys/admin   the commanders' system and the dashboard (campus/staff.js, admin/admin.js, mounted here)
   Content: data/<course>.json, and the questions of the daily practice: data/<course>-cards.json and data/<course>-cards/<chapter>.json
   (tools/build_maslul.py), the campus pack of a chapter (hub/packs/<course>/<chapter>.json) and its lessons
   (lessons/<course>/<chapter>.json, tools/build_lessons.py).
   Progress: one record (localStorage etz7-state:solo: topics, cards with their spaced repetition, evidence, days), read and
   written only through state() and change().
   [core] the campus screens are the method of every digital course; nothing there belongs to one course but its data.
   [Apollo adaptation] #/sys: the in-person system of Apollo (its record, calendar, attendance and links). */
(function () {
  'use strict';
  var R = document.documentElement, APP = document.getElementById('app');
  /* on which side the bar of the scroll stands, where it has a width of its own: body and #bg reach under it (app.css) */
  if (window.ResizeObserver) new ResizeObserver(function () { R.classList.toggle('bar-left', R.getBoundingClientRect().left > 0); }).observe(R);
  /* ?to=<screen>: the site's address and the server's door (an address of the previous version) send people here with it;
     it becomes the address of that screen, so there is ONE address per screen (#/...), and a reload stays there. */
  (function () {
    var m = /[?&]to=([\w%\/-]+)/.exec(location.search), h = /^#\//.test(location.hash) ? location.hash : '';
    if (!m) return;
    try { m[1] = decodeURIComponent(m[1]); } catch (e) { return; }          /* a server may write "/" as %2F */
    try { history.replaceState(null, '', location.pathname + (h || '#/' + m[1].replace(/^\/+|\/+$/g, ''))); } catch (e) { /* ignore */ }
  })();
  var STATE_KEY = 'etz7-state:solo', DAY = 864e5;
  var C = null;                                   /* the course outline of the screen that is open (route() picks it) */
  /* ---------- the courses of the campus [core] ----------
     The campus holds many digital courses (data/catalog.json, built from courses/courses.json by tools/build_maslul.py;
     adding one: docs/adding-a-course.md). Each has its outline (data/<course>.json); a chapter id (ap01) carries the
     course's own prefix, so one record and one daily practice hold the chapters of every course. A course in "draft" is
     shown to admins only, to check it on the live site before it opens. The in-person system (#/sys) is Apollo's. */
  var CAT = [];                                   /* the catalog, in order */
  var SYS_COURSE = 'apollo';                      /* [Apollo adaptation] the course of the in-person system */
  var NONE = { id: '', name: '', parts: [], chapters: [], cat: { id: '', name: '', status: '' } };      /* an account that sees no course yet */
  var COURSES = {};                               /* course id -> outline (with .cat, its catalog row) */
  var CH_OF = {};                                 /* chapter id -> the outline of its course */
  /* Who sees a course and who learns it is decided in the database (docs/campus-roles.md, "רמות הגישה"), and the door of the
     materials (server/gate.mjs) asks it too. The account note (campus/auth.js) carries the answer: s the courses this account
     sees, k the ones it may learn, q those it may ask for, w asked and waits, n asked and was not approved, lv the kind of a course that was
     changed in the management, e enrolled in, o responsible for, h hidden (shown only to who has access), x not open to all.
     A course that is seen and may not be learnt is locked: its window stands grey, and opens the screen that asks for access
     (lockedCourse). Until the database has these levels, h and x alone decide, and a locked course is by invitation. */
  function cz() { return (hint() || {}).cz || {}; }
  function has(list, id) { return (list || []).indexOf(id) >= 0; }
  function runs(c) { return !!(hint() || {}).a || has(cz().o, c.cat.id); }          /* an admin, or responsible for this course */
  function seen(c) {
    if (!c) return false;
    var z = cz(), id = c.cat.id;
    if (c.cat.status === 'draft') return !!(hint() || {}).a;
    return c.cat.status === 'live' && (runs(c) || (z.s ? has(z.s, id) : !has(z.h, id)));
  }
  function locked(c) { var z = cz(); return !!c && !runs(c) && (z.k ? !has(z.k, c.cat.id) : has(z.x, c.cat.id) && !has(z.e, c.cat.id)); }
  /* The two kinds of courses (the user, 2026-12-24): 'base', a first acquaintance with a whole field, and 'deep', everything about
     one subject. "level" in courses/courses.json, unless the management screens say otherwise. Wherever courses stand together the
     name of each kind stands over them, and the deep ones are named also while a learner has none (the user, 2026-12-27) */
  var KINDS = [['base', 'קורסי בסיס', 'היכרות ראשונה עם תחום שלם.'], ['deep', 'קורסי העמקה', 'הכול על נושא אחד, מקצה לקצה.']];
  function courseKind(c) { return ((cz().lv || {})[c.cat.id] || c.cat.level) === 'deep' ? 'deep' : 'base'; }
  function byKind(list) {                        /* in order: {k, n: the name over the group, say: what this kind is, l: its courses} */
    return KINDS.map(function (k) { return { k: k[0], n: k[1], say: k[2], l: list.filter(function (c) { return courseKind(c) === k[0]; }) }; })
      .filter(function (g) { return g.l.length || g.k === 'deep' && list.length; });
  }
  /* [Apollo adaptation] A trainee of the in-person course learns its course in the course system only (the user,
     2026-12-20: trainees and self-learners are two separate audiences, and the staff of the course see only the record
     of the system). For such an account the campus does not list that course, and every address of its lessons leads
     to the system (route()); until another course is begun, the home says where the course is (step()). The staff, an admin and who runs the digital course keep both, and the
     campus record that such an account already has stays as it is. */
  function away(c) { var h = hint() || {}; return !!c && c === COURSES[SYS_COURSE] && !!h.t && !h.a && !h.s && !h.g && !runs(c); }
  function courseHref(c) { return away(c) ? '#/sys' : '#/course/' + c.id; }
  function manages() { var h = hint() || {}; return !!(h.a || h.o || h.cm); }       /* the management screens (#/manage): an admin, who is responsible for a course, a manager of people */
  function manageWord(long) { var h = hint() || {}; return h.a || h.o ? (long ? 'ניהול הקמפוס' : 'ניהול') : 'האנשים שלי'; }   /* the row's name: an account that is only a manager has its people there */
  function digCourses() { return CAT.map(function (e) { return COURSES[e.id]; }).filter(function (c) { return seen(c) && !locked(c); }); }
  function shownCourses() { return CAT.map(function (e) { return COURSES[e.id]; }).filter(function (c) { return seen(c) && !away(c); }); }   /* with the locked ones, for the list. Digital courses only: the in-person system is never a window among them (the user, 2026-12-24) */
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
    var op = openSeen(), last = Object.keys(op).sort(function (a, b) { return op[b] - op[a]; })[0];      /* only an opening was read so far: the course it opens */
    if (last && here(CH_OF[last])) return CH_OF[last];
    return open[0] || digCourses()[0] || sys || C || shownCourses()[0] || NONE;
  }
  function inCourse(c, fn) { var was = C; use(c); try { return fn(); } finally { use(was); } }
  var CARDS = null;                               /* id -> review question, for the daily practice */
  var LATER = {};                                 /* chapter -> the other questions of its ideas (promise): later() */
  var FITTED = false;                             /* the learner's questions were set against the ones there are now (fitCards) */
  var PACKS = {};                                 /* chapter id -> pack (promise), loaded when a lesson opens */
  var VIEW = {};                                  /* what the course screen shows: the chapter that was chosen on it, or the one the learner came back from */
  var LEAVE = null;                               /* what the open screen must undo when another one opens */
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
    mic: '<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.500v3"/>',
    send: '<path d="M12 19.500v-15M5.500 11 12 4.500 18.500 11"/>',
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
  IC.grow = '<path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/>';      /* on the whole screen: the same sign as on a simulation (deck() in engine/campus.js) */
  IC.view = '<path d="m10.5 4.5 10.3 15M20.3 4.5v2.4c0 2.5-1.1 4-3.4 5.3M11 19.5v-2.4c0-2.5 1-4 3-5.4M2.6 11.5l5.5 8M7.8 11.5v1.2c0 1.4-.6 2.2-1.8 2.9M2.9 19.5v-1.2c0-1.4.5-2.2 1.6-3"/>';      /* two letters, a small one and a large one: how the text is shown */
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
  /* a sentence that may carry formulas (a question, an answer, an explanation): inside the Hebrew a formula is one piece, read
     from left to right, and a short one is not split between two lines. A bracket of the sentence itself stays outside it.
     What is found in the middle of an expression grows to the whole of it (c/(2B), R/(R+h), L2A, Sentinel-2A): a part that stands alone turns
     round with the rest, and c/(2B) is read as (2B)/c. tools/e2e_order.mjs looks at every text */
  var FML = (function () {
    var a = 'A-Za-z\\u0370-\\u03FF\\u00B5', fn = '(?:sin|cos|tan|cot|ln|log|exp)[²³]?\\s(?=[' + a + '0-9√(])';      /* cos φ is one thing, although there is a space in it */
    var t = '(?:' + fn + '|[^\\s\\u0590-\\u05FF,.:;?!"]|[.,](?=\\d))';
    return new RegExp('(?:' + fn + ')?[' + a + '0-9½√(]' + t + '*(?:\\s[=≈≤≥<>+−×·÷/]\\s' + t + '+)+|[0-9½√(]' + t + '*[' + a + '·×]' + t + '+|[0-9½√(]' + t + '*[' + a + ']|√\\d', 'g');      /* 8.6·10⁻¹³ too: a dot between two numbers turns them round */
  })();
  var SIGN = /[A-Za-z0-9\u0370-\u03FF\u00B5²³¹⁰-⁹⁺⁻₀-₉½√·×÷\/+−=^_()]/;      /* what an expression is made of */
  function prose(t) {
    var s = '', runs = [], h = '', at = 0, k, from, end;
    /* what its writer marked to be read from left to right stands between U+2066 and U+2069 (plain() in tools/build_hub_apollo.py): a point (4, −3), a row of numbers */
    String(t == null ? '' : t).split(/\u2066([^\u2069]*)\u2069/).forEach(function (x, i) { if (i % 2) runs.push([s.length, s.length + x.length]); s += x; });
    s.replace(FML, function (m, i) {
      var from = i, end = i + m.length, deep = 0;
      while (from && (SIGN.test(s.charAt(from - 1)) || (s.charAt(from - 1) === '-' && /[A-Za-z0-9]/.test(s.charAt(from - 2))))) from--;
      while (SIGN.test(s.charAt(end))) end++;
      for (var k = from; k < end; k++) if (s.charAt(k) === '(') deep++; else if (s.charAt(k) === ')' && --deep < 0) { end = k; break; }
      if (deep > 0 && s.charAt(from) === '(') from++;
      if (end - from > 1) runs.push([from, end]);
      return m;
    });
    runs.sort(function (a, b) { return a[0] - b[0]; });
    for (k = 0; k < runs.length; k++) {
      from = runs[k][0]; end = runs[k][1]; while (runs[k + 1] && runs[k + 1][0] <= end) end = Math.max(end, runs[++k][1]);      /* a mark on a part of a formula: the formula stays one */
      h += esc(s.slice(at, from)) + '<span dir="ltr"' + (end - from < 28 ? ' class="fml"' : '') + '>' + esc(s.slice(from, end)) + '</span>'; at = end;
    }
    return held(h + esc(s.slice(at)));
  }
  /* as in a printed book, a line does not end between a number and the word it counts ("240 ואט"), between a name and its number ("פרק 2",
     "Landsat 8", "Sentinel-2"), inside a range ("3-5") or a word that begins in Hebrew and goes on in English ("ל-GEO"), or inside a short formula
     of the text of a chapter ("8 × 10⁻¹⁵"). A name in English is looked for only outside the tags: inside them stand the ids of terms ("newton-2") */
  function held(h) {
    return h.replace(/<bdi dir="ltr">(?=(?:<[^>]*>|[^<]){2,27}<\/bdi>)/g, '<bdi dir="ltr" class="fml">')
      .replace(/<[^>]*>|([A-Za-z]{2}-(?=\d|[A-Z]\d*\b)|[A-Za-z\d]-(?=\d))|([A-Z][A-Za-z]{2,}) (?=\d{1,4}(?!\d|[.,]\d))/g, function (s, a, b) { return a ? a + '\u2060' : b ? b + '\u00a0' : s; })
      .replace(/[A-Za-z]{2}(?:\u00a0|-\u2060)\d+|(\d[⁻⁰¹²³⁴-⁹]*(?:<[^>]*>)*) (?=(?:<[^>]*>)*[א-ת])|((?:^|[^א-ת])(?:[ובכלמהש]{0,2}(?:פרק|נושא|צעד)|פי|מינוס)) (?=(?:<[^>]*>)*\d)/g, function (s, a, b) { return a || b ? (a || b) + '\u00a0' : s; })
      .replace(/([א-ת]-)(?=(?:<[^>]*>)*\u2068?[A-Za-z])/g, '$1\u2060');
  }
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
  /* the letter in the circle of a person. A "י" alone reads as a mark and not as a letter, so there the first two letters stand */
  function first(n) { n = String(n || '').trim(); return n.slice(0, /^י[א-ת]/.test(n) ? 2 : 1); }
  function letter() { var n = first((hint() || {}).n); return n ? esc(n) : ic('user'); }
  function setHref() { return SP && SP.sys ? '#/sys/settings' : '#/settings'; }
  function roleWord() {
    var h = hint() || {};
    if (SP && SP.sys) return h.a ? 'מנהל/ת מערכת' : h.l ? 'סגל בכיר' : h.s ? 'מפקד/ת' : h.g ? 'מרצה' : h.t ? 'חניך/ה' : '';
    return h.a ? 'מנהל/ת מערכת' : h.o ? 'אחראי/ת קורס' : h.cm ? 'מנהל/ת' : 'לומד/ת';
  }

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
  /* a passed check stays passed, and the best result of all the tries stays with it (percent; a check from before it was kept has only its last) */
  function bestOf(t) { return t && +t.best >= 0 && +t.best <= 100 ? +t.best : t && +t.of > 0 ? Math.min(100, Math.max(0, Math.round(100 * (+t.score || 0) / t.of))) : 0; }
  function betterTest(x, y) {
    var t = !x ? y : !y ? x : y.pass && !x.pass ? y : x, b = Math.max(bestOf(x), bestOf(y));
    if (x && y && b > bestOf(t)) { t = Object.assign({}, t); t.best = b; }
    return t;
  }
  /* two copies of one learner's record: what was learnt on either device stays. The later copy gives the place and the
     preferences; lessons, results, review questions, evidence and learning days are joined. The same pair gives the same
     result on both devices, so they settle on one record. */
  function digMerge(a, b) {
    var sa = String(a.saved || ''), sb = String(b.saved || '');
    var late = sa > sb ? a : sa < sb ? b : canon(a) >= canon(b) ? a : b, early = late === a ? b : a;
    var out = JSON.parse(JSON.stringify(late));
    Object.keys(early).forEach(function (k) { if (out[k] == null && early[k] != null) out[k] = JSON.parse(JSON.stringify(early[k])); });
    if (early.started && (!out.started || early.started < out.started)) out.started = early.started;
    if (early.way && out.way) out.way = Object.assign({}, early.way, out.way);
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
      if (te.miss && !to.miss) to.miss = te.miss;
      if (te.proven && !to.proven) to.proven = te.proven;
      if (te.fast) to.fast = Object.assign({}, te.fast, to.fast);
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
    /* the big exams (bigExam()): the last try of the two, a pass and the best result of either, the tries of both, and of two that are open in the
       middle the later one. A record with only an open try has no result yet */
    Object.keys(early.exams || {}).forEach(function (k) {
      var x = out.exams[k], y = early.exams[k], t, m; if (!x || !y) { out.exams[k] = x || y; return; }
      t = Object.assign({}, String(y.at || '') > String(x.at || '') ? y : x); t.n = Math.max(+x.n || 0, +y.n || 0);
      if (t.at) { t.pass = !!(x.pass || y.pass); t.best = Math.max(bestOf(x), bestOf(y)); }
      m = [x.mid, y.mid].filter(function (z) { return z && +z.k >= t.n; }).sort(function (p, q) { return (+q.t || 0) - (+p.t || 0); })[0];
      if (m) t.mid = m; else delete t.mid;
      out.exams[k] = t;
    });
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
    digSum(s); nextPut(s);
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
    digSum(s); nextPut(s);
  }
  /* what others are shown of this record (the managers of the campus, who is responsible for a course): per course the
     lessons done and the chapters completed with the day of the last one, the last learning days and the streak that ended
     on the last of them. No answers, no results, no time (the best result of every practice exam a manager reads from the record itself: campus.my_team). */
  function digSum(s) {
    if (PEEK || !CAT.length) return;
    var days = Object.keys(learnDays(s)).sort(), last = days[days.length - 1] || null, c = {}, any = false;
    CAT.forEach(function (e) {
      var o = COURSES[e.id]; if (!o) return;
      var done = 0, of = 0, pass = 0, at = '', started = false;
      o.chapters.forEach(function (ch) {
        var p = progress(s, ch), t = s.topics[ch.id] || {}, quickly = Object.keys(t.fast || {});      /* the fast track: a beginning and its last day, and not topics that were learnt */
        done += p.done; of += p.of; if (p.passed) pass++; if (p.started || quickly.length) started = true;
        quickly.forEach(function (lid) { if (typeof t.fast[lid] === 'string' && t.fast[lid] > at) at = t.fast[lid]; });
        Object.keys(t.lessons || {}).forEach(function (lid) { var d = (t.lessons[lid] || {}).done; if (typeof d === 'string' && d > at) at = d; });
        if (t.test && typeof t.test.at === 'string' && t.test.at > at) at = t.test.at;
      });
      Object.keys(s.exams || {}).forEach(function (k) { var d = (s.exams[k] || {}).at; if (k.indexOf(e.id + '/') === 0 && typeof d === 'string' && d > at) at = d; });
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
      if (mm[ch.id + '/miss']) t.miss = mm[ch.id + '/miss'];
    });
    if (last && /^apollo-\d\d$/.test(last.chapter || '')) s.topic = 'ap' + last.chapter.slice(7);
    Object.keys(time.days || {}).forEach(function (d) { var v = +time.days[d] || 0; if (v > 0) s.days[numKey(+d)] = Math.round(v / 6) / 10; });
    return s;
  }
  function sysChange(fn) {
    var s = sysState(), o = JSON.parse(JSON.stringify(s)), mm = ls(SK + 'maslul') || {}, d = sysDay(), now = Date.now(), pts = 0, hit = null, won = false;
    fn(s);
    function hist(k, key, e) { var h = ls(k + 'hist') || {}; h[key] = (h[key] || []).concat([e]).slice(-12); put(k + 'hist', h); }
    function pass(k, tk) { var dn = ls(k + 'done') || {}; if (!dn[tk]) { dn[tk] = 1; put(k + 'done', dn); won = true; } }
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
      if (JSON.stringify(t.miss) !== JSON.stringify(t0.miss)) mm[ch.id + '/miss'] = t.miss || [];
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
    if (won) rvIndex().then(function () { rvSync(srs()); }, function () { /* then the practice takes them in when it is opened */ });      /* its ideas enter the daily practice on the day the topic was finished */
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
  /* How much is behind and how much is still ahead: one count for every screen that says it, in percent or in hours (the user, 12-27). By time and
     not by the number of topics, since one topic takes 10 minutes and another 40. A topic that was read in part counts for that part. The practice
     exam of a chapter is a part of the way, a minute for a question, so a chapter is whole only when it was passed, and then it is whole also
     without all of its topics. Who chose the fast track is counted by it: the time of a topic is that of its summary, which was gone through or not,
     and the summary of the chapter is a part of the way too.
     list: chapters, fast: the way to count by, when it is not the one that was chosen. all: their minutes, left: those still ahead, f: how much is
     behind (0 to 1), p: the same in percent, never 0 for a topic that was begun and never 100 before the end, n: topics that are left, ex: practice
     exams that are left, on: it was begun (an opening that was read is a beginning too) */
  function howFar(s, list, fast) {
    var a = { all: 0, left: 0, n: 0, ex: 0, on: false }, op = openSeen(); if (fast == null) fast = quick(s);
    list.forEach(function (c) {
      var x = +c.test || 0, ok = passedCh(s, c);
      if (fast) x += Math.max(0, c.fast - c.lessons.reduce(function (t, L) { return t + L.fast; }, 0));
      a.all += x; a.on = a.on || ok || !!op[c.id];
      c.lessons.forEach(function (L) {
        var m = fast ? L.fast : L.min, f = fast ? +fastGone(s, c, L) : lessonF(lessonRec(s, c.id, L.id)); a.all += m; a.on = a.on || f > 0;
        if (!ok && f < 1) { a.n++; a.left += m * (1 - f); }
      });
      if (!ok) { a.ex++; a.left += x; }
    });
    a.f = !a.ex && !a.n && list.length ? 1 : a.all ? Math.max(0, Math.min(0.995, 1 - a.left / a.all)) : 0;
    a.p = inPc(a.f);
    return a;
  }
  function inPc(f) { return f >= 1 ? 100 : f > 0 ? Math.max(1, Math.min(99, Math.round(100 * f))) : 0; }
  function current(s) {                          /* the chapter to continue: the one the learner is in, else the first not passed */
    var want = s.topic && chapter(s.topic);      /* (in #/sys a chapter that was read through and whose exam is not open now waits, and the path goes on) */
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
  /* the stations of a part: its chapters, and the chapters still in preparation (grey, not a link) in the order of their
     numbers. A chapter in preparation lights up by itself when it is built (tools/build_maslul.py, soon_parts). */
  function stations(P) {
    return P.ids.map(chapter).filter(Boolean).concat((P.soon || []).map(function (x) { return { soon: true, num: x.num, n: x.n, short: x.short, why: x.why, pic: x.pic, win: x.win }; }))
      .sort(function (a, b) { return (+a.num || 0) - (+b.num || 0); });
  }
  /* The fast track (the user, 2026-12-27): a course in its summaries only, one screen for a chapter (#/lesson/<chapter>/fast, shortWay() in
     lesson.js), in the campus only. s.way[<course>] = 'fast': who chose it for this course, on its screen, goes on there from
     every button that leads into the course. A chapter is closed in both ways by the same practice exam */
  function quick(s) { return !SP.sys && (s.way || {})[C.id] === 'fast'; }
  function fastOf(s, cid) { return (s.topics[cid] || {}).fast || {}; }
  function fastGone(s, ch, L) { return !!fastOf(s, ch.id)[L.id] || !!lessonRec(s, ch.id, L.id).done; }      /* a topic that was learnt in full needs no summary */
  function fastLeft(s, ch) { return ch.lessons.filter(function (L) { return !fastGone(s, ch, L); }).length; }
  function goneOf(s, ch) { return quick(s) ? ch.lessons.length - fastLeft(s, ch) : progress(s, ch).done; }      /* how many of its topics are behind, in the way that was chosen */
  function fastAt(s, ch) {                       /* where it goes on: the first topic that was not gone through, and after all of them the practice exam */
    var i = ch.lessons.findIndex(function (L) { return !fastGone(s, ch, L); });
    return i > 0 ? i + 1 : i < 0 && !passedCh(s, ch) ? 99 : 0;
  }
  function courseDone(s) { return C.chapters.filter(function (c) { return progress(s, c).proven; }).length; }
  function lessonHref(ch, L) { return SP.lesson + ch.id + '/' + L.id; }
  function anyStarted(s) { var op = openSeen(); return C.chapters.some(function (c) { var p = progress(s, c); return p.done || p.started || p.passed || op[c.id] || Object.keys(fastOf(s, c.id)).length; }); }   /* an opening that was read is a beginning too, and so is an exam that was passed */

  /* learning days: the same rule as the campus (a day with a minute of learning, or any evidence) */
  function learnDays(s) {
    var set = {};
    Object.keys(s.days || {}).forEach(function (k) { if (s.days[k] >= 1) set[k] = 1; });
    (s.evidence || []).forEach(function (e) { if (e && e.t) set[dayKey(e.t)] = 1; });
    return set;
  }
  function streak(s) {
    if (s.sys) return sysStreak();
    var days = learnDays(s), d = new Date();
    if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
    return runTo(days, d);
  }
  /* learning days in a row, back from a day. Friday and Saturday never break the run, and count when something was learnt
     (docs/learning-model.md, the same rule in the in-person system) */
  function restDay(d) { return d.getDay() > 4; }
  function runTo(days, d) {
    var n = 0;
    for (;; d.setDate(d.getDate() - 1)) { if (days[dayKey(d)]) n++; else if (!restDay(d)) return n; }
  }
  function streakOn(s, day) {                    /* the run of learning days that ends on that day (for the summary others are shown) */
    if (!day) return 0;
    return runTo(learnDays(s), new Date(day + 'T12:00:00'));
  }
  function dayList(days) {                       /* from the first day to yesterday, 1: something was learnt, 0: nothing was. A Friday or a Saturday with nothing is no day here */
    var l = Object.keys(days).sort(), d = new Date(l[0] + 'T12:00:00'), end = dayKey(Date.now()), out = [], k;
    for (; l.length && (k = dayKey(d)) < end; d.setDate(d.getDate() + 1)) { if (days[k]) out.push(1); else if (!restDay(d)) out.push(0); }
    return out;
  }
  /* the streak of the in-person system: a day counts after the day's full practice session; Friday and Saturday never
     break it; a missed weekday uses a freeze (one to start, one more per 7 counted days, at most 2). As campus/review.js. */
  function rest(d) { return ((d + 4) % 7 + 7) % 7 >= 5; }
  function sysStreak() { return rvStreak(srs()).n; }
  function daysWord(n) { return n === 1 ? 'יום אחד' : n === 2 ? 'יומיים' : n + ' ימים'; }

  /* ---------- the spaced-repetition schedule of the campus (hub/app.js srs.js, FSRS, the same numbers) ---------- */
  var W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 1e-3, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
  var DECAY = -W[20], FACTOR = Math.pow(0.9, 1 / DECAY) - 1;
  function clampS(x) { return Math.min(Math.max(x, 1e-3), 36500); }
  function clampD(d) { return Math.min(Math.max(d, 1), 10); }
  function retr(t, S) { return Math.pow(1 + FACTOR * Math.max(t, 0) / S, DECAY); }
  function interval(S) { return Math.min(Math.max(Math.round(S / FACTOR * (Math.pow(0.9, 1 / DECAY) - 1)), 1), 36500); }
  function d0(g) { return W[4] - Math.exp(W[5] * (g - 1)) + 1; }
  /* The practice counts days as people do: what is due today waits from the morning, whatever the hour it was learnt or
     answered. By the clock, who studies in the evening would find nothing the next morning. */
  function dayEnd(ms) { return new Date(ms).setHours(24, 0, 0, 0); }
  function daysFrom(a, b) { return Math.max(0, Math.round((new Date(b).setHours(12, 0, 0, 0) - new Date(a).setHours(12, 0, 0, 0)) / DAY)); }
  function review(c, g, now) {
    var S, D;
    if (!c || c.S == null) { S = clampS(W[g - 1]); D = clampD(d0(g)); }
    else {
      var t = daysFrom(c.last, now), Rr = retr(t, c.S);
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
      next.f = (card.f || 0) + (correct ? 1 : 0);      /* which question of the idea comes next time: dealt() */
      s.cards[card.id] = next;
      if (correct) addEvidence(s, { topic: card.ch, kind: 'retrieval', text: 'שלף: ' + card.q, ok: true });
      addMinutes(s, 0.4);
    });
  }
  function myCards(s) {                          /* the questions of what was learnt, in all the digital courses */
    var mine = {}; digCourses().forEach(function (o) { o.chapters.forEach(function (c) { mine[c.id] = 1; }); });
    return Object.keys(s.cards || {}).filter(function (id) { var c = s.cards[id]; return c && mine[c.topic]; });
  }
  /* what the daily practice of today looks like: new (nothing learnt yet), due (questions wait), done, or free (nothing due). It is
     as long as the learner chose in the settings: once that many were answered today it is done, also when more questions are due,
     and those (left) wait for the next time */
  function practice(s) {
    if (s.sys) return sysPractice();
    var ids = myCards(s), now = Date.now(), today = dayKey(now), end = dayEnd(now), due, got, n;
    if (!ids.length) return { k: 'new', n: 0 };
    due = ids.filter(function (id) { return s.cards[id].due < end; }).length;
    got = ids.filter(function (id) { var c = s.cards[id]; return c.last && dayKey(c.last) === today; }).length;
    n = Math.min(due, setting('n') - got);
    return n > 0 ? { k: 'due', n: n, min: Math.max(1, Math.round(n * 0.5)) } : { k: got ? 'done' : 'free', n: 0, left: due };
  }
  /* the daily practice of the in-person system (its own session, campus/review.js): open once a topic's quiz is passed;
     today's session waits until it is done. How many questions it has is what rvBuild() makes of the same record: what is left of a
     session that was begun today, or else what is due, filled up to twelve. n is 0 when the ideas have not entered the record yet */
  function sysPractice() {
    var r = ls(SK + 'srs') || {}, atoms = r.atoms || {}, ids = Object.keys(atoms), t = sysDay(), sv = ls(SK + 'sessNow'), due, n;
    var open = ids.length > 0 || (COURSES[SYS_COURSE] || C).chapters.some(function (ch) { return Object.keys(ls('campus:' + sysId(ch.id) + ':done') || {}).length > 0; });
    if (!open) return { k: 'new', n: 0 };
    if ((r.days || {})[t]) return { k: 'done', n: 0 };
    due = ids.filter(function (a) { return atoms[a].due <= t; }).length;
    n = sv && sv.day === t ? (sv.q || []).length + (sv.again || []).length : 0;
    n = n || (due > RV_CAP ? RV_TARGET + 4 : Math.max(due, Math.min(RV_TARGET, ids.length)));
    return { k: 'due', n: n, min: n ? rvMin(n) : 5 };
  }
  /* The daily notice is sent when the campus is closed (maslul/notice.js), and what waits is decided only here. So this is written down
     for it in the account, once it was turned on, and only then: campus:next = {h: the hour of the reminder, t: today, w: how many
     questions wait today, q: [[a day, how many wait from that day on], ...], r: [the streak, its last day], s: for a trainee of the
     in-person course, the last day whose practice was done there}. The database reads it (notice_state(), docs/notice.md) */
  var NEXT_KEY = 'campus:next';
  function nextPut(s, first) {
    if (PEEK || !CAT.length || (!first && rawGet(NEXT_KEY) == null)) return;
    s = s || digState();
    var now = Date.now(), end = dayEnd(now), pr = practice(s), most = setting('n'), at = {}, sum = 0, q = [], days = Object.keys(learnDays(s)).sort(), last = days[days.length - 1] || '', v, cur;
    myCards(s).forEach(function (id) { var k = dayKey(Math.max(s.cards[id].due, end)); at[k] = (at[k] || 0) + 1; });      /* what is due today and is not answered waits tomorrow too */
    Object.keys(at).sort().some(function (k) { sum += at[k]; q.push([k, Math.min(most, sum)]); return sum >= most; });
    v = { v: 1, h: setting('r'), t: dayKey(now), w: pr.k === 'due' ? pr.n : 0, q: q, r: [streakOn(s, last), last] };
    if ((hint() || {}).t && sysPractice().k !== 'new') { days = Object.keys((ls(SK + 'srs') || {}).days || {}).map(Number); v.s = days.length ? numKey(Math.max.apply(null, days)) : ''; }
    cur = parseJ(rawGet(NEXT_KEY));
    if (!cur || canon(cur) !== canon(v)) rawSet(NEXT_KEY, JSON.stringify(v));
  }
  function seedCards(pack, L) {                  /* the review questions of a finished lesson join the practice from tomorrow */
    var ids = (pack.cards || []).filter(function (c) { return L.sections.indexOf(c.sec) >= 0 && !c.need; }).map(function (c) { return c.id; });
    change(function (s) { var now = Date.now(); ids.forEach(function (id) { if (!s.cards[id]) s.cards[id] = { due: now + DAY, topic: pack.id, seeded: now }; }); });
  }

  /* ---------- what each learner sets for how they learn (the settings; the look is apart, below) ----------
     One JSON value, campus:set = {n: questions in a daily practice of the campus, v: the speed of films and podcasts,
     a: 0 when a film waits for a press, r: the hour of the reminder}, so campus/sync.js carries it to the account and it is
     the same on every device. A value that is missing or strange is the ordinary one. The switch of the sounds is apart
     (fx.js), and stays on its device. */
  var SET_KEY = 'campus:set', LENGTHS = [[10, '5 דקות'], [20, '10 דקות'], [30, '15 דקות']], SPEEDS = [1, 1.25, 1.5, 2];
  function setting(k) {
    var o = ls(SET_KEY), v = o && typeof o === 'object' ? o[k] : null;
    return k === 'n' ? (LENGTHS.some(function (x) { return x[0] === v; }) ? v : 20) : k === 'v' ? (SPEEDS.indexOf(v) < 0 ? 1 : v) : k === 'a' ? v !== 0 : /^([01]\d|2[0-3]):[0-5]\d$/.test(v || '') ? v : '20:00';
  }
  function settingPut(k, v) { var o = ls(SET_KEY); if (!o || typeof o !== 'object') o = {}; o[k] = v; put(SET_KEY, o); if (k === 'n' || k === 'r') nextPut(); }
  function atSpeed(el) { el.defaultPlaybackRate = el.playbackRate = setting('v'); }      /* the default too: a film that is loaded again keeps it */
  /* The captions that are drawn into a film are 8 to 10 pixels high on a phone that is held upright. There it is shown without its
     foot (.spoken in lesson.css), and its words stand under it, large (STRIP). Their file is made with the film (tools/film_words.py),
     and says how long a film it belongs to: a browser may still keep the film from before it was made again. A film whose words did
     not come, or are not its own, is shown whole. The answer paints the words of this moment, for whoever shows the film again. at: which second that is, where the film itself does not know yet */
  var STRIP = '<div class="les-cc" aria-hidden="true"><span></span></div>';
  function spoken(v, u, at) {
    var host = v.parentNode, box = host.querySelector('.les-cc span'), L = null, len = 0, i = -1, sent = false;
    function whole() { host.classList.remove('spoken'); }
    function say() {
      if (!box || !box.offsetParent) return;                     /* not on this screen */
      if (!sent) { sent = true; getText(u).then(function (s) {
        L = []; len = +(/^NOTE ([\d.]+)/m.exec(s) || [])[1];
        s.split('\n\n').forEach(function (x) { var m = /^(\d+):(\d\d\.\d+) --> .*\n([^]+)/.exec(x); if (m) L.push([m[1] * 60 + +m[2], held(m[3].trim()).replace('\n', '<br>')]); });
        say();
      }).catch(whole); }
      if (!L) return;
      if (!L.length || !(Math.abs((v.duration || len) - len) < 0.6)) { whole(); return; }
      var t = (at ? at() : v.currentTime) + 0.12, k = L.length; while (--k && L[k][0] > t) { /* the last one that has begun, or the first. The film says where it is four times a second */ }
      if (k !== i) { i = k; box.innerHTML = L[k][1]; }
    }
    if (box) { ['loadedmetadata', 'timeupdate', 'seeking', 'play'].forEach(function (e) { v.addEventListener(e, say); }); sized(v, say); }      /* a phone that was turned */
    return say;
  }

  /* ---------- the look: what each learner picks for their own campus (settings, "עיצוב המערכת") ----------
     Kept as one JSON value, campus:look = {c: colours, b: the background, f: font, m: light, dark or as the device,
     r: how a topic is read},
     so campus-sync.js carries it to the account and the look is the same on every device. The colours are looks.css
     (engine/looks.json) under data-look, the font is --m-font under data-font (app.css): a look never changes a screen, a size
     or a word, and the logo is one for everybody.
     The background is a real photograph that fills every place that is not about one course (the home, the daily practice, the
     settings, the lists): backdrop() below shows it. A course, a chapter and a topic keep their own photographs, and nobody changes
     them. A background brings the colours that go with it (c in looks.json); they can be picked apart after that.
     The rule of the user (2026-12-24, "many of the design settings do not really work except the colours"): what is offered here
     is seen at once, on the screens a learner is in every day. What is not, is not offered.
     The mode (the user, 2026-12-24) is data-theme: dark unless the learner picked otherwise; the light one is maslul/light.css.
     index.html sets all of it before the first paint. How to add any of these: docs/looks.md. */
  var LOOK_KEY = 'campus:look';
  var LOOKS = [{ id: 'campus', n: 'כחול קמפוס' }];                              /* and those of data/catalog.json (loadData), as are the backgrounds */
  var SKIES = [{ id: 'none', n: 'צילומי הקורסים', c: 'campus' }], WAS = { orbits: 'trails' };      /* WAS: what was picked before it had another name */
  var FONTS = [{ id: 'rubik', n: 'רגיל' }, { id: 'book', n: 'ספר' }, { id: 'plex', n: 'הנדסי' }, { id: 'fredoka', n: 'עגול' }, { id: 'hand', n: 'כתב יד' }];
  var MODES = [{ id: 'dark', n: 'חשוך' }, { id: 'light', n: 'בהיר' }, { id: 'auto', n: 'כמו במכשיר' }];
  /* how a topic is read (the user, 2026-12-24: "more academic", and more than one way to choose from): data-read, which lesson.js
     and reading.css follow. A study page is what somebody who chose nothing has */
  var READS = [{ id: 'page', n: 'דף לימוד' }, { id: 'article', n: 'מאמר' }, { id: 'full', n: 'מסך מלא' }];
  if (!(window.CSS && CSS.supports('selector(:has(*))'))) READS = READS.slice(-1);      /* a browser of before 2022 has the full screen only */
  var BRIGHT = matchMedia('(prefers-color-scheme:light)'), CAN_DAY = !!(window.CSS && CSS.registerProperty && CSS.supports('color', 'light-dark(#000,#fff)'));      /* an old browser stays in the dark, and is not offered the choice */
  function dayOn(m) { return CAN_DAY && (m === 'light' || (m === 'auto' && BRIGHT.matches)); }
  function isDay() { return R.getAttribute('data-theme') === 'light'; }
  var LOOK_SEEN = null;                                                       /* the value the screen shows now */
  function lookRaw() { try { return localStorage.getItem(LOOK_KEY) || ''; } catch (e) { return ''; } }
  function lookNow() {
    var o = null;
    try { o = JSON.parse(lookRaw() || 'null'); } catch (e) {}
    function known(list, id) { id = WAS[id] || id; return list.some(function (x) { return x.id === id; }) ? id : list[0].id; }
    o = o || {};
    return { c: known(LOOKS, o.c), b: known(SKIES, o.b), f: known(FONTS, o.f), m: known(MODES, o.m), r: known(READS, o.r), l: o.l ? 1 : undefined };      /* l: the list of the parts beside a study page is closed */
  }
  function lookShow() {
    var k = lookNow(), day = dayOn(k.m), turned = day !== isDay(), read = R.getAttribute('data-read') || READS[0].id, sky = R.getAttribute('data-sky') || 'none'; LOOK_SEEN = lookRaw();
    R.setAttribute('data-theme', day ? 'light' : 'dark');
    [['data-look', k.c, 'campus'], ['data-sky', k.b, 'none'], ['data-font', k.f, 'rubik'], ['data-read', k.r, 'page'], ['data-rail', k.l ? '0' : '1', '1']].forEach(function (x) { if (x[1] === x[2]) R.removeAttribute(x[0]); else R.setAttribute(x[0], x[1]); });
    if (LES && read !== k.r) LES.turn(); else if (LES && turned) LES.tint();      /* the topic that is open is arranged anew, and the reader stays where they are */
    if (sky !== k.b) { try { localStorage.removeItem('campus-bg'); } catch (e) {} if (OWN) backdrop(OWN.src, OWN.how, null, true); }      /* the open screen has the new background at once, and no place remembers the one before */
    barColor(); lookMark(k);
    if (!turned) return;
    if (document.getElementById('glBody')) glBody();                          /* the drawings of the glossary, in the colours of this mode */
    BG.style.transition = 'none';                                             /* the window of the light mode is in its place at once: it glides only from one screen to the next (fx.css) */
    window.dispatchEvent(new Event('resize'));                                /* the two modes are arranged differently: what is measured (the wheel, the sky, a topic) is measured again */
    getComputedStyle(BG).getPropertyValue('--wx'); BG.style.transition = '';
  }
  if (BRIGHT.addEventListener) BRIGHT.addEventListener('change', function () { if (lookNow().m === 'auto') lookShow(); });
  function lookMark(k) {                                                     /* the samples of what is picked are marked, and the name of each stands beside its heading */
    [].forEach.call(document.querySelectorAll('[data-pick]'), function (b) {
      var v = b.getAttribute('data-pick').split(':');
      b.setAttribute('aria-pressed', String(k[v[0]] === v[1]));
    });
    [].forEach.call(document.querySelectorAll('[data-picked]'), function (b) { b.textContent = pickedName(b.getAttribute('data-picked'), k); });
    [].forEach.call(document.querySelectorAll('[data-mode]'), function (b) { b.textContent = modeWord(); });
  }
  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function pickedName(key, k) { return byId({ c: LOOKS, b: SKIES, f: FONTS, m: MODES, r: READS }[key], (k || lookNow())[key]).n; }
  function barColor() {                                                      /* the browser's own bar takes the ground of the screen */
    var m = document.querySelector('meta[name="theme-color"]'), n = isDay() && getComputedStyle(R).getPropertyValue('--tip').trim(), c = getComputedStyle(document.body).backgroundColor, v = (c.match(/[\d.]+/g) || []).slice(0, 3);
    if (m && n) { m.setAttribute('content', n); return; }      /* the light mode on a phone: the window begins at the top of the screen */
    /* a mixed colour (the ground under a sky) reads as color(srgb 0.1 0.2 0.3), which the bar does not take */
    if (m && v.length === 3) m.setAttribute('content', '#' + v.map(function (n) { return ('0' + Math.round(/^color/.test(c) ? n * 255 : +n).toString(16)).slice(-2); }).join('').toUpperCase());
  }
  /* a pick is marked at once and shows spreading from the finger; the screen itself is not drawn again */
  function lookPick(what, id, x, y) {
    var k = lookNow();
    if (k[what] === id && !(what === 'b' && k.c !== byId(SKIES, id).c)) return;      /* a second press on the background brings its colours back */
    k[what] = id; if (what === 'b') k.c = byId(SKIES, id).c;
    lookSet(k, x, y);
  }
  var LOOK_N = 0;                                                             /* the last pick wins, whichever sky arrives first */
  function lookSet(k, x, y) {
    var was = lookNow(), n = ++LOOK_N;
    try { localStorage.setItem(LOOK_KEY, JSON.stringify(k)); } catch (e) {}
    if (window.CampusSync && window.CampusSync.flush) window.CampusSync.flush();
    lookMark(k);
    if (was.c === k.c && was.b === k.b && was.r === k.r && dayOn(was.m) === dayOn(k.m)) { lookShow(); return; }
    skyReady(was.b === k.b ? '' : skyPic(k) || (OWN && OWN.src), function () { if (n === LOOK_N) spread(lookShow, x, y); });
  }
  /* the address of the background that was picked: the wide file, or the tall one for a phone; '' when none was */
  function skyPic(k) { var b = byId(SKIES, (k || lookNow()).b); return b.p ? matchMedia('(max-aspect-ratio:4/5)').matches ? b.t : b.p : ''; }
  /* it is brought before it shows, so it comes in whole; a slow network does not hold the pick */
  var SKY_IM = null;
  function skyReady(src, then) {
    SKY_IM = null; if (!src) { then(); return; }
    var im = SKY_IM = new Image(), done = false;
    function go() { if (!done) { done = true; then(); } }
    im.alt = ''; setTimeout(go, 1500); im.src = src; im.decode().then(go, go);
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
  /* the samples are round windows, as a course and a chapter are: a background is its photograph with its main colour beside it, a
     set of colours is that colour on its own ground (data-look on the sample gives it the colours of the look) */
  function picks(name, list, key, sample, quiet) {      /* quiet: a sample that says it all has its name only for who does not see it (and beside the heading, once picked) */
    var k = lookNow();
    return '<div class="lk-g lks-' + key + '" role="group" aria-label="' + esc(name) + '">' + list.map(function (o) {
      return '<button type="button" class="lk" data-pick="' + key + ':' + esc(o.id) + '" aria-pressed="' + (k[key] === o.id) + '"' + (quiet ? ' aria-label="' + esc(o.n) + '" title="' + esc(o.n) + '"' : '') + (key === 'f' ? ' data-font="' + esc(o.id) + '"' : '') + '>' + sample(o) + (quiet ? '' : '<b>' + esc(o.n) + '</b>') + '</button>';
    }).join('') + '</div>';
  }
  function lookTiles() {
    return picks('צבעים', LOOKS, 'c', function (l) { return '<span class="lk-s" data-look="' + esc(l.id) + '" aria-hidden="true"><i class="a"></i><i class="b"></i></span>'; }, true);
  }
  function skyOf(b) { return '<i class="sky-s" data-b="' + esc(b.id) + '"' + (b.p ? '' : ' style="background-image:url(' + esc((SP.sys ? SYS_COVER : C.cat.cover)) + ')"') + '></i>'; }
  function skyTiles() {
    return picks('רקע', SKIES, 'b', function (b) { return '<span class="lk-w" data-look="' + esc(b.c) + '" aria-hidden="true">' + skyOf(b) + '<i class="h"></i></span>'; });
  }
  /* the mode: the dark one is all night, the light one is a light room with one round window, and the third is half of each */
  function modeWord() { return isDay() ? 'מצב חשוך' : 'מצב בהיר'; }
  function modeTiles() { return picks('בהיר או חשוך', MODES, 'm', function (m) { return '<span class="lk-m" data-m="' + m.id + '" aria-hidden="true"><i></i></span>'; }); }
  function fontTiles() { return picks('גופן', FONTS, 'f', function (f) { return '<span class="lk-f" aria-hidden="true">אבג</span>'; }); }
  /* how a topic is read: a small drawing of its page, words and picture where they stand there */
  function readView() { return (READS[1] ? '<section><h2>איך לקרוא</h2>' + readTiles() + '</section>' : '') + (CAN_DAY ? '<section><h2>בהיר או חשוך</h2>' + modeTiles() + '</section>' : ''); }      /* both, where they are needed most: from the bar of a topic (lesson.js) */
  function readTiles() { return picks('קריאה של נושא', READS, 'r', function (r) { return '<span class="lk-p" data-r="' + r.id + '" aria-hidden="true"><i class="t"></i><i class="w"></i></span>'; }); }

  /* ---------- pictures ---------- */
  /* Every course has one photograph of its own (campus/assets/covers), named in courses.json and written to the catalog by
     tools/build_maslul.py. It fills the screen of the course (walls/) and is its round window (covers/s/), the same for every learner,
     and nobody changes it (the user, 12-21 and 12-22: always a photograph, never a drawing, and not a thing to choose). The in-person
     system has the ground station. */
  var SYS_COVER = '../assets/covers/dish.webp', SYS_WALL = '../assets/walls/dish.webp?d=1';
  NONE.cat.cover = NONE.cat.win = SYS_COVER; NONE.cat.wall = SYS_WALL;                       /* an account that sees no course yet has a photograph behind its settings too */
  /* The photograph behind a screen (#bg in index.html). It is one place outside the screen itself, so it stays when a screen is
     drawn again, and one photograph turns into the next. how: '' the words stand at the side of it, 'wide' words on both
     sides (a course), 'list' a long screen of rows, 'look' the rows of the design screen beside a photograph that is clear. from: the round window that was pressed, or its place (door()): the photograph
     then opens out of it until it fills the screen (fx.css, .open). A screen that does not ask for one has the ground, or the sky
     the learner picked (route). */
  var BG = document.getElementById('bg'), BG_ASKED = false, BG_OUT = 0, BG_TURN = 0;      /* BG_OUT: the photograph is on its way out; BG_TURN: a photograph that comes too late, after another one was asked for, is not shown */
  var PICS = [];                                 /* the photographs of the last screens, so that they are at hand on the way back */
  function bare(how) { BG.className = how || ''; BG.textContent = ''; if (window.CampusDepth) CampusDepth.leave(BG); }
  function had() { return document.documentElement.classList.contains('fx-had'); }      /* the browser itself has just shown this screen coming (fx.js, a swipe back) */
  function still() { return !(window.CampusFx && CampusFx.motion()) || document.documentElement.classList.contains('fx-key') || had(); }     /* less motion was asked for, or the last press was on the keyboard */
  function deep(im, mine) {                      /* it fills the screen and is alone there: from here it has depth (depth.js). A launcher with its parts over it has none, and the depth of the photograph before it ends */
    if (!window.CampusDepth || mine !== BG_TURN) return;
    if (im === BG.lastElementChild) CampusDepth.show(BG, im); else if (BG.querySelector('.df')) CampusDepth.leave(BG);
  }
  /* The photograph a place of the campus has is kept with the name of the account, and on the next visit it stands there from the
     first moment, before the screen is made (index.html). A lesson and an exam are not places: they have many */
  function keepPhoto(src, how) {
    var h = location.hash || '#/', k, me = meNow(); if (PEEK || !me || !/^#\/((sys|practice|me|in-person)|course\/\w+)?$/.test(h)) return;
    k = ls('campus-bg'); if (!k || k.a !== me || !k.p) k = { a: me, p: {} };
    if (src ? k.p[h] && k.p[h][0] === src : !k.p[h]) return;
    if (src) k.p[h] = [src, how || '']; else delete k.p[h];
    lsSet('campus-bg', k);
  }
  function keepEye() {                           /* and in the light mode the place of its window, which only the screen itself sets: across on a wide screen, down on a phone. And there, in both modes, where the launcher of the daily practice stands (--gz) */
    var h = location.hash || '#/', k = ls('campus-bg'), o = k && k.a === meNow() && k.p && k.p[h], v; if (PEEK || !o) return;
    function own(n) { return BG.style.getPropertyValue(n); }
    v = innerWidth > 760 ? [innerWidth, innerHeight, '--wx', getComputedStyle(R).getPropertyValue('--wx')] : [innerWidth, 0, '--lb', own('--lb'), own('--lr'), own('--gz')];
    if ((v[3] || v[5]) && String(o[2]) !== String(v)) { o[2] = v; lsSet('campus-bg', k); }
  }
  /* The photograph of a place that is not about one course: the background the learner picked, or src, the one the place has of its
     own ('' when it has none). A course, a chapter, a topic, an exam and the daily practice call photo() itself: they have pictures
     of their own. OWN keeps what was asked, so another background can be shown there at once (lookShow, now) */
  var OWN = null;
  function backdrop(src, how, from, now) {
    var p = skyPic(), im = SKY_IM;
    OWN = { src: src, how: how }; src = p || src; how = src ? how : '';
    if (now && !BGL.at() && (!src || (im && im.getAttribute('src') === src && im.complete && im.naturalWidth))) {      /* picked on the screen that is open: it is here already (skyReady), and comes with the colour that spreads from the finger */
      BG_TURN++; clearTimeout(BG_OUT); BG_OUT = 0; bare(''); keepPhoto(src, how); if (!src) return;
      BG.className = 'on' + (how ? ' ' + how : ''); im.className = 'on'; BG.appendChild(im); setTimeout(deep, 900, im, BG_TURN); return;
    }
    photo(src, how, from);
  }
  /* a screen of rows that leaves room beside it (the settings, a message to the team): the photograph is clear there. On a phone the
     rows fill the width, and only a background that was picked is seen, behind the bar */
  function beside(src) { backdrop(matchMedia('(min-width:761px)').matches ? src : '', 'look'); }
  function photo(src, how, from) {
    BG_ASKED = true;
    var last = [].slice.call(BG.querySelectorAll('img,.sky-was,.paper')).pop(), was = [].slice.call(BG.children), out = BG_OUT, im, mine, sh, first = last && last.hasAttribute('data-first') ? last : null;
    keepPhoto(src, how);
    if (first) { PICS.push(first); first.removeAttribute('data-first'); if (first.complete && !first.naturalWidth) last = null; }      /* the one index.html put there; when it did not come it is asked for again */
    if (BGL.at()) {                              /* it stands in its window (toWindow()): it opens again, or makes place for another one */
      if (src && last && last.getAttribute('src') === src) BGL.out(still(), nothingBeyond);
      else {
        im = document.querySelector('.rim .held'); if (im) im.classList.remove('held');      /* the window it stood in goes with the words, with a picture of its own */
        BG.textContent = ''; last = null; was = []; BGL.out(true); if (src) setTimeout(nothingBeyond, 760); else nothingBeyond();
      }
    }
    clearTimeout(BG_OUT); BG_OUT = 0;
    if (!src) {                                  /* no picture: the one before goes softly, under a shade that is there until it is gone. 'full': the words fill the width, so the shade is even */
      BG_TURN++; if (!last || still()) { bare(how); return; }
      BG.className = 'on' + (how ? ' ' + how : ''); was.forEach(function (o) { o.classList.remove('on', 'shut'); o.style.opacity = ''; });
      if ((sh = shadeStays())) { sh.getBoundingClientRect(); sh.classList.add('off'); }
      BG_OUT = setTimeout(function () { BG_OUT = 0; bare(how); }, 520); return;
    }
    BG.className = 'on' + (how ? ' ' + how : '');
    if (last && !out && last.getAttribute('src') === src) {
      if (first && first.decode) { mine = ++BG_TURN; first.decode().then(function () { setTimeout(deep, 760, first, mine); }, function () { /* the one before it is the dark ground */ }); }
      return;
    }
    mine = ++BG_TURN; if (last && (sh = shadeStays())) was.push(sh);
    function show() {
      if (mine !== BG_TURN) return;
      var way = closes();
      if (!im.naturalWidth) {                    /* it did not come: the photograph before stays, and what leaves() put over it goes */
        tryAgain('bg ' + src, function () { if (mine === BG_TURN) photo(src, how); else gotIt('bg ' + src); }); im.remove(); was = was.filter(function (o) { return /\b(shade|sky-was|paper)\b/.test(o.className); });
        was.forEach(function (o) { if (/shade/.test(o.className)) o.classList.add('off'); else o.classList.remove('on'); });
        setTimeout(function () { was.forEach(function (o) { o.remove(); }); }, 520); return;
      }
      gotIt('bg ' + src);
      var b = from && !still() && (from.isConnected ? from.getBoundingClientRect() : 'left' in from && from), g, r;
      if (b && b.width) {
        g = im.getBoundingClientRect(); r = Math.min(g.width, g.height) / 2;
        [['x', b.left + b.width / 2 - g.left - g.width / 2 + 'px'], ['y', b.top + b.height / 2 - g.top - g.height / 2 + 'px'], ['s', b.width / 2 / r], ['r', r + 'px'], ['e', Math.hypot(g.width, g.height) / 2 + 2 + 'px']]
          .forEach(function (v) { im.style.setProperty('--' + v[0], v[1]); });
      }
      im.className = b && b.width ? 'on open' : 'on'; was.forEach(function (o) { if (/paper/.test(o.className)) o.classList.remove('on'); });
      function alone() { was.forEach(function (o) { o.remove(); }); deep(im, mine); }
      if (had()) alone(); else setTimeout(alone, way ? 1100 : 760);
    }
    im = had() && PICS.filter(function (x) { return x.getAttribute('src') === src && x.naturalWidth && !x.isConnected; })[0];
    if (im) { im.removeAttribute('style'); im.decoding = 'sync'; BG.appendChild(im); show(); return; }      /* it is on the first frame, as it was on the picture that the phone has just shown */
    im = new Image(); im.alt = ''; im.fetchPriority = 'high'; im.src = src; BG.appendChild(im); PICS.push(im); if (PICS.length > 4) PICS.shift();
    if (im.decode) im.decode().then(show, show); else im.onload = im.onerror = show;
  }
  /* what may be needed next is fetched when the photograph of this screen is here: on a weak line it shared the line with it, and the
     photograph came last */
  function afterPhoto(f) {
    var im = [].slice.call(BG.querySelectorAll('img')).pop(); if (!im || im.complete) { f(); return; }
    ['load', 'error'].forEach(function (e) { im.addEventListener(e, f, { once: true }); });
  }
  /* straight from the sign-in into the light mode: its picture closes into the round window, where the photograph of the screen comes
     after it, and the words come when it has passed them (light.css) */
  function closes() {
    var way = isDay() && BG.querySelector('.way.on:not(.shut)'); if (!way) return null;
    way.classList.add('shut'); setTimeout(function () { way.classList.remove('on'); }, still() ? 0 : 480); return way;
  }
  /* The light mode (light.css): the photograph is seen through one round window. eye(): its middle and its radius, null in the dark
     mode; on a wide screen the place where it is going to stand, also while it is still on its way there. On a phone the window opens
     from above, so the circle is a large one that only its foot is seen of; windowFoot(): it comes down to just above the words,
     however many they are. Where they begin at once under the bar (a phone on its side) the circle is flatter: the logo and the
     button at the ends of the bar are white, and stand inside it too */
  function eye() {
    if (!isDay()) return null;
    function px(e, n) { return parseFloat(getComputedStyle(e).getPropertyValue(n)) || 0; }
    var r = px(R, '--wr'), f = r ? 0 : px(BG, '--lr');
    return r ? { x: px(R, '--wx') + (R.classList.contains('bar-left') ? R.clientWidth - innerWidth : 0), y: px(R, '--wy'), r: r } : { x: innerWidth / 2, y: px(BG, '--lb') - f, r: f };
  }
  var FOOT = { of: null, see: window.ResizeObserver ? new ResizeObserver(function () { windowFoot(); }) : null };
  function topOf(e) { for (var y = 0; e; e = e.offsetParent) y += e.offsetTop; return y; }      /* where it stands in the page, also while it is still coming in (fx.css) */
  /* On a phone the launcher of the daily practice stands right over the words, however many they are (app.css, streak.js). --fy: where they begin. --gz: where
     its ground is, which gives it its size too. So it is measured on the place itself, and then it stays: in the round, and over the words of its end */
  function filmFoot() {
    var im = [].slice.call(BG.querySelectorAll('img[src*="/streak/"]')).pop(), phone = matchMedia('(max-width:760px)').matches, w = im && phone && APP.querySelector('.plc>.lead,.player>.stage');
    if (!im || !phone) { BG.style.removeProperty('--fy'); BG.style.removeProperty('--gz'); }
    else if (w) {
      BG.style.setProperty('--fy', topOf(w) + 'px');
      if (w.matches('.lead')) BG.style.setProperty('--gz', (isDay() ? (parseFloat(BG.style.getPropertyValue('--lb')) || topOf(w)) - 14 : topOf(w) + 4) + 'px');
    }
    if (im && window.CampusStreak) CampusStreak.fit();
  }
  /* The daily practice of the in-person system has rows under its words. On a phone its launcher stands in the first screen as large as in the campus, and of the rows only the first is seen */
  function tripRoom() {
    var t = APP.querySelector('.plc>.trip:empty'), l = t && matchMedia('(max-width:760px)').matches && APP.querySelector('.plc .folds') && APP.querySelector('.plc>.lead');
    if (t) t.style.height = l ? Math.round(parseFloat(getComputedStyle(t.parentNode).minHeight) - l.offsetHeight - 54) + 'px' : '';
  }
  function windowFoot() {
    if (lastHash == null) return;                /* a phone says 'resize' while it opens the page, before there is a screen to measure */
    tripRoom();
    var l = isDay() && (matchMedia('(max-width:760px)').matches && APP.querySelector('.home>.lead,.course>.cw,.plc .lead,.player:not(:has(.trip:not(:empty),.reel,.rim)) .done-s') || matchMedia('(max-width:999px)').matches && APP.querySelector('.mp-say')), w = l && l.firstElementChild, b = w && document.getElementById('bar'), h, y, s, r;
    if (FOOT.see && FOOT.of !== (l || null)) { FOOT.see.disconnect(); FOOT.of = l || null; if (l) FOOT.see.observe(l); if (l && l.matches('.home>.lead') && l.nextElementSibling) FOOT.see.observe(l.nextElementSibling); }      /* another course or chapter was chosen: its words are longer or shorter. And on the home they stand on the row under them, which grows with what is on now */
    if (w) {
      h = b && b.offsetHeight || 64; y = Math.round(Math.max(topOf(w) - 14, h + 8)); BG.style.setProperty('--lb', y + 'px');
      s = y - h + 12; r = (Math.pow(innerWidth / 2 - 20, 2) + s * s) / (2 * s);      /* the circle that is s higher over the ends of the bar than in the middle */
    } else if (isDay()) BG.style.removeProperty('--lb');      /* the screen says by itself how low it comes (light.css) */
    if (r > innerWidth && !l.matches('.mp-say')) BG.style.setProperty('--lr', Math.round(r) + 'px'); else if (isDay()) BG.style.removeProperty('--lr');
    filmFoot();
    if (isDay()) BG.style.removeProperty('--wx');                      /* the first moment had it from the last visit (index.html) */
    if (isDay() || BG.style.getPropertyValue('--gz')) keepEye();
  }
  window.addEventListener('resize', windowFoot);
  /* the way into a topic: the window grows to the reader until it is the whole side of the picture (light.css, "a topic"). The picture of
     the topic (.les-scene) comes inside it, so on the way it is where the window is. paper: into a page that is read, where there is no window */
  function through(paper) {
    var s = APP.querySelector('.les-scene'), k; if (isDay()) ['--lb', '--lr'].forEach(function (n) { BG.style.removeProperty(n); });
    if (paper || !s || !isDay() || still() || !BG.querySelector('img')) return;
    k = getComputedStyle(BG); s.style.transition = 'none';
    ['--wx', '--wy', '--wr', '--lb', '--lw', '--lr', '--pt'].forEach(function (n) { s.style.setProperty(n, k.getPropertyValue(n)); });
    s.getBoundingClientRect(); s.removeAttribute('style');
  }
  /* What the screen before leaves here when another one takes its place (go()). Its photograph stays until the next one is
     over it, and would flash bright if the shade went with the words at once: so the shade stays over it too, that of the screen
     and that of its words (.shade in app.css). The sky of "my progress" is a picture like any other here, and goes the same way.
     A topic leaves by itself (lesWay(), keep()). */
  var LEFT = null, EYE_WAS = null;
  function skyGoes() {                           /* the light mode: the sky of "my progress" begins in the window of the screen before */
    var cv = APP.querySelector('.sky-me'), w = EYE_WAS; EYE_WAS = null; if (!cv || !w) return;
    [['--x0', w.x], ['--y0', w.y], ['--r0', w.r]].forEach(function (v) { cv.style.setProperty(v[0], v[1] + 'px'); });
    cv.classList.add('goes'); setTimeout(function () { cv.classList.remove('goes'); }, 560);
  }
  function leaves(h) {
    var l = APP.querySelector('.home .lead,.course .lead'), sk = APP.querySelector('.sky-me.on'), fg = (h === '#/me' || h === SYS_LINKS.me) && APP.querySelector('.rim.all'), k, m, o;
    EYE_WAS = still() ? null : eye();
    LEFT = null; if (still() || /\/lesson\//.test(h + PREV) || BG.querySelector('.way')) return;
    function at(e) { var b = e.getBoundingClientRect(); return 'left:' + b.left + 'px;top:' + b.top + 'px;width:' + b.width + 'px;height:' + b.height + 'px'; }
    /* the light mode has no shade: its screens find the place of the window by what is on the page (.home, .course in light.css), and a copy of the one that left would hold the window and the bar */
    if (!isDay()) LEFT = { c: BG.className, l: l && l.getBoundingClientRect().bottom > 0 ? '<div class="' + (l.closest('.home') ? 'home' : 'course') + '"><div class="lead" style="' + at(l) + '"></div></div>' : '' };
    if (sk) {
      k = getComputedStyle(sk); m = k.maskImage || k.webkitMaskImage; o = +k.opacity; if (o > .99) bare('mine');      /* else it was still on its way in, over the photograph of the screen before: that one stays too */
      sk.style.cssText += ';' + at(sk) + ';-webkit-mask-image:' + m + ';mask-image:' + m + (o > .99 ? '' : ';opacity:' + o); sk.className = 'sky-was on'; BG.appendChild(sk);
    }
    if (fg && (k = document.querySelector('body>.beyond'))) {
      m = getComputedStyle(k).clipPath; k.style.cssText = at(k) + ';right:auto;bottom:auto;clip-path:' + m;      /* the light mode: its window stays as it is until the sky is over it */
      k = fg.querySelector('.cons'); k.style.cssText += ';' + at(k) + ';transform:none'; fg.querySelector('.now').classList.remove('held'); fg.className = 'rim cons-was'; fg.setAttribute('aria-hidden', 'true'); document.body.appendChild(fg);
      setTimeout(function () { if (fg.isConnected) { fg.remove(); nothingBeyond(); } }, 8000);
    }
  }
  /* The windows of a whole course (figure()) go into their stars, which stand in the sky of "my progress" now. Until it is there they wait
     where they stood */
  function toStars() {
    var fg = document.querySelector('body>.cons-was'), li = fg ? fg.querySelectorAll('li') : [], st = APP.querySelectorAll('.sky-me.on .sk-s'); if (!fg) return;
    if (st.length === li.length) [].forEach.call(li, function (e, i) {
      var a = e.getBoundingClientRect(), b = st[i].getBoundingClientRect();
      e.style.setProperty('--tx', b.left + b.width / 2 - a.left - a.width / 2 + 'px'); e.style.setProperty('--ty', b.top + b.height / 2 - a.top - a.height / 2 + 'px');
    });
    fg.classList.add('off'); setTimeout(function () { fg.remove(); }, 760);
  }
  /* and on the way there: the sky comes slowly over what stood here, which goes only when it is covered. On a narrow screen the sky is only
     the head of the page, and the rest of the photograph goes softly after it */
  function underSky() {
    var sh, mine, t = Date.now(), lid = BGL.at(); if (!BG.children.length && !lid || had()) { photo('', 'mine'); return; }
    if (lid) { BG.textContent = ''; BGL.out(true); }      /* the photograph stood in a window, and went with it. What is behind the windows stays (toWindow()) */
    BG_ASKED = true; keepPhoto(''); mine = ++BG_TURN; clearTimeout(BG_OUT); BG_OUT = 0;
    if (LEFT && LEFT.l) { sh = document.createElement('div'); sh.className = 'shade'; sh.innerHTML = LEFT.l; BG.appendChild(sh); }      /* the shade of the words that stood there: without it their place would flash */
    LEFT = null;
    (function wait() {
      if (mine !== BG_TURN) { if (lid) { toStars(); nothingBeyond(); } return; }      /* another screen was asked for on the way: the photograph is still here for it */
      if (!APP.querySelector('.mp.lit') && Date.now() - t < 6000) { setTimeout(wait, 60); return; }
      if (lid) toStars();
      setTimeout(function () { if (lid) nothingBeyond(); if (mine === BG_TURN) photo('', 'mine'); }, still() ? 0 : closes() ? 1000 : 520);
    })();
  }
  function shadeStays() {
    var x = LEFT, e; LEFT = null; if (!x || !/\bon\b/.test(x.c) || (x.c === BG.className && !x.l)) return null;
    e = document.createElement('div'); e.className = 'shade ' + x.c; e.innerHTML = x.l; BG.appendChild(e); return e;
  }
  /* the end of an exam that was passed: the photograph of the chapter goes back into its window (rim() and lid()), among the
     chapters of the course, and behind them stands the course itself, far and dark. x: chaptersRim() */
  var BGL = lid(BG);
  function nothingBeyond() { [].forEach.call(document.querySelectorAll('body>.beyond'), function (e) { e.remove(); }); }
  function toWindow(x) {
    var nav = document.createElement('nav'), here, far; nothingBeyond();
    nav.className = x.sky ? 'rim all' : 'rim'; nav.setAttribute('aria-label', 'הפרקים של ' + C.name); nav.innerHTML = x.sky ? figure(x) : rim(x.rows, x.i, x.was);
    APP.firstElementChild.insertBefore(nav, document.getElementById('main'));
    BG.insertAdjacentHTML('beforebegin', '<div class="beyond' + (x.sky ? ' stars' : '') + '"><img src="' + esc(x.sky ? x.sky.u : SP.sys ? SYS_WALL : C.cat.wall) + '" alt=""></div>'); far = BG.previousElementSibling.firstChild;
    here = nav.querySelector('.now'); here.classList.add('held'); if (x.rows[x.i + 1]) warm(x.rows[x.i + 1].u);      /* the next one opens at once */
    BGL.into(here.querySelector('.pw'), still(), function () {
      far.decoding = 'sync';      /* it is here by now. When its place changes (leaves()) Safari would draw it again a moment after everything else */
      rolls();
    });
  }
  /* on a phone the windows roll with the words, so there the window has its own picture: as soon as the photograph arrived in it, and when the phone was turned */
  function rolls() {
    var li = BG.getAttribute('data-lid') === 'shut' && matchMedia('(max-width:760px)').matches && APP.querySelector('.rim .held');
    if (li) { li.classList.remove('held'); BG.setAttribute('data-lid', 'away'); }
  }
  window.addEventListener('resize', function () { if (BG.getAttribute('data-lid') !== 'away') { BGL.again(); rolls(); } });      /* a phone says so also when the bar of its browser goes away under a finger */
  /* A round window: the photograph of a course or of a chapter, and round it a ring of how far it is (f, 0 to 1). The same
     window on the home, in the wheel of the chapters and among all the courses, so what is round and has a picture can always
     be pressed and always leads into it. o: {off (in preparation, or closed), p (in percent, how far it is: written in the window while it is
     on its way), ic (an icon in place of the picture), n (words in it), u (a unit under them), now (its picture is hidden while the photograph itself stands in it, and has to be there at once when
     that one goes: Safari would show an empty window for a moment)} */
  function porthole(pic, f, o) {
    o = o || {};
    return '<span class="pw' + (o.off ? ' off' : '') + (f >= 1 ? ' full' : '') + '"><i>' + (o.ic ? ic(o.ic) : o.n ? '<b>' + esc(o.n) + '</b>' + (o.u ? '<small>' + esc(o.u) + '</small>' : '') : pic ? '<img src="' + esc(pic) + '" alt="" decoding="' + (o.now ? 'sync' : 'async') + '" draggable="false">' : '') + '</i>' + (o.p > 0 && o.p < 100 ? '<span class="pw-p">' + o.p + '%</span>' : '') + '<svg class="rg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48"/>' +
      (f > 0 ? '<circle class="p" cx="50" cy="50" r="48" pathLength="100" stroke-dasharray="' + (f >= 1 ? '100 0' : (100 * f).toFixed(1) + ' 100') + '"/>' : '') + '</svg></span>';
  }
  /* What was finished goes back into its round window. The photograph that filled the screen closes into it, and round it stand the
     windows of what lies before it and after it on the way, on the same rim as the wheel of a course, so a learner sees what is
     behind them, where they are, and what comes next. Pressing one of them goes there.
     rim(rows, at, was): the windows. rows: {pic, f (how full its ring is), u its address, n its name, off, next: a word over its
     name}, at: the one that was finished, was: how full its ring was before */
  function rim(rows, at, was) {
    return '<ol>' + rows.map(function (r, i) {
      var d = i - at, w = porthole(r.pic, r.f, { off: r.off, now: !d, p: r.p });
      return Math.abs(d) > 2 ? '' : '<li' + (d ? '' : ' class="now" aria-hidden="true"') + ' style="--d:' + d + ';--g:' + (d < 0 ? -1 : d ? 1 : 0) + (d ? '' : ';--was:' + Math.round(100 * was)) + '">' + (!d ? w : (r.u ? '<a href="' + esc(r.u) + '">' : '<span class="a">') + w +
        '<span class="t">' + (d === 1 && r.next ? '<small>' + esc(r.next) + '</small>' : '') + '<b>' + esc(r.n) + '</b></span>' + (r.u ? '</a>' : '</span>')) + '</li>';
    }).join('') + '</ol>';
  }
  /* The end of a whole course. Every chapter is a star of the constellation of its course (sky.js), so the windows of all of them stand here
     as that constellation, with its lines between them. A window is far larger than a star: those that would cover each other make room, and
     the shape stays. Everything is a part of the width (--h: how high it is; --ox, --oy, --r: the circle round all of them, for the round
     window of the light mode), so it needs no second look when the browser changes its size.
     x: the rows of rim(), i: the one that was finished, sky: cat.sky of the course. The windows light up in the order of the chapters (--i) */
  function figure(x) {
    var n = x.rows.length, k = .52 / Math.sqrt(n), p = x.sky.p.slice(0, n), t, i, j, H, c, far, pc = function (v) { return +(100 * v).toFixed(2) + '%'; };
    function side(e, f) { return f.apply(0, p.map(function (q) { return q[e]; })); }
    function frame() { var l = side(0, Math.min), u = side(1, Math.min), z = (1 - k) / (side(0, Math.max) - l); p = p.map(function (q) { return [k / 2 + (q[0] - l) * z, k / 2 + (q[1] - u) * z]; }); }
    for (frame(), t = 0; t < 60; t++, frame()) for (i = 1; i < n; i++) for (j = 0; j < i; j++) {
      var a = p[i], b = p[j], dx = a[0] - b[0], dy = a[1] - b[1], d = Math.hypot(dx, dy) || .001, m = Math.max(0, 1.34 * k - d) / d / 2;
      p[i] = [a[0] + dx * m, a[1] + dy * m]; p[j] = [b[0] - dx * m, b[1] - dy * m];
    }
    H = side(1, Math.max) + k / 2;
    for (c = [.5, H / 2], t = 2; t < 400; t++) {      /* the middle goes to the farthest one, by smaller and smaller steps */
      far = p.reduce(function (m, q) { var d = Math.hypot(q[0] - c[0], q[1] - c[1]); return d > m[0] ? [d, q] : m; }, [0, c]); c = [c[0] + (far[1][0] - c[0]) / t, c[1] + (far[1][1] - c[1]) / t];
    }
    return '<div class="cons" style="--h:' + H.toFixed(3) + ';--k:' + pc(k) + ';--ox:' + pc(c[0]) + ';--oy:' + pc(c[1] / H) + ';--r:' + (far[0] + k / 2).toFixed(3) + '"><svg viewBox="0 0 100 ' + (100 * H).toFixed(1) + '" aria-hidden="true">' + x.sky.l.map(function (l) {
      var a = p[l[0]], b = p[l[1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), c = k * .56 / d, at = function (e, s) { return (100 * (a[e] + (b[e] - a[e]) * s)).toFixed(2); };
      return c > .46 ? '' : '<line pathLength="1" style="--i:' + Math.max(l[0], l[1]) + '" x1="' + at(0, c) + '" y1="' + at(1, c) + '" x2="' + at(0, 1 - c) + '" y2="' + at(1, 1 - c) + '"/>';
    }).join('') + '</svg><ol>' + x.rows.map(function (r, i) {
      var w = porthole(r.pic, r.f, { now: i === x.i });
      return '<li' + (i === x.i ? ' class="now" aria-hidden="true"' : '') + ' style="left:' + pc(p[i][0]) + ';top:' + pc(p[i][1] / H) + ';--i:' + i + (i === x.i ? ';--was:' + Math.round(100 * x.was) : '') + '">' + (i === x.i ? w : '<a href="' + esc(r.u) + '">' + w + '<span class="t"><b>' + esc(r.n) + '</b></span></a>') + '</li>';
    }).join('') + '</ol></div>';
  }
  /* lid(host): host is the layer of the photograph, #bg here and .les-bg in a topic. into(w) closes it into a window (w: a .pw on
     the screen, or {x, y, w}: its middle and its width), out() opens it until it fills the screen. Each begins where the other was
     stopped (fx.css, [data-lid]). now: without the way there; then: what comes when it has arrived, and does not come if it was
     sent elsewhere on the way */
  function lid(host) {
    var at = null, turn = 0;
    function put(w, now, then) {
      var im = host.querySelector('img'), p = host.offsetParent, o = p ? p.getBoundingClientRect() : { left: 0, top: 0 }, mine = ++turn, st = host.style, x, y, all, r, b;
      if (!im || !im.offsetWidth) { at = null; host.setAttribute('data-now', ''); host.removeAttribute('data-lid'); st.clipPath = st.transform = ''; host.getBoundingClientRect(); host.removeAttribute('data-now'); if (then) then(); return; }
      x = im.offsetLeft + im.offsetWidth / 2; y = im.offsetTop + im.offsetHeight / 2; r = Math.min(im.offsetWidth, im.offsetHeight) / 2;      /* a window shows the round middle of its photograph */
      all = Math.hypot(Math.max(x, host.offsetWidth - x), Math.max(y, host.offsetHeight - y)) + 2;
      function set(k, move) { st.clipPath = 'circle(' + k + 'px at ' + x + 'px ' + y + 'px)'; st.transform = move; }
      st.transformOrigin = x + 'px ' + y + 'px';
      if (!st.clipPath) { set(all, 'translate(0px,0px) scale(1)'); host.getBoundingClientRect(); }
      if (now) host.setAttribute('data-now', '');
      at = w; host.setAttribute('data-lid', w ? 'shut' : 'open');
      if (w) {
        b = w.getBoundingClientRect ? w.getBoundingClientRect() : { left: w.x - w.w / 2, top: w.y - w.w / 2, width: w.w, height: w.w };
        set(r, 'translate(' + (b.left + b.width / 2 - o.left - host.offsetLeft - x) + 'px,' + (b.top + b.height / 2 - o.top - host.offsetTop - y) + 'px) scale(' + 0.44 * b.width / r + ')');
      } else set(all, 'translate(0px,0px) scale(1)');
      if (now) { host.getBoundingClientRect(); host.removeAttribute('data-now'); }
      Promise.all(host.getAnimations ? host.getAnimations().map(function (a) { return a.finished; }) : []).then(function () {
        if (mine !== turn) return;
        if (!at) { host.removeAttribute('data-lid'); st.clipPath = st.transform = st.transformOrigin = ''; }
        if (then) then();
      }, function () { /* it was sent elsewhere before it arrived */ });
    }
    return {
      into: put, at: function () { return at; },
      out: function (now, then) { if (at || host.style.clipPath) put(null, now, then); else if (then) then(); },
      again: function () { if (at && at.getBoundingClientRect) put(at, true); }      /* the window moved: its screen has another size */
    };
  }
  /* ---------- pieces shared by the screens ---------- */
  /* ---------- the places ----------
     The navigation of every screen is these two lists, and the names stand only here (the user, 2026-12-23: somebody new finds
     the way with no effort). places(): where a learner goes every day, always in view, at the top of a wide screen and at the
     foot of a phone. menuRows(): everything else, one press away under the letter of the learner.
     u the address, m the address its screens begin with, i the icon and t the short name on a phone, b a mark beside the name,
     wide: only on a wide screen. */
  function places(pr) {
    var h = hint() || {}, due = pr && pr.k === 'due' ? '<span class="badge" aria-label="' + DUE_SAY + '">1</span>' : '';
    if (!SP.sys) return [{ u: '#/', i: 'book', n: 'הקורסים' }, { u: '#/practice', i: 'soon', n: 'תרגול יומי', b: due }, { u: '#/me', i: 'chart', n: 'ההתקדמות שלי', t: 'ההתקדמות' }]
      .concat(manages() ? [{ u: '#/manage', i: 'key', n: manageWord(true), t: manageWord(false), b: inboxBadge() }] : []);
    /* the course staff on a phone: the commanders' system is their daily tool, in the place of the practice */
    var cmd = h.s && !h.t;
    return [{ u: '#/sys', i: 'home', n: 'הבית' }, { u: '#/sys/course', i: 'path', n: 'המסלול' }, { u: SYS_LINKS.schedule, i: 'calendar', n: 'לוח הזמנים', t: 'לו״ז' },
      { u: SYS.practice, i: 'soon', n: 'תרגול יומי', t: 'תרגול', b: due, wide: cmd }]
      .concat(h.s ? [{ u: SYS_LINKS.staff + '/today', m: SYS_LINKS.staff, i: 'users', n: 'מערכת המפקדים', t: 'מפקדים', b: redMark(staffWait()), wide: !cmd }] : [])
      .concat([{ u: SYS_LINKS.me, i: 'chart', n: 'ההתקדמות שלי', t: 'ההתקדמות' }]);
  }
  function menuRows() {
    var h = hint() || {}, st = SYS_LINKS.staff, o = COURSES[SYS_COURSE], out;
    if (!SP.sys) return (news().all ? [{ u: '#/messages', n: 'הודעות', b: news().n ? '<span class="badge" aria-label="' + esc(newsSay()) + '">' + news().n + '</span>' : '' }] : []).concat([{ u: setHref(), n: 'הגדרות' }, member() ? { u: '#/sys', n: 'מערכת ' + o.name } : { u: '#/in-person', n: 'קורסים פרונטליים' },
      { u: '#/contact', n: 'יצירת קשר' }, { u: '#/request-course', n: 'בקשה לקורס חדש' }]);
    if (!member()) return [{ u: '../account/index.html', n: 'החשבון שלי' }, { u: '#/', n: 'קמפוס חלל' }];      /* the door of the system (sysGate) */
    out = h.t || h.k ? [{ u: SYS_LINKS.checkin, n: 'נוכחות' }] : [];
    out.push({ u: SYS_LINKS.riki, n: 'מלמדים את ריקי' });
    if (h.a || h.l) out.push({ u: st + '/requests', n: 'בקשות הצטרפות', b: redMark(staffWait('rq')) }, { u: st + '/team', n: h.a ? 'סגל והרשאות' : 'סגל המחזור' });
    if (h.a) out.push({ u: st + '/users', n: 'משתמשים', b: redMark(staffWait('us')) }, { u: SYS_LINKS.admin, n: 'לוח בקרה' });
    else if (h.s) out.push({ u: SYS_LINKS.admin + '/course', m: SYS_LINKS.admin, n: 'סטטיסטיקת הקורס' });
    return out.concat([{ u: setHref(), n: 'הגדרות' }, { u: '#/', n: 'קמפוס חלל' }]);
  }
  /* The top of every screen with the navigation. On a phone the places are the tabs at its foot (tabbar). markNav() marks the
     place of the open screen after every change of address: the commanders' system, the dashboard and the management change
     their own screens and are not drawn again. */
  function bar(pr, bare) {                       /* bare: the first visit, which has no places yet */
    var P = bare ? [] : places(pr), M = menuRows(), on = hereIn(P), at = on < 0 ? hereIn(M) : -1;
    var n = (hint() || {}).n || '', w = roleWord();
    function row(cls, r, me) { return '<a class="' + cls + '" href="' + r.u + '"' + (r.m ? ' data-m="' + r.m + '"' : '') + (me ? ' aria-current="page"' : '') + '>' + esc(r.n) + (r.b || '') + '</a>'; }
    return '<header class="bar" id="bar" data-n="' + P.length + '"><a class="brand" href="' + SP.home + '">' + (SP.sys ? MARK + '<b>מערכת אפולו</b>' : LOGO) + '</a>' + EMBLEMS +
      (bare ? '' : '<nav class="nav only-d" aria-label="ניווט ראשי">' + P.map(function (r, i) { return row('nav-i', r, i === on); }).join('') + '</nav>') +
      '<div class="who"><button type="button" class="av" data-who aria-expanded="false" aria-controls="whoMenu" aria-label="' + esc(n ? 'החשבון של ' + n : 'החשבון שלי') + '">' + letter() + '</button>' +
      '<div class="menu" id="whoMenu" hidden>' + (n || w ? '<p class="menu-h"><b>' + esc(n || 'החשבון שלי') + '</b>' + (w ? '<small>' + esc(w) + '</small>' : '') + '</p>' : '') +
      '<nav aria-label="עוד">' + M.map(function (r, i) { return row('menu-i', r, i === at); }).join('') + '</nav>' +
      (CAN_DAY ? '<button type="button" class="menu-i" data-mode>' + modeWord() + '</button>' : '') + '<button type="button" class="menu-i" data-out>התנתקות</button></div></div></header>';
  }
  /* What waits stands in a red circle beside its place, as a message does in WhatsApp (the user, 2026-12-24): the practice of
     today is one, until it is done, and whoever answers for the campus, a course or the in-person course sees how many ask. badgeAt() changes it in
     place, on a screen that is not drawn again. outside() shows that the practice waits also where the screen itself is not seen: in the name and the
     icon of the browser's tab, and on the icon of a campus that was installed as an app (where the browser can). */
  var DUE_SAY = 'התרגול של היום מחכה', OUT = { on: null, n: 'קמפוס חלל', was: '', red: '' };
  function badgeAt(u, n, say) {
    [].forEach.call(document.querySelectorAll('#bar .nav-i[href="' + u + '"],#bar .menu-i[href="' + u + '"],.tabbar .tab[href="' + u + '"]'), function (a) {
      var b = a.querySelector('.badge');
      if (!n) { if (b) b.remove(); return; }
      if (!b) { b = document.createElement('span'); b.className = 'badge'; a.appendChild(b); }
      if (b.textContent !== String(n)) { b.textContent = n; b.setAttribute('aria-label', say || waitSay(n)); }
    });
  }
  /* the name of the screen stands before the name of the campus: on the tab, in the history of the browser, and on a page that is printed or kept as a file */
  function screenName() {
    var h = location.hash || '#/', m = /^#\/(?:sys\/)?(lesson|exam)\/([a-z]{2,3}\d\d)(?:\/(\w+))?/.exec(h), ch = m && chapter(m[2]), L, R, r, e;
    if (ch) { L = ch.lessons.filter(function (x) { return x.id === m[3]; })[0]; return L ? L.n : (m[1] === 'exam' ? 'מבחן תרגול, ' : m[3] === 'sum' ? 'סיכום, ' : m[3] === 'fast' ? 'מסלול מואץ, ' : 'פתיחה, ') + ch.short; }
    if (h === SP.home) return ''; if ((m = /^#\/course\/(\w+)$/.exec(h)) && COURSES[m[1]]) return COURSES[m[1]].name;
    if ((m = bigs().filter(function (x) { return x.u === h; })[0])) return m.name + ', ' + C.name;
    R = places().concat(menuRows()); r = R[hereIn(R)]; e = document.querySelector('#main h1');
    return r && r.u !== SP.home && h !== setHref() + '/look' ? r.n : e ? e.textContent.trim() : '';
  }
  function tabName(e) { var s = screenName(); document.title = (OUT.on && !(e && e.type === 'beforeprint') ? '(1) ' : '') + (s ? s + ' | ' : '') + OUT.n; }
  window.addEventListener('beforeprint', tabName); window.addEventListener('afterprint', tabName);      /* on paper nothing waits */
  function outside() {
    var on = practice(state()).k === 'due', l = document.querySelector('link[rel="icon"]'), N = navigator, p;
    if (on === OUT.on) return;
    if (OUT.on && !on) ntDone();
    OUT.on = on; badgeAt(SP.practice, on ? 1 : 0, DUE_SAY);
    tabName();
    try { p = on ? N.setAppBadge && N.setAppBadge(1) : N.clearAppBadge && N.clearAppBadge(); if (p) p.catch(function () {}); } catch (e) {}
    if (!l) return;
    OUT.was = OUT.was || l.getAttribute('href');
    if (!on || OUT.red) { l.setAttribute('href', on ? OUT.red : OUT.was); return; }
    var im = new Image();                         /* the same icon with a red circle in its corner, drawn once */
    im.onload = function () {
      var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 64;
      function spot(r, how) { x.globalCompositeOperation = how; x.beginPath(); x.arc(47, 17, r, 0, 7); x.fill(); }
      x.drawImage(im, 0, 0, 64, 64); x.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--note'); spot(21, 'destination-out'); spot(16, 'source-over');
      OUT.red = c.toDataURL(); if (OUT.on) l.setAttribute('href', OUT.red);
    };
    im.src = OUT.was;
  }
  setInterval(function () { if (C) outside(); }, 6e5);      /* a tab that stayed open since yesterday says in the morning that a practice waits */
  /* ---------- the daily notice, also when the campus is closed: maslul/notice.js, loaded only where it is needed ---------- */
  var NTP = null, NT_ASK = '', FOLD_OPEN = '';
  function ntLoad() {
    if (!NTP) NTP = new Promise(function (ok, no) {
      var sc = document.createElement('script'), A = window.CampusAuth; sc.src = 'notice.js';
      sc.onload = function () { if (!window.CampusNotice || !A || !A.rpc) { no(new Error('notice')); return; }
        window.CampusNotice.start({ rpc: A.rpc, uid: meNow, off: function () { return A.noticeOff ? A.noticeOff() : Promise.resolve(); }, inApp: function () { return !!(A.embedded && A.embedded()); }, esc: esc, row: setRow, sw: setSwitch, hour: rvHour,
          next: function () { settingPut('r', rvHour()); nextPut(null, true); return sent(); }, settings: function () { FOLD_OPEN = 'תזכורת יומית'; location.hash = setHref(); },
          open: function (to) {                /* a notice was pressed while the campus is open: to the practice, and not out of questions in the middle */
            var u = to === 'sys/practice' ? SYS.practice : DIG.practice, mid = /^#\/(sys\/)?(course\/\w+\/exam\/|exam\/|practice\/(go|more|ch\/))/.test(location.hash) && !document.querySelector('[data-end]');
            if (mid || document.querySelector('[data-hold]')) return;
            if (location.hash === u) go(); else location.hash = u;      /* the same screen may stand here since yesterday */
          } });
        ok(window.CampusNotice); };
      sc.onerror = function () { sc.remove(); no(new Error('notice')); };
      document.head.appendChild(sc);
    });
    NTP.catch(function () { NTP = null; });
    return NTP;
  }
  function sent() { var S = window.CampusSync; return S && S.flush ? Promise.resolve(S.flush()).catch(function () {}) : Promise.resolve(); }      /* what is kept here reaches the account now, and not in a minute */
  function ntHere() { return rawGet('campus-push') != null; }                   /* it is on in this browser */
  function ntDone() { if (rawGet(NEXT_KEY) == null) return; sent(); if (ntHere()) ntLoad().then(function (N) { N.clear(); }).catch(function () {}); }
  function ntWarm() { NT_ASK = ''; if (!PEEK && !ntHere() && rawGet('campus-push-asked') == null) ntLoad().then(function (N) { return N.offer().then(function (st) { NT_ASK = st; }); }).catch(function () { /* it is offered another day */ }); }
  function ntOffer() { var st = NT_ASK; NT_ASK = ''; return st ? window.CampusNotice.offerHtml(st) : ''; }
  function waitSay(n) { return n === 1 ? 'פנייה אחת מחכה לטיפול' : n + ' פניות מחכות לטיפול'; }
  function redMark(n) { return n ? '<span class="badge" aria-label="' + esc(waitSay(n)) + '">' + n + '</span>' : ''; }
  function inboxBadge() { return redMark(manages() ? +(hint() || {}).ib || 0 : 0); }      /* what waits for an answer (the account note): inquiries and accounts, and requests for a course */
  /* The same in the in-person system, beside "מערכת המפקדים": how many ask to join the course, and for an admin also how many accounts wait to be
     approved. The account note does not carry it, so the screens of the system ask the database once they stand, and again by the clock (byClock());
     while the commanders' system is open it asks by itself, and tells what it heard (STAFF_CFG.heard). The number is kept with its account, and
     the next visit draws it at once. */
  var STW = null, STW_KEY = 'apollo:waits', STW_AT = 0;
  function answers() { var h = hint() || {}; return !!(h.a || h.l); }       /* who answers a request to join: an admin and the senior staff. A commander is not asked */
  function staffWait(k) {                        /* rq: requests to join, us: accounts; without a word both */
    STW = STW || parseJ(rawGet(STW_KEY)) || {};
    return answers() && STW.acct === meNow() ? (k !== 'us' && +STW.rq || 0) + (k !== 'rq' && +STW.us || 0) : 0;
  }
  function staffHeard(hm) {                      /* hm: the answer of staff_home() */
    STW = { acct: meNow(), us: +hm.pending_users || 0, rq: (hm.cohorts || []).reduce(function (n, c) { return n + (c.ends_on && c.ends_on < hm.today ? 0 : +c.requested || 0); }, 0) };
    rawSet(STW_KEY, JSON.stringify(STW)); STW_AT = Date.now();
    badgeAt(SYS_LINKS.staff + '/today', staffWait()); badgeAt(SYS_LINKS.staff + '/requests', staffWait('rq')); badgeAt(SYS_LINKS.staff + '/users', staffWait('us'));
  }
  function staffAsk(gap) {
    var me = meNow();
    if (!SP.sys || !answers() || stfOpen() || document.hidden || Date.now() - STW_AT < gap) return;
    STW_AT = Date.now();
    rpc('staff_home').then(function (hm) { if (me === meNow() && hm) staffHeard(hm); }, function (e) { if (e && e.code === '42501' && me === meNow()) staffHeard({}); });      /* the role was taken away: nothing waits for them */
  }
  /* the address whose place the navigation marks: the commanders' view of a trainee belongs to the commanders' system; in
     the campus a course and the in-person courses are both reached from "הקורסים" and belong to it */
  function navHere() {
    var h = location.hash || '#/';
    if (h === VIEW_HASH) return SYS_LINKS.staff;
    if (!SP.sys && /^#\/courses?(\/|$)/.test(h)) return '#/';
    return h;
  }
  function navScore(h, u, m) { m = m || u; return h === u ? 1e3 : m !== SP.home && (h === m || h.indexOf(m + '/') === 0) ? m.length : 0; }      /* the home is only itself: every address of the system begins with it */
  function hereIn(list) {
    var h = navHere(), best = -1, top = 0;
    list.forEach(function (r, i) { var k = navScore(h, r.u, r.m); if (k > top) { top = k; best = i; } });
    return best;
  }
  function markNav() {
    var b = document.getElementById('bar'); tabName(); if (!b) return;
    function mark(q, off) {
      var a = [].slice.call(b.querySelectorAll(q)), i = off ? -1 : hereIn(a.map(function (x) { return { u: x.getAttribute('href'), m: x.getAttribute('data-m') }; }));
      a.forEach(function (x, k) { if (k === i) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
      return i >= 0;
    }
    mark('a.menu-i', mark('.nav-i'));
  }
  /* the menu under the letter: a press on the letter opens and closes it; Escape, a press elsewhere, a row that was chosen and
     the focus leaving it close it. While it is open nothing is drawn again under it (data-hold, quiet()) */
  function whoOpen(on) {
    var b = document.querySelector('[data-who]'), m = document.getElementById('whoMenu'); if (!b || !m || m.hidden === !on) return;
    m.hidden = !on; b.setAttribute('aria-expanded', String(on));
    if (on) m.setAttribute('data-hold', ''); else m.removeAttribute('data-hold');
  }
  document.addEventListener('click', function (e) {
    var t = e.target, m = document.getElementById('whoMenu'); if (!m || !t.closest) return;
    if (t.closest('[data-who]')) { whoOpen(m.hidden); return; }
    var out = t.closest('[data-out]');
    if (out && window.CampusAuth && window.CampusAuth.signOut) { out.disabled = true; window.CampusAuth.signOut(); return; }
    if (!t.closest('#whoMenu') || t.closest('#whoMenu a')) whoOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    var m = document.getElementById('whoMenu');
    if (e.key === 'Escape' && m && !m.hidden) { whoOpen(false); document.querySelector('[data-who]').focus(); }
  });
  document.addEventListener('focusin', function (e) { if (e.target.closest && !e.target.closest('.who')) whoOpen(false); });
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
  IC_FULL.soon = '<path fill-rule="evenodd" d="M12 1.9a10.1 10.1 0 1 0 0 20.2 10.1 10.1 0 0 0 0-20.2zM13.2 7a1.2 1.2 0 0 0-2.4 0v5.2c0 .4.2.8.6 1l3.4 2.1a1.2 1.2 0 0 0 1.3-2l-2.9-1.8z"/>';
  IC_FULL.chart = '<rect x="3" y="12" width="4.9" height="9" rx="1.5"/><rect x="9.55" y="3" width="4.9" height="18" rx="1.5"/><rect x="16.1" y="8" width="4.9" height="13" rx="1.5"/>';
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
  function tabbar(pr) {
    var t = places(pr).filter(function (r) { return !r.wide; }), on = hereIn(t);
    return '<nav class="tabbar only-m" aria-label="ניווט ראשי" style="--tabs:' + t.length + '">' + lens(on) + t.map(function (r, i) {
      return '<a class="tab' + (i === on ? ' on" aria-current="page' : '') + '" href="' + r.u + '">' + tabIcon(r.i) + (r.t || r.n) + (r.b || '') + '</a>';
    }).join('') + '</nav>';
  }
  function dropLeave() { if (LEAVE) { try { LEAVE(); } catch (e) {} LEAVE = null; } }

  /* ---------- words the screens share ---------- */
  function leftText(m) { m = Math.max(1, Math.round(m)); return m === 1 ? 'נשארה דקה' : 'נשארו ' + m + ' דקות'; }
  function longText(m) {                         /* a longer time, to the nearest five minutes: "שעה ו-20 דקות" */
    if (m < 60) return minText(m);
    m = Math.round(m / 5) * 5; var h = Math.floor(m / 60), r = m % 60;
    return (h === 1 ? 'שעה' : h === 2 ? 'שעתיים' : h + ' שעות') + (r ? ' ו-' + r + ' דקות' : '');
  }
  /* a time that is still ahead, as it is said: to five minutes, from an hour on to half an hour, from three hours on in whole hours */
  function spanText(m) {
    if (m < 57) return minText(m < 10 ? m : 5 * Math.round(m / 5));
    var h = m < 165 ? Math.round(m / 30) / 2 : Math.round(m / 60), n = Math.floor(h);
    return (n === 1 ? 'שעה' : n === 2 ? 'שעתיים' : n + ' שעות') + (h > n ? ' וחצי' : '');
  }
  function leftSay(m) { var t = spanText(m); return (/^(דקה|שעה)/.test(t) ? 'נשארה ' : 'נשארו ') + t; }
  function sizeSay(s, c, fast) { return topicsText(c.lessons.length) + ', ' + spanText(howFar(s, [c], fast).all); }      /* a whole chapter: "7 נושאים, שעתיים וחצי" */
  function leftOf(s, c, a) { return a.f === 1 ? 'הושלם, ' + topicsText(c.lessons.length) : !a.on ? sizeSay(s, c) : (a.n === 1 ? 'נשאר נושא אחד' : a.n ? 'נשארו ' + a.n + ' נושאים' : examsLeft(1)) + ', ' + spanText(a.left); }      /* the same when it is on its way: "נשארו 3 נושאים, שעה וחצי" */
  /* a course or a chapter in a few words, under its name. a: howFar() of it */
  function farSay(a) { return a.f === 1 ? 'הושלם' : !a.on ? spanText(a.all) : a.n ? leftSay(a.left) : examsLeft(a.ex); }
  function examsLeft(n) { return n === 1 ? 'נשאר מבחן תרגול' : 'נשארו ' + n + ' מבחני תרגול'; }
  /* a topic whose quiz was sent and not passed is not marked as done in a list: its result stands there, and that is where to go back to */
  function missed(l) { return l.done && l.test && l.test.of && !l.test.pass ? 'בוחן: ' + l.test.score + ' מתוך ' + l.test.of : ''; }
  function topicsText(n) { return n === 1 ? 'נושא אחד' : n + ' נושאים'; }
  function begun(s) { return digCourses().some(function (o) { return inCourse(o, function () { return anyStarted(s); }); }); }   /* something was learnt already, in some course */
  /* the courses this learner is in: chosen as theirs, or begun. One that is learned in the course system counts only by what was learned of it here */
  function mineOf(s, o) { return !locked(o) && (!away(o) && has(cz().e, o.id) || inCourse(o, function () { return anyStarted(s); })); }
  /* new words take the place of the old ones: they go, and the new ones come in (fx.css). Quick presses leave only the last,
     and from the keyboard they are simply there */
  function swap(el, draw) {
    if (still()) { clearTimeout(el._swap); el.classList.remove('swap'); draw(); return; }
    clearTimeout(el._swap); el.classList.add('swap');
    el._swap = setTimeout(function () { draw(); el.classList.remove('swap'); }, 150);
  }

  /* ---------- the next step in a course (C): the words of a home screen and its one button ---------- */
  function step(s) {
    if (!SP.sys && away(C)) return { h: 'מערכת ' + C.name, p: 'הקורס הפרונטלי שלך, עם לוח הזמנים, הנוכחות והתרגול של המחזור. הקורסים כאן למטה הם ללימוד עצמי.', b: 'למערכת הקורס', u: '#/sys' };
    if (!anyStarted(s)) return { h: SP.sys ? C.chapters[0].why : C.name, p: SP.sys ? 'פרק 1, ' + C.chapters[0].short + '.' : C.cat.line || C.cat.what, b: 'להתחיל', u: chHref(s, C.chapters[0]) };
    var n = nowStep(s), ch = n.ch, end = !SP.sys && courseDone(s) === C.chapters.length;      /* end: every practice exam was passed. That closes a chapter also where its topics were gone through quickly, or not at all */
    if (quick(s) && !passedCh(s, ch)) return { h: ch.why || ch.short, p: 'המסלול המואץ של פרק ' + ch.num + ', ' + ch.short + '. ' + leftOf(s, ch, howFar(s, [ch])) + '.', b: 'להמשיך', u: stageHref(ch, 'fast') };
    if (n.L && !end) {
      if (stageNow(s, ch) === 'open') return { h: ch.why || ch.short, p: 'פרק ' + ch.num + ', ' + ch.short + '. ' + sizeSay(s, ch) + '.', b: 'להמשיך', u: stageHref(ch, 'open') };
      return { h: n.L.n, p: n.f > 0 ? 'פרק ' + ch.num + ', עצרת באמצע הנושא. ' + leftText(n.left) + '.' : 'הנושא הבא בפרק ' + ch.num + ', ' + minText(n.left) + '.', b: 'להמשיך', u: lessonHref(ch, n.L) };
    }
    if (courseDone(s) === C.chapters.length) return { h: SP.sys ? 'עברת את כל הפרקים' : C.cat.building ? 'סיימת את כל הפרקים שנפתחו' : 'סיימת את הקורס', p: (C.cat.building && !SP.sys ? 'פרקים נוספים בדרך. ' : SP.sys ? '' : bigsLeft()) + 'התרגול היומי שומר את החומר טרי.', b: 'לתרגול היומי', u: SP.practice, all: true };
    if (waitsExam(s, ch)) return { h: 'כל הנושאים שנפתחו הושלמו', p: 'מבחן התרגול של פרק ' + ch.num + ': ' + exsText(exsOf(sysId(ch.id))) + '. בינתיים התרגול היומי שומר את החומר טרי.', b: 'לתרגול היומי', u: SP.practice };
    return { h: 'סיכום ומבחן תרגול', p: 'הושלמו כל הנושאים של פרק ' + ch.num + '.', b: 'להמשיך', u: stageHref(ch, 'sum') };
  }
  function leadHtml(x) {
    return (x.news || '') + '<h1' + (x.h.length > 36 ? ' class="lng"' : '') + '>' + held(esc(x.h)) + '</h1>' + (x.p ? '<p>' + held(esc(x.p)) + '</p>' : '') + (x.goal ? '<p class="goal">' + esc(x.goal) + '</p>' : '') + (x.clock ? '<p class="df-c"><b aria-hidden="true"></b><span>עד חצות</span></p>' : '') + nextHtml(x.next) + '<div class="acts"><a class="btn" href="' + x.u + '">' + esc(x.b) + '</a>' + (x.more ? '<a class="lnk" href="' + x.more[0] + '">' + esc(x.more[1]) + '</a>' : '') + '</div>';
  }
  /* ---------- the launchers of the daily practice ----------
     The days of practice build real launchers, one after the other, from the rocket of Goddard (1926) to Starship. Every practice lowers one part into
     its place, and the fifth one launches: the launcher flies, and the next day the pad waits for the first part of the next model. A day that was
     missed takes two parts off the launcher on the pad, and what has flown stays (the user's choice, 2026-12-27). So what grows here is the success,
     and a day that was missed is only an emptier pad.
     The photograph of the day fills the screen of the practice, and the part of today hangs over its golden outline. Every answer brings it closer, and
     at the end it docks. In the evening of a day that still waits, the parts that go at midnight come and go, with a clock beside them.
     PADS is what is written about the seven models, and where every fact is from: docs/launchers.md. n, s: its name and a short one, y: its year,
     why: what it was the first to do, next and today: the part of each day, done and fly: what is told when it is in its place, and after the launch.
     PAD holds the files, w/ for a wide screen and m/ for a phone: 2-0 to 2-4 (model 2 with so many parts), 2.mp4 (its launch), 2-5 (the last picture of
     it). s/ holds the same for a round window. What hangs, docks and flies over the photograph is drawn by streak.js */
  var PAD = 'media/streak/', LIFT = 5;           /* LIFT: the practices of one launcher, four parts and the launch */
  var PADS = [null,
    { n: 'הרקטה של גודארד', s: 'גודארד', y: '1926', why: 'הרקטה הראשונה עם דלק נוזלי.', next: ['המסגרת', 'שני המכלים', 'צינורות הדלק', 'המנוע'],
      today: ['היום מקימים את המסגרת', 'היום עולים המכלים', 'היום מחברים את צינורות הדלק', 'היום עולה המנוע'],
      done: [['המסגרת עומדת', 'בחווה של דודה אפי, במסצ׳וסטס, בתוך השלג.'], ['המכלים במקום', 'באחד בנזין, בשני חמצן נוזלי. אף רקטה עוד לא טסה על דלק נוזלי.'], ['הצינורות מחוברים', 'הדלק עולה בהם למעלה, כי המנוע נמצא בראש הרקטה.'], ['המנוע במקום', 'גודארד שם אותו למעלה, כי חשב שכך הרקטה תהיה יציבה יותר.']],
      fly: ['2.5 שניות באוויר', '12 מטרים לגובה, 56 מטרים הצידה. ככה זה התחיל.'] },
    { n: 'המשגר של ספוטניק', s: 'ספוטניק', y: '1957', why: '29 מטרים. הראשון שהגיע למסלול.', next: ['השלב המרכזי', 'ארבעת המאיצים', 'החרטום והלוויין', 'תדלוק'],
      today: ['היום עולה השלב המרכזי', 'היום מתחברים ארבעת המאיצים', 'היום עולה הלוויין', 'היום מתדלקים'],
      done: [['השלב המרכזי עומד', 'הוא תוכנן כטיל, ונהיה המשגר הראשון של לוויין.'], ['המאיצים במקום', 'חמישה מנועים, 20 תאי שרפה, וכולם נדלקים עוד על הקרקע.'], ['הלוויין בפנים', 'כדור מתכת של 58 סנטימטרים, במשקל 83.6 קילו.'], ['המכלים מלאים', '267 טון עומדים על הכן, ורובם דלק.']],
      fly: ['הלוויין הראשון במסלול', 'הוא רק צפצף, וכל העולם הקשיב.'] },
    { n: 'ווסטוק, המשגר של גגארין', s: 'ווסטוק', y: '1961', why: '38 מטרים. הראשון שלקח אדם לחלל.', next: ['השלב המרכזי', 'ארבעת המאיצים', 'השלב השלישי', 'החללית של גגארין'],
      today: ['היום עולה השלב המרכזי', 'היום מתחברים ארבעת המאיצים', 'היום עולה השלב השלישי', 'היום עולה החללית של גגארין'],
      done: [['השלב המרכזי עומד', 'אותו משגר ששלח את ספוטניק. הפעם הוא ייקח אדם.'], ['המאיצים במקום', 'עם מכלים מלאים הוא ישקול 287 טון.'], ['השלב השלישי במקום', 'בזכותו אפשר להרים למסלול כמעט 5 טון: חללית שלמה, עם אדם.'], ['החללית במקום', 'העיגול בחרטום הוא פתח המילוט של הטייס.']],
      fly: ['האדם הראשון בחלל', '108 דקות, הקפה אחת, ונחיתה במצנח.'] },
    { n: 'סטורן 5', s: 'סטורן 5', y: '1969', why: '111 מטרים. המשגר שהביא בני אדם לירח.', next: ['השלב הראשון', 'השלב השני', 'השלב השלישי', 'חללית אפולו'],
      today: ['היום עולה השלב הראשון', 'היום עולה השלב השני', 'היום עולה השלב השלישי', 'היום עולה חללית אפולו'],
      done: [['השלב הראשון עומד', 'חמישה מנועים ששורפים יותר מ-12 טון דלק בכל שנייה.'], ['השלב השני במקום', 'הוא דוחף עד גובה של 187 קילומטרים.'], ['השלב השלישי במקום', 'הוא זה ששולח את החללית מהמסלול אל הירח.'], ['החללית במקום', 'שלושה אנשים, בראש מגדל של 111 מטרים.']],
      fly: ['בדרך לירח', 'ארבעה ימים אחר כך הלכו עליו שני אנשים.'] },
    { n: 'מעבורת החלל', s: 'מעבורת החלל', y: '1981', why: '56 מטרים. הראשונה שחזרה וטסה שוב.', next: ['שני המאיצים', 'המכל הגדול', 'המעבורת קולומביה', 'תדלוק'],
      today: ['היום עומדים שני המאיצים', 'היום עולה המכל הגדול', 'היום עולה המעבורת', 'היום מתדלקים'],
      done: [['שני המאיצים עומדים', 'אחרי השיגור הם צונחים לים, נמשים וטסים שוב.'], ['המכל במקום', 'הוא לבן רק בשתי הטיסות הראשונות. בלי הצבע חסכו 272 קילו.'], ['המעבורת במקום', 'היא ממריאה כמו משגר ונוחתת כמו מטוס.'], ['המכלים מלאים', 'בתא הטייס כבר יושבים שני אסטרונאוטים.']],
      fly: ['קולומביה באוויר', 'יומיים בחלל, ונחיתה על מסלול במדבר.'] },
    { n: 'פלקון הבי', s: 'פלקון הבי', y: '2018', why: '70 מטרים. המאיצים שלו חוזרים ונוחתים.', next: ['המאיץ המרכזי', 'שני מאיצי הצד', 'השלב השני', 'החרטום והמכונית'],
      today: ['היום עולה המאיץ המרכזי', 'היום מתחברים מאיצי הצד', 'היום עולה השלב השני', 'היום עולה החרטום'],
      done: [['המאיץ המרכזי עומד', 'תשעה מנועים. עם מאיצי הצד יהיו 27.'], ['מאיצי הצד במקום', 'שניהם כבר טסו פעם אחת, ב-2016, וחזרו.'], ['השלב השני במקום', 'הוא ישלח את המטען אל מעבר למסלול של מאדים.'], ['החרטום סגור', 'בפנים: מכונית ספורט, ובובה בחליפת חלל ליד ההגה.']],
      fly: ['שני מאיצים נחתו יחד', 'שמונה דקות אחרי השיגור, זה לצד זה.'] },
    { n: 'סטארשיפ', s: 'סטארשיפ', y: 'היום', why: '124 מטרים. הגבוה והחזק ביותר שנבנה.', next: ['תחתית המאיץ', 'ראש המאיץ', 'גוף הספינה', 'החרטום'],
      today: ['היום עולה תחתית המאיץ', 'היום נסגר המאיץ', 'היום עולה גוף הספינה', 'היום עולה החרטום'],
      done: [['תחתית המאיץ עומדת', '33 מנועים. אף משגר לא חזק ממנו.'], ['המאיץ שלם', 'כולו פלדה, והוא בנוי כדי לחזור ולטוס שוב.'], ['גוף הספינה במקום', 'האריחים השחורים מגינים עליה בדרך חזרה דרך האטמוספרה.'], ['סטארשיפ שלמה', '124 מטרים. לא נבנה משגר גבוה ממנה.']],
      fly: ['המאיץ חזר הביתה', 'זרועות המגדל תפסו אותו באוויר. לפני 2024 אף אחד לא עשה את זה.'] }
  ];
  /* how much of the day is gone, 0 to 1: little until noon, and it hurries towards the evening */
  var LATE = [[8, 0], [10, .03], [13, .16], [16, .34], [18, .5], [20, .68], [22, .86], [23.2, .95], [24, 1]];
  function late(d) {
    var h = d.getHours() + d.getMinutes() / 60, i = 1; while (i < LATE.length - 1 && LATE[i][0] < h) i++;
    return Math.max(0, LATE[i - 1][1] + (LATE[i][1] - LATE[i - 1][1]) * (h - LATE[i - 1][0]) / (LATE[i][0] - LATE[i - 1][0]));
  }
  function leftToday() { var m = Math.max(1, Math.ceil((dayEnd(Date.now()) - Date.now()) / 6e4)), h = Math.floor(m / 60); return !h ? minText(m) : h === 1 ? 'שעה' : h === 2 ? 'שעתיים' : h + ' שעות'; }
  function askText(n) { return n === 1 ? 'שאלה אחת' : n + ' שאלות'; }
  /* What a list of days has built, day after day: 1 for a day of practice, 0 for one that was missed (dayList(), rvStreak()). up: how many launchers have
     flown, on: the parts on the pad, lost: how many of them went since the last practice, gone: in how many days */
  function padOf(l) {
    var p = { up: 0, on: 0, lost: 0, gone: 0 };
    l.forEach(function (d) {
      var a = Math.min(2, p.on);
      if (d) { p.lost = p.gone = 0; if (++p.on === LIFT) { p.up++; p.on = 0; } } else { p.on -= a; p.lost += a; p.gone++; }
    });
    return p;
  }
  /* How it stands now: padOf(), and k: practice(), n: the days in a row, m: the model on the pad, 1 to 7 (after Starship comes the next Starship), done: the
     practice of today is behind, fly: and it was a launch, off: Friday or Saturday, risk: parts go at midnight unless something is learnt, eve: and the
     evening is here. A day that already counts because a topic was learnt gets its part only when its practice is done too */
  function runNow(s, pr) {
    var d = new Date(), rv = s.sys ? rvStreak(srs()) : null, days = rv ? null : learnDays(s), got = rv ? rv.today : !!days[dayKey(d)], x = padOf(rv ? rv.l : dayList(days));
    x.k = pr.k; x.n = streak(s); x.off = restDay(d); x.done = got && (pr.k === 'done' || pr.k === 'free');
    x.risk = pr.k !== 'new' && x.on > 0 && !got && !x.off && !(rv && rv.freezes > 0); x.eve = x.risk && late(d) >= .55;
    if (x.done) { x.lost = x.gone = 0; if (++x.on === LIFT) { x.up++; x.on = 0; x.fly = true; } }
    x.m = Math.min(7, x.fly ? x.up : x.up + 1);
    return x;
  }
  /* What was seen last on this device: {a: the account, t: 5 for every launcher that flew and 1 for every part}. When the pad has more than that, because a
     topic or another device did the day, or less, because a day was missed, the screen opens with what was there and shows what happened to it */
  function runSeen(x) { if (x.k !== 'new') lsSet('campus-pad', { a: meNow(), t: x.up * LIFT + x.on }); }
  function runWas(x) {
    var k = ls('campus-pad') || {}, mine = k.a === meNow(), t = x.up * LIFT + x.on;
    if (x.k === 'new' || !(window.CampusFx && CampusFx.motion())) return null;
    if (x.done) return mine && k.t >= t ? null : Object.assign({}, x, { done: false, fly: false, up: x.fly ? x.up - 1 : x.up, on: x.fly ? LIFT - 1 : x.on - 1 });
    return x.lost && mine && k.t > t && Math.floor(k.t / LIFT) === x.up ? Object.assign({}, x, { on: k.t - x.up * LIFT, lost: 0, gone: 0, was: true }) : null;
  }
  var RUN = null, STREAKJS = null;               /* RUN: what stands there now, x (runNow()) and f, how much of the round that is open is behind (null: none is) */
  function streakJs() {
    if (!STREAKJS) {
      STREAKJS = new Promise(function (ok, no) {
        var sc = document.createElement('script'); sc.src = 'streak.js'; sc.onload = function () { ok(window.CampusStreak); }; sc.onerror = function () { STREAKJS = null; no(new Error('streak.js')); };
        document.head.appendChild(sc);
      });
    }
    return STREAKJS;
  }
  var GIVE = { getFile: getFile, tryAgain: tryAgain, gotIt: gotIt };      /* what streak.js needs from here */
  function runAt(lies) { return PAD + (matchMedia('(max-width:760px)' + (lies ? ' and (orientation:portrait)' : '')).matches ? 'm/' : 'w/'); }      /* lies: a phone on its side has the wide ones too */
  function runStill(x) { return x.k === 'new' ? 'line-on' : x.m + '-' + (x.fly ? LIFT : x.on); }      /* before the first practice: all seven, side by side */
  function runPic(x) { return PAD + 's/' + (x.k === 'new' ? 'line' : runStill(x)) + '.webp'; }        /* the same photograph for a round window */
  function runOf(x) { return { at: runAt(x.lies), cut: PAD + 'x/', m: x.m, on: x.on }; }
  /* puts it behind the screen. round: a round of questions is open. from: the round window that was pressed, as in photo() */
  function runShow(x, round, from) {
    var src = runAt() + runStill(x) + '.webp', me = RUN = { x: x, f: round && !x.done && !x.extra ? 0 : null };
    photo(src, 'film', from); if (x.k === 'new') return;
    streakJs().then(function (S) {
      gotIt('streak.js'); if (RUN !== me) return;
      S.lay(BG, Object.assign(runOf(x), { src: src, lost: Math.min(2, x.lost), f: me.f, s: x.done || x.extra || x.was ? '' : x.eve ? 'eve' : x.lost ? 'lost' : 'wait' }), GIVE);
    }, function () { tryAgain('streak.js', function () { if (RUN === me) runShow(x, round); else gotIt('streak.js'); }); });
  }
  if (window.matchMedia) (function (q) { if (q.addEventListener) q.addEventListener('change', function () { if (RUN) runShow(RUN.x, RUN.f != null); }); })(matchMedia('(max-width:760px)'));      /* a phone was turned on its side */
  function runGrows(f) { if (RUN && RUN.f != null) { RUN.f = f; if (window.CampusStreak) CampusStreak.hot(f); } }      /* another answer is behind */
  function runFilms(m) { return m < 7 ? [String(m)] : ['7', '7b']; }      /* Starship: the launch, and the booster that comes back */
  /* What happened on the pad is shown, and then the words come. A practice: the words go, the part of today docks or the launcher flies. A day that was
     missed: its parts go one after the other, and the words stand. was: how it stood before. Another round on the same day builds nothing */
  function runEnds(now, was, then) {
    var at = location.hash, P = APP.querySelector('.player,.plc'), on = !!(window.CampusFx && CampusFx.motion()) && !was.done && !was.extra && (now.done || !!was.was);
    runSeen(now);
    function end() { P.classList.remove('hush'); P.removeAttribute('data-hold'); if (location.hash === at) then(); }
    if (!on) { end(); return; }
    P.setAttribute('data-hold', ''); if (now.done) { P.classList.add('hush'); BG.classList.remove('list'); window.scrollTo({ top: 0, behavior: smooth() }); }
    streakJs().then(function (S) { return now.fly ? S.play(runFilms(now.m), CampusFx.sound()) : now.done ? S.dock() : S.drop(now.on); }).then(function () { end(); CampusStreak.back(); }, end);
  }
  function runReady(x) { if (!x.done && x.k !== 'new') streakJs().then(function (S) { S.ready(runOf(x), x.on === LIFT - 1 ? runFilms(x.m) : [], GIVE); }, function () { /* the day ends with its photograph */ }); }
  function runWarm() { var s = state(), x = runNow(s, practice(s)); new Image().src = runAt() + runStill(x) + '.webp'; if (x.k !== 'new') streakJs().then(function (S) { S.ready(runOf(x), [], GIVE); }, function () {}); }
  /* the words. runName(): which launcher it is, above the number. runAsk(): of a day that waits (ask: what it takes), runDone(): of one that is done,
     runNext(): what comes after it (n: how many questions wait tomorrow) */
  function runName(x) {
    var p = PADS[x.m], nth = x.up - (x.fly ? 6 : 5);      /* of Starship: which launch it is */
    return x.k === 'new' ? '' : '<p class="df-h">' + esc(nth > 1 ? p.n + ', שיגור מספר ' + nth : (x.fly ? '' : 'דגם ' + x.m + ' מתוך 7: ') + p.n + (x.m < 7 ? ', ' + p.y : '')) + '</p>';
  }
  function runAsk(x, ask) {
    var p = PADS[x.m], many = Math.min(2, x.on), off = x.off ? ' שישי ושבת לא מורידים חלקים.' : '';
    if (x.eve) return { h: many === 2 ? 'בחצות יורדים שני חלקים' : 'בחצות יורד החלק שבנית', p: ask + '. זה שומר ' + (many === 2 ? 'עליהם' : 'עליו') + (x.on === LIFT - 1 ? ', והמשגר טס.' : ', ומוסיף עוד אחד.'), clock: true };
    if (x.lost) return { h: x.lost === 1 ? 'ירד חלק אחד' : x.lost === 2 ? 'שני חלקים ירדו' : x.lost + ' חלקים ירדו', p: daysWord(x.gone) + ' בלי תרגול. התרגול של היום מחזיר אחד: ' + ask + '.' + off, b: 'להחזיר חלק' };
    if (x.on === LIFT - 1) return { h: 'היום משגרים', p: ask + '. כל תשובה מקרבת את ההצתה.' + off };
    return { h: p.today[x.on], p: (x.on || x.up > 6 ? '' : p.why + ' ') + ask + '.' + off };
  }
  function runDone(x, was) {
    var t = was && was.done ? ['סיימת סבב נוסף', ''] : x.fly ? PADS[x.m].fly : PADS[x.m].done[x.on - 1];
    return { h: t[0], p: t[1] };
  }
  function runNext(x, n) {
    var d = new Date(), w = x.fly ? (x.m < 7 ? PADS[x.m + 1].n : 'סטארשיפ חדשה') : x.on < LIFT - 1 ? PADS[x.m].next[x.on] : 'שיגור'; d.setDate(d.getDate() + 1);
    return restDay(d) ? ['הבא בתור:', w + '. שישי ושבת לא מורידים חלקים.'] : ['מחר:', w + (n ? ', ' + askText(n) : '') + '.'];
  }
  function nextHtml(t) { return t ? '<p class="df-m"><b>' + esc(t[0]) + '</b> ' + esc(t[1]) + '</p>' : ''; }
  /* how many practices are left until the launch, large. from: how many they were a moment ago */
  function runN(x, from) {
    var n = LIFT - x.on, was = from != null && from !== n; if (x.fly) return '';
    return '<p class="df-n' + (was && n > from ? ' up' : '') + '"><b aria-hidden="true">' + (was ? '<i class="was">' + from + '</i>' : '') + '<i' + (was ? ' class="now"' : '') + '>' + n + '</i></b><span aria-hidden="true">' + (n === 1 ? 'תרגול' : 'תרגולים') + '<br>לשיגור</span><span class="sr">' + (n === 1 ? 'נשאר תרגול אחד לשיגור' : 'נשארו ' + n + ' תרגולים לשיגור') + '</span></p>';
  }
  /* the way to the launch: a line for each of the four parts, and the round window of the launch itself, which leads to all the launchers */
  function runWay(x) {
    var h = '', i; if (x.fly) return '';
    for (i = 0; i < LIFT - 1; i++) h += '<i' + (i < x.on ? x.eve && i > x.on - 3 ? ' class="x"' : ' class="d"' : i === x.on && !x.done ? ' class="t"' : '') + '></i>';
    return '<div class="df-w"><span class="df-t" aria-hidden="true">' + h + '</span><a class="df-e' + (x.on === LIFT - 1 && !x.done ? ' t' : '') + '" href="' + SP.practice + '/launchers" aria-label="כל המשגרים">' + porthole(PAD + 's/' + x.m + '-5.webp', 0) + '</a></div>' + (x.n > 1 ? '<p class="df-l">' + esc(daysWord(x.n)) + ' ברצף</p>' : '');
  }
  /* The digits that run to midnight, in the evening of a day that still waits. The only clock beside byClock(): it writes seconds, and only here */
  var TICK = 0;
  function runTicks() {
    var e = APP.querySelector('.df-c b'), s = Math.max(0, Math.round((dayEnd(Date.now()) - Date.now()) / 1000)); clearTimeout(TICK); if (!e) return;
    e.textContent = Math.floor(s / 3600) + ':' + p2(Math.floor(s / 60) % 60) + ':' + p2(s % 60); TICK = setTimeout(runTicks, 1010 - Date.now() % 1000);
  }
  /* The daily practice on a home screen: the round window of the launcher on the pad. Its ring has a line for every practice until the launch, white when
     it is behind and amber for the one that waits. In the evening it says how long the day still is, and the lines of what goes at midnight are coral */
  var DAY_H = '';
  function dayLink(s, pr) {
    var x = runNow(s, pr), n = pr.k === 'new' ? 0 : x.fly ? LIFT : x.on, out = x.eve ? Math.min(2, n) : 0, z = 100 / LIFT, g = z - 3;
    function arc(c, from, k) { for (var a = [], i = 0; i < k; i++) a.push(g, i < k - 1 ? z - g : 100 - z * k + z - g); return k ? '<circle class="' + c + '" cx="50" cy="50" r="48" pathLength="100" stroke-dasharray="' + a.map(function (v) { return +v.toFixed(2); }).join(' ') + '" stroke-dashoffset="' + -(from * z + 1.5).toFixed(2) + '"/>' : ''; }
    var say = pr.k === 'new' ? (quick(s) ? 'אחרי מבחן התרגול הראשון' : 'אחרי הנושא הראשון') : x.eve ? 'עוד ' + leftToday() + ' עד חצות' : x.done ? (x.fly ? 'המשגר טס' : 'הושלם להיום') : n === LIFT - 1 ? 'היום משגרים' : pr.k === 'due' ? (pr.n ? askText(pr.n) : 'כ-' + minText(pr.min)) : pr.k === 'done' ? 'הושלם להיום' : 'חמש שאלות לחיזוק';
    return (DAY_H = '<a class="day' + (pr.k === 'new' ? ' off' : '') + (x.eve ? ' late' : '') + '" href="' + (pr.k === 'due' ? SP.practice + '/go' : SP.practice) + '"><span class="pw df-p"><i><img src="' + runPic(x) + '" alt="" decoding="async" draggable="false"></i><svg class="rg" viewBox="0 0 100 100" aria-hidden="true">' +
      arc('', n, LIFT - n) + arc('d', 0, n - out) + arc('x', n - out, out) + (n < LIFT && !x.done && pr.k !== 'new' ? arc('t', n, 1) : '') + '</svg></span><span><b>תרגול יומי</b><small>' + esc(say) + (x.n ? '<span class="only-d">, רצף של ' + esc(daysWord(x.n)) + '</span>' : '') + '</small></span></a>');
  }
  function runGoesOn() {                         /* a minute has passed: when the evening comes the screen says so (byClock()) */
    var e = APP.querySelector('.day'), P = RUN && RUN.f == null && APP.querySelector('.plc'), s, pr, h, on; if (!e && !P) return;
    s = state(); pr = practice(s);
    if (e) { h = DAY_H; if (dayLink(s, pr) !== h) { on = e === document.activeElement; e.outerHTML = DAY_H; if (on) APP.querySelector('.day').focus({ preventScroll: true }); } }
    if (P && runNow(s, pr).eve !== RUN.x.eve && Date.now() - HAND > 3e4 && quiet()) inPlace(APP, route);
  }
  /* ---------- all the launchers: #/practice/launchers, and the same in the in-person system ----------
     The seven stand side by side at their true sizes. Those that have flown are lit, the one on the pad as far as it is built, and what comes after it
     waits in the dark. A press on one tells about it, and who has seen a launch can see it again */
  function fleetScreen() {
    var s = state(), x = runNow(s, practice(s)), was = x.k === 'new', up = was ? 0 : Math.min(7, x.up), on = was || x.fly ? 0 : x.on, cur = Math.min(7, up + 1), at = location.hash, W, go = ['<a class="btn" href="' + SP.practice + '">לתרגול היומי</a>', '<button type="button" class="btn" data-fly>לראות את השיגור</button>', '<a class="lnk" href="' + SP.practice + '">לתרגול היומי</a>', '<button type="button" class="lnk" data-fly>לשיגור הקודם</button>'];
    function year(k) { return PADS[k].n + (k < 7 ? ', ' + PADS[k].y : ''); }
    function words(k) {                          /* k 0: how it begins */
      var p = PADS[k], far = k > cur ? (k - cur) * LIFT - on : 0, t;
      if (!k) t = ['מאה שנה של משגרים', 'מגודארד ועד סטארשיפ', 'כל תרגול יומי מוסיף חלק. ביום החמישי המשגר טס, והדגם הבא עולה לכן.', go[0]];
      else if (k <= up && !(k === cur && up === 7)) t = [year(k), p.fly[0], p.fly[1], go[1] + go[2]];
      else if (k === cur) t = up === 7 ? ['כל השבעה טסו', 'סטארשיפ, שיגור מספר ' + (x.up - 5), 'מכאן סטארשיפ ממשיכה: שיגור בכל חמישה תרגולים.', go[0] + go[3]] : [up ? (up === 1 ? 'אחד מתוך 7 כבר טס' : up + ' מתוך 7 כבר טסו') : 'דגם 1 מתוך 7', (on ? 'על הכן: ' : 'הבא בתור: ') + p.s + (k < 7 ? ', ' + p.y : ''), p.why, go[0]];
      else t = ['דגם ' + k + ' מתוך 7', year(k), p.why + ' עולה לכן בעוד ' + far + ' תרגולים.', go[0]];
      W.innerHTML = '<p class="df-h">' + esc(t[0]) + '</p><h1>' + esc(t[1]) + '</h1><p>' + esc(t[2]) + '</p><div class="acts">' + t[3] + '</div>'; W._k = k || 1;
      if (k && k <= up) runReady({ m: k, on: LIFT - 1, lies: true });
    }
    focus({ close: SP.practice, title: 'כל המשגרים', sub: 'הדמיה', cls: 'fleet' }, '<div class="fl-p"></div><div class="fl-w done-s" aria-live="polite"></div>');      /* the pictures were made (docs/launchers.md), and the screen says so */
    W = APP.querySelector('.fl-w'); words(up || on ? cur : 0); heading();
    streakJs().then(function (S) {
      if (location.hash !== at) return;
      S.fleet(APP.querySelector('.fl-p'), { at: runAt(true), up: up, on: on, of: LIFT, cur: cur, names: PADS.map(function (p) { return p && [p.y, p.s, p.n]; }) }, function (k) { words(k); }, GIVE);
    }, function () { tryAgain('streak.js', function () { if (location.hash === at) fleetScreen(); else gotIt('streak.js'); }); });
    APP.onclick = function (e) {
      var b = e.target.closest('[data-fly]'); if (!b || !window.CampusStreak) return;
      CampusStreak.show(runAt(true), runFilms(W._k), !!window.CampusFx && CampusFx.sound()).then(function () { if (b.isConnected) b.focus({ preventScroll: true }); });
    };
  }

  /* ---------- the home of the campus: the courses ----------
     The photograph of the course the learner is in fills the screen, with where they stopped and one button. At its foot every
     course is a round window with a ring of how far it is: a press opens it, and its photograph and its words come to the
     screen. The daily practice, the window of its launcher, stands beside them. With many courses the row holds the ones that were begun
     first, and a link beside its heading leads to all of them (allCourses). The first visit asks one question instead (firstVisit). */
  var HOME = null, ROW = 6, SOON_PIC = '../assets/covers/s/sunrise.webp', SOON_WALL = '../assets/covers/sunrise.webp';      /* the course chosen on the home screen; how many windows its row holds; the window of a kind that has no course yet, small and large */
  function courseAt(s, o) {                      /* how far a course is: what howFar() says of it, its topics (of) and those that were finished (dn) */
    if (away(o) || locked(o)) return { of: 0, dn: 0, n: 0, ex: 0, f: 0, p: 0 };
    return inCourse(o, function () {
      var a = howFar(s, C.chapters); a.of = a.dn = 0;
      C.chapters.forEach(function (c) { a.of += c.lessons.length; a.dn += goneOf(s, c); });
      return a;
    });
  }
  function courseSmall(s, o) {
    if (locked(o)) return has(cz().w, o.id) ? 'הבקשה נשלחה' : has(cz().n, o.id) ? 'הבקשה לא אושרה' : has(cz().q, o.id) ? 'אפשר לבקש גישה' : 'בהזמנה בלבד';
    var a = courseAt(s, o);
    return o.cat.status === 'draft' ? 'טיוטה, רק מנהלים רואים' : has(cz().h, o.id) && runs(o) ? 'מוסתר, רק מי שקיבל גישה רואה' : farSay(a);
  }
  /* What the campus team or the learner's manager wrote to them, and until when a course is to be finished. Both come with
     the account (campus/auth.js, the hint), so the home says them at once; the words of a message are read only on its screen */
  function news() { return (!SP.sys && (hint() || {}).ms) || {}; }
  function newsSay() { var m = news(); return m.n > 1 ? m.n + ' הודעות חדשות' : 'הודעה חדשה' + (m.by ? ' מאת ' + m.by : ''); }
  function newsHtml() { return news().n ? '<a class="lnk news" href="#/messages">' + esc(newsSay()) + ic('chev') + '</a>' : ''; }
  function goalText(s, o) {
    var g = ((hint() || {}).gl || []).filter(function (x) { return x.c === o.id; })[0], a = g && courseAt(s, o), left = a ? a.of - a.dn : 0, d, n, day;
    if (!left) return '';                        /* no goal, or everything was finished */
    d = Math.round((Date.parse(g.due + 'T12:00:00') - Date.parse(dayKey(Date.now()) + 'T12:00:00')) / 864e5) + 1; day = fmtT(Date.parse(g.due + 'T12:00:00'), { day: 'numeric', month: 'numeric' });
    if (d < 1) return 'היעד היה לסיים עד ' + day + '. נשארו ' + topicsText(left) + '.';
    n = left / d > 1 ? Math.ceil(left / d) : Math.ceil(7 * left / Math.max(d, 7));
    return 'היעד: לסיים עד ' + day + ', ' + (n === 1 ? 'נושא אחד' : 'כ-' + n + ' נושאים') + (left / d > 1 ? ' ביום' : ' בשבוע') + '.';
  }
  var MSGS = { u: '', list: null, on: {} };      /* read before in this visit: drawn at once; on: the ones that were new when the screen was opened */
  function messagesScreen() {
    var pr = practice(state()), at = location.hash, u = meNow();
    if (MSGS.u !== u) MSGS = { u: u, list: null, on: {} };
    APP.innerHTML = bar(pr) + '<main class="wrap narrow msgs" id="main"><div class="hello"><h1>הודעות</h1></div><div id="msgs" aria-live="polite">' + (MSGS.list ? msgsHtml() : '<p class="mut">טוען…</p>') + '</div></main>' + tabbar(pr);
    beside(SYS_WALL);
    rpc('my_messages', { p_seen: true }).then(function (l) {
      var had = JSON.stringify([MSGS.list, MSGS.on]), box = document.getElementById('msgs');
      MSGS.list = Array.isArray(l) ? l : []; MSGS.list.forEach(function (m) { if (m['new']) MSGS.on[m.id] = 1; m['new'] = 0; });
      if (location.hash === at && box && had !== JSON.stringify([MSGS.list, MSGS.on])) box.innerHTML = msgsHtml();
      if (news().n) acct(true).catch(function () {});      /* they were read: the number beside the row goes */
    }, function (e) {
      var box = document.getElementById('msgs'); if (location.hash !== at || !box || MSGS.list) return;
      box.innerHTML = '<p>' + esc(errText(e)) + '</p><button class="btn ghost sm" type="button">לנסות שוב</button>'; box.querySelector('button').addEventListener('click', messagesScreen);
    });
  }
  function msgsHtml() {
    return !MSGS.list.length ? '<p class="mut">עוד אין הודעות.</p>' : '<ul class="msg-l">' + MSGS.list.map(function (m) {
      return '<li' + (MSGS.on[m.id] ? ' class="new"' : '') + '><small>' + esc((m.by || 'צוות הקמפוס') + ', ' + dateOf(m.at)) + '</small><p>' + esc(m.body) + '</p></li>'; }).join('') + '</ul>';
  }

  function campus() {
    var s = state(), pr = practice(s), list = shownCourses(), open = list.filter(function (o) { return !locked(o); }), many = list.length > ROW, row = list;
    if (open.length && !member() && !manages() && !begun(s)) { firstVisit(s, open); return; }
    var L = open.map(function (o) { return o.id; });
    if (L.indexOf(HOME) < 0) HOME = L.indexOf(C.id) >= 0 ? C.id : away(C) ? null : L[0] || null;      /* [Apollo adaptation] a trainee who began nothing here: no window is chosen, and the words lead to the system */
    if (many) {                                  /* first the ones this learner is in, and always the one that is chosen */
      row = list.filter(function (o) { return mineOf(s, o); }).concat(list.filter(function (o) { return !mineOf(s, o); })).slice(0, ROW);
      if (COURSES[HOME] && row.indexOf(COURSES[HOME]) < 0) row[row.length - 1] = COURSES[HOME];
    }
    function words(id) {
      if (!id && away(C)) { var y = step(s); y.pic = SYS_WALL; return y; }
      if (!id) return { h: 'עוד אין קורס פתוח', p: list.length ? 'לקורסים שכאן למטה אפשר לבקש גישה.' : 'כשתהיה לך גישה לקורס, הוא יופיע כאן.', b: 'יצירת קשר', u: '#/contact', pic: SYS_WALL };
      return inCourse(COURSES[id], function () { var x = step(s); x.goal = goalText(s, C); x.pic = C.cat.wall; x.more = ['#/course/' + C.id, x.all && bigsLeft() ? 'למבחנים המסכמים' : 'כל הפרקים']; return x; });
    }
    function tile(id, pic, name, sm, a) { return '<button type="button" class="crs" data-course="' + id + '" aria-pressed="' + (id === HOME) + '">' + porthole(pic, a.f, { p: a.p }) + '<b>' + esc(name) + '</b><small>' + esc(sm) + '</small></button>'; }
    function win(o) {
      return locked(o) ? '<a class="crs lock" data-course="' + o.id + '" href="#/course/' + o.id + '">' + porthole(o.cat.win, 0, { off: true }) + ic('lock') + '<b>' + esc(o.name) + '</b><small>' + courseSmall(s, o) + '</small></a>'
        : tile(o.id, o.cat.win, o.name, courseSmall(s, o), courseAt(s, o));
    }
    /* a kind with no course yet has a grey window, like a chapter in preparation, where the row has room for one more */
    var x = words(HOME), kinds = byKind(row).filter(function (g) { return g.l.length || row.length < ROW; }), n = kinds.reduce(function (a, g) { return a + (g.l.length || 1); }, 0); x.news = newsHtml();
    APP.innerHTML = bar(pr) + '<main class="home" id="main"><div class="lead" id="lead" aria-live="polite">' + leadHtml(x) + '</div><div class="shelf">' +
      (row.length ? '<section class="crsw" data-n="' + n + '" aria-labelledby="crsH"><h2 id="crsH">הקורסים</h2>' + (n > 3 ? '<a class="lnk" href="#/courses">כל הקורסים</a>' : '') + '<div class="crss">' + kinds.map(function (g) {
        return '<div class="knd" role="group" aria-labelledby="kind-' + g.k + '" style="--n:' + (g.l.length || 1) + '"><h3 class="kindw" id="kind-' + g.k + '">' + g.n + '</h3><div class="knd-r">' +
          (g.l.map(win).join('') || '<div class="crs soon">' + porthole(SOON_PIC, 0, { off: true }) + '<b>בהכנה</b></div>') + '</div></div>';
      }).join('') + '</div></section>' : '') +
      (open.length && !(pr.k === 'new' && away(C)) ? dayLink(s, pr) : '') + '</div></main>' + tabbar(pr);      /* a new trainee: the practice is in the system of the course, and nothing here waits for a first topic */
    backdrop(x.pic, '', !isDay() && BG.querySelector('.way') && APP.querySelector('.crs[aria-pressed="true"] .pw'));      /* on the way in the picture of the sign-in is still there, and the photograph opens over it out of its window. In the light mode the picture itself closes into the window (photo()) */
    APP.onclick = function (e) {
      var b = e.target.closest && e.target.closest('button[data-course]'); if (!b) return;
      var id = b.getAttribute('data-course'), y = words(id); y.news = newsHtml();
      if (id === HOME) { location.hash = (y.more ? y.more[0] : y.u); return; }       /* the chosen one again: into it */
      HOME = id;
      [].forEach.call(APP.querySelectorAll('button[data-course]'), function (q) { q.setAttribute('aria-pressed', String(q === b)); });
      backdrop(y.pic, '', b.querySelector('.pw')); swap(document.getElementById('lead'), function () { document.getElementById('lead').innerHTML = leadHtml(y); });
    };
  }
  /* A wall of photographs with no gaps between them, for as many courses as there are: --c columns, and where the last row
     would stay open some pictures are twice as wide, so it always closes (--c2 and .w2 are the same for a phone, where up to
     three courses stand one under the other) */
  function wallCols(n) { return n < 4 ? n : n === 4 ? 2 : n < 7 || n === 9 ? 3 : 4; }
  function wallOf(list, tile, c, c2) {
    var n = list.length, over = n < c ? 0 : (c - n % c) % c, over2 = n % c2;
    return '<div class="wall" style="--c:' + c + ';--c2:' + c2 + '">' + list.map(function (o, i) { return tile(o, (over && i % (c - 1 || 1) === 0 && i / (c - 1 || 1) < over ? ' w' : '') + (over2 && !i ? ' w2' : '')); }).join('') + '</div>';
  }
  /* Every kind of courses with its name, what it is, and a wall of its own. A few courses stand in one row, the kinds beside each
     other (.side), and a kind with no course yet has a grey picture there, as it has a grey window on the home. More of them stand
     one kind under the other, all in columns of one width. In the light mode every course is a round window, and its size comes
     from how many stand in a row (--k), how many rows there are (--rows) and how many names of kinds (--names): light.css */
  function wallsOf(list, tile) {
    var g = byKind(list), n = list.length, all = g.reduce(function (a, x) { return a + (x.l.length || 1); }, 0), side = g.length > 1 && all < 5;
    var c = wallCols(Math.max.apply(null, g.map(function (x) { return x.l.length; }))), c2 = n < 4 ? 1 : 2, k = side ? all : n < 4 ? n : n < 9 ? 4 : 6;
    var rows = side ? 1 : g.reduce(function (a, x) { return a + Math.ceil(x.l.length / k); }, 0);
    return '<div class="kinds' + (side ? ' side' : '') + '" style="--k:' + k + ';--rows:' + rows + ';--names:' + (side ? 1 : g.length) + ';--k2:' + c2 + '">' + g.map(function (x) {
      var m = x.l.length, none = !m && !side;
      return '<section class="knd' + (none ? ' none' : '') + '" aria-labelledby="kind-' + x.k + '" style="--n:' + (m || 1) + ';--r:' + Math.ceil(m / c) + '"><h2 class="kindw" id="kind-' + x.k + '">' + x.n + '</h2><p>' + x.say + (none ? ' הקורסים האלה עוד בהכנה.' : '') + '</p>' +
        (m ? wallOf(x.l, tile, side ? m : c, c2) : side ? '<div class="wall" style="--c:1;--c2:1"><div class="win soon"><img src="' + SOON_WALL + '" alt="" draggable="false"><b>בהכנה</b></div></div>' : '') + '</section>';
    }).join('') + '</div>';
  }
  function sizeOf(o) { return (o.chapters.length === 1 ? 'פרק אחד' : o.chapters.length + ' פרקים') + ', ' + spanText(inCourse(o, function () { return howFar({ topics: {} }, C.chapters).all; })); }
  /* the first visit asks one question: every open course is a window to its own photograph, and one press on its button is
     already its first lesson. Nothing else yet, since there is nothing in the other places. More than three courses are a wall */
  function firstVisit(s, open) {
    var first = open.filter(function (o) { return courseKind(o) === 'base' || has(cz().e, o.id); }); if (!first.length) first = open;      /* a deep course is offered at once only to who was given it */
    windows(s, first, (news().n ? ' ' + newsHtml() : '') + (first.length < shownCourses().length ? ' <a class="lnk" href="#/courses">כל הקורסים</a>' : ''));
    var way = BG.querySelector('.way'); if (!way) return;      /* straight from the sign-in: its picture goes when the photographs of the windows are here */
    BG_ASKED = true; Promise.all([].map.call(APP.querySelectorAll('.win>img'), function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })).then(function () { if (isDay()) way.classList.remove('on'); setTimeout(function () { way.remove(); }, 760); });
  }
  function windows(s, open, more) {
    var n = ((hint() || {}).n || '').trim().split(' ')[0], one = open.length === 1, ask = one ? (n ? 'שלום, ' + n : 'מתחילים כאן') : (n ? n + ', באיזה' : 'באיזה') + ' קורס מתחילים?', at = 0;
    function to(o) { return inCourse(o, function () { return chHref(s, C.chapters[0]); }); }
    if (open.length > 3) {
      APP.innerHTML = bar(null, true) + '<main class="walls" id="main"><h1>' + esc(ask) + more + '</h1>' + wallsOf(open, function (o, w) {
        return '<a class="win' + w + '" data-course="' + o.id + '" href="' + to(o) + '"><img src="' + esc(o.cat.wall) + '" alt="" draggable="false"><h3>' + esc(o.name) + '</h3><small>' + esc(sizeOf(o)) + '</small></a>';
      }) + '</main>';
      return;
    }
    /* --at: which window it is, --n: over how many of them the name of a kind stands (.pick in app.css is a grid of the windows) */
    APP.innerHTML = bar(null, true) + '<main class="pick" id="main" style="--k:' + open.length + '"><h1>' + esc(ask) + '</h1>' + byKind(open).map(function (g) {
      return !g.l.length ? '' : '<div class="kindw" style="--at:' + (at + 1) + ';--n:' + g.l.length + '"><h2>' + g.n + '</h2>' + (at ? '' : more) + '</div>' + g.l.map(function (o) {
        return '<section class="win" data-course="' + o.id + '" style="--at:' + (++at) + '"><img src="' + esc(o.cat.wall) + '" alt="" draggable="false"><h3>' + esc(o.name) + '</h3><p>' + esc(o.cat.line || o.cat.what) + '</p>' +
          '<small>' + esc(sizeOf(o) + (o.cat.building ? ', ועוד פרקים בדרך' : '')) + '</small>' +
          '<a class="btn" href="' + to(o) + '" aria-label="' + esc('להתחיל את ' + o.name) + '">להתחיל</a></section>';
      }).join('');
    }).join('') + '</main>';
  }
  /* all the courses: the same wall, each with how far it is. It is reached from the last window on the home */
  function allCourses() {
    var s = state(), pr = practice(s), list = shownCourses();
    APP.innerHTML = bar(pr) + '<main class="walls" id="main"><h1>כל הקורסים</h1>' + wallsOf(list, function (o, w) {
      var a = courseAt(s, o), in_ = '<img src="' + esc(o.cat.wall) + '" alt="" draggable="false"><h3>' + esc(o.name) + '</h3><small>' + (a.p > 0 && a.p < 100 ? '<b>' + a.p + '%</b> ' : '') + esc(a.on || locked(o) ? courseSmall(s, o) : sizeOf(o)) + '</small>' + (a.f > 0 ? '<span class="meter" aria-hidden="true" style="--f:' + a.f.toFixed(3) + '"><i style="width:' + Math.round(100 * a.f) + '%"></i></span>' : '');
      return '<a class="win' + (locked(o) ? ' lock' : '') + w + '" data-course="' + o.id + '" href="' + courseHref(o) + '">' + in_ + '</a>';
    }) + '</main>' + tabbar(pr);
  }
  /* the answer of the managers may have come since the note was written: a locked course asks for it when it opens and when
     the learner comes back to it. A note that changed draws the screen again (campus:acct), and the course is open */
  function askAgain() { if (window.CampusAuth && window.CampusAuth.me) Promise.resolve(window.CampusAuth.me(true)).catch(function () {}); }
  /* A locked course: its own photograph, what it is about, and one button that asks for access. The request goes to the managers
     of the campus and to who is responsible for the course, and the answer changes this same screen (campus:acct) */
  function lockedCourse(o) {
    var pr = practice(state()), z = cz(), id = o.id, all = '<a class="lnk" href="#/courses">כל הקורסים</a>';
    var st = has(z.w, id) ? 'הבקשה נשלחה. אחרי האישור הקורס ייפתח כאן.' : has(z.n, id) ? 'הבקשה לקורס הזה לא אושרה. אפשר לכתוב לצוות הקמפוס.' : has(z.q, id) ? 'הקורס נעול. הגישה נפתחת אחרי אישור.' : 'הקורס פתוח רק למי שהוזמן אליו.';
    APP.innerHTML = bar(pr) + '<main class="home ask" id="main"><div class="lead"><h1>' + esc(o.name) + '</h1><p>' + esc(o.cat.line || o.cat.what || '') + '</p><p class="sz">' + esc(sizeOf(o)) + '</p>' +
      '<p class="st" role="status">' + ic(has(z.w, id) ? 'soon' : 'lock') + '<span>' + st + '</span></p><div class="acts">' +
      (has(z.w, id) ? '<a class="btn" href="#/">לקורסים שלי</a>' : has(z.n, id) || !has(z.q, id) ? '<a class="btn" href="#/contact">יצירת קשר</a>' : '<button type="button" class="btn" id="askIn">לבקש גישה</button>') + all + '</div></div></main>' + tabbar(pr);
    photo(o.cat.wall, '', door().b);
    askAgain();
    var b = document.getElementById('askIn'); if (!b) return;
    b.addEventListener('click', function () {
      var say = APP.querySelector('.ask .st span'); b.disabled = true; say.textContent = 'שולח את הבקשה…';
      rpc('enroll_course', { p_course: id }).then(function () { return window.CampusAuth.me(true); }).then(function () { if (b.isConnected) route(); }, function (e) { if (!b.isConnected) return; b.disabled = false; say.textContent = errText(e); });
    });
  }

  /* ---------- the in-person courses: apart from the campus, each with a system of its own ---------- */
  function inPerson() {
    var s = state(), pr = practice(s), o = COURSES[SYS_COURSE], mine = member();
    APP.innerHTML = bar(pr) + '<main class="home" id="main"><div class="lead"><h1>קורסים פרונטליים</h1><p>לקורס שמתקיים בכיתה יש כאן מערכת משלו, עם לוח הזמנים, הנוכחות והתרגול של המחזור.</p>' +
      '<div class="acts"><a class="btn" href="#/sys">' + esc((mine ? 'למערכת ' : 'כניסה למערכת ') + (o ? o.name : 'אפולו')) + '</a><a class="lnk" href="#/request-course">לבקש מערכת לקורס שלי</a></div></div></main>' + tabbar(pr);
    backdrop(SYS_WALL);
  }

  /* ---------- the home of a course ----------
     One chapter at a time: the question it answers, its topics, and one button that goes on from where the learner stopped.
     Beside it the wheel of the chapters, each a round window with its photograph and a ring of how far it is: standing at the
     side of a wide screen, lying at the foot of a phone (wheel). The one in the middle is the chosen one, and its photograph
     opens and fills the screen. Chapters in preparation are grey. A part of the course ends with its exam: the one of the system
     (partExam()), or a big exam of the campus (bigExam()), where the last window is the exam of the whole course. */
  /* The whole course as one line: every chapter is a part of it, as long as the time it takes, and it fills as the course is learned.
     Over it how much is behind, in percent, and the time that is still ahead. on: the chapter that is chosen, whose part stands out */
  function courseLine(s, on) {
    var a = howFar(s, C.chapters), n = SP.sys ? 'הקורס כולו' : C.name, pc = a.p && a.f < 1 ? a.p + '%' : '', say = farSay(a) + (a.f === 1 && C.cat.building && !SP.sys ? ', ועוד פרקים בדרך' : '');
    return '<div class="cl" role="img" aria-label="' + esc([n, pc, say].filter(Boolean).join(', ')) + '"><div class="cl-t"><span>' + esc(n) + '</span>' + (pc ? '<b>' + pc + '</b>' : '') + '<small>' + esc(say) + '</small></div><div class="cl-l">' + C.chapters.map(function (c) {
      var x = howFar(s, [c]); return '<i data-of="' + c.id + '" class="' + (x.f === 1 ? 'd' : '') + (c.id === on ? ' on' : '') + '" style="--m:' + x.all + '">' + (x.f ? '<b style="width:' + (100 * x.f).toFixed(1) + '%"></b>' : '') + '</i>';
    }).join('') + '</div></div>';
  }
  function course() {
    var s = state(), pr = practice(s), key = (SP.sys ? 'sys:' : '') + C.id, cur = nowStep(s).ch, any = anyStarted(s), rows = [], soon = false, px = null, first = true, big = bigs();
    C.parts.forEach(function (P, i) {
      stations(P).forEach(function (c, k) { rows.push({ c: c, id: c.id || 'soon' + c.num, top: !k && i > 0, name: P.n }); soon = soon || c.soon; });
      if (SP.sys) rows.push({ part: i, id: 'part' + i, name: P.n });
      big.forEach(function (x) { if (x.P === P) rows.push({ big: x, id: 'exam-' + x.id, name: P.n }); });
    });
    big.forEach(function (x) { if (!x.P) rows.push({ big: x, id: 'exam-' + x.id, top: true, name: C.name }); });
    function find(id) { for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return i; return -1; }
    function chsOf(P) { var n = P.ids.map(chapter).filter(Boolean).map(function (c) { return c.num; }), a = n[0], z = n[n.length - 1]; return a === z ? 'פרק ' + a : 'פרקים ' + a + (z - a > 1 ? ' עד ' : ' ו-') + z; }
    function partPassed(i) { return !!(ls('campus:' + SYS_COURSE + '-p' + (i + 1) + ':exam') || {}).passed; }
    VIEW.at = VIEW.at || {};
    var ahead = !SP.sys && courseDone(s) === C.chapters.length && partsLeft()[0], at = Math.max(0, find(VIEW.back || VIEW.at[key] || (ahead ? 'exam-' + ahead.id : cur.id))); VIEW.back = null;      /* all its chapters are behind: the wheel opens on the first big exam that is left */
    function row(r, i) {
      var c = r.c, b = r.big, e = b && bigRec(s, b), m = b && bigMid(e), a = c && !c.soon ? howFar(s, [c]) : null, ok = b ? e.pass : !c && partPassed(r.part), f = a ? a.f : ok ? 1 : m ? m.a.length / m.q.length : 0, name = c ? c.short : 'מבחן ' + (b && !b.P ? 'על כל הקורס' : r.name.split(' · ')[0]);
      var say = !c ? (b ? b.on : chsOf(C.parts[r.part])) + (ok ? ', עברת' : m ? ', באמצע' : '') : 'פרק ' + c.num + ', ' + (c.soon ? 'בהכנה' : farSay(a));
      return '<li' + (r.top ? ' class="gap"' : '') + '><button type="button" data-i="' + i + '"' + (c && c.soon ? ' class="soon"' : '') + (c && c.id ? ' data-ch="' + c.id + '"' : b ? ' data-exam="' + b.id + '"' : '') + '>' +
        porthole(c ? c.win || C.cat.win : '', f, c ? { off: c.soon, p: a && a.p } : { ic: 'trophy' }) + '<span class="t"><b>' + held(esc(name)) + '</b><small>' + esc(say) + '</small></span>' + (c ? '<span class="k" aria-hidden="true">' + c.num + '</span>' : '') + '</button></li>';
    }
    function topic(u, n, sm, done, here, redo) { return '<li><a href="' + u + '"' + (here ? ' class="here"' : redo ? ' class="redo"' : '') + '><span class="m">' + (done && !redo ? ic('check') : '<i></i>') + '</span><span class="t">' + held(esc(n)) + '</span><small>' + esc(sm) + '</small></a></li>'; }
    function words(r) {
      if (r.part != null) return partWords(r);
      if (r.big) return bigWords(r.big);
      var c = r.c, nm = '<p class="nm">' + esc('פרק ' + c.num) + '</p><h1>' + held(esc(c.why || c.short)) + '</h1>';
      if (c.soon) return nm + '<p>הפרק בהכנה, ונפתח כאן כשהוא מוכן.</p>';
      var p = progress(s, c), a = howFar(s, [c]), now = stageNow(s, c), mine = any && c.id === cur.id, q = quick(s), to = q && c.lessons.filter(function (L) { return !fastGone(s, c, L); })[0], last = minText(c.test);
      return nm + (SP.sys ? '' : waysHtml(c, q)) + '<button type="button" class="inf only-m" aria-expanded="' + !!VIEW.open + '" aria-controls="tps">' + esc(leftOf(s, c, a)) + ic('chev') + '</button>' +
        '<ol class="tps" id="tps">' + (q ? c.lessons.map(function (L, i) { return topic(stageHref(c, 'fast', i + 1), L.n, minText(L.fast), fastGone(s, c, L), mine && L === to); }).join('') +
          topic(stageHref(c, 'fast', 99), 'סיכום ומבחן תרגול', p.proven ? 'עברת' : last, p.proven, mine && !to && !p.proven) : c.lessons.map(function (L) {
          var l = lessonRec(s, c.id, L.id), f = lessonF(l), on = mine && now === L.id, no = missed(l);
          return topic(stageHref(c, L.id), L.n, no || (on && f > 0 ? leftText(L.min * (1 - f)) : minText(L.min)), l.done, on, no);
        }).join('') + topic(stageHref(c, 'sum'), 'סיכום ומבחן תרגול', p.proven ? 'עברת' : SP.sys && exsBit(exsOf(sysId(c.id)), 'המבחן') || last, p.proven, mine && now === 'sum')) + '</ol>' +
        '<div class="acts"><a class="btn" href="' + chHref(s, c) + '">' + (p.proven ? 'לחזור לפרק' : (q ? a.f > 0 : p.started) ? 'להמשיך' : any || c.num > 1 ? 'להתחיל את הפרק' : 'להתחיל') + '</a></div>';
    }
    /* the two ways to learn a course: in full, or its summaries only (quick()). What is picked holds for the whole course */
    function waysHtml(c, q) {
      return '<div class="seg ways" role="group" aria-label="איך לומדים את הקורס">' + [['full', 'מסלול מלא'], ['fast', 'מסלול מואץ']].map(function (w) {
        return '<button type="button" data-way="' + w[0] + '" aria-pressed="' + ((w[0] === 'fast') === q) + '"><b>' + w[1] + '</b><small>' + spanText(howFar(s, [c], w[0] === 'fast').all) + '</small></button>'; }).join('') + '</div>';
    }
    function pick(w) {
      if ((w === 'fast') === quick(s)) return;
      s = change(function (st) { st.way = st.way || {}; st.way[C.id] = w; }) || state(); cur = nowStep(s).ch;
      rows.forEach(function (r, i) { var d = document.createElement('div'); d.innerHTML = row(r, i); items[i].innerHTML = d.querySelector('button').innerHTML; });
      APP.querySelector('.cl').outerHTML = courseLine(s, rows[at].id);      /* how much is left is counted in the way that was picked */
      [].forEach.call(lead.querySelectorAll('[data-way]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-way') === w)); });      /* at once; the list under it comes after it */
      swap(lead, function () { var on = lead.contains(document.activeElement); say(words(rows[at])); if (on) lead.querySelector('[data-way="' + w + '"]').focus({ preventScroll: true }); });
    }
    /* a big exam of the campus: open also before its chapters, for whoever comes to see how much they know */
    function bigWords(x) {
      var e = bigRec(s, x), m = bigMid(e), of = x.chs.length, ok = x.chs.filter(function (c) { return progress(s, c).passed; }).length;
      return '<p class="nm">' + esc(x.P ? x.P.n.replace(' · ', ', ') : 'כל הקורס') + '</p><h1>מבחן תרגול מסכם</h1><p>' + esc(m ? bigAt(x, m) : e.at ? (e.pass ? 'עברת. ' : '') + 'התוצאה הטובה שלך: ' + bestOf(e) + '.' + (e.pass ? '' : ' עוברים מ-70.') : bigSay(x) + '.') + '</p>' +
        (e.at || m || ok === of ? '' : '<p>' + esc('כדאי לעבור קודם את מבחני התרגול של הפרקים. עברת ' + ok + ' מתוך ' + of + '.') + '</p>') + '<div class="acts"><a class="btn" href="' + x.u + '">' + (m ? 'להמשיך במבחן' : e.at ? 'למבחן שוב' : 'למבחן') + '</a></div>';
    }
    /* [Apollo adaptation] the exam of a part: open once the practice exams of all its chapters were passed */
    function partWords(r) {
      var P = C.parts[r.part], h = '<p class="nm">' + esc(P.n.replace(' · ', ', ')) + '</p>', x = px && (px[r.part] || {}).x;
      if (!x) return h + '<h1>' + esc('מבחן ' + P.n.split(' · ')[0]) + '</h1>';
      var e = exsOf(x.id);
      if (e && e.state !== 'free') return h + '<h1>' + esc(x.t) + '</h1><p>' + esc(exsCan(e) ? (e.items || x.n || 20) + ' שאלות מכל הפרקים של החלק. ' + exsText(e) + '.' : exsSay(e)) + '</p>' +      /* the staff open it, whatever was passed */
        (exsCan(e) ? '<div class="acts"><a class="btn" href="' + exsHref(e) + '">' + (e.in_progress ? 'להמשיך במבחן' : 'למבחן') + '</a></div>' : '');
      var ok = P.ids.filter(function (id) { var c = chapter(id); return c && progress(s, c).proven; }).length, open = ok === P.ids.length, res = ls('campus:' + x.id + ':exam');
      return h + '<h1>' + esc(x.t) + '</h1><p>' + esc(res ? (res.passed ? 'עברת. ' : '') + 'התוצאה הטובה שלך: ' + Math.round(100 * (+res.best || +res.score || 0)) + '.'
        : open ? (x.n || 20) + ' שאלות מכל הפרקים של החלק. עוברים מ-70.' : 'נפתח אחרי מבחני התרגול של ' + P.ids.length + ' הפרקים בחלק. עברת ' + ok + ' מהם.') + '</p>' +
        (open || res ? '<div class="acts"><a class="btn" href="' + SYS.exam + 'part/' + x.id.replace(/^apollo-/, '') + '">' + (res ? 'למבחן שוב' : 'למבחן') + '</a></div>' : '');
    }
    APP.innerHTML = bar(pr) + '<main class="course" id="main"><div class="cw">' + courseLine(s, rows[at].id) + '<div class="lead' + (VIEW.open ? ' tpo' : '') + '" id="lead" aria-live="polite">' + words(rows[at]) + '</div></div>' +
      '<div class="chw"><ol class="chs" aria-label="' + esc('הפרקים של ' + C.name) + '"' + (soon && !SP.sys ? ' data-building' : '') + '>' + rows.map(row).join('') + '</ol></div></main>' + tabbar(pr);
    var lead = document.getElementById('lead'), box = APP.querySelector('.chs'), items = [].slice.call(box.querySelectorAll('button')), pic = 0;
    function mark() {
      items.forEach(function (b, k) { b.classList.toggle('on', k === at); if (k === at) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      [].forEach.call(APP.querySelectorAll('.cl-l i'), function (i) { i.classList.toggle('on', i.getAttribute('data-of') === rows[at].id); });
    }
    function behind() { if (!lead.isConnected) return; var r = rows[at]; photo(r.c && r.c.pic || (SP.sys ? SYS_WALL : C.cat.wall), 'wide', first ? door().b : items[at].querySelector('.pw')); first = false; }
    function choose(i) {
      if (i === at) return;
      at = i; VIEW.at[key] = rows[i].id; mark();
      swap(lead, function () { say(words(rows[at])); });
      if (wide.matches && window.scrollY) window.scrollTo({ top: 0, behavior: smooth() });      /* a phone on its side: the page rolls beside the wheel, and another chapter begins at its top */
      clearTimeout(pic); pic = setTimeout(behind, 170);      /* a wheel in a spin does not bring the photograph of every chapter it passes */
    }
    var wide = matchMedia('(min-width:761px)'), aim = -1, aimed = 0;
    /* into a chapter (or the exam of a part): where its button leads, read from its own words, not from what the screen shows
       while they change */
    function into(i) { var d = document.createElement('div'), a; d.innerHTML = words(rows[i]); a = d.querySelector('.btn'); if (a) location.hash = a.getAttribute('href'); }
    function say(h) { if (h) lead.innerHTML = h; edges(lead.querySelector('.tps')); }
    mark(); behind(); say();
    function fresh() { var h = words(rows[at]); if (lead.isConnected && !lead.classList.contains('swap') && h !== was) say(was = h); }      /* what arrived later: the exams of the parts, and what the staff opened */
    if (SP.sys) { var was = words(rows[at]); meData().then(function (d) { px = d.parts || []; if (rows[at].part != null) fresh(); }, function () {}); exsLoad().then(fresh, function () {}); }
    var turn = wheel(box, items, choose, wide);
    turn(at, true);
    APP.onclick = function (e) {
      var b = e.target.closest && e.target.closest('.chs button,.inf,[data-way]'); if (!b) return;
      if (b.hasAttribute('data-way')) { pick(b.getAttribute('data-way')); return; }
      if (b.classList.contains('inf')) { VIEW.open = lead.classList.toggle('tpo'); b.setAttribute('aria-expanded', String(VIEW.open)); return; }
      var i = +b.getAttribute('data-i');
      /* the chosen one again: into it, as on the home. A second press on another one counts too, while the wheel still turns to it;
         a double click means the window it began on, although by its second half another one may stand under the pointer */
      var again = Date.now() - aimed < 900 && (i === aim || e.detail === 2);
      if (again || i === at) { into(again ? aim : i); return; }
      aim = i; aimed = Date.now(); turn(i);
    };
  }

  /* The wheel of the chapters: native scrolling inside the box, with a snap to every chapter, so it spins with the finger, the
     mouse and the momentum of the device. It stands at the side of a wide screen and lies at the foot of a phone. Each frame
     sets the windows on the rim: the one in the middle is large and is the chosen one, with a tick for every one that passes
     (the user, 2026-12-21), and the others lean back from it. Nothing here draws the screen again. */
  function wheel(box, items, choose, wide) {
    var raf = 0, last = 0, touched = false, was = -1, li = items.map(function (b) { return b.parentNode; }), sum = 0, main = document.getElementById('main');
    function mid(k) { return wide.matches ? li[k].offsetTop + li[k].offsetHeight / 2 : li[k].offsetLeft + li[k].offsetWidth / 2; }
    function here() { return wide.matches ? box.scrollTop + box.clientHeight / 2 : box.scrollLeft + box.clientWidth / 2; }
    function turn(i, now) {
      var o = { behavior: now || still() ? 'instant' : smooth() };
      o[wide.matches ? 'top' : 'left'] = mid(i) - (wide.matches ? box.clientHeight : box.clientWidth) / 2;
      box.scrollTo(o); if (now) { was = i; draw(); }
    }
    /* the light mode: the chapters stand on the rim of the round window, and their names inside it. How far along the rim the chapter that
       is a places from the middle stands; and how wide a name may be, so that it is one line where two would touch the next name: all of
       them have the width that is left beside the farthest one that is seen (--tw), and where even one line would not do, that one goes out */
    var fit = '', last3 = 1;
    function rim(step, a) { return Math.min(0.995, step * a * Math.pow(1.25 / (a + 0.25), 0.33)); }
    function room(e0, R, size, seen, step) {
      function wide_(f) { var c = Math.sqrt(1 - f * f) * R, y = Math.min(R, f * R + 22); return c + e0.x - size * 0.27 - 20 - Math.max(16, e0.x - Math.sqrt(R * R - y * y) + 14); }
      var k = 3; while (k > 1 && (rim(step, k) > seen || (wide_(rim(step, k)) < 236 && R * (rim(step, k) - rim(step, k - 1)) < 60))) k--;
      last3 = k < 3 ? (rim(step, k) + rim(step, k + 1)) / 2 - 0.06 : 1;
      box.style.setProperty('--tw', Math.round(wide_(rim(step, k))) + 'px');
    }
    function draw() {
      raf = 0; if (!box.isConnected) return;      /* the screen was left before its last frame: there is nothing to choose any more */
      var up = wide.matches, e0 = up && eye(), size = e0 && items[0].querySelector('.pw').offsetWidth, m = here(), h = (up ? li[0].offsetHeight : li[0].offsetWidth) || 64, R = e0 ? e0.r : !up ? 300 : box.clientWidth < 340 ? 2400 : 880, wider = h * (up ? 0.36 : 0.3), best = 0, near = Infinity, seen = e0 && Math.min(0.82, (Math.sqrt(Math.max(0, R * R - 8100)) - 22) / R, Math.sqrt(1 - Math.pow(Math.min(1, Math.max(0, 1.75 * size + 12 - e0.x) / R), 2))), step = e0 && (e0.x < 0 ? Math.min(0.36, 1.46 * size / R) : Math.max(0.36, 72 / R));      /* seen: how far up the rim there is still room inside the window for a name. On a screen that is higher than wide (x < 0) the edge of the screen comes first, and the chapters stand closer */
      if (e0 && fit !== [R, e0.x].join()) { fit = [R, e0.x].join(); room(e0, R, size, seen, step); }
      if (e0) seen = Math.min(seen, last3);
      items.forEach(function (b, k) {
        var d = mid(k) - m, a = Math.abs(d) / h, n = Math.min(1, a), z = n * n * (3 - 2 * n), e = d + (d < 0 ? -1 : 1) * z * wider, q = Math.min(1.2, Math.abs(e) / R), drop = R * (1 - Math.cos(q)), f;
        if (e0) { f = rim(step, a); e = (d < 0 ? -1 : 1) * R * f; q = Math.asin(f); drop = R * (1 - Math.cos(q)); b.style.opacity = f < seen ? '' : Math.max(0, (seen + 0.12 - f) / 0.12).toFixed(2); b.style.pointerEvents = f < seen + 0.11 ? '' : 'none'; }      /* in the light mode they stand on the rim of the window itself, closer to one another the farther they are, and go out at its foot */
        if (a < near) { near = a; best = k; }
        b.style.transform = up ? 'translate(' + (-drop).toFixed(1) + 'px,' + (e - d).toFixed(1) + 'px)' : 'translate(' + (e - d).toFixed(1) + 'px,' + drop.toFixed(1) + 'px)';
        b.style.setProperty('--z', (1 - 0.46 * z).toFixed(3));
        b.style.setProperty('--in', (1 + 0.42 * z).toFixed(3)); b.style.setProperty(up ? '--py' : '--px', (-20 * Math.sin(q) * z).toFixed(1) * (d < 0 ? -1 : 1) + '%');
      });
      if (best === was) return;
      was = best;
      if (touched && Date.now() - last > 32) { last = Date.now(); if (window.CampusFx) { CampusFx.play('tick'); CampusFx.buzz && CampusFx.buzz(4); } }
      choose(best);
    }
    function ask() {
      var off = wide.matches ? 'scrollLeft' : 'scrollTop'; if (box[off]) box[off] = 0;      /* it turns one way only */
      if (!raf) raf = requestAnimationFrame(draw);
    }
    box.addEventListener('scroll', ask, { passive: true });
    ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (ev) { box.addEventListener(ev, function () { touched = true; }, { passive: true }); });
    /* a computer: the wheel of the mouse turns it from anywhere on the screen, and the arrows go from one chapter to the next */
    main.addEventListener('wheel', function (e) {
      if (!wide.matches || box.contains(e.target) || document.documentElement.scrollHeight > window.innerHeight + 2) return;
      sum = sum * e.deltaY < 0 ? e.deltaY : sum + e.deltaY; if (Math.abs(sum) < 60) return;
      touched = true; turn(Math.max(0, Math.min(items.length - 1, was + (sum > 0 ? 1 : -1)))); sum = 0;
    }, { passive: true });
    box.addEventListener('keydown', function (e) {
      var by = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: 1, ArrowRight: -1 }[e.key], i = by && Math.max(0, Math.min(items.length - 1, was + by));
      if (by) { e.preventDefault(); items[i].focus({ preventScroll: true }); turn(i); }
    });
    box.addEventListener('focusin', function (e) { var i = items.indexOf(e.target.closest('button')); if (i >= 0 && i !== was && document.documentElement.classList.contains('fx-key')) turn(i); });
    sized(box, function () { turn(was, true); });
    return turn;
  }
  /* A thing on the page that has work to do when the window changes its size: it keeps that on itself. With a listener of its own on the
     window it would never be let go once its screen was left, and a film would keep its whole topic with it */
  function sized(el, f) { el.sized = f; el.setAttribute('data-sized', ''); }
  window.addEventListener('resize', function () { [].forEach.call(document.querySelectorAll('[data-sized]'), function (e) { e.sized(); }); });
  /* A list that rolls inside its screen says so: what goes on past its edges goes out slowly there (--above, --below in app.css), and at its
     end nothing does. It opens on the row where the learner is */
  function edges(el) {
    if (!el) return;
    var r = el.querySelector('.here'), a = r && r.getBoundingClientRect(), b = el.getBoundingClientRect();
    function look() { var t = el.scrollTop; [['--above', t], ['--below', el.scrollHeight - el.clientHeight - t]].forEach(function (v) { el.style.setProperty(v[0], Math.max(0, Math.min(34, v[1])) + 'px'); }); }
    if (a && a.bottom > b.bottom - 34) el.scrollTop = a.top - b.top - (b.height - a.height) / 2;
    el.addEventListener('scroll', look, { passive: true }); sized(el, look); look();
  }

  /* ---------- questions: one at a time, the same in a lesson, an exam and the daily practice ---------- */
  function shuffled(n) { var o = []; for (var i = 0; i < n; i++) o.push(i); for (var j = n - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = o[j]; o[j] = o[r]; o[r] = t; } return o; }
  function numOf(v) { var x = parseFloat(String(v || '').replace(/[,\s׳']/g, '').replace(/[^\d.eE+-]/g, '')); return isFinite(x) ? x : NaN; }
  var UNITS = { N: 'ניוטון', 'N·s': 'ניוטון-שנייה' };      /* written in letters in some of the questions, whose words say them in full */
  /* a number and its unit, as they are written in Hebrew: "25°", "38%", "פי 4", "700 ק"מ" */
  function amount(n, u) { return !u ? String(n) : u === 'פי' ? u + ' ' + n : n + (/^[°%]/.test(u) ? '' : ' ') + u; }
  /* q: {type mcq|num, q, options, ok, why[], a, explain, answer, tol (a share of it) or abs (a distance), unit}. Draws into host */
  function Question(q, opts) {
    if (UNITS[q.unit]) q.unit = UNITS[q.unit];
    var self = { q: q, picked: null, order: q.type === 'mcq' ? (opts && opts.keep ? q.options.map(function (x, i) { return i; }) : shuffled(q.options.length)) : null, checked: false, ok: null };
    self.html = function () {
      var h = '<h3 class="q-t">' + prose(q.q) + '</h3>';
      if (q.type === 'mcq') {
        h += '<div class="opts" role="radiogroup" aria-label="התשובות">' + self.order.map(function (oi, k) {
          return '<button type="button" class="opt" role="radio" aria-checked="false" data-opt="' + oi + '"><i>' + LETTERS[k] + '</i><span>' + prose(q.options[oi]) + '</span></button>';
        }).join('') + '</div>';
      } else {
        var u = q.unit ? '<span class="unit">' + esc(q.unit) + '</span>' : '', x = '<input type="text" inputmode="decimal" autocomplete="off" dir="ltr" placeholder="מספר">';
        h += '<label class="numin"><span class="sr">התשובה</span>' + (q.unit === 'פי' ? u + x : x + u) + '</label>';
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
      var a = q.type === 'mcq' ? q.options[q.ok] : (q.a || amount(q.answer, q.unit));
      return { right: a, text: (w ? w + ' ' : '') + (q.explain || ''), marked: q.type === 'mcq' };
    };
    return self;
  }
  var SHOW_ME = 'לא בטוח, להראות לי';
  /* after the check: whether it was right, and why. The right one of a list is marked in the list, so its words are said here
     for a screen reader only; a number is written out */
  function feedback(ok, w, reveal) {
    return '<div class="fb ' + (ok ? 'ok' : 'no') + '" role="status"><b>' + (ok ? 'נכון' : w.marked ? (reveal ? 'התשובה מסומנת' : 'לא בדיוק') + '<span class="sr">. התשובה: ' + esc(w.right) + '</span>' : (reveal ? '' : 'לא בדיוק. ') + 'התשובה: ' + prose(w.right)) + '</b>' + (w.text ? '<p>' + prose(w.text) + '</p>' : '') + '</div>';
  }

  /* ---------- a screen of one thing: a question, an exam, the daily practice, a result ----------
     One frame for all of them. On top: the way back, which says where it leads, the name of what is open, and how far it is.
     The words stand at the side, and behind them a photograph, or the launcher of the daily practice (PADS). The
     frame stays while the words in it change, so the picture does not blink.
     o: {close, title, pic (the photograph), run (the daily practice: how its launcher stands, runNow()), fig (who stands beside the words, html),
     film (a video beside the words), cls (a class of its own on the frame)} */
  var STARS = 'media/sky/stars-nw.webp';
  function backName(u) {
    var m = /^#\/(?:sys\/)?lesson\/(\w+)/.exec(u), c = m && chapter(m[1]);
    return c ? 'לפרק ' + c.num : u === '#/' ? 'לקורסים' : u === '#/sys' ? 'לבית' : u === '#/sys/course' ? 'למסלול' : /practice$/.test(u) ? 'לתרגול היומי' : /^#\/sys\/riki/.test(u) ? 'לריקי' : 'לקורס';
  }
  function focus(o, body) {
    var key = [o.close, o.title, o.pic || '', o.run ? 'run' : o.fig ? 'fig' : '', o.film ? 'film' : '', o.cls || ''].join('|'), P = APP.firstElementChild;
    dropLeave(); R.style.removeProperty('--strip');
    document.body.classList.add('in-player');
    LEAVE = function () { document.body.classList.remove('in-player'); };
    if (!P || P.getAttribute('data-f') !== key) {
      APP.innerHTML = '<div class="player' + (o.cls ? ' ' + o.cls : '') + '" data-f="' + esc(key) + '"><header class="ptop"><a class="back" href="' + o.close + '">' + ic('chev', 'flip') + '<span>' + esc(backName(o.close)) + '</span></a>' + (o.fig ? '<div class="ptop-f" aria-hidden="true">' + o.fig + '</div>' : '') +
        '<div class="ptop-m"><b class="ptop-t">' + esc(o.title) + '</b>' + (o.sub ? '<small class="ptop-s">' + esc(o.sub) + '</small>' : '') + '<div class="steps" aria-hidden="true"></div></div><div class="ptop-e"><span class="left num"></span>' + (window.CampusFx ? CampusFx.control() : '') + '</div></header>' +
        (o.run || o.fig ? tripHtml(o.fig) : o.film ? '<figure class="reel" role="region" aria-label="הסרטון">' + o.film + '</figure>' : '') + '<main class="stage" id="main"></main></div>';
    } else P.classList.remove('long');      /* only of the words that stood here until now: fits() asks again about a question, and an ending has rules of its own */
    if (o.run) runShow(o.run, o.at, door().b); else photo(o.fig || o.film ? STARS : o.pic || '', o.how);
    APP.onclick = null;
    document.getElementById('main').innerHTML = body;
    P = APP.querySelector('.ptop-t'); [['role', 'heading'], ['aria-level', 1]].forEach(function (a) { if (/<h1/.test(body)) P.removeAttribute(a[0]); else P.setAttribute(a[0], a[1]); });      /* a screen with no heading of its own is named by its bar */
    far(0, 0, '');
    window.scrollTo(0, 0);
    windowFoot(); barColor();
  }
  function heading() {
    var h = document.querySelector('#main h1, #main h2, #main .q-t'); if (!h) return;
    if (h.matches('.q-t')) h.setAttribute('aria-level', 2);      /* here a question stands right under the name of the screen */
    h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
  }
  /* how far a run of questions has come: the count in words, and the line on top. In the daily practice the part of today comes closer with it */
  function far(n, at, say) {
    var c = APP.querySelector('.ptop .left'), l = APP.querySelector('.ptop .steps'), h = '', i;
    c.textContent = say;
    if (n) { c.setAttribute('role', 'progressbar'); c.setAttribute('aria-label', 'ההתקדמות'); c.setAttribute('aria-valuemin', 0); c.setAttribute('aria-valuemax', n); c.setAttribute('aria-valuenow', at); c.setAttribute('aria-valuetext', say); }
    else ['role', 'aria-label', 'aria-valuemin', 'aria-valuemax', 'aria-valuenow', 'aria-valuetext'].forEach(function (a) { c.removeAttribute(a); });
    for (i = 0; i < n; i++) h += '<i class="' + (i < at ? 'd' : i === at ? 'c' : '') + '"></i>'; l.innerHTML = h; l.classList.toggle('many', n > 20);
    if (n) runGrows(at / n);
  }
  function tripHtml(x) { return '<div class="trip" aria-hidden="true">' + (x || '') + '</div>'; }      /* the room beside the words: who stands in it, or what is seen of the launcher */

  /* ---------- a run of questions, one at a time: an exam or the daily practice ----------
     Under the answers comes what was right and why, and the button goes on to the next one. o, beside the frame:
     {list the questions, open [the words before the first one, start: the word on their button, when it is not "להתחיל", anew: the words of a second one, which calls again()], asked [{ok}
     the first of them were answered before, so it goes on after them], kick(q, i) a quiet line above a question, answered(Q, i, minutes until this question), last the
     word on the last button, after(Q, i) html under what is said about an answer, done(minutes, asked), tap: a press on an answer checks it at once, and after a right one the next
     question comes by itself, until the hand touches the screen (the practice; an exam, whose result is kept, waits for its button)} */
  function player(o) {
    var i = o.open ? -1 : 0, n = o.list.length, Q = null, asked = (o.asked || []).slice(), t0 = Date.now(), mins = 0, auto = null, ask, foot;
    focus(o, '<div class="ask" id="ask"></div><div class="pfoot" id="pfoot"></div>');
    ask = document.getElementById('ask'); foot = document.getElementById('pfoot');
    var leave = LEAVE;
    LEAVE = function () { stop(); leave(); document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', stop); };
    function stop() { if (auto) { clearTimeout(auto); auto = null; var b = foot.querySelector('.btn.auto'); if (b) b.classList.remove('auto'); } }
    function draw() {
      var q = o.list[i], k = q && o.kick ? o.kick(q, i) : '', tap = q && o.tap && q.type === 'mcq';
      if (!q) {                                  /* before the first question */
        ask.innerHTML = o.open; foot.innerHTML = '<button type="button" class="btn" data-act="next">' + esc(o.start || 'להתחיל') + '</button>' + (o.anew ? '<button type="button" class="lnk" data-act="anew">' + esc(o.anew) + '</button>' : '');
        fits(); windowFoot(); heading(); return;
      }
      Q = asked[i] = Question(q);
      ask.setAttribute('data-bq', i);
      ask.innerHTML = (k ? '<p class="kick">' + esc(k) + '</p>' : '') + Q.html();
      foot.innerHTML = (tap ? '' : '<button type="button" class="btn" data-act="check" disabled>לבדוק</button>') + '<button type="button" class="lnk" data-act="reveal">' + SHOW_ME + '</button>';
      far(n, i, (i + 1) + ' מתוך ' + n);
      if (o.run) BG.classList.add('list'); else photo(o.pic || '', 'list');                       /* the picture steps back behind a question, and clears again with the result */
      Q.wire(ask, function () { if (Q.checked) return; if (tap) { if (Q.picked != null) check(false); } else foot.querySelector('[data-act="check"]').disabled = Q.picked == null; });
      window.scrollTo(0, 0); fits(); windowFoot(); heading();
    }
    function check(reveal) {
      Q.revealed = reveal; Q.check(reveal); if (o.answered) o.answered(Q, i, mins);
      far(n, i + 1, (i + 1) + ' מתוך ' + n);
      ask.insertAdjacentHTML('beforeend', feedback(Q.ok, Q.why(), reveal) + (o.after ? o.after(Q, i) : ''));
      foot.innerHTML = '<button type="button" class="btn" data-act="next">' + esc(i === n - 1 ? o.last : 'לשאלה הבאה') + '</button>';
      fits(true);
      var b = foot.firstChild; b.focus({ preventScroll: true });
      if (o.tap && Q.ok) { b.classList.add('auto'); auto = setTimeout(function () { auto = null; next(); }, 1600); }
    }
    function next() {
      stop();
      if (i >= 0) mins += Math.min((Date.now() - t0) / 60000, 4);
      t0 = Date.now(); i = i < 0 ? asked.length : i + 1;
      if (i < n) { draw(); return; }
      LEAVE(); LEAVE = null; o.done(mins, asked);
    }
    foot.onclick = function (e) {
      var b = e.target.closest('[data-act]'), a = b && !b.disabled && b.getAttribute('data-act');
      if (a === 'next') next(); else if (a === 'anew') o.again(); else if (a) check(a === 'reveal');
    };
    function onKey(e) {                          /* Enter: on an answer, choose it; else check the answer, or go on */
      if (e.key !== 'Enter' || e.target.closest('textarea, a, .lnk')) return;
      var op = e.target.closest('.opt'), b = foot.querySelector('[data-act="check"]:not([disabled]), [data-act="next"]');
      if (op && !op.disabled && !op.classList.contains('sel')) { e.preventDefault(); op.click(); }
      else if (b) { e.preventDefault(); b.click(); }
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', stop);
    draw();
  }
  /* the place of a question: the middle of the window, a little above it, with room under it for what will be said about the
     answer. It is set when the question is drawn and stays when the answer comes. Words that are longer than the window are
     read from the top, and the button stays in view at the foot, on a ground of its own (.long). said: an answer just came */
  function fits(said) {
    var P = APP.querySelector('.player'), M = document.getElementById('main'), A = document.getElementById('ask'), f = document.getElementById('pfoot'), fb = said && A.querySelector('.fb'), b, low;
    P.classList.remove('long');
    if (!said) {
      A.style.setProperty('--top', '24px'); spare(P, A);
      A.style.setProperty('--top', '0px');
      A.style.setProperty('--top', Math.max(24, (window.innerHeight - M.offsetTop - A.offsetHeight - f.offsetHeight - (A.querySelector('.q-t') ? 190 : 60)) / 2) + 'px');
    }
    P.classList.toggle('long', document.documentElement.scrollHeight - window.innerHeight > 2);
    b = fb && fb.getBoundingClientRect(); low = b && A.lastElementChild.getBoundingClientRect().bottom + f.offsetHeight - window.innerHeight;      /* down to the way to the step that explains it */
    if (b && P.classList.contains('long') && low > 0) window.scrollBy({ top: Math.min(low + 8, b.top - 90), behavior: smooth() });
  }
  /* On a phone the launcher of the daily practice stands over the question. What the answers have no room for they take from there (--strip), and it stays so
     for the questions that come after, so that they all begin at the same place. A window of another size is measured anew, and the browser's bars, which come and go, are not */
  function spare(P, A) {
    var t = matchMedia('(max-width:760px)').matches && P.querySelector('.trip:empty'), h = parseFloat(getComputedStyle(P).minHeight), over;
    if (!t || A.querySelector('.fb')) return;
    if (P._h !== h) { P._h = h; R.style.removeProperty('--strip'); }
    over = P.offsetHeight - h;
    if (over > 1) R.style.setProperty('--strip', Math.max(44, Math.floor(t.offsetHeight - over)) + 'px');
  }
  window.addEventListener('resize', function () { if (document.getElementById('pfoot')) { fits(); windowFoot(); } });
  /* what closes a run of questions: how it went, and one way on. e: {kind its sound (fx.js: big, done, again, streak), h, p [lines],
     more html under the lines, run (the end of a daily practice: how the launcher stands now), from (how many practices were left before it) and next (what comes after it), go [address, words] the button (press: its words, when it is not a link: [data-go]), or
     [address, words] a second way, note, folds rows that open under it all, html} */
  function ended(o, e) {
    focus(o, '<div class="done-s"' + (e.kind ? ' data-end="' + e.kind + '"' : '') + '>' + (e.run ? runName(e.run) + runN(e.run, e.from) : '') + '<h1>' + esc(e.h) + '</h1>' + e.p.filter(Boolean).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + (e.more || '') + nextHtml(e.next) +
      '<div class="acts">' + (e.press ? '<button type="button" class="btn" data-go>' + esc(e.press) + '</button>' : '<a class="btn" href="' + esc(e.go[0]) + '">' + esc(e.go[1]) + '</a>') + (e.or ? '<a class="lnk" href="' + esc(e.or[0]) + '">' + esc(e.or[1]) + '</a>' : '') + '</div>' + (e.run ? runWay(e.run) : '') + (e.note ? '<p class="note">' + esc(e.note) + '</p>' : e.kind === 'streak' ? ntOffer() : '') + (e.folds || '') + '</div>');
    if (e.rim) toWindow(e.rim);
    heading(); outside();
  }
  function failed(o, what, why) {
    focus(o, '<div class="done-s"><h1>' + esc(what) + '</h1><p>' + esc(why || 'אולי החיבור נפל לרגע. כדאי לנסות שוב.') + '</p><div class="acts"><a class="btn" href="' + esc(location.hash) + '">לנסות שוב</a></div></div>');
    if (!why) reopen(APP.querySelector('.done-s'));
  }
  function reopen(el) { tryAgain('screen', function () { if (el.isConnected) route(); else gotIt('screen'); }, true); }      /* the line is back: the screen that did not open opens by itself */
  function waiting(o) { focus(o, '<p class="app-load">טוען…</p>'); }
  /* a link to the screen that is already open (another try, five more questions) draws it again */
  APP.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.player a[href^="#"], .plc a[href^="#"]');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
  });

  /* ---------- nlm-media [core]: what was made for a chapter in NotebookLM ----------
     A podcast of the whole chapter with its topics, a slide deck, and a link to the chapter's shared notebook at Google.
     An admin uploads them on /admin/media.html; assets/campus-media.js (window.CampusMedia) reads them for a signed-in,
     active account and signs a link to each file for a few hours. The chapter of the media is <course>-<NN> (ap01 ->
     apollo-01). The contents of a lesson (lesson.js) show them in one quiet row (mdStrip; "בקרוב" until something is
     uploaded); each opens on its own full screen, #/media/<chapter>/<podcast|slides|notebook> (#/sys/media/... in the
     in-person system). Nothing here belongs to one course. */
  var MD = { podcast: ['פודקאסט', 'headphones'], slides: ['מצגת', 'slides'], notebook: ['מחברת', 'chat'] };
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
  function mdRefresh() {                         /* the answer arrived after the contents of the lesson were drawn */
    [].forEach.call(document.querySelectorAll('[data-md]'), function (el) { var ch = chapter(el.getAttribute('data-md')); if (ch) el.outerHTML = mdStrip(ch); });
  }
  /* In the chapter screen: one quiet row at the foot of the contents, always in sight, never scrolled away (the user,
     2026-12-21: "easy to reach, but not too bold, they are not the main thing"). Small icons with a word; what was not
     uploaded yet is pale; the length and the number of slides are in the tip of each. */
  function mdStrip(ch) {
    var live = mdLive(ch.id), M = live || {}, pod = M.podcast, sl = M.slides, nb = M.notebook, slOut = sl && sl.url, any = pod || sl || nb;
    function chip(kind, word, tip, href, out) {
      var inner = ic(MD[kind][1]) + '<span>' + esc(word) + '</span>';
      if (!href) return '<span class="md-chip lock" data-media="' + kind + '" title="' + esc(MD[kind][0] + ', ' + (live ? 'בקרוב' : 'רגע…')) + '">' + inner + '</span>';
      return '<a class="md-chip" data-media="' + kind + '" href="' + esc(href) + '" title="' + esc(tip) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
    }
    var nt = pod && pod.topics ? pod.topics.length : 0;
    var podTip = pod ? [MD.podcast[0], pod.seconds ? mdClock(pod.seconds) : '', nt > 1 ? nt + ' נושאים' : 'כל הפרק בהאזנה אחת'].filter(Boolean).join(', ') : '';
    var slTip = sl ? MD.slides[0] + ', ' + (slOut ? 'נפתחת באתר אחר' : (sl.pages || []).length + ' שקפים') : '';
    return '<div class="md-strip" data-md="' + ch.id + '"><b>חומרי הפרק' + (any ? '' : '<small>' + (live ? 'בקרוב' : 'רגע…') + '</small>') + '</b><div class="md-chips">' +
      chip('podcast', 'פודקאסט', podTip, pod ? mdHref(ch.id, 'podcast') : '') +
      chip('slides', 'מצגת', slTip, sl ? (slOut ? sl.url : mdHref(ch.id, 'slides')) : '', !!slOut) +
      (nb ? chip('notebook', 'NotebookLM', 'לשאול את המחברת של הפרק, נפתחת ב-Google', mdHref(ch.id, 'notebook')) : '') + '</div></div>';
  }
  function mdScreen(cid, kind) {
    var at0 = location.hash, ch = chapter(cid), CM = window.CampusMedia, k = mdKey(cid), stop = null, host, leave;
    if (!ch || !MD[kind]) { instead(SP.sys ? '#/sys/course' : '#/course/' + C.id); return; }
    var close = stageHref(ch, 'open');           /* the way back leads to the chapter, where its podcast and slides are chosen */
    focus({ close: close, title: MD[kind][0] + ', פרק ' + ch.num, pic: kind === 'slides' ? '' : ch.pic, how: kind === 'slides' ? '' : 'list', cls: 'md ' + kind }, '<h1>' + esc(ch.n) + '</h1><div class="md-host"><p class="app-load">טוען…</p></div>');
    leave = LEAVE; LEAVE = function () { leave(); if (stop) stop(); };
    heading();
    host = APP.querySelector('.md-host');
    function say(t, u, w) { host.innerHTML = '<p>' + esc(t) + '</p><div class="acts">' + (u ? '<a class="btn" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(w) + ' ' + ic('ext') + '</a>' : '<a class="btn" href="' + close + '">חזרה לפרק</a>') + '</div>'; }
    if (!CM) { say('חומרי הפרק לא נטענו. כדאי לרענן את העמוד.'); return; }
    CM.list(k.course).then(function (all) {
      if (location.hash !== at0) return;
      var d = ((all || {})[k.chapter] || {})[kind];
      if (!d) { say(kind === 'notebook' ? 'לפרק הזה עוד אין מחברת.' : 'עוד לא הועלה ' + (kind === 'podcast' ? 'פודקאסט' : 'מצגת') + ' לפרק הזה. הוא יופיע כאן ברגע שיעלה.'); return; }
      if (kind === 'notebook') { mdNotebook(host, d.url); return; }
      return CM.resolve(kind, d).then(function (r) {
        if (location.hash !== at0) return;
        if (kind === 'podcast') stop = mdPodcast(host, r, k.chapter, { chapter: 'פרק ' + ch.num + ': ' + ch.n, course: (CH_OF[cid] || C).n || (CH_OF[cid] || C).name || '', spotify: ((CH_OF[cid] || C).cat || {}).spotify || '' });
        else if (r.link) say('המצגת נמצאת באתר אחר.', r.link, 'לפתוח את המצגת');
        else stop = mdSlides(host, r);
      });
    }).catch(function (e) { if (location.hash === at0) say((e && e.text) || 'הקובץ לא נטען. אפשר לנסות שוב בעוד רגע.'); });
  }
  /* the podcast: play, 15 seconds back and on, speed, and the topics of the chapter as marks on the track and a list that
     jumps to each; the topic playing now has the sun ("where you are now"). It resumes where it stopped. On a phone it
     goes on with the screen locked, and the lock screen and earphones control it (mdSession). It is for listening here
     only: no link downloads the file (asked for on 27.12.2026). */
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
    host.innerHTML = '<section class="md-pod">' +
      '<audio preload="metadata" src="' + esc(r.file) + '"></audio>' +
      '<div class="md-track"><input type="range" class="md-seek" min="0" max="' + (dur || 1) + '" step="1" value="0" aria-label="מיקום בפודקאסט">' +
      '<span class="md-marks" aria-hidden="true">' + (dur ? T.slice(1).map(function (t) { return '<i style="inset-inline-start:' + (t.t / dur * 100).toFixed(2) + '%"></i>'; }).join('') : '') + '</span></div>' +
      '<div class="md-times num"><span data-cur>0:00</span><span data-dur>' + (dur ? mdClock(dur) : '') + '</span></div>' +
      '<div class="md-ctl"><button type="button" class="iconbtn md-skip" data-skip="-15" aria-label="15 שניות אחורה">' + ic('fw') + '<b class="num">15</b></button>' +
      '<button type="button" class="md-play" data-play aria-label="להשמיע">' + ic('play') + '</button>' +
      '<button type="button" class="iconbtn md-skip" data-skip="15" aria-label="15 שניות קדימה">' + ic('rw') + '<b class="num">15</b></button></div>' +
      '<div class="seg md-speed" role="group" aria-label="מהירות">' + SPEEDS.map(function (v) { return '<button type="button" data-rate="' + v + '" aria-pressed="' + (v === setting('v')) + '"><span dir="ltr">' + v + '×</span></button>'; }).join('') + '</div>' +
      (info && info.spotify ? '<p class="md-more"><a class="link" data-spotify href="' + esc(info.spotify) + '" target="_blank" rel="noopener">להאזנה בספוטיפיי ' + ic('ext') + '</a></p>' : '') +
      (T.length ? '<h2 class="md-sub">הנושאים בפודקאסט</h2><ol class="md-topics">' + T.map(function (t, i) { return '<li><button type="button" class="md-topic" data-at="' + t.t + '" data-i="' + i + '"><span class="num">' + mdClock(t.t) + '</span><span class="grow">' + esc(t.n) + '</span></button></li>'; }).join('') + '</ol>' : '') +
      '</section>';
    var A = host.querySelector('audio'), seek = host.querySelector('.md-seek'), cur = host.querySelector('[data-cur]'), dl = host.querySelector('[data-dur]'), play = host.querySelector('[data-play]'), dragging = false, saved = 0;
    var start = +pos[key] || 0; atSpeed(A);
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
    host.innerHTML = '<p>מחברת של NotebookLM שמכירה את החומר של הפרק הזה. אפשר לשאול אותה שאלות חופשיות, ולראות בה את מפת המושגים של הפרק.</p>' +
      '<section class="nbk"><h2 class="md-sub">לפני שפותחים</h2><ul class="nbk-l">' +
      '<li>הקישור נפתח באתר של Google, מחוץ לקמפוס.</li><li>כדי להיכנס צריך חשבון Google אישי.</li>' +
      '<li>כל שאלה שנכתבת שם נשלחת ל-Google ונשמרת בחשבון Google שממנו נכנסים. היא לא נשמרת אצלנו.</li>' +
      '<li class="nbk-no"><b>לא כותבים שם שום דבר אישי, מבצעי או מסווג.</b></li></ul>' +
      '<h2 class="md-sub">איך להפיק ממנה את המרב</h2><p class="mut">המחברת עונה רק מתוך החומר של הפרק. כדאי לפתוח אותה אחרי הלימוד, כדי להעמיק ולבדוק את עצמכם, ולא במקומו. שאלות שכדאי לשאול:</p>' +
      '<ul class="nbk-q"><li>למה זה כך, ולא אחרת?</li><li>מה היה קורה אילו אחד הנתונים היה משתנה?</li><li>מה ההבדל בין שני מושגים שקל לבלבל ביניהם?</li><li>תנו לי שאלה על הפרק, ובדקו את התשובה שלי.</li></ul>' +
      '<div class="acts"><a class="btn md-open" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">לפתוח את המחברת ב-Google ' + ic('ext') + '</a></div></section>';
  }

  /* ---------- a file of the courses, through the door (server/gate.mjs) ----------
     The files open to who carries the cookie of the sign-in, which lives an hour and is renewed while the page is in use
     (campus/auth.js). A computer that slept longer wakes up without it, and the next file is refused although the person is
     signed in: the cookie is renewed, and the file is asked for once more. Who signed out meanwhile goes through the sign-in
     and back to this screen. Every file of the courses is read through here.
     The first screen does not wait for its files one after another: index.html asked for them while this script was on its way
     (CampusFirst: files, each answer is taken once), by the list that is made here on every visit (READ, keepRead()). */
  var FIRST = window.CampusFirst || { files: {} }, READ = [], READ_AT = location.hash || '#/';
  function getFile(u) {
    function ask() { return fetch(u, { cache: 'no-cache', credentials: 'same-origin' }); }
    function get() { var f = FIRST.files[u]; delete FIRST.files[u]; return f ? f.catch(ask) : ask(); }
    if (READ && READ.indexOf(u) < 0) READ.push(u);
    return get().then(function (r) {
      if (r.status !== 401 && r.status !== 403) return r;
      FIRST.files = {};                         /* what was refused with it is asked for again too */
      return authReady().then(function (A) { return A ? A.door() : false; }).then(function (inside) { return inside ? get() : r; });
    }).then(function (r) { if (r.status !== 401) return r; toAccount(); return new Promise(function () {}); });
  }
  function doorOpen() {                          /* the sign-in ran out since the last visit: it is renewed first, and then the whole list is asked for at once */
    if (!FIRST.shut) return Promise.resolve();
    return authReady().then(function (A) { return A ? A.door() : false; }).then(function (inside) { if (inside) FIRST.ask(); }, function () { /* the door says so when it is asked */ });
  }
  function getJson(u) { return getFile(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function getText(u) { return getFile(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }); }
  function keepRead() {                          /* the last twelve addresses that the campus was opened at, the newest first */
    var me = meNow(), k = ls('campus-first'), l = READ; READ = null; FIRST.files = {}; if (PEEK || !me || !l) return;
    if (!k || k.a !== me || !Array.isArray(k.p)) k = { a: me, p: [] };
    k.p = [[READ_AT, l.slice(0, 12)]].concat(k.p.filter(function (x) { return x[0] !== READ_AT; })).slice(0, 12); lsSet('campus-first', k);
  }

  /* ---------- what did not come ----------
     The line of a phone drops in the middle of a topic, and a computer that slept for an hour has no sign-in for a moment: a photograph
     or the page of the simulations is refused then, and nobody would ask for it again. So it is asked for after 2, 5, 12 and 30
     seconds, and at once when the line is back or the reader comes back to this tab, each time after the sign-in was renewed.
     key: what is missing (its element, or a name); go: asks for it once more, or forgets it when nobody needs it now (gotIt). line: only
     when the line is back, and not by the clock: a whole screen or a film does not begin by itself in the middle of something else */
  var AMISS = new Map(), AFTER = [2, 5, 12, 30], back = 0;      /* back: when the line came back. It is not always there from the first moment */
  function tryAgain(key, go, line) {
    AMISS.forEach(function (m, k) { if (k.isConnected === false) gotIt(k); });      /* what left the page is not needed any more */
    var m = AMISS.get(key) || { n: 0 }; clearTimeout(m.t); m.go = go; AMISS.set(key, m);
    if (m.n < AFTER.length && (!line || Date.now() - back < 15000)) m.t = setTimeout(tryNow, AFTER[m.n++] * 1000, key);
  }
  function tryNow(key) {
    var m = AMISS.get(key), A = window.CampusAuth, turn; if (!m) return; clearTimeout(m.t); turn = m.turn = {};
    function go() { if (AMISS.get(key) === m && m.turn === turn) m.go(); }
    Promise.resolve(A && A.door && A.door()).then(go, go);      /* no line to renew it: the file says so itself */
  }
  function gotIt(key) { var m = AMISS.get(key); if (m) { clearTimeout(m.t); AMISS.delete(key); } }
  function lineBack() { back = Date.now(); AMISS.forEach(function (m, key) { m.n = 0; tryNow(key); }); }
  window.addEventListener('online', lineBack);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) lineBack(); });
  /* The page of the simulations comes into a frame: the one of a topic, those of an article, the drawings of the glossary. When it did not
     come a browser says that a page was loaded, the one of the error (Chrome), or puts that page there without a word (Firefox), or leaves
     the frame blank (Safari). So whoever asks for it looks after it, and asks for it again; and when there is no line, or that did not
     help either, amiss() lets its place say so. on(): it answered, or nobody needs it now. It is asked for again without a new place in
     the history: the way back stays the way out. lost(): what it had painted is gone (below), so it is not on any more, and it is asked for anew */
  function bring(fr, src, on, amiss, lost) {
    var t = 0, n = 0, old = false, BLANK = 'about:blank';      /* old: the page whose pictures are gone is still in the frame */
    function where() { try { return fr.contentWindow.location.href; } catch (e) { return ''; } }      /* '': the page of an error, which may not be asked where it is */
    function done() { return !fr.isConnected || on(); }
    function watch(k) {                            /* k: seconds since it was asked for */
      clearTimeout(t); t = setTimeout(function () {
        var w = where(), late = k >= 8 * (n + 1); if (done() || w && w !== BLANK && !old) return;
        if (!w || late) miss(late); else watch(k + 1);
      }, 1000);
    }
    function miss(now) { if (++n > 1 || now || navigator.onLine === false) amiss(); tryAgain(fr, ask); }
    function ask() {
      if (done()) { gotIt(fr); return; }
      if (!fr.getAttribute('src')) fr.src = src; else if (where() === fr.src) fr.contentWindow.location.reload(); else fr.contentWindow.location.replace(fr.src);
      watch(1);
    }
    fr.addEventListener('load', function () {
      if (!fr.getAttribute('src') || where() === BLANK) return;
      old = false; clearTimeout(t); t = setTimeout(function () { if (!done()) miss(); }, 900);
    });
    fr._lost = function () { lost(); n = 0; old = true; tryAgain(fr, ask); tryNow(fr); };
    ask(); tryAgain(fr, function () { if (done()) gotIt(fr); else if (!where() || where() === BLANK) ask(); }, true);
  }
  /* What was painted can be gone too: after a computer slept, when the driver of its graphics card began anew, when a phone needed its memory.
     Every canvas is blank then, and so is what the simulations had painted for later. Their page says so (campusLost, tools/build_hub_apollo.py) and
     comes anew into its frame, in the state that the words ask for. */
  window.addEventListener('message', function (e) {
    if (e.data && e.data.campusLost) [].forEach.call(document.querySelectorAll('iframe'), function (f) { if (f._lost && f.contentWindow === e.source) f._lost(); });
  });
  /* every photograph of every screen: until it comes its place is empty, without the sign of a broken picture */
  document.addEventListener('error', function (e) {
    var im = e.target; if (im.tagName !== 'IMG' || !im.getAttribute('src')) return;
    if (!im.hasAttribute('data-amiss')) im.addEventListener('load', function () { im.removeAttribute('data-amiss'); gotIt(im); }, { once: true });
    im.setAttribute('data-amiss', ''); tryAgain(im, function () { if (im.isConnected) im.src = im.getAttribute('src'); else gotIt(im); });
  }, true);

  /* ---------- the content of a lesson, from the campus pack ---------- */
  function pack(cid) {
    if (!PACKS[cid]) PACKS[cid] = getJson('../hub/packs/' + (CH_OF[cid] || C).id + '/' + cid + '.json');
    PACKS[cid].catch(function () { delete PACKS[cid]; });
    return PACKS[cid];
  }
  /* ---------- the glossary of a chapter ----------
     Every word and formula of the chapter in its order, with its drawing, in a panel that the button "מילון" of a lesson
     opens (lesson.js, lesson.css). In the text a marked word opens its meaning in place (word(), lesson.js), and from there
     one press leads to its place here. The words come from the pack (pk.terms: t, en, d, id, k, l, f, s, a, r, v); the marks
     in the text are <span class="xt" data-term="id"> (tools/build_hub_apollo.py) and the ones that markTerms() adds. */
  var GL = { pk: null, cid: null, open: false, sel: null, q: '', f: 'all' };
  function glTerm(id) { return GL.pk && (GL.pk.terms || []).filter(function (t) { return t.id === id; })[0]; }
  function glWhere(t) {                            /* the lesson step that explains the word */
    if (!t.a || !GL.pk) return null;
    var L = (GL.pk.lessons || []).filter(function (l) { return (l.sections || []).indexOf(t.a) >= 0; })[0];
    return L ? (SP.sys ? '#/sys' : '#') + '/lesson/' + GL.cid + '/' + L.id + '/s' + (L.sections.indexOf(t.a) + 1) : null;
  }
  function glCard(t) {                             /* a word: name, English, the full explanation, formula, symbols, its drawing, where it is explained, the words beside it */
    var w = glWhere(t), rel = (t.r || []).map(glTerm).filter(Boolean);
    return '<article class="gl-card' + (t.id === GL.sel ? ' hit' : '') + '" data-gl-id="' + esc(t.id) + '" aria-label="' + esc(t.t) + '">' +
      '<h3 class="gl-h"><span class="gl-he">' + esc(t.t) + '</span>' + (t.en ? ' <bdi class="gl-en" dir="ltr">' + esc(t.en) + '</bdi>' : '') + '</h3>' +
      '<p>' + (t.l || prose(t.d)) + '</p>' +
      (t.f ? '<div class="gl-f" dir="ltr">' + t.f + '</div>' : '') +
      (t.s && t.s.length ? '<ul class="gl-s">' + t.s.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
      (t.v && GL.pk.slug ? '<div class="gl-v" data-v="' + esc(t.v) + '" data-n="' + esc(t.t) + '"></div>' : '') +
      (w || rel.length ? '<div class="gl-l">' + (w ? '<a href="' + w + '">איפה זה מוסבר</a>' : '') +
        rel.map(function (r) { return '<button type="button" data-gl="' + esc(r.id) + '">' + esc(r.t) + '</button>'; }).join('') + '</div>' : '') +
      '</article>';
  }
  /* the list is written when the glossary is opened: closed it is hundreds of lines that nobody sees, and a weak phone feels them each time a topic opens.
     First what fills the panel (for a word: up to its card, and what fills the panel after it), so that the press is answered at once;
     the rest a few cards at a time, when the panel stands. glRest(true) writes all that is missing now */
  var glRest = null, glClock = 0;
  function glList(id) {
    var b = document.getElementById('glBody'); clearTimeout(glClock); glRest = null; if (!b) return;
    var q = GL.q.trim().toLowerCase(), few = Math.ceil(innerHeight / 100) + 2, n = few;
    var hit = !GL.open ? [] : ((GL.pk && GL.pk.terms) || []).filter(function (t) {
      return (GL.f === 'all' || (GL.f === 'formula') === (t.k === 'formula')) && (!q || (t.t + ' ' + (t.en || '') + ' ' + t.d).toLowerCase().indexOf(q) >= 0);
    });
    if (id) hit.some(function (t, i) { n = i + few; return t.id === id; });
    b.innerHTML = hit.slice(0, n).map(glCard).join('') || (GL.open ? '<p class="gl-none">לא נמצא מונח כזה בפרק</p>' : ''); b.scrollTop = 0; glViz();
    if (n >= hit.length) return;
    glRest = function (all) {
      clearTimeout(glClock); b.insertAdjacentHTML('beforeend', hit.slice(n, n = all === true ? hit.length : n + few).map(glCard).join('')); glWatch(b);
      if (n < hit.length) glClock = setTimeout(glRest, 40); else glRest = null;
    };
    glClock = setTimeout(glRest, 500);
  }
  window.addEventListener('beforeprint', function () { if (glRest) glRest(true); });
  function glHtml() {
    if (!GL.pk) return '';
    return '<div class="gl-scrim" data-gl-x hidden></div><aside class="gl" id="gl" aria-label="המילון של הפרק" hidden>' +
      '<div class="gl-top"><button type="button" class="lnk" data-gl-x>' + ic('x') + '<span>לסגור</span></button><h2>המילון של הפרק</h2></div>' +
      '<div class="gl-tools"><label class="gl-search">' + ic('search') + '<span class="sr">חיפוש מונח</span><input type="search" placeholder="חיפוש" value="' + esc(GL.q) + '" data-gl-q></label>' +
      '<div class="gl-chips" role="group" aria-label="סוג">' + [['all', 'הכול'], ['term', 'מונחים'], ['formula', 'נוסחאות']].map(function (x) { return '<button type="button" data-gl-f="' + x[0] + '" aria-pressed="' + (GL.f === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="gl-body" id="glBody"></div></aside>';
  }
  /* the drawing of a word is a frame of the simulations page: it is put in when its card comes near the part of the
     glossary on the screen and taken out when it goes far, so a long glossary never runs dozens of drawings at once */
  var glIO = null;
  function glViz() {
    if (glIO) { glIO.disconnect(); glIO = null; }
    var b = document.getElementById('glBody'); if (!b || !GL.pk || !window.IntersectionObserver) return;
    /* the drawing stands straight on the panel, in the colours of the lesson (?gl=dark or light, tools/build_hub_apollo.py) */
    var src = '../hub/' + (GL.pk.domain || C.id) + '-sims/' + GL.pk.slug + '.html?gl=' + (isDay() ? 'light&day' : 'dark') + '#';
    glIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target, f = v.querySelector('iframe');
        if (e.isIntersecting && !f) {
          v.innerHTML = '<iframe title="' + esc('ציור: ' + v.getAttribute('data-n')) + '" scrolling="no"></iframe>';
          bring(v.firstChild, src + v.getAttribute('data-v'), function () { return v.classList.contains('on'); }, function () { if (!v.children[1]) v.insertAdjacentHTML('beforeend', '<div class="les-vx les-sx"><p>הציור לא נטען</p></div>'); }, function () { v.classList.remove('on'); });
        }
        else if (!e.isIntersecting && f) { v.style.minHeight = v.offsetHeight + 'px'; v.classList.remove('on'); v.innerHTML = ''; }
      });
    }, { root: b, rootMargin: '400px 0px' });
    glWatch(b);
  }
  function glWatch(b) { if (glIO) [].forEach.call(b.querySelectorAll('.gl-v[data-v]'), function (v) { glIO.observe(v); }); }
  function glSync() {                              /* the panel and its button agree */
    var g = document.getElementById('gl'), sc = document.querySelector('.gl-scrim'), b = document.querySelector('[data-gl-toggle]');
    if (g) g.hidden = !GL.open; if (sc) sc.hidden = !GL.open;
    if (b) b.setAttribute('aria-pressed', String(GL.open));
    document.body.classList.toggle('gl-open', !!GL.open && !!g);
  }
  function glBody(id) { glList(id); glSync(); }
  function glOpen(id) {                            /* the glossary; with a word: rolled to its card, which is lit */
    var t = id && glTerm(id), g = document.getElementById('gl'), b = document.getElementById('glBody'), was = GL.open;
    GL.open = true;
    if (t) {
      GL.sel = id;
      if (GL.q || GL.f !== 'all') {                /* the card must be in the list */
        GL.q = ''; GL.f = 'all';
        if (g) { var q = g.querySelector('[data-gl-q]'); if (q) q.value = ''; [].forEach.call(g.querySelectorAll('[data-gl-f]'), function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-gl-f') === 'all')); }); }
        glBody(id);
      }
    }
    if (b && !b.firstChild) glBody(id); else { if (t && glRest) glRest(true); glSync(); }
    if (!b || !t) return;
    [].forEach.call(b.querySelectorAll('.gl-card'), function (c) {
      var on = c.getAttribute('data-gl-id') === id; c.classList.toggle('hit', on);
      if (on) { var top = Math.max(0, c.offsetTop - 8); if (b.scrollTo) b.scrollTo({ top: top, behavior: was ? smooth() : 'auto' }); else b.scrollTop = top; }
    });
  }
  function glClose() {
    var had = document.activeElement && document.activeElement.closest && document.activeElement.closest('#gl'); GL.open = false; glSync();
    if (had) { var b = document.querySelector('.les-top [data-gl-toggle]'); if (b) b.focus(); }
  }
  var XTSEL = '.xt[data-term],.xt[data-xt]';
  function termPress(x) { if (LES) LES.word(x); }  /* a marked word is pressed: its meaning opens under the words it stands in */
  document.addEventListener('click', function (e) {
    if (!GL.pk || !e.target.closest) return;
    var x = e.target.closest(XTSEL);
    if (x) { e.preventDefault(); termPress(x); return; }
    var t = e.target.closest('[data-gl],[data-gl-x],[data-gl-toggle],[data-gl-f]'); if (!t) return;
    if (t.hasAttribute('data-gl')) glOpen(t.getAttribute('data-gl'));
    else if (t.hasAttribute('data-gl-x')) glClose();
    else if (t.hasAttribute('data-gl-toggle')) { if (GL.open) glClose(); else { glOpen(null); var q = document.querySelector('#gl [data-gl-q]'); if (q && innerWidth > 760) q.focus(); } }
    else { GL.f = t.getAttribute('data-gl-f'); [].forEach.call(document.querySelectorAll('#gl [data-gl-f]'), function (b) { b.setAttribute('aria-pressed', String(b === t)); }); glBody(); }
  });
  document.addEventListener('input', function (e) { if (GL.pk && e.target.matches && e.target.matches('[data-gl-q]')) { GL.q = e.target.value; glList(); } });
  document.addEventListener('keydown', function (e) {
    if (!GL.pk) return;
    if (e.key === 'Escape' && GL.open) { glClose(); return; }
    var x = e.target.closest && e.target.closest(XTSEL);
    if (x && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); termPress(x); }
  }, true);
  window.addEventListener('message', function (e) {   /* the drawing of a word takes the height it reports */
    var d = e.data || {};
    [].forEach.call(document.querySelectorAll('#gl .gl-v iframe'), function (f) {
      if (e.source !== f.contentWindow) return;
      if (d.h > 0) { f.style.height = Math.ceil(d.h) + 'px'; f.parentNode.style.minHeight = ''; }
      if (d.ready) { f.parentNode.classList.add('on'); gotIt(f); if (f.nextSibling) f.nextSibling.remove(); }
    });
  });
  /* what a marked word says: a word of this chapter, or of another chapter of the course */
  function tipOf(x) {
    var t = x.hasAttribute('data-term') ? glTerm(x.getAttribute('data-term')) : null;
    if (t) return { t: t.t, en: t.en, d: t.d, own: t };
    var o = (GL.xt || [])[+x.getAttribute('data-xt')], c = o && chapter(o.ch);
    return o ? { t: o.t, en: o.en, d: o.d, from: c, href: c ? stageHref(c, o.L || 'open', o.L ? o.s : 0) : '' } : null;
  }
  /* ---------- which words of the text open their explanation ----------
     New and professional words, each one once in a topic, where it is met first (the user, 2026-12-24: "an explanation on
     almost every word, take away what is quite clear"). Words that need no explanation are listed in courses/plain-words.txt
     (p in the pack): they stay in the glossary, and nothing is marked in the text, also where the author of the chapter
     marked them. Every other word of the glossary of the chapter, and of the glossaries of the other chapters of the course
     (data/<course>-terms.json, tools/build_maslul.py), is marked even where its author did not (the user, 2026-12-21: new
     words had no line under them): as written, or after
     the short Hebrew prefixes (ה, ו, ב, ל, כ, ש, מה; never a bare מ, which makes another word: מחליפה, מרכיבים). A word of this chapter is a mark like the author's; a word of
     another chapter (.xx, data-xt) says its meaning too, with the way to the chapter that explains it. Headings,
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
    if (!XTERMS[co]) XTERMS[co] = getFile('data/' + co + '-terms.json').then(function (r) { return r.ok ? r.json() : { terms: [] }; }).then(function (d) { return d.terms || []; }).catch(function () { delete XTERMS[co]; return []; });
    return XTERMS[co];
  }
  /* The names are looked up by the first word of each, for every word of the text. One pattern of all of them did the same, and took a weak phone a tenth
     of a second to make ready each time a topic was opened: a chapter has five hundred names */
  function isLetter(c) { return c > 1487 && c < 1515 || c > 96 && c < 123 || c > 64 && c < 91 || c > 47 && c < 58; }      /* of a Hebrew or an English word, or a digit */
  function wordAt(s, i) { for (var j = i; isLetter(s.charCodeAt(j));) j++; return s.slice(i, j); }
  var VOC = {};
  function vocabulary(pk, xt, cid) {               /* the words to look for in a chapter: by their names (by), and by the first word of the name, the longest name first (heads). They are the same for every passage of it */
    if (VOC.pk === pk && VOC.xt === xt && VOC.cid === cid) return VOC;
    var by = {}, list = [], plain = {}, heads = Object.create(null);
    (pk.terms || []).forEach(function (t) { if (t.p) plain[t.id] = 1; if (!by[t.t]) { by[t.t] = { id: t.id, p: t.p }; list.push(t.t); } });
    var al = aliases(pk);
    Object.keys(al).forEach(function (n) { if (al[n] && !by[n]) { by[n] = { id: al[n], p: plain[al[n]] }; list.push(n); } });
    (xt || []).forEach(function (t, i) {
      if (t.ch === cid) return;
      [t.t].concat(nameAl(t.t)).forEach(function (n) { if (!by[n] && !XNO[n] && !ALNO[n]) { by[n] = { x: i, p: t.p }; list.push(n); } });
    });
    list = list.filter(function (n) { return n.length > 1 && !NOAUTO[n]; }).sort(function (a, b) { return b.length - a.length; });
    list.forEach(function (n) { var w = wordAt(n, 0); (heads[w] || (heads[w] = [])).push(n.split(/\s+/)); });
    return (VOC = { pk: pk, xt: xt, cid: cid, by: by, plain: plain, heads: heads });
  }
  function nextTerm(heads, s, i) {                 /* the first name in s from i on, at the beginning of a word, as written or after one or two short prefixes: where the word begins (at), the prefix (pf), the name, and where it ends (to) */
    function end(w, p) {                           /* w: a name in its words. Between them any space is as good as another */
      for (var j = 0, q; j < w.length; p += w[j++].length) {
        if (j) { for (q = p; /\s/.test(s.charAt(p));) p++; if (p === q) return 0; }
        if (!s.startsWith(w[j], p)) return 0;
      }
      return isLetter(s.charCodeAt(p)) ? 0 : p;
    }
    function find(at, k, first) {                  /* k: how many letters of the word are a prefix */
      for (var L = heads[first] || [], j = 0, to; j < L.length; j++) if ((to = end(L[j], at + k))) return { at: at, pf: s.slice(at, at + k), name: s.slice(at + k, to), to: to };
      return null;
    }
    for (var at = i, w, pf, m; at <= s.length; at++) {
      if (at && (at === i || isLetter(s.charCodeAt(at - 1)))) continue;
      w = wordAt(s, at); pf = /^[\u05D5\u05D4\u05D1\u05DC\u05DB\u05DE\u05E9]{0,2}/.exec(w)[0].length;
      for (m = find(at, 0, w); !m && pf; pf--) m = find(at, pf, w.slice(pf));
      if (m) return m;
      at += w.length;
    }
    return null;
  }
  function markTerms(root, pk, xt, cid, seen) {    /* seen: the words that this topic has marked already, and the passage each one stands in; a passage that is written again keeps its own */
    var v = vocabulary(pk, xt, cid), by = v.by, plain = v.plain, here = {};
    var jobs = [], SKIP = /^(a|button|h1|h2|h3|h4|math|svg|iframe|script|style|code|kbd|summary|label|select|textarea|input|video|audio|figcaption)$/i;
    (function walk(el) {
      for (var c = el.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) { if (c.nodeValue.length > 1) jobs.push(c); continue; }
        if (c.nodeType !== 1) continue;
        var cl = c.classList;
        if (cl.contains('xt')) { jobs.push(c); continue; }
        if (SKIP.test(c.tagName) || cl.contains('ck') || cl.contains('les-of') || cl.contains('map-l') || cl.contains('les-pics') || cl.contains('xsim') || cl.contains('ltr') || c.getAttribute('dir') === 'ltr') continue;
        walk(c);
      }
    })(root);
    function first(k) { if (here[k] || (seen[k] && seen[k] !== root)) return false; here[k] = 1; seen[k] = root; return true; }
    jobs.forEach(function (node) {
      if (node.nodeType === 1) {                   /* marked by the author of the chapter */
        var id = node.getAttribute('data-term');
        if (id && (plain[id] || !first('o' + id))) { while (node.firstChild) node.parentNode.insertBefore(node.firstChild, node); node.remove(); }
        return;
      }
      var s = node.nodeValue, m, i = 0, last = 0, frag = null;
      while ((m = nextTerm(v.heads, s, i))) {
        var name = m.name, pf = m.pf, b = by[name.replace(/\s+/g, ' ')];
        if (!b || (pf && (/^[A-Za-z0-9]/.test(name) || /\u05DE$/.test(pf) || (name.length <= 3 && !/^(\u05D4|\u05D5|\u05D5\u05D4)$/.test(pf))))) { i = m.at + 1; continue; }
        i = m.to; if (b.p || !first(b.id != null ? 'o' + b.id : 'x' + b.x)) continue;
        var from = m.at, to = m.to, sp = document.createElement('span');
        if (!frag) frag = document.createDocumentFragment();
        frag.appendChild(document.createTextNode(s.slice(last, from)));
        sp.className = b.id != null ? 'xt' : 'xt xx'; sp.setAttribute(b.id != null ? 'data-term' : 'data-xt', b.id != null ? b.id : b.x);
        sp.setAttribute('role', 'button'); sp.setAttribute('tabindex', '0'); sp.textContent = s.slice(from, to);
        frag.appendChild(sp); last = to;
      }
      if (frag) { frag.appendChild(document.createTextNode(s.slice(last))); node.parentNode.replaceChild(frag, node); }
    });
  }
  /* ---------- Riki and Gabai, the two who live on the screens ----------
     The characters are a layer of their own above the screens (maslul/companions/, its README says what is where). It is
     loaded only after the first screen is drawn, and only when the switch in the settings is on and the browser can draw
     them. The screens only say where the learner is (friendsAt), and the sounds' layer says what happened there (the event
     campus:moment, fx.js). A topic has a button of its own for them (data-friends-talk, lesson.js), for who may talk with them.

     LOCKED since 2026-12-24: the user said they are not ready for the launch. While FRIENDS_LIVE is false nobody gets them, no
     matter what the device remembers from before: nothing of theirs is loaded, the settings have no switch, a topic has no
     button for them. Only our automatic check still calls them, so that the work stays whole. The user also turned down the look
     of the walking Riki that day: she needs a new one, that the user has seen, before this is ever true. */
  var FRIENDS_LIVE = false;
  var FRIENDS = { api: null, busy: false, failed: false };
  function friendsOpen() { return FRIENDS_LIVE || (navigator.webdriver && ls('campus:friends') !== null); }
  function friendsOn() {                          /* who asked their device for less motion gets them only by choosing them */
    if (!friendsOpen()) return false;
    var v = ls('campus:friends');
    return v === '1' || (v !== '0' && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function friendsCan() {
    if (FRIENDS.failed) return false;
    if (navigator.webdriver && ls('campus:friends') !== '1') return false;        /* an automatic check of the site draws them only when it asks to */
    if (navigator.connection && navigator.connection.saveData) return false;
    try { var c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch (e) { return false; }
  }
  function friendsAt() {                          /* 'rest': a screen with the menu. 'lesson': a focused one, where they come only when called. 'away': an exam, the staff's work, and the first visit, which asks one question and nothing else */
    var h = location.hash || '#/', b = document.getElementById('bar');
    if (!friendsOn() || (b && !b.querySelector('.nav')) || /\/exam\/|^#\/manage|^#\/sys\/(?:checkin|riki|schedule)/.test(h) || stfOpen() || admOpen() || mngOpen() || document.querySelector('.mw, dialog[open], [data-hold]')) return 'away';
    return document.body.classList.contains('in-player') || /^#\/(?:sys\/)?(?:lesson|media|practice\/)/.test(h) ? 'lesson' : 'rest';
  }
  function friendsKey() {                         /* the key of Gabai's figure, from our server, for whoever is signed in */
    return window.CampusAuth.session().then(function (s) {
      return fetch('../api/companion-key', { headers: { Authorization: 'Bearer ' + ((s && s.access_token) || '') }, cache: 'no-store' });
    }).then(function (r) { if (!r.ok) throw new Error('key ' + r.status); return r.json(); }).then(function (d) { return d.key; });
  }
  /* what a talk with them needs (companions/talk.js): the service of Riki (rkCall, the same access and the same daily limit),
     and where the learner is, in words and as a topic whose facts the service knows. Never the learner's name. */
  function friendsWhere() {
    var h = location.hash || '#/', m = /^#\/(?:sys\/)?lesson\/([^\/]+)\/([^\/]+)/.exec(h), ch = m && chapter(m[1]), out = { screen: 'הקורסים, המסך הראשי של הקמפוס' };
    if (ch) {
      var o = CH_OF[ch.id], i = ch.lessons.map(function (L) { return L.id; }).indexOf(m[2]);
      out.screen = (i < 0 ? 'פתיחה או סיכום' : 'נושא "' + ch.lessons[i].n + '"') + ', פרק ' + ch.num + ': ' + ch.short + ', בקורס ' + o.name;
      if (i >= 0 && RK.d && RK.d.course.id === o.id) { out.chapter = mdKey(ch.id).chapter; out.topic = 't' + (i + 1); }
    } else [[/\/practice/, 'תרגול יומי'], [/\/course\//, 'עמוד של קורס'], [/\/me\b/, 'ההתקדמות שלי'], [/\/settings/, 'הגדרות'], [/^#\/sys/, 'מערכת הקורס']].some(function (x) { return x[0].test(h) && (out.screen = x[1]); });
    return out;
  }
  function friendsSay(who, text) {                /* one new sentence, aloud: an mp3 from our server, null when it has no voice to give */
    return rkToken().then(function (token) {
      return token ? fetch('../api/riki-voice', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify({ who: who, text: text }) }) : null;
    }).then(function (r) {
      if (r && r.ok) return r.arrayBuffer();
      if (!r || [401, 403, 404, 503].indexOf(r.status) >= 0) return null;
      throw new Error('voice ' + r.status);
    });
  }
  var FRIENDS_TALK = {
    ready: function () { return rkData().then(rkCheck).then(function () { return RK.be.ready === true; }); },
    ask: function (body) { return rkCall('talk', Object.assign(body, friendsWhere()), 40000); },
    why: function (e) {
      var c = (e && e.code) || '';
      if (rkIsAccount(c)) return RK_ACCOUNT[c];
      if (/^quota/.test(c)) return 'השיחות להיום נגמרו. אפשר להמשיך מחר.';
      if (c === 'refused') return 'על זה אי אפשר לענות כאן. אפשר לנסח אחרת, ולהישאר בנושא.';
      return 'התשובה לא הגיעה. מה שנכתב נשאר כאן, ואפשר לשלוח שוב.';
    }
  };
  function friends() {
    document.documentElement.classList.toggle('friends', !!FRIENDS.api && friendsOn());
    if (FRIENDS.api) { FRIENDS.api.refresh(); return; }
    if (!friendsOn() || FRIENDS.busy || !friendsCan()) return;
    FRIENDS.busy = true;
    setTimeout(function () {
      import('./companions/index.js').then(function (m) { return m.start({ kind: friendsAt, key: friendsKey, talk: FRIENDS_TALK, voice: friendsSay, sound: !window.CampusFx || CampusFx.sound() }); })
        .then(function (api) { FRIENDS.api = api; if (navigator.webdriver) window.__friends = api; friends(); }, function () { FRIENDS.failed = true; })
        .then(function () { FRIENDS.busy = false; });
    }, 1200);
  }
  document.addEventListener('campus:moment', function (e) { if (FRIENDS.api) FRIENDS.api.moment(e.detail); });
  document.addEventListener('campus:fx', function () { if (FRIENDS.api && window.CampusFx) FRIENDS.api.sound(CampusFx.sound()); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-friends]'); if (!b) return;
    var on = !friendsOn(); put('campus:friends', on ? '1' : '0');
    b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', 'ריקי וגבאי: ' + (on ? 'מוצגים' : 'מוסתרים'));
    friends();
  });

  /* ---------- a chapter ----------
     The user (2026-12-20): one topic on a screen instead of the whole chapter in one long page: the opening of the chapter,
     its topics, and the summary with the practice exam. Since 2026-12-23 a topic is read in parts of about three minutes
     (maslul/lesson.js). Address: #/lesson/<chapter>/<open|L<k>|sum>, a part of a topic /s<n> (#/sys/lesson/... in the system). */
  function smooth() { return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }
  function stageHref(ch, key, sec) { return SP.lesson + ch.id + '/' + key + (sec ? '/s' + sec : ''); }
  /* the openings that were read, on this browser, with the account that read them (acct): another account starts with none */
  function openKey() { return SP.sys ? 'maslul:sys-open' : 'maslul:open'; }
  function openSeen() { var o = ls(openKey()) || {}, u = meNow(), who = o.acct; delete o.acct; return who && u && who !== u ? {} : o; }
  function openSaw(cid) { var o = openSeen(), u = meNow(); o[cid] = Date.now(); if (u) o.acct = u; lsSet(openKey(), o); }
  function stageNow(s, ch) {                     /* where a chapter goes on: its opening, the first topic not done, the summary */
    var p = progress(s, ch); if (quick(s)) return 'fast';
    if (p.passed) return 'open';                 /* a chapter closed: from its beginning again, to go over it */
    if (!p.next) return 'sum';
    if (!p.done && !p.started && !openSeen()[ch.id]) return 'open';
    return p.next.id;
  }
  function chHref(s, ch) { return stageHref(ch, stageNow(s, ch)); }
  /* ---- the screen of a chapter ----
     Its opening, its topics and its summary are one screen: a picture that fills it, and the words beside it in one scroll
     (maslul/lesson.js, lesson.css; the steps and their moments: tools/build_lessons.py). A move inside the chapter
     changes the words only: the screen stays (LES), so the simulations of the chapter are loaded once. With no step in the
     address a topic goes on from the step that its reader reached. What was learnt is written here. */
  var LES = null, LESP = null, PARTS = {};
  function lesLoad() {
    if (!LESP) LESP = new Promise(function (ok, no) {
      var sc = document.createElement('script'); sc.src = 'lesson.js';
      sc.onload = function () { if (window.CampusLesson) ok(window.CampusLesson); else no(new Error('lesson')); };
      sc.onerror = function () { sc.remove(); no(new Error('lesson')); };
      document.head.appendChild(sc);
    });
    LESP.catch(function () { LESP = null; });
    return LESP;
  }
  function lesParts(cid) {
    if (!PARTS[cid]) PARTS[cid] = getJson('lessons/' + (CH_OF[cid] || C).id + '/' + cid + '.json');
    PARTS[cid].catch(function () { delete PARTS[cid]; });
    return PARTS[cid];
  }
  function lesEnd() {
    if (!LES) return;
    keep(); LES.end(); LES = null; if (glIO) { glIO.disconnect(); glIO = null; }
    document.body.classList.remove('in-player', 'in-les', 'gl-open'); GL.pk = null; GL.open = false; barColor();
  }
  /* ---------- the way into a topic, and out of it ----------
     A photograph goes on from screen to screen, so it is never dark between two of them. On the way in the screen that was left
     stays until the chapter is here: its words go and its photograph (#bg) stays, and the topic comes in over it (.les.over); a
     round window that was pressed opens meanwhile into the photograph of its chapter, and a half of the first visit widens. Only a chapter that is slow to come says so
     (lesWait). On the way out the photograph of the topic goes on behind the next screen, and turns into its own from there.
     WAY: the way in that is going on now */
  var WAY = null, DOOR = null;                   /* DOOR: what was pressed just now and leads on: the place of a round window (b), or a photograph that was a part of the screen (im) */
  APP.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"],button[data-course]'), p = a && a.closest('.win'), w = a && (a.querySelector('.pw') || a.matches('.btn') && APP.querySelector('a[href="' + a.getAttribute('href') + '"] .pw')), b = w && w.getBoundingClientRect();      /* a button that leads where a window on the screen leads opens that window */
    if (b && (b.bottom < 0 || b.top > innerHeight)) b = null;
    DOOR = b || p ? { at: Date.now(), b: b, im: p && p.querySelector('img') } : null;
  }, true);
  function door() { var d = DOOR; DOOR = null; return d && Date.now() - d.at < 1000 && !still() ? d : {}; }
  function lies(im) {                            /* a photograph that covers its box: how large it is drawn, and where its middle is on the screen */
    var r = im.getBoundingClientRect(), w = im.offsetWidth, h = im.offsetHeight, W = im.naturalWidth, H = im.naturalHeight, z = r.width / w, s = Math.max(w / W, h / H), at = getComputedStyle(im).objectPosition.split(' ').map(parseFloat);
    return { s: s * z, x: r.left + z * ((w - W * s) * at[0] / 100 + W * s / 2), y: r.top + z * ((h - H * s) * at[1] / 100 + H * s / 2) };
  }
  function widen(im) {                           /* the first visit: the half of the screen that was pressed widens until it is all of it */
    var box = im.parentNode.getBoundingClientRect(), a = lies(im), f, g, W, H, o = BG.getBoundingClientRect();
    function cut(b, at, k) { return 'inset(' + [H / 2 + (b.top - at.y) / k, W / 2 - (b.right - at.x) / k, H / 2 - (b.bottom - at.y) / k, W / 2 + (b.left - at.x) / k].map(function (v) { return v + 'px'; }).join(' ') + ')'; }
    BG_TURN++; clearTimeout(BG_OUT); BG_OUT = 0; bare('on'); im.className = 'on'; BG.appendChild(im);
    f = lies(im); g = im.getBoundingClientRect(); W = im.naturalWidth * f.s; H = im.naturalHeight * f.s;
    [['--x', a.x - f.x + 'px'], ['--y', a.y - f.y + 'px'], ['--s', a.s / f.s], ['--a', cut(box, a, a.s / f.s)], ['--z', cut(g, f, 1)],      /* the whole photograph is laid out while it moves, so it has no edge on the way */
      ['inset', f.y - H / 2 - o.top + 'px auto auto ' + (f.x - W / 2 - o.left) + 'px'], ['width', W + 'px'], ['height', H + 'px']].forEach(function (v) { im.style.setProperty(v[0], v[1]); });
    im.className = 'on widen';
    setTimeout(function () { im.removeAttribute('style'); im.classList.remove('widen'); }, 540);
  }
  function lesWay(ch, close, paper) {            /* paper: into a page that is read, which has no photograph behind it: its ground comes over this screen (onPaper()), and no window opens on the way */
    var me = WAY = {}, was = !!document.getElementById('main'), d = door(), ms = !was || still() ? 0 : (d.b || d.im) && !isDay() && !paper ? 520 : 160, t;      /* in the light mode the topic itself opens the window on */
    BG_ASKED = true; APP.setAttribute('aria-busy', 'true'); if (was) APP.classList.add('leaving');
    if (paper) onPaper();
    else if (d.b) photo(ch.pic, '', d.b); else if (d.im && d.im.naturalWidth) { if (eye() && eye().r < innerHeight) photo(d.im.getAttribute('src'), '', d.im.parentNode); else widen(d.im); }
    me.out = new Promise(function (ok) { setTimeout(ok, ms); });      /* the words of the screen before are gone */
    t = setTimeout(function () { me.slow = true; lesWait(ch, close, '<p class="app-load">טוען…</p>', '', paper); }, was ? ms + 200 : 150);
    LEAVE = function () { clearTimeout(t); WAY = null; APP.classList.remove('leaving'); document.body.classList.remove('in-player', 'in-les'); barColor(); };
    return me;
  }
  function onPaper() {                           /* the ground of a page that is read comes over the photograph of the screen before, together with its words */
    var e = document.createElement('div'); BG_TURN++; clearTimeout(BG_OUT); BG_OUT = 0;
    e.className = 'paper'; BG.appendChild(e); e.getBoundingClientRect(); e.classList.add('on');
  }
  function lesWait(ch, close, html, foot, paper) {      /* its name in the place of the words, over the photograph of the chapter or on the ground of a page: it is loading, or it did not come */
    document.body.classList.add('in-player', 'in-les'); if (!paper) photo(ch.pic); APP.classList.remove('leaving');
    APP.innerHTML = '<div class="les' + (paper ? '"><div class="les-page doc">' : ' over"><div class="les-page photo">') + '<header class="les-top"><a class="les-back backbtn" href="' + esc(close) + '">' + ic('chev', 'flip') + '<span>לפרק ' + ch.num + '</span></a></header>' +
      '<div class="les-roll"><main class="les-col" id="main"><section class="les-p pho soon"><div class="les-in"><p class="les-of">' + esc('פרק ' + ch.num + ': ' + ch.short) + '</p>' + html + (foot || '') + '</div></section></main></div></div></div>';
    barColor();
  }
  function keep() {                              /* what is seen behind the words of a topic now: its photograph, or that of the chapter when its own is back in its window. Behind a simulation, and on a page that is read, there is none: there the dark ground of the page stays until the next photograph is over it */
    var p = APP.querySelector('.les:not(.over)>.les-page'), e = p && eye(), im = p && p.matches('.photo:not(.doc)') && !(e && (e.x + e.r < 1 || e.y + e.r < 1)) && (p.matches('.shut') ? p.querySelector('.beyond img') : [].slice.call(p.querySelectorAll('.les-bg img.on')).pop());
    if (!im) {
      if (!p || still()) return;
      if (isDay()) { BG.setAttribute('data-fresh', ''); setTimeout(function () { BG.removeAttribute('data-fresh'); }, 400); }      /* the window of the next screen is there at once: it has nowhere to come from (fx.css) */
      else if (p.matches('.doc')) { BG_TURN++; clearTimeout(BG_OUT); BG_OUT = 0; bare('on'); BG.innerHTML = '<div class="paper on"></div>'; }
      return;
    }
    BG_TURN++; clearTimeout(BG_OUT); BG_OUT = 0; BG.className = 'on'; BG.textContent = ''; im.className = 'on kept'; BG.appendChild(im); p.parentNode.classList.add('over');
    setTimeout(function () { im.classList.remove('kept'); }, 760);      /* for as long as the next screen comes (fx.css, the light mode) */
    if (window.CampusDepth) CampusDepth.move(BG, im);
  }
  /* what the main button of a screen leads to is fetched while its words are read, and any other topic from the moment the finger is
     on its name, so a topic opens at once */
  function warm(u) {
    var m = /^#\/(?:sys\/)?lesson\/([a-z]{2,3}\d\d)\/(\w+)/.exec(u || ''), cid = m && m[1];
    if (!cid || !CH_OF[cid] || (navigator.connection || {}).saveData) return;
    Promise.all([lesLoad(), lesParts(cid), pack(cid), courseTerms(cid)]).then(function (got) { new Image().src = got[0].face(got[1], m[2]) || chapter(cid).pic; }).catch(function () { /* it is asked for again on the press */ });
  }
  APP.addEventListener('pointerdown', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="/lesson/"],a[data-ch]'), c = a && chapter(a.getAttribute('data-ch'));
    if (c && c.pic) new Image().src = c.pic; else if (a) warm(a.getAttribute('href'));      /* a window of a chapter opens into its photograph */
  });
  function lesTime() {                           /* how long it was studied since it was last written */
    var l = LES, m = l ? l.time() : 0;
    if (m >= 0.5) change(function (st) { st.topic = l.cid; st.course = l.course; addMinutes(st, m); });
  }
  function lesLeave() {                          /* another screen, or another place in this chapter: the time is written, and there the picture stays */
    lesTime(); if (LES && location.hash.indexOf(LES.base + '/') !== 0) lesEnd();
  }
  /* a tab that is closed, or left for another one, never says goodbye: the time is written when it goes to the back, before the
     round of campus-sync.js that takes it to the account */
  window.addEventListener('visibilitychange', function () { if (document.hidden) lesTime(); }, true); window.addEventListener('pagehide', lesTime, true);
  function chapterScreen(cid, key, at) {
    var at0 = location.hash, ch = chapter(cid), close = SP.sys ? '#/sys/course' : '#/course/' + C.id, base = SP.lesson + cid, Li = -1;
    if (ch) ch.lessons.forEach(function (L, i) { if (L.id === key) Li = i; });
    if (!ch || (Li < 0 && key !== 'open' && key !== 'sum' && (key !== 'fast' || SP.sys))) { lesEnd(); instead(close); return; }
    VIEW.back = cid;                              /* closing the lesson comes back to this chapter */
    function rec(lid) { return lessonRec(state(), cid, lid); }
    function place() { if (key === 'fast') return at || fastAt(state(), ch); var r = Li < 0 ? {} : rec(key); return at || (!r.done && r.mstep) || 0; }      /* 0: from the top, its film */
    function draw() { LES.go(key, place()); LEAVE = lesLeave; barColor(); }
    if (LES && LES.base === base) { draw(); return; }
    var r = lookNow().r, paper = key !== 'open' && r !== 'full' && r, way = lesWay(ch, close, paper);      /* paper: the way it is read, when it opens as a page */
    Promise.all([pack(cid), courseTerms(cid), lesParts(cid), lesLoad(), way.out, SP.sys && !EXS.d ? exsLoad() : null]).then(function (got) {
      if (WAY !== way || location.hash !== at0) return;
      var pk = got[0], sys = SP.sys, me = { base: base, cid: cid, course: C.id };
      dropLeave();
      document.body.classList.add('in-player', 'in-les');
      GL.pk = pk; GL.cid = cid; GL.xt = got[1]; GL.open = false; if (GL.sel && !glTerm(GL.sel)) GL.sel = null;
      LES = me;                                   /* before it is drawn: the glossary asks whether a lesson is open */
      Object.assign(me, got[3].open(APP, {
        esc: esc, prose: prose, held: held, ic: ic, minText: minText, pk: pk, ch: ch, data: got[2],
        photo: ch.pic, stage: '../hub/' + (pk.domain || C.id) + '-sims/' + pk.slug + '.html?stage',
        close: close, backTo: 'לפרק ' + ch.num, chapterName: 'פרק ' + ch.num + ': ' + ch.short,
        href: function (k, n) { return stageHref(ch, k, n); }, rec: rec, missed: function (k) { return missed(rec(k)); },
        opened: function () { var p = progress(state(), ch); return !!openSeen()[cid] || p.done > 0 || p.started; },
        closed: function () { return progress(state(), ch).passed; },
        glossary: glHtml, closeWords: function () { if (GL.open) glClose(); }, tipOf: tipOf,
        mark: function (el, seen) { markTerms(el, pk, GL.xt, cid, seen); },
        media: function () { return mdStrip(ch); },
        views: readView(), paper: paper,
        rail: function (on) {                     /* the list of the parts beside a study page: open or closed */
          var k = lookNow(); if (on === undefined) return !k.l;
          k.l = on ? undefined : 1; try { localStorage.setItem(LOOK_KEY, JSON.stringify(k)); } catch (e) {}
          if (window.CampusSync && window.CampusSync.flush) window.CampusSync.flush(); lookShow();
        },
        bring: bring, tryAgain: tryAgain, tryNow: tryNow, gotIt: gotIt,
        speed: atSpeed, plays: setting('a'), spoken: spoken, strip: STRIP,      /* the films of a lesson, as the learner set them, and the words of a film on a phone */
        sound: function () { return window.CampusFx ? window.CampusFx.control('lnk') : ''; },
        Question: Question, amount: amount, feedback: feedback, showMe: SHOW_ME, window: porthole, rim: rim, lid: lid, wall: SP.sys ? SYS_WALL : C.cat.wall,
        slow: way.slow, here: function () { setTimeout(function () { if (LES === me) { bare(); BGL.out(true); nothingBeyond(); } }, 600); },      /* its first photograph is on the screen, and the one of the screen before is not needed any more */
        far: function () { return howFar(state(), [ch]); },      /* how much of the chapter is behind: its ring (f) and the number in it (p) */
        size: function () { return sizeSay(state(), ch, false); },
        after: function (id) {                    /* the time that is left in the chapter once this topic is behind, and nothing where the chapter was closed */
          var s = state(), a = howFar(s, [ch]), one = howFar(s, [{ id: cid, test: 0, fast: 0, lessons: ch.lessons.filter(function (L) { return L.id === id; }) }]);
          return a.ex ? 'עד סוף הפרק ' + leftSay(a.left - one.left) : '';
        },
        knew: function (q) { change(function (st) { addEvidence(st, { topic: cid, kind: 'check', text: 'בדיקה: ' + q.q, ok: true }); }); },      /* the question of a step was answered right */
        arrived: function (k, n, of) {            /* the reader is at part n of topic k; the last one, of, is its end */
          if (k === 'open' && !openSeen()[cid]) openSaw(cid);
          if (k === 'open' || k === 'sum') return;
          if (k === 'fast') { change(function (st) { st.topic = cid; st.course = C.id; }); return; }
          change(function (st) {
            st.topic = cid; st.course = C.id; if (n < 2) return;
            var t = topicOf(st, cid), r = t.lessons[k] || (t.lessons[k] = {});
            r.parts = r.parts || {}; r.parts.pos = r.parts.pos || {};
            r.parts.pos.maslul = Math.max(r.parts.pos.maslul || 0, Math.min(0.95, (n - 1) / of));
            if (!r.done) r.mstep = Math.max(r.mstep || 0, n);
          });
        },
        finish: function (i, right, of, pass) {
          var L = ch.lessons[i];
          change(function (st) {
            var t = topicOf(st, cid), r = t.lessons[L.id] || (t.lessons[L.id] = {});
            r.done = r.done || new Date().toISOString(); r.mstep = 0;
            if (of) { r.test = { pass: pass || !!(r.test && r.test.pass), score: right, of: of }; r.mtries = (r.mtries || 0) + 1; }
            r.parts = r.parts || {}; r.parts.pos = r.parts.pos || {}; r.parts.pos.maslul = 1;
            addEvidence(st, { topic: cid, kind: 'lesson', text: 'נושא: ' + L.n, ok: pass });
          });
          if (!sys) seedCards(pk, pk.lessons.filter(function (l) { return l.id === L.id; })[0]);   /* the in-person system opens a topic in its own practice when the quiz is passed */
        },
        passed: sys ? 'הוא נכנס לתרגול היומי של הקורס.' : 'שאלות ממנו יחזרו בתרגול היומי, ביום שבו הן עומדות להישכח.',
        /* the fast track of the chapter (shortWay() in lesson.js), which only the campus has. What was gone through there is kept apart from
           the topics that were learnt: topics[<chapter>].fast = {L1: when} */
        fast: sys ? null : { time: spanText(howFar(state(), [ch], true).all),
          on: function (k) { return !!fastOf(state(), cid)[k]; }, done: function () { return !fastLeft(state(), ch); },
          went: function (k) {                    /* who goes through a topic here, learnt none of the course in full and never chose a way on its screen, goes on in this one */
            if (!fastOf(state(), cid)[k]) change(function (st) { var t = topicOf(st, cid); (t.fast = t.fast || {})[k] = new Date().toISOString(); if (!(st.way || {})[C.id] && !C.chapters.some(function (c) { return progress(st, c).done; })) (st.way = st.way || {})[C.id] = 'fast'; });
          } },
        exam: function (fast) {                   /* the practice exam at the end of the chapter: open, or what is still missing before it. fast: seen from the fast track, which goes on to that of the next chapter */
          var st = state(), p = progress(st, ch), xt = (st.topics[cid] || {}).test || {}, miss = ((st.topics[cid] || {}).miss || []).length;
          return { fast: fast, staff: sys ? exsEnd(ch) : '', href: SP.exam + cid, gaps: miss ? SP.exam + cid + '/gaps' : '', miss: miss, n: (pk.test || []).length, passed: p.passed, was: xt.of ? xt.score + ' מתוך ' + xt.of : xt.pct != null ? String(xt.pct) : '',
            missing: ch.lessons.filter(function (L) { return !lessonRec(st, cid, L.id).done; }), next: C.chapters[C.chapters.indexOf(ch) + 1] || null,
            nextHref: function (c) { return fast ? stageHref(c, 'fast') : chHref(st, c); } };
        }
      }));
      draw(); through(paper); APP.removeAttribute('aria-busy');
      if (sys) exsLoad().then(function () {      /* a fresher state of the exam into the words at the end of the chapter */
        var el = LES === me && APP.querySelector('[data-exc]'), h = el && exsEnd(ch);
        if (h && el.outerHTML !== h) el.outerHTML = h;
      }, function () {});
    }).catch(function (e) {
      if (location.hash !== at0) return;
      if (e && e.stack) console.error(e.stack);
      lesEnd(); dropLeave(); APP.removeAttribute('aria-busy');
      LEAVE = function () { document.body.classList.remove('in-player', 'in-les'); barColor(); };
      lesWait(ch, close, '<h1>הפרק לא נטען</h1><p>אולי החיבור נפל לרגע. כדאי לנסות שוב.</p>', '<div class="les-1"><button type="button" class="btn" data-retry>לנסות שוב</button></div>', paper);
      APP.querySelector('[data-retry]').addEventListener('click', function () { route(); }); reopen(APP.querySelector('[data-retry]'));
    });
  }

  /* ---------- the practice exam of a chapter ("מבחן תרגול", from 70) ----------
     After it: how every topic went, one mark for a question, and a round on what was missed (#/exam/<chapter>/gaps). What was
     missed stays in the record, topics[<chapter>].miss = [ids of questions], until another question on the same step is answered
     right; its review questions come back tomorrow in the daily practice of the campus. */
  function openWords(h, p, note, more) { return '<div class="done-s"><h1>' + esc(h) + '</h1><p>' + esc(p) + '</p><p class="note">' + esc(note) + '</p>' + (more || '') + '</div>'; }
  function learntAt(pk, sec) {                   /* where a question was learnt: {i: the topic, n: its step, name: of the step} */
    var r = null;
    (pk.lessons || []).some(function (L, i) {
      var n = (L.sections || []).indexOf(sec); if (n < 0) return false;
      r = { i: i, key: L.id, n: n + 1, name: ((pk.sections || []).filter(function (x) { return x.id === sec; })[0] || {}).n || L.n };
      return true;
    });
    return r;
  }
  function chaptersRim(ch, was) {                /* the windows of the chapters, for the end of the exam of one of them; was: how much of it was behind before */
    var s = state(), all = [].concat.apply([], C.parts.map(stations));
    return { i: all.indexOf(ch), was: was, rows: all.map(function (c) {
      return { pic: c.win || C.cat.win, f: c.soon ? 0 : howFar(s, [c]).f, u: c.soon ? '' : chHref(s, c), n: c.short, off: c.soon, next: c.soon ? 'הפרק הבא, בהכנה' : 'הפרק הבא' };
    }) };
  }
  function tally(ch, pk, list, asked) {
    var by = ch.lessons.map(function () { return []; });
    list.forEach(function (q, i) { var p = learntAt(pk, q.sec); if (p && by[p.i]) by[p.i].push(!!(asked[i] && asked[i].ok)); });
    return tallyOf(ch.lessons.map(function (L, i) { return { n: L.n, m: by[i] }; }));
  }
  function tallyOf(rows) {                       /* a row: {n: its name, m: was each of its questions right} */
    var many = rows.some(function (r) { return r.m.length > 6; });
    return '<ul class="tally' + (many ? ' many' : '') + '">' + rows.map(function (r) {
      var ok = r.m.filter(Boolean).length, of = r.m.length;
      return !of ? '' : '<li' + (ok === of ? ' class="all"' : '') + '><span>' + esc(r.n) + '</span><span class="mk" role="img" aria-label="' + ok + ' מתוך ' + of + '">' + r.m.map(function (x, j) { return j < ok ? '<i class="d"></i>' : '<i></i>'; }).join('') + '</span></li>';
    }).join('') + '</ul>';
  }
  /* does the exam of this chapter close its whole course? Only a course that is all here, and has a constellation of its own */
  function whole() { var f = C.cat.sky; return !C.cat.building && !!f && f.p.length === C.chapters.length; }
  function lastExam(s, ch) { return whole() && !progress(s, ch).proven && courseDone(s) === C.chapters.length - 1; }
  /* the exams of the parts of the course (of the campus: also the one of the whole course) that were not passed yet, and is this one the last thing of the whole course? */
  function partsLeft() {
    var s = SP.sys ? null : state();
    return s ? bigs().filter(function (x) { return !bigRec(s, x).pass; }) : C.parts.map(function (p, i) { return { id: 'apollo-p' + (i + 1), on: p.w }; }).filter(function (p) { return !(ls('campus:' + p.id + ':exam') || {}).passed; });
  }
  function lastPart(id) { var l = partsLeft(); return whole() && courseDone(state()) === C.chapters.length && l.length === 1 && l[0].id === id; }
  /* The end of a whole course: every chapter is a star of its constellation, and now all of them are lit. The in-person system speaks of what was
     passed in it, for its course goes on by its schedule, and says which exams are still ahead. What may stand there is asked for while the
     questions are answered (allSoon()). x: rim (chaptersRim()), h (other words on top), note (how the last exam went), folds, or (a second way) */
  function allSoon() { if (!(navigator.connection || {}).saveData) afterPhoto(function () { [C.cat.sky.u].concat(C.chapters.map(function (c) { return c.win; })).forEach(function (u) { new Image().src = u; }); }); }
  function allDone(o, x) {
    var left = partsLeft(), n = left.length, one = n === 1 && ('על ' + left[0].on).replace(/ /g, '\u00a0');
    if (n && !SP.sys) VIEW.back = 'exam-' + left[0].id;
    ended(o, { rim: Object.assign(x.rim, { sky: C.cat.sky }), kind: 'big', h: x.h || (SP.sys ? 'עברת את כל הפרקים' : 'סיימת את הקורס'),
      p: [(SP.sys ? 'קורס ' : '') + C.name + ': ' + C.chapters.length + ' פרקים, ' + topicsText(C.chapters.reduce(function (n, c) { return n + c.lessons.length; }, 0)) + '.', 'כל פרק הוא כוכב בקבוצת הכוכבים ' + C.cat.sky.n + ', ועכשיו כולם דולקים.',
        !n ? '' : SP.sys ? (one ? 'נשאר מבחן תרגול מסכם אחד, ' + one : 'נשארו ' + n + ' מבחני תרגול מסכמים') + '.' : one ? 'מחכה לך גם מבחן תרגול מסכם אחד, ' + one + '.' : 'מחכים לך גם ' + n + ' מבחני תרגול מסכמים, על כמה פרקים יחד.'],
      go: [SP.sys ? SYS_LINKS.me : '#/me', 'להתקדמות שלי'], or: x.or || (!n ? [SP.home, SP.sys ? 'לבית' : 'לקורסים'] : SP.sys ? [SYS.course, 'למסלול'] : one ? [left[0].u, 'למבחן המסכם'] : ['#/course/' + C.id, 'למבחנים המסכמים']), note: x.note + ' ' + noteText(), folds: x.folds });
  }
  function exam(cid) {
    var ch = chapter(cid), at = location.hash, o;
    if (!ch) { instead(SP.sys ? '#/sys/course' : '#/course/' + C.id); return; }
    o = { close: stageHref(ch, 'sum', 0), title: 'מבחן תרגול, פרק ' + ch.num, pic: ch.pic };          /* the exam is the last stage of its chapter */
    waiting(o); if (lastExam(state(), ch)) allSoon();
    if (!SP.sys || PEEK) { local(); return; }
    Promise.all([exsLoad(true), pack(cid).catch(function () {})]).then(function (got) {      /* the in-person system: checked on the server when the course says so */
      var pk = got[1];
      if (location.hash !== at) return;
      if (!exsOf(sysId(cid))) { local(); return; }
      srvExam(Object.assign(o, { aid: sysId(cid), gaps: at + '/gaps', next: C.chapters[C.chapters.indexOf(ch) + 1],
        rim: function () { return chaptersRim(ch, o.was); },
        result: function (r, mins, miss) {
          o.was = howFar(state(), [ch]).f; o.all = r.passed && lastExam(state(), ch) && o.rim;
          change(function (s) {
            var t = topicOf(s, cid), prev = t.test || {};
            t.test = { pass: !!r.passed || !!prev.pass, score: +r.right || 0, of: +r.total || 0, at: new Date().toISOString() };
            t.miss = miss;
            addMinutes(s, mins); addEvidence(s, { topic: cid, kind: 'exam', text: 'מבחן תרגול: ' + ch.short, ok: !!r.passed });
          });
        },
        steps: function (secs, items) { return pk ? tally(ch, pk, secs.map(function (x) { return { sec: x }; }), items.map(function (it) { return { ok: it.correct }; })) : ''; } }));
    });
    function local() { pack(cid).then(function (pk) {
      if (location.hash !== at) return;
      o.list = (pk.test || []).filter(function (q) { return q.type === 'mcq' || q.type === 'num'; });
      if (!o.list.length) throw new Error('no exam');
      var of = o.list.length;
      o.open = openWords('מבחן התרגול של הפרק', of + ' שאלות, בערך ' + minText(of) + '. עוברים מ-70, ואפשר לנסות שוב.', 'אחרי כל תשובה רואים מה נכון ולמה. יציאה באמצע לא שומרת את התשובות.');
      o.last = 'לתוצאה';
      o.done = function (mins, asked) {
        var miss = o.list.filter(function (q, i) { return !(asked[i] && asked[i].ok); }), right = of - miss.length, pct = Math.round(100 * right / of), pass = pct >= 70, back = false, was = howFar(state(), [ch]).f, last = pass && lastExam(state(), ch);
        change(function (s) {
          var t = topicOf(s, cid), prev = t.test || {}, due = Date.now() + DAY;
          t.test = { pass: pass || !!prev.pass, score: right, of: of, at: new Date().toISOString(), best: Math.max(pct, bestOf(prev)) };
          t.miss = miss.map(function (q) { return q.id; });
          addMinutes(s, mins); addEvidence(s, { topic: cid, kind: 'exam', text: 'מבחן תרגול: ' + ch.short, ok: pass });
          if (SP.sys) return;                      /* the in-person system plans its practice by itself */
          (pk.cards || []).forEach(function (c) {
            var x = s.cards[c.id], missed = miss.some(function (q) { return q.sec === c.sec; }); if (c.need || !missed && !(pass && quick(s))) return;      /* on the fast track no quiz of a topic brought its questions to the practice: the exam that was passed brings them all */
            if (missed) back = true;
            if (!x) s.cards[c.id] = { due: due, topic: cid, seeded: Date.now() }; else if (missed && x.due > due) x.due = due;
          });
        });
        var nx = C.chapters[C.chapters.indexOf(ch) + 1], on = pass && nx ? [chHref(state(), nx), 'לפרק הבא'] : null, home = [o.close, 'לחזור לפרק'], px = pass && !miss.length && bigNext(ch);
        VIEW = {};
        if (last) { allDone(o, { rim: chaptersRim(ch, was), note: 'מבחן התרגול האחרון: ' + right + ' מתוך ' + of + '.', or: miss.length && [at + '/gaps', 'להשלים את מה שהתפספס'] }); return; }
        ended(o, { rim: pass && chaptersRim(ch, was), kind: pass ? 'big' : 'again', h: pass ? 'עברת את מבחן התרגול' : 'עוד לא הפעם',
          p: [right + ' מתוך ' + of + ' תשובות נכונות.' + (pass ? '' : ' עוברים מ-' + Math.ceil(of * 0.695) + '.'), back ? 'מה שהתפספס יחזור מחר גם בתרגול היומי.' : pass && !miss.length ? 'השאלות של הפרק ממשיכות בתרגול היומי.' : '', px ? px.say : ''],
          more: tally(ch, pk, o.list, asked),
          go: miss.length ? [at + '/gaps', 'להשלים את מה שהתפספס'] : on || home, or: miss.length ? on || home : px ? px.go : on ? home : [at, 'לנסות שוב'], note: noteText() });
      };
      player(o);
    }).catch(function (e) { if (e && e.stack) console.error(e.stack); if (location.hash === at) failed(o, 'המבחן לא נטען'); }); }
  }
  /* the round on what was missed: for every one of those questions another one on the same step. One that is answered right is
     off the list at once, so the round can be left in the middle, for the step that explains it too */
  function examGaps(cid) {
    var ch = chapter(cid), at = location.hash, ids = ((state().topics[cid] || {}).miss || []).slice(), o = { close: stageHref(ch, 'sum', 0), title: 'מה שהתפספס', pic: ch.pic };
    if (!ids.length) { instead(o.close); return; }
    waiting(o);
    pack(cid).then(function (pk) {
      if (location.hash !== at) return;
      var pool = [], used = {}, run;
      (pk.lessons || []).forEach(function (L) { ((L.test || {}).forms || []).forEach(function (f) { f.forEach(function (q) { pool.push([q.sec, q]); }); }); });
      (pk.sections || []).forEach(function (x) { if (x.check) pool.push([x.id, x.check]); });
      run = ids.map(function (id) {
        var was = (pk.test || []).filter(function (q) { return q.id === id; })[0] || (pk.sections || []).filter(function (x) { return x.id === id; }).map(function (x) { return { sec: x.id }; })[0], more; if (!was) return null;      /* an exam that was checked on the server keeps the steps */
        more = pool.filter(function (x) { return x[0] === was.sec && !used[x[1].id] && (x[1].type === 'mcq' || x[1].type === 'num'); }).map(function (x) { return x[1]; });
        var q = more.filter(function (x) { return x.kc === was.kc; })[0] || more[0] || was; if (!q.id) return null; used[q.id] = 1;
        return { id: id, q: q, p: learntAt(pk, was.sec) };
      }).filter(Boolean);
      if (!run.length) throw new Error('no questions');
      o.list = run.map(function (r) { return r.q; }); o.last = 'לסיום';
      o.kick = function (q, i) { var p = run[i].p; return p ? 'נושא ' + (p.i + 1) + ', צעד ' + p.n + ': ' + p.name : ''; };
      o.after = function (Q, i) { var p = run[i].p; return p && !Q.ok ? '<p class="fb-way"><a class="link" href="' + esc(stageHref(ch, p.key, p.n)) + '">לצעד שמסביר את זה</a></p>' : ''; };
      o.answered = function (Q, i) { if (Q.ok) change(function (s) { var t = topicOf(s, cid); t.miss = (t.miss || []).filter(function (id) { return id !== run[i].id; }); }); };
      o.done = function (mins) {
        change(function (s) { addMinutes(s, mins); });
        var st = state(), still = (st.topics[cid] || {}).miss || [], left = still.length, ok = progress(st, ch).passed, nx = C.chapters[C.chapters.indexOf(ch) + 1], home = [o.close, 'לחזור לפרק'], shut = SP.sys && exsWaits(exsOf(sysId(cid))), px = ok && !left && bigNext(ch);      /* the staff decide on another try */
        var got = {}, back = run.filter(function (r) { var k = r.p && still.indexOf(r.id) >= 0 ? r.p.key + '/' + r.p.n : ''; return k && !got[k] && (got[k] = true); });      /* a step that explains two of them is listed once */
        VIEW = {};
        ended(o, left ? { kind: 'again', h: left === 1 ? 'נשאר דבר אחד' : 'נשארו ' + left + ' דברים', p: [left === 1 ? 'זה הצעד שמסביר אותו, ואחריו אפשר לנסות שוב:' : 'אלה הצעדים שמסבירים אותם, ואחריהם אפשר לנסות שוב:'],
          more: '<ul class="tally">' + back.map(function (r) { return '<li><a class="link" href="' + esc(stageHref(ch, r.p.key, r.p.n)) + '">' + esc(r.p.name) + '</a></li>'; }).join('') + '</ul>', go: [at, 'לעוד סיבוב'], or: home }
          : { rim: ok && chaptersRim(ch, 1), kind: 'done', h: 'הכול הושלם', p: ['מה שהתפספס במבחן כבר יושב.', SP.sys ? '' : 'מחר הוא יחזור בתרגול היומי, כדי שיישאר.', px ? px.say : ''], go: ok || shut ? nx ? [chHref(st, nx), 'לפרק הבא'] : home : [SP.exam + cid, 'למבחן שוב'], or: px ? px.go : (ok || shut) && !nx ? null : home });
      };
      player(o);
    }).catch(function (e) { if (e && e.stack) console.error(e.stack); if (location.hash === at) failed(o, 'השאלות לא נטענו'); });
  }

  /* ---------- the big practice exams of the campus (#/course/<course>/exam/<p1, p2..., all>) ----------
     A digital course may have one at the end of each of its parts, and one for the whole course (the user, 2026-12-27: why are there none in the
     digital courses?). Which ones, and how their questions are chosen: tools/big_exams.py, docs/practice-exams.md. They are practice, like the exam
     of a chapter: open to whoever wants one, not counted in how much is left of the course (howFar()), and what was missed comes back in the daily
     practice. Three things are different. The questions of all the chapters come in a mixed order, and no line says from which chapter one is, since
     to see what it is about is a part of the answer. Another try is another exam: it takes the next questions of every list. And an exam is long, so
     every answer is kept: it can be left in the middle, also for the step that explains what was missed, and gone on with later, on any device.
     The record, exams['<course>/<exam>']: {pass, score, of, best (percent), at, miss: [the questions that were missed in the last try], n: how many
     tries are behind, mid: {k: which try is open in the middle, q: [its questions], a: [1 or 0 for every answer so far], t}} */
  function bigs() {                              /* those of the course that is open, in their order. on: what the exam is about, P: its part */
    function one(x, P) {
      return { id: x.id, n: x.n, min: x.min, P: P, name: P ? 'מבחן תרגול, ' + P.n.split(' · ')[0] : 'מבחן על כל הקורס', on: P ? P.w : 'כל ' + C.chapters.length + ' הפרקים',
        chs: P ? P.ids.map(chapter).filter(Boolean) : C.chapters, key: C.id + '/' + x.id, u: '#/course/' + C.id + '/exam/' + x.id };
    }
    return SP.sys ? [] : C.parts.filter(function (P) { return P.exam; }).map(function (P) { return one(P.exam, P); }).concat(C.exam ? one(C.exam) : []);
  }
  function bigRec(s, x) { return (s.exams || {})[x.key] || {}; }
  function bigMid(e) { var m = e.mid; return m && +m.k >= (+e.n || 0) && m.q && m.q.length && m.a ? m : null; }      /* the try that is open. One that was finished on another device meanwhile is not */
  function bigSay(x) { return x.n + ' שאלות על ' + x.on + (x.chs.length > 1 ? ' יחד' : '') + ', בערך ' + minText(x.min) + '. עוברים מ-70'; }
  function bigAt(x, m) {
    var a = m.a.length, n = m.q.length;
    return a >= n ? 'ענית על כל ' + n + ' השאלות.' : 'ענית על ' + (a === 1 ? 'שאלה אחת מתוך ' + n : a + ' מתוך ' + n + ' שאלות') + '. ' + leftText((n - a) * x.min / x.n) + '.';
  }
  function bigsLeft() { var n = partsLeft().length; return !n ? '' : n === 1 ? 'נשאר מבחן תרגול מסכם אחד. ' : 'נשארו ' + n + ' מבחני תרגול מסכמים. '; }
  function bigNext(ch) {                         /* after a chapter was passed: the exam of its part, when all the chapters of the part were, and it was not */
    var s = state(), x = SP.sys ? null : bigs().filter(function (b) { return b.P && b.chs.indexOf(ch) >= 0 && b.chs.length > 1 && !bigRec(s, b).pass && b.chs.every(function (c) { return progress(s, c).passed; }); })[0], n = x && x.P.n.split(' · ')[0];
    return x ? { say: 'עברת את כל הפרקים של ' + n + '. מחכה לך גם מבחן על כולם יחד.', go: [x.u, 'למבחן של ' + n] } : null;
  }
  /* a try: `each` questions of every chapter, in rounds over the chapters, and between them the ones that join chapters, which come more and more
     towards the end. The lists hold a few tries (tools/big_exams.py), and after them they begin again */
  function bigDeal(d, k) {
    function take(L, n) { return shuffled(n).map(function (i) { return L[(k * n + i) % L.length]; }); }
    var by = Object.keys(d.lists).map(function (c) { return take(d.lists[c], d.each); }), J = d.join ? take(d.joint, d.join) : [], one = [], out = [], r;
    for (r = 0; r < d.each; r++) shuffled(by.length).forEach(function (i) { one.push(by[i][r]); });
    one.forEach(function (q, i) { out.push(q); while (J.length && d.join - J.length < Math.floor((i + 1) * d.join / one.length)) out.push(J.shift()); });
    return out;
  }
  function stepLink(p, say) { return '<a class="link" href="' + esc(stageHref(chapter(p[0]), p[1], p[2])) + '">' + held(esc(say || p[3])) + '</a>'; }      /* p: a step, as in `at` of a question */
  function bigSteps(list) {                      /* the main step of each of these questions, once, in the order of the course */
    var got = {};
    function n(p) { var c = chapter(p[0]); return C.chapters.indexOf(c) * 1e4 + c.lessons.map(function (L) { return L.id; }).indexOf(p[1]) * 100 + p[2]; }
    return list.map(function (q) { return q.at[0]; }).filter(function (p) { var k = p.slice(0, 3).join('/'); return !got[k] && (got[k] = true); }).sort(function (a, b) { return n(a) - n(b); });
  }
  function bigFold(name, steps, open) {          /* a row for every chapter, with its steps */
    var by = [];
    steps.forEach(function (p) { var l = by[by.length - 1]; if (l && l[0][0] === p[0]) l.push(p); else by.push([p]); });
    return !steps.length ? '' : fold(name, steps.length === 1 ? 'צעד אחד' : steps.length + ' צעדים', '<ul class="rows sts">' + by.map(function (l) {
      var c = chapter(l[0][0]); return '<li><small>' + esc('פרק ' + c.num + ', ' + c.short) + '</small>' + l.map(function (p) { return stepLink(p); }).join('') + '</li>'; }).join('') + '</ul>', '', open);
  }
  function bigExam(id) {
    var at = location.hash, x = bigs().filter(function (b) { return b.id === id; })[0], home = ['#/course/' + C.id, 'לקורס'], end = C.chapters[C.chapters.length - 1], o;
    if (!x) { instead(home[0]); return; }
    o = { close: home[0], title: x.name, pic: lastPart(id) ? end.pic : C.cat.wall, last: 'לתוצאה' };      /* the photograph behind the last one goes into the window of the last chapter */
    VIEW.back = 'exam-' + id;
    waiting(o); if (lastPart(id)) allSoon();
    getJson('data/' + C.id + '-big/' + id + '.json').then(function (d) {
      if (location.hash !== at) return;
      var by = {};
      Object.keys(d.lists).map(function (c) { return d.lists[c]; }).concat([d.joint]).forEach(function (L) { L.forEach(function (q) { by[q.id] = q; }); });
      function known(ids) { return (ids || []).map(function (i) { return by[i]; }).filter(Boolean); }
      o.after = function (Q) { var l = Q.q.at; return Q.ok ? '' : '<p class="fb-way">' + (l.length < 2 ? stepLink(l[0], 'לצעד שמסביר את זה') : 'הצעדים שמסבירים את זה: ' + l.map(function (p) { return stepLink(p); }).join(', ')) + '</p>'; };
      o.again = function () { begin(true); };
      begin();
      /* the try that is open goes on. Another one (anew: "להתחיל מחדש", which opens at its first question) takes its place only with its own first
         answer, so a press by mistake loses nothing */
      function begin(anew) {
        var e = bigRec(state(), x), m = bigMid(e), run = known(m && m.q), on = m && !anew && run.length === m.q.length, k = on ? +m.k : m ? +m.k + 1 : +e.n || 0, got = on ? m.a.slice(0, run.length) : [], told = 0, left;
        if (!on) run = bigDeal(d, k);
        left = run.length - got.length;
        o.list = run; o.asked = got.map(function (v) { return { ok: !!v }; }); o.start = !on ? '' : left ? 'להמשיך' : 'לתוצאה'; o.anew = on && left ? 'להתחיל מחדש' : '';
        o.open = anew ? '' : openWords('מבחן תרגול מסכם', on ? bigAt(x, m) : bigSay(x) + ', ואפשר לנסות שוב.', 'אחרי כל תשובה רואים מה נכון ולמה. אפשר לצאת באמצע ולהמשיך אחר כך.', on ? '' : bigFold('מה התפספס בפעם הקודמת', bigSteps(known(e.miss))));
        o.answered = function (Q, i, mins) {
          got.push(+Q.ok);
          change(function (s) {
            s.exams = s.exams || {}; var r = s.exams[x.key] = s.exams[x.key] || {};
            r.n = Math.max(+r.n || 0, k); r.mid = { k: k, q: run.map(function (q) { return q.id; }), a: got, t: Date.now() };
            if (mins - told >= 1) { addMinutes(s, mins - told); told = mins; }
          });
        };
        o.done = function (mins, asked) { over(run, k, mins - told, asked); };
        player(o);
      }
      function over(run, k, mins, asked) {
        var miss = run.filter(function (q, i) { return !(asked[i] && asked[i].ok); }), of = run.length, right = of - miss.length, pct = Math.round(100 * right / of), pass = pct >= 70, all = pass && lastPart(id), back = false, s, on, l, list, J = { n: 'שאלות שמחברות בין פרקים', m: [] };
        s = change(function (s) {
          s.exams = s.exams || {}; var r = s.exams[x.key] = s.exams[x.key] || {}, due = Date.now() + DAY;
          Object.assign(r, { pass: pass || !!r.pass, score: right, of: of, best: Math.max(pct, bestOf(r)), at: new Date().toISOString(), miss: miss.map(function (q) { return q.id; }), n: Math.max(+r.n || 0, k + 1) });
          if (!bigMid(r)) delete r.mid;
          addMinutes(s, mins); addEvidence(s, { topic: x.chs[0].id, kind: 'exam', text: 'מבחן תרגול מסכם: ' + C.name + ', ' + (x.P ? x.P.n.split(' · ')[0] : 'כל הקורס'), ok: pass });
          miss.forEach(function (q) {
            var c = chapter(q.at[0][0]), L = c.lessons.filter(function (L) { return L.id === q.at[0][1]; })[0], met = passedCh(s, c) || L && fastGone(s, c, L);
            q.r.forEach(function (i) {
              var y = s.cards[i]; if (!y && !met) return;      /* what was not learnt yet does not come to the practice */
              back = true; if (!y) s.cards[i] = { due: due, topic: c.id, seeded: Date.now() }; else if (y.due > due) y.due = due;
            });
          });
        });
        l = (x.P ? x.chs.map(function (c) { return { n: c.short, of: [c.id], m: [] }; }) : C.parts.map(function (P) { return { n: P.n.replace(' · ', ', '), of: P.ids, m: [] }; }));      /* an exam of a part: its chapters. Of the whole course: its parts */
        run.forEach(function (q, i) { (q.at.length > 1 ? J : l.filter(function (r) { return r.of.indexOf(q.at[0][0]) >= 0; })[0]).m.push(!!(asked[i] && asked[i].ok)); });
        list = bigSteps(miss);
        if (all) { allDone(o, { rim: chaptersRim(end, 1), h: 'עברת את כל מבחני התרגול', note: 'מבחן התרגול האחרון: ' + right + ' מתוך ' + of + '.', folds: bigFold('מה כדאי לחזק', list) }); return; }
        on = C.chapters.filter(function (c) { return !progress(s, c).passed; })[0]; k = partsLeft()[0];
        on = !pass ? [stageHref(chapter(list[0][0]), list[0][1], list[0][2]), 'לצעד הראשון ברשימה'] : on ? [chHref(s, on), 'לפרק ' + on.num] : k ? [k.u, k.P ? 'למבחן של ' + k.P.n.split(' · ')[0] : 'למבחן על כל הקורס'] : null;
        ended(o, { kind: pass ? 'big' : 'again', h: pass ? 'עברת את מבחן התרגול המסכם' : 'עוד לא הפעם',
          p: [right + ' מתוך ' + of + ' תשובות נכונות.' + (pass ? '' : ' עוברים מ-' + Math.ceil(of * 0.695) + '.'), back ? 'מה שהתפספס יחזור מחר גם בתרגול היומי.' : ''],
          more: tallyOf(l.concat(J)), go: on || home, or: !pass ? [at, 'לנסות שוב'] : on ? home : null, note: noteText(), folds: bigFold('מה כדאי לחזק', list, !pass) });
      }
    }).catch(function (e) { if (e && e.stack) console.error(e.stack); if (location.hash === at) failed(o, 'המבחן לא נטען'); });
  }

  /* ---------- the practice exam of a part of the course (#/sys/exam/part/pN) ----------
     As the page of the previous system (tools/build.py build_part_exam, campus/exam.js): questions drawn from the exams of the
     part's chapters, opened once every chapter of the part is passed; the result in campus:apollo-pN:exam and :hist, the same
     keys the personal area and the commanders' system read. One question on a screen, with the answer right after it, as the
     exam of a chapter. [Apollo adaptation] */
  function partExam(pid) {
    var at = location.hash, id = 'apollo-' + pid, end = C.chapters[C.chapters.length - 1], o = { close: SYS.course, title: 'מבחן תרגול מסכם', pic: lastPart(id) ? end.pic : SYS_WALL, allSay: 'עברת את כל מבחני התרגול' };
    function over(ok) { return ok && lastPart(id) && function () { return chaptersRim(end, 1); }; }      /* asked before the result is written. The photograph behind this exam goes into the window of the last chapter */
    waiting(o); if (lastPart(id)) allSoon();
    (PEEK ? Promise.resolve() : exsLoad(true)).then(function () {
      if (location.hash !== at) return;
      var e = exsOf(id);
      if (!e) { local(); return; }
      srvExam(Object.assign(o, { aid: e.assessment, unitName: function (u) { var c = chapter('ap' + String(u).slice(-2)); return c ? 'פרק ' + c.num + ', ' + c.short : ''; },
        result: function (r, mins) {
          var x = +r.score || 0, key = 'campus:' + e.assessment + ':', prev = ls(key + 'exam') || {}, d0 = sysDay(); o.all = over(r.passed);
          put(key + 'exam', { score: x, day: d0, best: Math.max(x, +prev.best || 0), passed: !!r.passed || !!prev.passed });
          var hs = ls(key + 'hist') || {}; hs.exam = (hs.exam || []).concat([{ d: d0, s: x, c: r.breakdown || {} }]).slice(-12); put(key + 'hist', hs);
          change(function (s) { addMinutes(s, mins); addEvidence(s, { topic: 'ap' + (Object.keys(r.breakdown || {})[0] || '-01').slice(-2), kind: 'exam', text: e.title || o.title, ok: !!r.passed }); });
        } }));
    });
    function local() { meData().then(function (d) {
      var p = (d.parts || []).filter(function (x) { return x.x && x.x.id === id; })[0];
      if (!p) throw new Error('no part');
      return Promise.all(p.ids.map(function (id) { return pack(id).then(function (pk) { return { id: id, pk: pk }; }, function () { return null; }); })).then(function (got) {
        if (location.hash !== at) return;
        var pools = got.filter(Boolean).map(function (g) {
          var q = (g.pk.test || []).filter(function (q) { return q.type === 'mcq' || q.type === 'num'; });
          return shuffled(q.length).map(function (i) { q[i].ch = g.id; return q[i]; });
        }).filter(function (q) { return q.length; });
        var want = p.x.n || 20, pool = [];
        for (var r = 0; pool.length < want && pools.some(function (q) { return q.length > r; }); r++) pools.forEach(function (q) { if (q[r] && pool.length < want) pool.push(q[r]); });
        if (!pool.length) throw new Error('no exam');
        pool = shuffled(pool.length).map(function (i) { return pool[i]; });
        var pass = p.x.pass || 0.7, title = p.x.t || o.title;
        o.list = pool; o.last = 'לתוצאה';
        o.open = openWords(title, pool.length + ' שאלות מכל הפרקים של החלק, בערך ' + minText(pool.length * 1.2) + '. עוברים מ-' + Math.round(pass * 100) + ', ואפשר לנסות שוב.', 'אחרי כל תשובה רואים מה נכון ולמה. יציאה באמצע לא שומרת את התשובות.');
        o.kick = function (fq) { var c = chapter(fq.ch); return c ? 'פרק ' + c.num + ', ' + c.short : ''; };
        o.done = function (mins, asked) {
          var right = 0, by = {};
          pool.forEach(function (fq, k) { var c = sysId(fq.ch), b = by[c] || (by[c] = [0, 0]); b[1]++; if (asked[k] && asked[k].ok) { b[0]++; right++; } });
          var x = right / pool.length, ok = x >= pass - 1e-9, key = 'campus:' + p.x.id + ':', prev = ls(key + 'exam') || {}, d0 = sysDay(), all = over(ok);
          put(key + 'exam', { score: x, day: d0, best: Math.max(x, +prev.best || 0), passed: ok || !!prev.passed });
          var hs = ls(key + 'hist') || {}; hs.exam = (hs.exam || []).concat([{ d: d0, s: x, c: by }]).slice(-12); put(key + 'hist', hs);
          change(function (s) { addMinutes(s, mins); addEvidence(s, { topic: p.ids[0], kind: 'exam', text: title, ok: ok }); });
          var weak = p.ids.filter(function (id) { var b = by[sysId(id)]; return b && b[0] / b[1] < pass; });
          weak = weak.length ? 'כדאי לחזור על ' + weak.map(function (id) { var c = chapter(id); return 'פרק ' + c.num + ' (' + c.short + ')'; }).join(', ') + '.' : '';
          if (all) { allDone(o, { rim: all(), h: o.allSay, note: 'מבחן התרגול האחרון: ' + right + ' מתוך ' + pool.length + '. ' + weak }); return; }
          ended(o, { kind: ok ? 'big' : 'again', h: ok ? 'עברת את מבחן התרגול המסכם' : 'עוד לא הפעם',
            p: [right + ' מתוך ' + pool.length + ' תשובות נכונות.', weak || 'כל הפרקים של החלק עברו את הרף.'],
            go: [o.close, 'למסלול'], or: [at, 'לנסות שוב'], note: noteText() });
        };
        player(o);
      });
    }).catch(function (e) { if (e && e.stack) console.error(e.stack); if (location.hash === at) failed(o, 'המבחן לא נטען'); }); }
  }

  /* ---------- exams that the staff open, checked on the server (#/sys) [Apollo adaptation] ----------
     The user, 2026-12-20: in the in-person system the staff open each chapter exam and part exam for the cohort, in a time
     window; a trainee takes it once, and a commander can give a second chance ("מועד ב"). Who may open, and when a trainee
     may start, is decided in the database (supabase/migrations/…_campus_exam_windows.sql, docs/practice-exams.md).
     When the course checks a kind of exam on the server (campus.grading_mode), the exam of that kind comes from the server:
     campus.attempt_start picks the questions (data/apollo-exams/<chapter>.json, tools/build_maslul.py), the answers are saved
     as they are picked (attempt_save) and checked only at the end (attempt_submit); the result and the explanations come after.
     Otherwise the exam stays the practice of the browser, as before. The state of each exam for the trainee is
     campus.my_exams(), kept on this browser (maslul:exs, not synced) so a screen draws it at once; a fresher answer goes into
     the words that show it (the home, the map of the course, the end of a chapter), never by drawing the screen again. */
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
      .then(function (d) { EXS.p = null; return d; });
    return EXS.p;
  }
  function exsOf(aid) {                          /* the state of an exam for this trainee, when the server checks its kind */
    var d = EXS.d, e = d && d.exams ? d.exams.filter(function (x) { return x.assessment === aid; })[0] : null;
    return e && d.grading && d.grading[e.kind] === 'server' ? e : null;
  }
  function exsCan(e) { return !!e && (e.in_progress || e.state === 'free' || e.state === 'open' || e.state === 'retake'); }
  function exsWaits(e) { return !!e && !exsCan(e); }                            /* locked, not open yet, taken, closed */
  function exsMs(x) { return x ? new Date(x).getTime() : 0; }
  /* an exam whose hour came since the server was asked */
  function exsDue() { return (EXS.d && EXS.d.exams || []).some(function (e) { return /scheduled$/.test(e.state) && e.opens_at && exsMs(e.opens_at) <= Date.now(); }); }
  function exsHref(e) { return SYS.exam + (e.kind === 'part_exam' ? 'part/' + e.assessment.replace(/^apollo-/, '') : 'ap' + e.assessment.slice(-2)); }
  function exsName(e) { return e.kind === 'part_exam' ? (e.title || 'מבחן תרגול מסכם').replace(' · ', ', ') : 'מבחן התרגול של פרק ' + (+e.assessment.slice(-2)); }
  function exsNow() {                            /* an exam that is open now, the one that closes first */
    if (!SP.sys || !EXS.d) return null;
    return (EXS.d.exams || []).map(function (x) { return exsOf(x.assessment); }).filter(function (e) {
      return e && (e.in_progress || ((e.state === 'open' || e.state === 'retake') && exsMs(e.closes_at) > Date.now())); })
      .sort(function (a, b) { return !!b.in_progress - !!a.in_progress || exsMs(a.closes_at) - exsMs(b.closes_at); })[0] || null;
  }
  function exsIn(ms) { return whenOf(ms).replace(/^יום/, 'ביום'); }            /* "ייפתח" is followed by "מחר ב-08:00" or by "ביום רביעי, 30.12, ב-08:00" */
  function exsSpan(e) {                          /* when it opens and when it closes: on the same day the hour is enough */
    var a = exsMs(e.opens_at), b = exsMs(e.closes_at);
    return 'ייפתח ' + exsIn(a) + ' וייסגר ' + (dayOf(a) === dayOf(b) ? 'ב-' + hm(b) : exsIn(b)) + '.';
  }
  function exsBit(e, of) {                       /* a few words, for a row; `of` names the exam where the row is about more than it */
    if (!e || e.state === 'free') return '';
    var can = exsCan(e), t = exsMs(e.opens_at), d = dayOf(t), now = Date.now();
    if (!can && e.last && e.last.score != null) return 'תוצאה ' + pct(e.last.score);
    if (!can && e.state === 'scheduled') return (of || 'ייפתח') + ' ' + (d === dayOf(now) ? 'היום ב-' + hm(t) : d === dayOf(now + DAY) ? 'מחר' : 'ב-' + fmtT(t, { day: 'numeric', month: 'numeric' }));
    return (of ? of + ' ' : '') + (can ? 'פתוח עכשיו' : e.state === 'closed' ? 'נסגר' : 'עוד סגור');
  }
  function exsText(e) {                          /* one line, with no full stop */
    if (e.in_progress) return 'אפשר להמשיך עד סוף הזמן';
    switch (e.state) {
      case 'locked': return 'ייפתח כשהסגל יפתח אותו למחזור';
      case 'scheduled': return 'ייפתח ' + exsIn(exsMs(e.opens_at));
      case 'open': return 'פתוח עד ' + whenOf(exsMs(e.closes_at)) + ', עם ניסיון אחד';
      case 'retake': return 'מועד ב, פתוח עד ' + whenOf(exsMs(e.closes_at));
      case 'retake_scheduled': return 'מועד ב ייפתח ' + exsIn(exsMs(e.opens_at));
    }
    return exsBit(e);
  }
  function exsHead(e) {                          /* how it stands, in large words */
    if (e.in_progress) return 'המבחן באמצע';
    if (e.last && e.last.passed && (e.state === 'used' || e.state === 'closed')) return 'עברת את המבחן';
    return { open: 'המבחן פתוח', retake: 'מועד ב פתוח', locked: 'המבחן עוד סגור', scheduled: 'המבחן עוד לא נפתח', retake_scheduled: 'מועד ב עוד לא נפתח', used: 'נבחנת במבחן הזה', closed: 'המבחן נסגר' }[e.state] || '';
  }
  function exsSay(e) {                           /* why it can't be taken now, and until when */
    var last = e.last && e.last.score != null ? 'התוצאה שלך: ' + pct(e.last.score) + (e.best != null && e.best > e.last.score ? ', והטובה ביותר ' + pct(e.best) : '') + (e.last.passed ? '. ' : '. עוברים מ-' + pct(e.pass_mark || 0.7) + '. ') : '';
    if (exsCan(e)) return exsText(e) + '.';
    return last + ({ locked: 'הסגל פותח כל מבחן למחזור בזמן שנקבע, ואז הוא מופיע כאן.', scheduled: exsSpan(e) + ' יש בו ניסיון אחד.',
      retake_scheduled: 'מועד ב ' + exsSpan(e) }[e.state] || (e.last && e.last.passed ? '' : e.last ? 'אפשר לבקש מהמפקד מועד ב.' : 'לא נבחנת בו. אפשר לבקש מהמפקד מועד ב.')).trim();
  }
  /* a chapter whose topics are all done and whose exam can't be taken now: the path goes on to the next chapter meanwhile */
  function waitsExam(s, ch) { return SP.sys && !progress(s, ch).next && !progress(s, ch).proven && exsWaits(exsOf(sysId(ch.id))); }
  /* the exam at the end of a chapter (lesson.js), in place of the exam of the browser: how it stands, and where to go on */
  function exsEnd(ch) {
    var e = exsOf(sysId(ch.id)); if (!e || e.state === 'free') return '';
    var s = state(), left = ch.lessons.filter(function (L) { return !lessonRec(s, ch.id, L.id).done; }), nx = C.chapters[C.chapters.indexOf(ch) + 1], ways = [];
    if (exsCan(e)) ways.push([SP.exam + ch.id, e.in_progress ? 'להמשיך במבחן' : 'למבחן']);
    if (left.length) ways.push([stageHref(ch, left[0].id), 'לנושא שנשאר']);
    else if (e.last && ((s.topics[ch.id] || {}).miss || []).length) ways.push([SP.exam + ch.id + '/gaps', 'להשלים את מה שהתפספס']);
    if (nx && !left.length) ways.push([chHref(s, nx), 'לפרק הבא: ' + nx.short]);
    if (ways.length < 2) ways.push(['#/sys/course', 'לעצור כאן']);
    return '<div data-exc><p class="les-ask">' + esc(exsHead(e)) + '</p><p>' + esc(exsSay(e) + (left.length ? ' ' + (left.length === 1 ? 'נשאר נושא אחד' : 'נשארו ' + left.length + ' נושאים') + ' בפרק.' : '')) + '</p><div class="les-1">' +
      ways.slice(0, 2).map(function (w, i) { return '<a class="' + (i ? 'lnk' : 'btn') + '" href="' + esc(w[0]) + '">' + esc(w[1]) + '</a>'; }).join('') + '</div></div>';
  }

  /* the exam itself, one question on a screen, with a way back to every question until it is sent. o: the frame (focus()), and
     {aid, gaps the address of the round on what was missed, next the chapter after it, unitName(unit) for an exam of several chapters,
     result(r, minutes, steps that were missed) writes it down, how(steps, items) html: how every topic went} */
  var EXB = {};                                  /* the questions of a chapter, as the server serves them */
  function exBank(unit) {
    if (!EXB[unit]) {
      EXB[unit] = getJson('data/apollo-exams/' + unit + '.json');
      EXB[unit].catch(function () { delete EXB[unit]; });
    }
    return EXB[unit];
  }
  function srvExam(o) {
    var A = window.CampusAuth, hash = location.hash, e = exsOf(o.aid), name = exsName(e), back = [o.close, o.gaps ? 'לחזור לפרק' : 'למסלול'];
    function here() { return location.hash === hash; }
    function press(fn) { var b = APP.querySelector('[data-go]'); b.addEventListener('click', function () { b.disabled = true; b.textContent = 'רגע…'; fn(); }); }
    function fail(x) {
      if (!here()) return;
      if (/exam_(locked|scheduled|closed|used|retake_scheduled)/.test(String((x && x.message) || ''))) { EXS.at = 0; exsLoad(true).then(function () { if (here()) srvExam(o); }); return; }      /* it was closed meanwhile */
      failed(o, 'המבחן לא נטען', x && x.text);
    }
    EXS.wait = null;
    if (exsCan(e)) intro(); else info();

    function info() {                            /* not now: why, and until when. The staff open it while the class looks at this screen, so it is asked again by the clock (byClock()) */
      if (e.state !== 'closed' || !e.last) EXS.wait = function () {
        exsLoad(true).then(function () { var f = exsOf(o.aid); if (EXS.wait && here() && f && (f.state !== e.state || !f.in_progress !== !e.in_progress)) srvExam(o); });
      };
      var miss = o.gaps && e.last && ((state().topics['ap' + o.aid.slice(-2)] || {}).miss || []).length;
      ended(o, { h: exsHead(e), p: [exsSay(e)], go: miss ? [o.gaps, 'להשלים את מה שהתפספס'] : back, or: miss ? back : null, note: e.last ? noteText() : '' });
    }
    function intro() {
      var n = e.items || 20, one = e.state === 'open', two = e.state === 'retake';
      ended(o, e.in_progress ? { h: exsHead(e), p: ['השאלות והתשובות שלך נשמרו.' + (e.minutes ? ' השעון ממשיך לרוץ, ואפשר להמשיך עד סוף הזמן.' : '')], press: 'להמשיך במבחן', or: [o.close, 'לא עכשיו'] }
        : { h: name, p: [n + ' שאלות' + (e.minutes ? ' ב-' + minText(e.minutes) : '') + '. עוברים מ-' + pct(e.pass_mark || 0.7) + (one ? ', ויש ניסיון אחד.' : two ? '. זה מועד ב, ניסיון אחד נוסף.' : '.'),
        (e.minutes ? 'השעון רץ מהרגע שמתחילים, גם אם יוצאים באמצע. ' : '') + 'אפשר לדלג על שאלה ולחזור אליה, והתוצאה וההסברים מגיעים בסוף.'],
        press: 'להתחיל', or: [o.close, 'לא עכשיו'], note: one || two ? 'פתוח עד ' + whenOf(exsMs(e.closes_at)) + '.' : '' });
      press(function () { A.rpc('attempt_start', { p_assessment: o.aid }).then(run).catch(fail); });
    }
    function run(v) {
      var units = (v.items || []).map(function (x) { return x.unit; }).filter(function (u, i, a) { return a.indexOf(u) === i; });
      return Promise.all(units.map(exBank)).then(function (banks) {
        var B = {}, at = {}; banks.forEach(function (b) { Object.assign(B, b.items); Object.assign(at, b.at); });
        var Q = v.items.map(function (x) {
          var f = (B[x.id] || [])[x.v || 0];
          if (!f) throw new Error('missing question');
          return { id: x.id, unit: x.unit, sec: at[x.id], q: f.t === 'mcq' ? { type: 'mcq', q: f.q, options: f.o } : { type: 'num', q: f.q, unit: f.u } };
        });
        if (here()) play(v, Q);
      });
    }
    function play(v, Q) {
      var BK = 'maslul:exa', mine = ls(BK), ans = Object.assign({}, v.answers || {}, mine && mine.a === v.attempt ? mine.x || {} : {}), n = Q.length, k = -1, t0 = Date.now(), mins = 0;
      var end = v.seconds_left != null ? Date.now() + v.seconds_left * 1000 : 0, saveT = null, tick = null, ask, foot;
      focus(o, '<div class="ask" id="ask"></div><div class="pfoot" id="pfoot"></div>');
      ask = document.getElementById('ask'); foot = document.getElementById('pfoot');
      var leave = LEAVE;
      LEAVE = function () { clearInterval(tick); document.removeEventListener('keydown', onKey); if (saveT) { clearTimeout(saveT); save(); } leave(); };
      function keep() { lsSet(BK, { a: v.attempt, x: ans }); clearTimeout(saveT); saveT = setTimeout(save, 1200); }
      function save() { saveT = null; return A.rpc('attempt_save', { p_attempt: v.attempt, p_answers: ans }).catch(function () {}); }
      function clock() { var s = Math.max(0, Math.round((end - Date.now()) / 1000)); return end ? 'נשארו ' + Math.floor(s / 60) + ':' + p2(s % 60) : ''; }
      function line() {                          /* on top: what was answered, where we are, and the time that is left */
        var i = Q.map(function (x) { return !!ans[x.id]; }), at = i.filter(Boolean).length;
        far(n, at, clock());
        APP.querySelector('.ptop .left').setAttribute('aria-valuetext', 'ענית על ' + at + ' מתוך ' + n);
        [].forEach.call(APP.querySelectorAll('.ptop .steps i'), function (b, j) { b.className = j === k ? 'c' : i[j] ? 'd' : ''; });
      }
      function go(to) {
        mins += k < 0 ? 0 : Math.min((Date.now() - t0) / 60000, 4); t0 = Date.now(); k = to;
        var x = Q[k], left = Q.map(function (y, j) { return ans[y.id] ? 0 : j + 1; }).filter(Boolean);
        line(); photo(o.pic || '', x ? 'list' : '');      /* it steps back behind a question, and clears again when all of them were asked */
        ask.setAttribute('data-bq', k);
        if (!x) {                                /* before it is sent */
          ask.innerHTML = openWords(!left.length ? 'ענית על כל השאלות' : left.length === 1 ? 'נשארה שאלה אחת' : 'נשארו ' + left.length + ' שאלות', 'אחרי ההגשה אי אפשר לשנות תשובות' + (left.length ? ', ושאלה בלי תשובה נספרת כטעות.' : '.'), left.length ? 'בלי תשובה: ' + left.join(', ') + '.' : '');
          foot.innerHTML = '<button type="button" class="btn" data-act="send">להגיש</button><button type="button" class="lnk" data-act="' + (left.length ? left[0] - 1 : n - 1) + '">' + (left.length ? 'לשאלה שנשארה' : 'לחזור לשאלות') + '</button>';
        } else {
          var q = Question(x.q, { keep: true }), a = ans[x.id];      /* the order of the key: unrelated to the right one, and the same when coming back */
          ask.innerHTML = '<p class="kick">' + esc('שאלה ' + (k + 1) + ' מתוך ' + n + (o.unitName ? '. ' + o.unitName(x.unit) : '')) + '</p>' + q.html();
          foot.innerHTML = '<button type="button" class="btn" data-act="' + (k + 1) + '">' + (k === n - 1 ? 'לסיום' : 'לשאלה הבאה') + '</button>' + (k ? '<button type="button" class="lnk" data-act="' + (k - 1) + '">לשאלה הקודמת</button>' : '');
          var ob = a && a.choice != null && ask.querySelector('[data-opt="' + a.choice + '"]'), inp = ask.querySelector('.numin input');
          if (ob) { ob.classList.add('sel'); ob.setAttribute('aria-checked', 'true'); q.picked = a.choice; }
          if (inp && a && a.value != null) inp.value = String(a.value);
          q.wire(ask, function () {
            var num = x.q.type === 'mcq' ? 0 : numOf(q.picked);
            if (x.q.type === 'mcq') ans[x.id] = { choice: q.picked }; else if (isFinite(num)) ans[x.id] = { value: num }; else delete ans[x.id];
            keep(); line();
          });
        }
        window.scrollTo(0, 0); fits(); windowFoot(); heading();
      }
      foot.onclick = function (ev) { var b = ev.target.closest('[data-act]'), a = b && b.getAttribute('data-act'); if (a === 'send') submit(); else if (a) go(+a); };
      function onKey(ev) {                       /* Enter: on an answer, choose it; else go on. Sending is only by the button itself */
        if (ev.key !== 'Enter' || ev.target.closest('a, .lnk, .btn')) return;
        var op = ev.target.closest('.opt'), b = foot.querySelector('.btn');
        if (op && !op.classList.contains('sel')) { ev.preventDefault(); op.click(); } else if (Q[k]) { ev.preventDefault(); b.click(); }
      }
      document.addEventListener('keydown', onKey);
      if (end) tick = setInterval(function () {
        APP.querySelector('.ptop .left').textContent = clock();
        if (Date.now() >= end) submit();         /* the time is up: what was answered is sent */
      }, 1000);
      go(0);
      function submit() {
        clearTimeout(saveT); saveT = null;
        focus(o, '<p class="app-load">בודק את המבחן…</p>');
        A.rpc('attempt_submit', { p_attempt: v.attempt, p_answers: ans }).then(function (r) {
          var its = r.items || [], sec = {}, miss = [];
          Q.forEach(function (x) { sec[x.id] = x.sec; });
          its.forEach(function (it) { var x = sec[it.id]; if (!it.correct && x && miss.indexOf(x) < 0) miss.push(x); });
          lsSet(BK, null); EXS.at = 0; VIEW = {}; o.result(r, mins, miss);
          return exsLoad(true).then(function () { if (here()) result(r, Q, miss); });
        }).catch(function (x) {
          if (!here()) return;
          ended(o, { h: 'ההגשה לא הגיעה לשרת', p: [(x && x.text) || 'התשובות שמורות. כדאי לבדוק את החיבור ולנסות שוב.'], press: 'לשלוח שוב' });
          press(submit);
        });
      }
    }
    function result(r, Q, miss) {
      var ok = !!r.passed, right = +r.right || 0, of = +r.total || Q.length, its = r.items || [], by = {}, on = o.next ? [chHref(state(), o.next), 'לפרק הבא'] : back;
      Q.forEach(function (x) { by[x.id] = x; });
      var weak = o.unitName ? Object.keys(r.breakdown || {}).filter(function (u) { var b = r.breakdown[u]; return b && b[1] && b[0] / b[1] < (+r.pass_mark || 0.7); }).map(o.unitName) : [];
      function said(q, a, k) {                   /* an answer in words: of a list, or a number */
        if (!a) return '';
        if (q.type === 'mcq') return a.choice != null && q.options[a.choice] != null ? q.options[a.choice] : '';
        var x = k ? a.answer : a.value, u = k ? a.unit : q.unit; return x == null ? '' : amount(x, u);
      }
      var rows = its.map(function (it, k) {
        var x = by[it.id]; if (!x) return '';
        var mine = said(x.q, it.answer), key = said(x.q, it.key, true);
        return '<li class="' + (it.correct ? 'ok' : 'no') + '"><b>' + (k + 1) + '. ' + prose(x.q.q) + '</b><small>' + (it.correct ? 'נכון' + (mine ? ': ' + prose(mine) : '') : mine ? 'התשובה שלך: ' + prose(mine) : 'בלי תשובה') + '</small>' +
          (it.correct || !key ? '' : '<p>התשובה: ' + prose(key) + '</p>') + (it.why && !it.correct ? '<p>' + prose(it.why) + '</p>' : '') + (it.exp ? '<p>' + prose(it.exp) + '</p>' : '') + '</li>';
      }).join('');
      miss = o.gaps && miss.length; rows = rows && fold('השאלות וההסברים', '', '<ol class="ex-rev">' + rows + '</ol>');
      if (ok && o.all) { allDone(o, { rim: o.all(), h: o.allSay, folds: rows, note: (r.late ? 'הזמן נגמר, ונבדק מה שנשמר עד אז. ' : '') + 'מבחן התרגול האחרון: ' + right + ' מתוך ' + of + '.' + (weak.length ? ' כדאי לחזור על ' + weak.join('; ') + '.' : ''), or: miss && [o.gaps, 'להשלים את מה שהתפספס'] }); return; }
      ended(o, { rim: ok && o.rim && o.rim(), kind: ok ? 'big' : 'again', h: ok ? 'עברת את ' + name : 'עוד לא הפעם',
        p: [(r.late ? 'הזמן נגמר, ונבדק מה שנשמר עד אז. ' : '') + right + ' מתוך ' + of + ' תשובות נכונות.' + (ok ? '' : ' עוברים מ-' + Math.ceil(of * (+r.pass_mark || 0.7) - 1e-9) + '.'), weak.length ? 'כדאי לחזור על ' + weak.join('; ') + '.' : ''],
        more: (o.steps ? o.steps(its.map(function (it) { return (by[it.id] || {}).sec; }), its) : '') + rows,
        go: miss ? [o.gaps, 'להשלים את מה שהתפספס'] : on, or: !ok && exsCan(exsOf(o.aid)) ? [hash, 'לנסות שוב'] : miss ? on : on !== back ? back : null, note: noteText() });
    }
  }

  /* ---------- the screen of the daily practice ----------
     The launcher of these days fills the screen: beside it how many practices are left until it flies, what the one of today builds, one button, and the
     way to the launch. A press on the button changes only the words.
     x: the words, as on a home screen (leadHtml), run: how the launcher stands (runNow()); with no x it is still loading. folds: rows that open under
     the words (the in-person system) */
  var WHY = 'למה חמש דקות ביום?';
  function place(pr, x, folds, run) {
    var on = run && run.k !== 'new' && x, was = on && runWas(run);      /* was: something happened to it since it was seen here, so it begins with how it stood */
    APP.innerHTML = bar(pr) + '<main class="plc" id="main"' + (run && run.eve ? ' data-eve' : run && run.lost ? ' data-lost' : '') + '>' + tripHtml() + '<div class="lead">' + (on ? runName(run) + runN(run, was ? LIFT - was.on : null) : '') + (x ? leadHtml(x) : '<p class="app-load">טוען…</p>') + (on ? runWay(run) : '') + '</div>' + (folds ? '<div class="folds">' + folds + '</div>' : '') + '</main>' + tabbar(pr);
    if (!run) { photo(STARS, 'stars'); return; }
    runShow(was || run, false, door().b); runTicks(); windowFoot();
    if (was) runEnds(run, was, function () { runShow(run); }); else if (on) { runSeen(run); afterPhoto(function () { runReady(run); }); }
  }
  function fold(name, val, body, cls, open) { return '<details class="fold' + (cls ? ' ' + cls : '') + '"' + (open ? ' open' : '') + '><summary><b>' + esc(name) + '</b><span class="num">' + esc(val || '') + '</span>' + ic('chev') + '</summary><div class="fold-in">' + body + '</div></details>'; }
  function scoreText(n, of) { return of === 1 ? (n ? 'התשובה נכונה.' : 'הפעם זה לא ישב.') : n === of ? 'כל ' + of + ' התשובות נכונות.' : n + ' מתוך ' + of + ' תשובות נכונות.'; }
  function onward(s) {
    if (!C.chapters.length) return ['#/', 'לקורסים שלי'];      /* no course is open to this account yet */                           /* where the learning goes on from the practice */
    var x = step(s);
    return x.all ? [SP.home, SP.sys ? 'לבית' : 'לקורסים'] : [SP.sys || begun(s) ? x.u : '#/', (SP.sys ? anyStarted(s) : begun(s)) ? 'להמשיך ללמוד' : 'להתחיל ללמוד'];
  }
  /* the film "למה חמש דקות ביום?" (made with tools/video, streak_why) and the same thing in three sentences. While it plays
     the screen holds still (data-hold, quiet()) */
  function whyScreen() {
    var due = practice(state()).k === 'due';
    focus({ close: SP.practice, title: 'תרגול יומי', film: '<video controls preload="metadata" playsinline poster="media/streak-why-poster.jpg"><source src="media/streak-why.mp4" type="video/mp4"></video>' + STRIP },
      '<div class="done-s"><h1>' + WHY + '</h1><p>בלי חזרה שוכחים מהר, גם מה שהבנו.</p><p>הניסיון להיזכר הוא מה שמחזק את הזיכרון, יותר מקריאה חוזרת.</p><p>לכן כל שאלה חוזרת ביום שבו היא עומדת להישכח, ובכל פעם אחרי הפסקה ארוכה יותר.</p>' +
      '<div class="acts"><a class="btn" href="' + SP.practice + (due ? '/go">להתחיל' : '">לתרגול') + '</a></div></div>');
    var f = APP.querySelector('.reel'), v = f.firstChild; atSpeed(v);
    if (!f.classList.contains('spoken')) { f.classList.add('spoken'); spoken(v, 'media/streak-why.vtt')(); }
    v.addEventListener('play', function () { f.setAttribute('data-hold', ''); });
    ['pause', 'ended'].forEach(function (ev) { v.addEventListener(ev, function () { f.removeAttribute('data-hold'); }); });
  }

  /* ---------- the daily practice of the campus: one practice for all the digital courses ----------
     A topic that is finished adds its questions, and each comes back on the day it is about to be forgotten (FSRS, above), so
     the practice follows WHEN the material was learnt, in whatever course. Its screen is #/practice, and the round itself runs
     on a focused screen (#/practice/go, #/practice/more). */
  function cards() {
    if (!CARDS) CARDS = Promise.all(digCourses().map(function (o) {      /* the questions of every digital course */
      return getJson('data/' + o.id + '-cards.json').catch(function (e) { if (e.message === '403') return {}; throw e; });      /* access that has just ended */
    })).then(function (ds) {
      var m = {}; ds.forEach(function (d) { (d.cards || []).forEach(function (c) { c.type = 'mcq'; m[c.id] = c; }); }); return m;
    });
    CARDS.catch(function () { CARDS = null; });
    return CARDS;
  }
  /* An idea that comes back is asked in other words. The first question of every idea stands in the file of its course, with how
     many the idea has (n); the others are in a file of the chapter, which is read when one of them is due. f in the record of the
     idea is whose turn it is: after a right answer the next question, after a wrong one the same question again, and after the
     last one the first. In a record from before there were turns, a right answer was given to the first one. */
  function turnOf(r) { return !r ? 0 : r.f != null ? r.f : r.okDays ? 1 : 0; }
  function later(ch) {
    if (!LATER[ch]) LATER[ch] = getJson('data/' + CH_OF[ch].id + '-cards/' + ch + '.json').catch(function () { delete LATER[ch]; return {}; });      /* without it the first question is asked again */
    return LATER[ch];
  }
  function dueNow(s, n) {                        /* the ideas that wait today, the longest waiting first */
    var end = dayEnd(Date.now());
    return myCards(s).filter(function (id) { return s.cards[id].due < end; }).sort(function (a, b) { return s.cards[a].due - s.cards[b].due; }).slice(0, n);
  }
  function ahead(s, n) { dueNow(s, n).forEach(function (id) { if (turnOf(s.cards[id])) later(s.cards[id].topic); }); }      /* what this practice will read is asked for before it is needed */
  function dealt(ids, all, s) {                  /* the ideas of a round -> their questions, each the one whose turn it is */
    var from = {}, at = ids.map(function (id) { var t = turnOf(s.cards[id]) % (all[id].n || 1); if (t) from[all[id].ch] = 1; return t; });
    return Promise.all(Object.keys(from).map(function (ch) {      /* a file that is slow to come does not hold the practice: its ideas are asked with their first question */
      return Promise.race([later(ch), new Promise(function (ok) { setTimeout(function () { ok({}); }, 4000); })]).then(function (m) { from[ch] = m; });
    })).then(function () {
      return ids.map(function (id, k) { var c = all[id], q = at[k] ? (from[c.ch][id] || [])[at[k] - 1] : null; return Object.assign({}, c, q || {}, { f: at[k] }); });
    });
  }
  /* The questions change when a chapter is improved. A question that is gone stops waiting (the count on the screens would
     stay forever: nobody can answer it), and a new question of a topic that was finished joins, from tomorrow. Once in a
     visit, and only for chapters whose questions are here. */
  function fitCards(all) {
    if (FITTED) return false;
    FITTED = true;
    var s = state(), now = Date.now(), here = {}, gone, more;
    Object.keys(all).forEach(function (id) { here[all[id].ch] = 1; });
    gone = myCards(s).filter(function (id) { return !all[id] && here[s.cards[id].topic]; });
    more = Object.keys(all).filter(function (id) { var c = all[id], x = s.cards[id]; return !c.need && !(x && x.topic) && !!lessonRec(s, c.ch, 'L' + parseInt(String(c.sec).slice(1), 10)).done; });
    if (!gone.length && !more.length) return false;
    change(function (st) {
      gone.forEach(function (id) { st.cards[id] = { due: now, last: now, topic: '' }; });      /* kept, so that another device does not bring it back (digMerge) */
      more.forEach(function (id) { st.cards[id] = { due: now + DAY, topic: all[id].ch, seeded: now }; });
    });
    return true;
  }
  function dueWord(ms) {
    var d = daysFrom(Date.now(), ms);
    return d <= 1 ? 'מחר' : d === 2 ? 'בעוד יומיים' : 'בעוד ' + d + ' ימים';
  }
  function nextText(s) {                         /* when questions come back next, and how many */
    var end = dayEnd(Date.now()), at = myCards(s).map(function (id) { return s.cards[id].due; }).filter(function (d) { return d >= end; }).sort(function (a, b) { return a - b; });
    if (!at.length) return '';
    var n = Math.min(setting('n'), at.filter(function (d) { return dayKey(d) === dayKey(at[0]); }).length);
    return dueWord(at[0]) + (n === 1 ? ' מחכה שאלה אחת.' : ' מחכות ' + n + ' שאלות.');
  }
  function nextN(s) { var end = dayEnd(dayEnd(Date.now()) + 1000); return Math.min(setting('n'), myCards(s).filter(function (id) { return s.cards[id].due < end; }).length); }      /* how many wait tomorrow, with what is left of today */
  var LEAD = 'כל תרגול בונה חלק במשגר אמיתי, וביום החמישי הוא טס.';
  function practicePlace() {
    var s = state(), pr = practice(s), on = onward(s), run = runNow(s, pr), why = ['#/practice/why', WHY], five = ['#/practice/more', 'עוד חמש שאלות'], x;
    if (pr.k === 'new' && away(C)) x = { h: 'התרגול שלך נמצא במערכת הקורס', p: 'את ' + C.name + ' לומדים במערכת הקורס, ושם גם התרגול היומי והרצף.', b: 'לתרגול של הקורס', u: SYS_LINKS.practice };   /* [Apollo adaptation] */
    else if (pr.k === 'new') x = { h: quick(s) ? 'התרגול מתחיל אחרי מבחן התרגול הראשון' : 'התרגול מתחיל אחרי הנושא הראשון', p: (quick(s) ? 'כל פרק שעוברים את המבחן שלו' : 'כל נושא שמסיימים') + ' מוסיף לכאן כמה שאלות. ' + LEAD, u: on[0], b: on[1], more: why };
    else if (pr.k === 'due') { x = runAsk(run, askText(pr.n) + ', בערך ' + minText(pr.min)); x.u = '#/practice/go'; x.b = x.b || 'להתחיל'; x.more = why; }
    else if (run.done) { x = runDone(run); x.next = runNext(run, nextN(s)); x.u = on[0]; x.b = on[1]; x.more = run.fly ? ['#/practice/launchers', 'לכל המשגרים'] : pr.left ? ['#/practice/more', 'לשאלות שנשארו'] : five; }
    else { x = runAsk(run, 'חמש שאלות ממה שלמדת'); x.u = five[0]; x.b = x.b || 'להתחיל'; x.more = why; }
    place(pr, x, '', run);
    if (pr.k === 'due') afterPhoto(function () { ahead(s, pr.n); });
    /* the questions of the course changed since: the screen is drawn again only when that changes what it says, and not while it is still coming in */
    function says() { var q = state(), p = practice(q); return p.k + p.n + (p.left || '') + nextText(q); }
    if (pr.k !== 'new' && !FITTED) Promise.all([cards(), new Promise(function (ok) { setTimeout(ok, 600); })]).then(function (r) {
      var was = says();
      if (!fitCards(r[0]) || says() === was) return;
      (function again() { if (location.hash !== '#/practice') return; if (quiet()) route(); else if (APP.querySelector('.plc[data-hold]')) setTimeout(again, 300); })();      /* what happens on the pad is shown to its end first */
    }, function () { /* the round asks for them again, and says so */ });
  }
  function practiceRound(more) {                  /* more: after the practice of today, what is left of the questions that are due; when nothing is, five of what was learnt */
    var s = state(), pr = practice(s), at = location.hash, run = runNow(s, pr), o;
    if (more && pr.k !== 'new' && pr.k !== 'due') pr = pr.left ? { k: 'due', n: Math.min(pr.left, setting('n')) } : { k: 'free', n: 5 };
    if (pr.k === 'new' || (!more && pr.k !== 'due')) { instead('#/practice'); return; }   /* nothing waits now: the screen of the practice says why */
    o = { close: PREV === '#/' ? '#/' : '#/practice', title: 'תרגול יומי', run: run, at: true, tap: true, last: 'לסיום' };
    waiting(o); ntWarm(); runReady(run); if (pr.k === 'due') ahead(s, pr.n);
    cards().then(function (all) {
      if (location.hash !== at) return null;
      fitCards(all);
      var st = state(), known = myCards(st).filter(function (id) { return all[id]; });
      var ids = pr.k === 'free' ? shuffled(known.length).map(function (k) { return known[k]; }).slice(0, 5) : dueNow(st).filter(function (id) { return all[id]; }).slice(0, pr.n);
      if (!ids.length) { ended(o, { h: 'אין שאלות שמחכות היום', p: [nextText(st)], go: onward(st) }); return null; }
      return dealt(ids, all, st);
    }).then(function (list) {
      if (!list || location.hash !== at) return;
      var many = digCourses().length > 1;
      o.list = list;
      o.kick = function (q) { var c = chapter(q.ch), co = CH_OF[q.ch] || C; return (many || !c ? co.name : '') + (many && c ? ', ' : '') + (c ? 'פרק ' + c.num + ', ' + c.short : ''); };
      o.answered = function (Q, i) { rateCard(o.list[i], Q.ok ? 3 : 1, Q.ok); };
      o.done = function (mins, asked) {
        if (!learnDays(state())[dayKey(Date.now())]) change(function (t) { addMinutes(t, 1); });      /* a practice that was done is a day, also a short one with no right answer */
        var s2 = state(), left = practice(s2).left, now = runNow(s2, practice(s2)), x = runDone(now, run);
        runEnds(now, run, function () {
          o.run = now; o.at = false;
          ended(o, { kind: 'streak', run: now, from: LIFT - run.on, h: x.h, p: [x.p, scoreText(asked.filter(function (q) { return q.ok; }).length, list.length)], next: runNext(now, nextN(s2)), go: onward(s2), or: now.fly ? ['#/practice/launchers', 'לכל המשגרים'] : ['#/practice/more', left ? 'לשאלות שנשארו' : 'עוד חמש שאלות'] });
        });
      };
      player(o);
    }).catch(function (e) { if (e && e.stack) console.error(e.stack); if (location.hash === at) failed(o, 'השאלות לא נטענו'); });
  }

  /* ---------- the in-person system of Apollo: "a campus of one course", in the same screens ----------
     Its home answers what the research found missing on the old one: what is on now, whether today's attendance is
     marked, what to learn next, and the course's own daily practice. The schedule is the course calendar
     (/api/apollo-schedule, the same answer as the schedule page; a sample calendar is never shown as if it were real),
     attendance is campus.my_attendance() (trainees). Open to the course's trainees and staff, and to admins.
     [Apollo adaptation] the in-person system of Apollo. */
  var TZ = 'Asia/Jerusalem', TODAY = { at: 0, cal: null, ta: 0, att: null, td: 0, ask: false };      /* at, ta: when the calendar and the attendance were asked; td: when the attendance answered, ask: while it is asked */
  var MINUTE = 5e4;                                /* how old an answer may be before an open screen asks again. The clock (byClock()) ticks a moment after every whole minute, not always sixty seconds apart */
  var BREAK = /^\s*(הפסקה|הפסקת|ארוחת|ארוחה|צהריים|זמן פנוי)/;
  var CLOCKS = {};                                 /* one writer for every form of a time: to make one costs far more than to use it, and a week of the schedule writes hundreds */
  function fmtT(ms, o, l) { var k = (l || '') + JSON.stringify(o); return (CLOCKS[k] || (CLOCKS[k] = new Intl.DateTimeFormat(l || 'he-IL', Object.assign({ timeZone: TZ }, o)))).format(ms); }
  function hm(ms) { return fmtT(ms, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); }
  function dayOf(ms) { return fmtT(ms, {}, 'en-CA'); }
  function whenOf(ms) {
    var d = dayOf(ms), now = Date.now();
    if (d === dayOf(now)) return 'היום ב-' + hm(ms);
    if (d === dayOf(now + DAY)) return 'מחר ב-' + hm(ms);
    return fmtT(ms, { weekday: 'long' }) + ', ' + fmtT(ms, { day: 'numeric', month: 'numeric' }) + ', ב-' + hm(ms);
  }
  /* what is on now, or next (the schedule), and the attendance of today: k the quiet line above, t, and s under it */
  function calNow(b) {
    if (!b) return { k: 'לוח הזמנים', t: 'בודקים מה עכשיו…', s: '\u00a0' };      /* as tall as the answer will be */
    if (b.failed || !b.ok) return { k: 'לוח הזמנים', t: 'מה עכשיו ומה הבא', s: 'לא נטען כאן, ואפשר לפתוח אותו' };
    if (b.source !== 'calendar') return { k: 'לוח הזמנים', t: 'יומן הקורס עוד לא חובר' };
    var now = Date.now();
    var ev = (b.events || []).filter(function (e) { return !e.allDay && !e.staff && !BREAK.test(e.title || ''); })
      .map(function (e) { return { t: e.title || '', loc: e.location || '', s: Date.parse(e.start), e: Date.parse(e.end) }; })
      .filter(function (e) { return e.e > now && e.s - now < 14 * DAY; })
      .sort(function (x, y) { return x.s - y.s; });
    var cur = ev.filter(function (e) { return e.s <= now; })[0], nx = ev.filter(function (e) { return e.s > now; })[0];
    if (cur) return { k: 'עכשיו, עד ' + hm(cur.e), t: cur.t, s: (cur.loc ? cur.loc + '. ' : '') + (nx && dayOf(nx.s) === dayOf(now) ? 'ב-' + hm(nx.s) + ': ' + nx.t : '') };
    if (nx) return { k: 'הבא, ' + whenOf(nx.s), t: nx.t, s: nx.loc };
    return { k: 'לוח הזמנים', t: 'אין מפגשים בשבועיים הקרובים' };
  }
  /* attendance, for a trainee: marked, still open, or when it opens. A mark the staff set otherwise is not repeated here. */
  function attNow(at) {
    if (!at || !at.enrolled) return null;
    var w = at.window || {}, m = at.mark;
    if (m && (m.status === 'present' || m.status === 'late')) return { k: 'נוכחות', t: m.status === 'late' ? 'סומנה, באיחור' : 'סומנה להיום' };
    if (m) return null;
    if (at.state === 'open' || at.state === 'late') return { hot: true, k: 'נוכחות', t: 'לסמן "אני כאן"', s: w.until ? 'עד ' + (at.state === 'late' && w.late_until ? w.late_until : w.until) : 'כשמגיעים לבסיס' };
    if (at.state === 'before' && w.from) return { k: 'נוכחות', t: 'נפתחת ב-' + w.from };
    return null;
  }
  function nowIn(o) { return '<small>' + (o.hot ? '<i></i>' : '') + esc(o.k) + '</small><b>' + esc(o.t) + '</b>' + (o.s ? '<small>' + esc(o.s) + '</small>' : ''); }
  function pastDay(ms) { return dayOf(ms) !== dayOf(Date.now()); }      /* an answer of yesterday says nothing about today. By the clock of the device alone, which may be wrong */
  /* What the two answered last is kept on this device, for the account that saw it: the home opens with it and goes on by the clock, and
     the answer that comes only corrects it. Without it the words above the row moved up when the answers came, under the finger. The staff
     layer of the calendar is never kept. Not a key of the account (campus:): it does not travel to another device */
  var TODAY_KEY = 'apollo:today';
  function todayKept() {
    var k = ls(TODAY_KEY), u = meNow();
    if (!k || !u || k.acct !== u) return;
    if (!TODAY.cal && k.cal) TODAY.cal = k.cal;
    if (!TODAY.td && k.att) { TODAY.att = k.att; TODAY.td = k.td; }
  }
  function todayKeep() {
    var u = meNow(), c = TODAY.cal, now = Date.now(); if (!u) return;
    lsSet(TODAY_KEY, { acct: u, att: TODAY.att, td: TODAY.td, cal: !c || !c.ok || c.source !== 'calendar' ? null : { ok: true, source: c.source, events: (c.events || []).filter(function (e) { return !e.staff && !e.allDay && Date.parse(e.end) > now; })
      .slice(0, 40).map(function (e) { return { title: e.title, location: e.location, start: e.start, end: e.end }; }) } });
  }
  /* the attendance of today. Until the first answer of the day comes, its line waits in its place, for whoever had one on the day before */
  function attLine() {
    if (!pastDay(TODAY.td)) return attNow(TODAY.att);
    return TODAY.ask && TODAY.att && TODAY.att.enrolled && !rest(sysDay()) ? { wait: true, k: 'נוכחות', t: 'בודקים…', s: '\u00a0' } : null;
  }
  function paintToday() {                        /* by the clock of now, and only what changed is written */
    [['tCal', calNow(TODAY.cal)], ['tAtt', attLine()]].forEach(function (x) {
      var a = document.getElementById(x[0]), h = x[1] ? nowIn(x[1]) : ''; if (!a) return;
      a.hidden = !h; if (h && a.said !== h) { a.said = h; ['hot', 'wait'].forEach(function (c) { a.classList.toggle(c, !!x[1][c]); }); a.innerHTML = h; }
    });
  }
  /* how old an answer about the attendance of today may be: a minute for who waits for the hour of the opening, or to be marked, and otherwise five */
  function attGap(at, asked) { return !at || pastDay(asked) || at.enrolled && !at.mark && /^(before|open|late)$/.test(at.state) ? MINUTE : 5 * MINUTE; }
  /* gap: how old the answer of the calendar may be. When none comes, the one before it stays and goes on by the clock */
  function loadToday(gap) {
    var A = window.CampusAuth, h = hint() || {}, now = Date.now(), none, att;
    if (!document.getElementById('tCal')) return;
    todayKept(); none = TODAY.cal || { failed: true };
    if (!A || !A.session) TODAY.cal = none;
    att = (h.k || h.t) && A && A.rpc && now - TODAY.ta >= Math.min(gap, attGap(TODAY.att, TODAY.ta)); if (att) TODAY.ask = true;
    paintToday();
    if (!A || !A.session) return;
    if (now - TODAY.at >= (none.failed ? MINUTE : gap)) {
      TODAY.at = now;
      A.session().then(function (ss) {
        if (!ss || !ss.access_token) return null;
        return fetch('../api/apollo-schedule', { headers: { Authorization: 'Bearer ' + ss.access_token }, cache: 'no-store' }).then(function (r) {
          if (r.status === 401 || r.status === 403) { none = { failed: true }; lsSet(TODAY_KEY, null); }      /* who may not see the schedule keeps nothing of it here */
          return r.ok ? r.json() : null;
        });
      }).then(function (b) { TODAY.cal = b || none; if (b) todayKeep(); }, function () { TODAY.cal = none; }).then(paintToday);
    }
    if (att) {
      TODAY.ta = now;
      A.rpc('my_attendance').then(function (x) { TODAY.att = x || null; TODAY.td = now; todayKeep(); }, function () {}).then(function () { TODAY.ask = false; paintToday(); });
    }
  }
  /* The home of the course: where the learner stopped and one button, as on the home of the campus. At its foot what is on now,
     the attendance of today and the daily practice; everything else is one press away in the bar */
  function sysHome() {
    var s = state(), pr = practice(s);
    APP.innerHTML = bar(pr) + '<main class="home" id="main"><div class="lead">' + sysLeadHtml(s) + '</div><div class="shelf">' +
      '<a class="now" id="tCal" href="' + SYS_LINKS.schedule + '">' + nowIn(calNow(null)) + '</a><a class="now" id="tAtt" href="' + SYS_LINKS.checkin + '" hidden></a>' + dayLink(s, pr) + '</div></main>' + tabbar(pr);
    backdrop(SYS_WALL); loadToday(MINUTE);
    APP.querySelector('.home .lead').said = sysLeadHtml(s);
    exsLoad().then(sysWords, function () {});
  }
  function sysLeadHtml(s) { return (anyStarted(s) ? courseLine(s) : '') + leadHtml(sysLead(s)); }      /* the course as one line, and under it what is next */
  function sysWords() {                          /* an exam was opened, or its hour came, while the home is here */
    var lead = location.hash === SYS.home && APP.querySelector('.home .lead'), h;
    if (!lead || !lead.said || (h = sysLeadHtml(state())) === lead.said) return;
    lead.said = h; swap(lead, function () { var on = lead.contains(document.activeElement), b; lead.innerHTML = h; b = on && lead.querySelector('a.btn'); if (b) b.focus({ preventScroll: true }); });
  }
  function sysLead(s) {                          /* an exam that the staff opened, with an hour at which it closes, is before the next topic */
    var x = step(s), e = exsNow();
    return !e ? x : { h: exsName(e) + (e.in_progress ? ' באמצע' : ' פתוח'), p: exsText(e) + '.', b: e.in_progress ? 'להמשיך במבחן' : 'למבחן', u: exsHref(e), more: [x.u, x.u === SP.practice ? x.b : anyStarted(s) ? 'להמשיך ללמוד' : 'להתחיל ללמוד'] };
  }
  /* the staff approve a request while its sender looks at this screen: it asks now and then, and the answer opens the system */
  var GATE = 0;
  function gateWait() {
    var A = window.CampusAuth;
    clearTimeout(GATE);
    if (!(hint() || {}).q || !A || !A.refresh) return;
    GATE = setTimeout(function () { if (!/^#\/sys/.test(location.hash) || member()) return; if (!document.hidden) A.refresh(15000); gateWait(); }, 20000);
  }
  /* someone who is not in the course: what the system is, and how to join; who asked already sees that the request waits */
  function sysGate() {
    APP.innerHTML = bar(null, true) + '<main class="home" id="main"><div class="lead">' + leadHtml((hint() || {}).q
      ? { h: 'הבקשה שלך מחכה לאישור', p: 'סגל הקורס עובר על הבקשות. אחרי האישור ייפתחו כאן לוח הזמנים, הנוכחות, התרגול וההתקדמות של מחזור י״ח.', b: 'לבקשה שלי', u: '../account/index.html', more: ['#/', 'לקורסים הדיגיטליים בקמפוס'] }
      : { h: 'מערכת הקורס פתוחה לחניכים ולסגל', p: 'כאן לוח הזמנים, הנוכחות, התרגול וההתקדמות של מחזור י״ח. מי שבקורס מגיש בקשת הצטרפות מהחשבון, והסגל מאשר אותה.',
        b: 'לבקשת הצטרפות', u: '../account/index.html#join', more: ['#/', 'לקורסים הדיגיטליים בקמפוס'] }) + '</div></main>';
    backdrop(SYS_WALL); gateWait();
  }

  /* ---------- the course schedule (#/sys/schedule) ----------
     Ported from the schedule page (campus/schedule.js) into the new screens: the same answer of /api/apollo-schedule (the
     course's Google Calendar), asked again every minute while the screen is open, Israel time whatever the device's zone,
     what changed in the calendar since this browser last looked, and a copy kept for a moment without a connection (never
     with the staff layer). The memory keys are the old page's, so the two agree while both exist. [Apollo adaptation] */
  var SCK = { last: 'apollo:schedule:last', seen: 'apollo:schedule:seen:', staff: 'apollo:schedule:nostaff', owner: 'apollo:schedule:owner', view: 'apollo:schedule:view' };
  var SC = { b: null, ev: [], at: 0, off: false, err: '', need: '', why: '', sample: false, ver: '', diff: null, seenKey: '', wk: '', day: '', on: '', open: '', busy: false, timer: 0, email: '', news: '', jump: '', all: false };     /* all: every change is shown, not only the first ones */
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
  function agoText(ms) { var s = Math.max(0, Math.round((Date.now() - ms) / 1000)); return s < 45 ? 'עכשיו' : s < 3600 ? 'לפני ' + minText(Math.round(s / 60)) : (dayOf(ms) === dayOf(Date.now()) ? '' : 'ב-' + kShort(dayOf(ms)) + ' ') + 'ב-' + hm(ms); }

  /* what kind of session (by its title, as the course plan writes them), and its chapter of the course */
  var KIND = { lecture: ['הרצאה', 'pri'], self: ['עבודה עצמית', 'teal'], exam: ['מבחן', 'coral'], practice: ['התנסות', 'vio'], debrief: ['תחקור', 'pink'],
    trip: ['סיור ופעילות חוץ', 'ok'], internal: ['מפגש פנימי', 'mut'], ceremony: ['מסדר', 'mut'], breaks: ['הפסקה', 'mut'] };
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
      lsSet(SCK.last, null); lsSet(TODAY_KEY, null);      /* a device that may not see the schedule keeps no copy of it */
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
  function ack() { lsSet(SC.seenKey, snapshot(Date.now())); SC.diff = null; SC.all = false; }

  /* ---- drawing ---- */
  function course5() {
    var c = SC.b && SC.b.course;
    return c && c.start ? { start: kSun(c.start), off: Math.min(4, kGap(kSun(c.start), c.start)), weeks: c.weeks || 4 } : null;      /* off: a course may start in the middle of its first week */
  }
  function weekNo(k) { var c = course5(); if (!c) return 0; var n = Math.floor(kGap(c.start, k) / 7) + 1; return n >= 1 && n <= c.weeks ? n : 0; }
  function trackOf(today) {
    var c = course5();
    if (!c) return '';
    var total = c.weeks * 5 - c.off, done = 0, nowI = -1, w, d, k, html = '', label;
    for (w = 0; w < c.weeks; w++) {
      var ws = kAdd(c.start, w * 7);
      html += '<button type="button" class="tr-w' + (ws === SC.wk ? ' on' : '') + '" data-sc="week" data-v="' + ws + '" aria-label="' + esc('שבוע ' + (w + 1) + ', ' + kShort(ws) + ' עד ' + kShort(kAdd(ws, 4))) + '"' + (ws === SC.wk ? ' aria-current="true"' : '') + '><span class="tr-d">';
      for (d = 0; d < 5; d++) {
        k = kAdd(ws, d);
        if (k < today) done = w * 5 + d + 1;
        if (k === today) nowI = w * 5 + d;
        html += '<i class="' + (w * 5 + d < c.off ? 'o' : k < today ? 'p' : k === today ? 'n' : '') + '"></i>';
      }
      html += '</span><small>שבוע ' + (w + 1) + '</small></button>';
    }
    if (nowI >= c.off) label = 'שבוע ' + (Math.floor(nowI / 5) + 1) + ' מתוך ' + c.weeks + ', יום ' + (nowI - c.off + 1) + ' מתוך ' + total;
    else if (today < SC.b.course.start) label = 'הקורס מתחיל ב' + kLong(SC.b.course.start);
    else if (done >= c.weeks * 5) label = 'הקורס הסתיים';
    else label = 'שבוע ' + Math.ceil(done / 5) + ' מתוך ' + c.weeks + ' הסתיים';
    return '<section class="sc-track" aria-label="השבועות של הקורס"><p>' + esc(label) + '</p><div class="tr">' + html + '</div></section>';
  }
  function tone(e) { return 't-' + KIND[e.kind][1]; }
  var STAFF_TAG = '<span class="st-tag">סגל</span>';
  function links(e) {
    var a = [];
    if (e.ch) a.push('<a class="lnk" href="' + chHref(state(), e.ch) + '">' + esc('לפרק ' + e.ch.num + ', ' + e.ch.short) + '</a>');
    if (e.kind === 'self') a.push('<a class="lnk" href="' + SYS.practice + '">לתרגול היומי</a>');
    return a.length ? '<p class="lnks">' + a.join('') + '</p>' : '';
  }
  /* What is on and what comes after it. Beside the words stands the round window of the chapter that is taught, and its ring is
     the hour that passes (amber, you are here); the self study has the window of the daily practice, and a session with no chapter
     has the clock itself. The window is only a larger way to the link under the words, so it is not read out. */
  function nnWin(e, f, n, u) {
    var pic = e.ch ? e.ch.win || e.ch.pic : e.kind === 'self' ? runPic(runNow(state(), practice(state()))) : '', to = e.ch ? chHref(state(), e.ch) : e.kind === 'self' ? SYS.practice : '', w = porthole(pic, f, pic ? null : { n: n, u: u });
    return to ? '<a class="nn-w" href="' + to + '" tabindex="-1" aria-hidden="true">' + w + '</a>' : '<span class="nn-w" aria-hidden="true">' + w + '</span>';
  }
  function nnWhen(e) { return '<p class="nn-t"><span class="num">' + hm(e.s) + '–' + hm(e.e) + '</span>' + (e.loc ? ', ' + esc(e.loc) : '') + '</p>'; }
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
      out += '<article class="nn now">' + nnWin(nowE, Math.max(0.01, Math.min(0.99, pct / 100)), left < 100 ? left : Math.floor(left / 60) + ':' + p2(left % 60), left === 1 ? 'דקה' : left < 100 ? 'דקות' : 'שעות') +
        '<div><p class="nn-k">' + (nowE.kind === 'breaks' || nowE.staff ? 'עכשיו' : 'עכשיו בכיתה') + (nowE.staff ? STAFF_TAG : '') + '</p>' +
        '<h2>' + esc(nowE.title) + '</h2>' + nnWhen(nowE) +
        '<p class="nn-left" role="progressbar" aria-label="כמה עבר מהמפגש" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(pct) + '">' + (left < 60 ? leftText(left) : (left < 120 ? 'נשארה ' : 'נשארו ') + longText(left)) + '</p>' + links(nowE) + '</div></article>';
    } else if (allNow) {
      out += '<article class="nn now"><div><p class="nn-k">היום</p><h2>' + esc(allNow.title) + '</h2>' + (allNow.desc ? '<p class="nn-t">' + esc(allNow.desc) + '</p>' : '') + '</div></article>';
    }
    if (nx) {
      var dm = Math.max(0, Math.round((nx.s - now) / 60000)), same = dayOf(nx.s) === dayOf(now), inn;
      inn = same ? (dm < 1 ? 'עכשיו' : 'בעוד ' + (dm < 90 ? minText(dm) : longText(dm))) : dayOf(nx.s) === kAdd(dayOf(now), 1) ? 'מחר ב-' + hm(nx.s) : 'ביום ' + DAYN[kWd(dayOf(nx.s))] + ' ב-' + hm(nx.s);
      out += '<article class="nn">' + nnWin(nx, 0, hm(nx.s)) + '<div><p class="nn-k">' + (nowE ? 'אחר כך' : 'הבא בתור') + ', <span class="num">' + esc(inn) + '</span>' + (nx.staff ? STAFF_TAG : '') + '</p>' +
        '<h3>' + esc(nx.title) + '</h3>' + nnWhen(nx) + links(nx) + '</div></article>';
    }
    if (!out) out = '<article class="nn"><div><p class="nn-k">הבא בתור</p><h3>אין מפגשים קרובים בלוח</h3><p class="nn-t">כשיתווספו מפגשים ליומן הקורס, הם יופיעו כאן.</p></div></article>';
    return '<section class="sc-nn" aria-label="עכשיו והבא">' + out + '</section>';
  }
  function whenText(s, e) { return kLong(dayOf(s)).replace('יום ', '') + ', ' + hm(s) + '–' + hm(e); }
  function changes() {
    if (!SC.diff) return '';
    var n = SC.diff.length, few = n > 6 ? 5 : n, rows = SC.diff.map(function (c) {
        var t, d;
        if (c.type === 'cancelled') { t = c.from.t; d = '<s>' + esc(whenText(c.from.s, c.from.e)) + '</s>'; }
        else if (c.type === 'moved') { t = c.ev.title; d = dayOf(c.from.s) === dayOf(c.ev.s) ? esc(whenText(c.ev.s, c.ev.e)).replace(/, (?=\d\d:)/, ', <s>' + hm(c.from.s) + '–' + hm(c.from.e) + '</s> ') : '<s>' + esc(whenText(c.from.s, c.from.e)) + '</s> ' + esc(whenText(c.ev.s, c.ev.e)); }
        else if (c.type === 'edited') { t = c.ev.title; d = esc(whenText(c.ev.s, c.ev.e)) + (c.from.t !== c.ev.title ? esc('. היה: ' + c.from.t) : '') + ((c.from.l || '') !== c.ev.loc ? esc('. מקום: ' + (c.ev.loc || 'לא צוין')) : ''); }
        else { t = c.ev.title; d = esc(c.ev.allDay ? kLong(c.ev.dS) : whenText(c.ev.s, c.ev.e)); }
        var inner = '<span class="chip ' + CHW[c.type][1] + '">' + CHW[c.type][0] + '</span><span class="grow"><b>' + esc(t) + (c.ev && c.ev.staff ? STAFF_TAG : '') + '</b><small>' + d + '</small></span>';
        return '<li>' + (c.ev ? '<button type="button" class="ch-i" data-sc="ev" data-v="' + esc(c.ev.key) + '">' + inner + ic('chev') + '</button>' : '<div class="ch-i">' + inner + '</div>') + '</li>';
      });
    return '<section class="card sc-ch" aria-label="שינויים בלוח"><div class="card-h"><h2>' + (n === 1 ? 'שינוי אחד בלוח' : n + ' שינויים בלוח') + ' מאז הביקור הקודם</h2>' +
      '<button type="button" class="btn ghost sm" data-sc="ack">ראיתי</button></div><ul>' + rows.slice(0, few).join('') + '</ul>' +      /* a course that moved by a day changes every session: the first ones, and the rest one press away */
      (n > few ? '<details class="fold"' + (SC.all ? ' open' : '') + '><summary><b>עוד ' + (n - few) + ' שינויים</b><span class="num"></span>' + ic('chev') + '</summary><ul>' + rows.slice(few).join('') + '</ul></details>' : '') + '</section>';
  }
  function more(e) {
    var ch = changeOf(e.key), note = '', when;
    if (e.allDay) { var lastD = kAdd(e.dE, -1); when = lastD === e.dS ? kLong(e.dS) + ', כל היום' : kLong(e.dS) + ' עד ' + kLong(lastD); }
    else when = kLong(dayOf(e.s)) + ', ' + hm(e.s) + '–' + hm(e.e);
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
    var k = kindName(e), sub = (e.title === k ? '' : k) + (e.ch ? (e.title === k ? '' : ', ') + 'פרק ' + e.ch.num : '');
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
    var ppm = wide ? 1.45 : 1.25, H = Math.round((hi - lo) * ppm), hr = 60 * ppm;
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
          (h >= 22 && !timed.some(function (y) { return y.k === k && y.e.kind !== 'breaks' && y.e.s < x.e.e && y.e.e > x.e.s; }) ? '<span>' + esc(breakWord(x.e.title) + (h >= 40 || wide ? ', ' + longText(d) : '')) + '</span>' : '') + '</div>';      /* a session that begins in the middle of a break lies over its word: then the band says it alone */
      });
      var ghosts = (SC.diff || []).filter(function (c) { return c.type === 'cancelled' && !c.from.a && dayOf(c.from.s) === k; })
        .map(function (c) { return { ghost: true, key: c.key, s: c.from.s, e: c.from.e, title: c.from.t }; });
      var items = lanes(timed.filter(function (x) { return x.k === k && x.e.kind !== 'breaks'; }).map(function (x) { return x.e; }).concat(ghosts));
      items.forEach(function (e) {
        var top = Math.max(0, (e.s - a) / 60000 - lo) * ppm, h = Math.max(17, (Math.min(e.e, a + DAY) - Math.max(e.s, a)) / 60000 * ppm - 2);
        var w = 100 / e.lanes, nar = e.lanes > 1 && !wide, size = (h < (wide ? 63 : 40) ? ' xs' : h < 84 ? ' sm' : '') + (nar ? ' nar' : '');      /* side by side in one day of the week: the name takes the whole width, its hour is on the axis */
        var pos = 'top:' + Math.round(top) + 'px;height:' + Math.round(h) + 'px;inset-inline-start:calc(' + (e.lane * w).toFixed(3) + '% + 2px);width:calc(' + w.toFixed(3) + '% - 4px);--eh:' + Math.round(h) + 'px;--ln:' + Math.max(1, Math.floor(h < 84 ? (h - 2) / 21 : (h - 36) / 24)) +      /* --eh, --ln: on paper nobody can press it to read the rest, so its name takes all the lines it has room for (print.css) */
          ';--nl:' + Math.max(1, Math.floor(wide ? (h - 17) / 22 : (h - 11) / (nar ? 17.5 : 19.5)));      /* on the screen as well: the name comes first, and an hour that has no room under it goes (it is on the axis) */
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
      if (k === today && nm >= 0) html = '<i class="sc-nowl" style="top:' + Math.round((nm - lo) * ppm) + 'px" aria-label="' + esc('עכשיו, ' + hm(now)) + '" role="img"></i>' + html;      /* first, so it lies under the sessions: the words of the one that is on stay clear */
      if (k === popK) {
        var et = openE.allDay ? 0 : Math.max(0, (openE.s - a) / 60000 - lo) * ppm;
        pop = evCard(openE, Math.max(0, Math.min(et, H - 250)), wide ? 'mid' : ci >= n - 2 && n > 2 ? 'before' : 'after');
      }
      return '<div class="sc-col' + (k === today ? ' today' : '') + (k < today ? ' gone' : '') + '">' + head + adh + '<div class="sc-tm">' + html + pop + '</div></div>';
    }).join('');
    return '<div class="sc-cal ' + (wide ? 'sc-dv' : 'sc-wk') + '" style="--n:' + n + ';--h:' + H + 'px;--hr:' + hr.toFixed(2) + 'px;--adn:' + adN + ';--pz:' + Math.min(1, 640 / (H + 76 + (adN ? adN * 34 + 10 : 0))).toFixed(3) + '">' + ax + cols + '</div>';      /* --pz: how much smaller it is on paper, so a whole week stands on one page (print.css) */
  }
  function bounds() {
    var t = dayOf(Date.now()), a = SC.ev.length ? dayOf(SC.ev[0].s) : t, z = SC.ev.length ? dayOf(SC.ev[SC.ev.length - 1].s) : t, c = course5();
    if (c) { a = a < c.start ? a : c.start; z = z > kAdd(c.start, c.weeks * 7 - 1) ? z : kAdd(c.start, c.weeks * 7 - 1); }
    return { a: kSun(a), z: kSun(z) };
  }
  /* The day that stands for today on the board. At a weekend the week that opens is the one that comes, and outside the days
     of the course there is no today at all: then it is the next day that has sessions, or, after the course, its last one. */
  function nearToday(a, z) {
    var t = dayOf(Date.now()), d = SC.ev.filter(shown).map(function (e) { return dayOf(e.s); });
    if (ofDay(t).length || (kWd(t) < 5 && (!d.length || (t >= a && t <= z)))) return t;
    return d.filter(function (k) { return k > t; })[0] || d[d.length - 1] || kAdd(kSun(t), 7);
  }
  function dayNow() { var b = bounds(); return nearToday(b.a, kAdd(b.z, 6)); }
  /* the day that is picked as a week opens: today, or the first day of it that has sessions */
  function dayIn(wk) {
    var n = dayNow(), i, k;
    if (kSun(n) === wk) return n;
    for (i = 0; i < 7; i++) { k = kAdd(wk, i); if (ofDay(k).length) return k; }
    return wk;
  }
  function anchor() {
    if (SC.wk) return;
    var n = SC.ev.length;
    SC.day = nearToday(n && dayOf(SC.ev[0].s), n && dayOf(SC.ev[n - 1].s)); SC.wk = kSun(SC.day);
  }
  function viewNow() { return NARROW.matches ? 'day' : (ls(SCK.view) === 'day' ? 'day' : 'week'); }
  function board(today) {
    var days = weekDays(), v = viewNow(), wn = weekNo(SC.wk), b = bounds(), staff = SC.ev.some(function (e) { return e.staff; });
    if (days.indexOf(SC.day) < 0) SC.day = dayIn(SC.wk);
    var kinds = {}, near = dayNow(), onWeek = kSun(near) === SC.wk && (v === 'week' || SC.day === near);
    SC.ev.forEach(function (e) { if (shown(e)) kinds[e.kind] = 1; });
    return '<section class="card sc-board" aria-label="הלוח של השבוע"><div class="sc-bh">' +
      '<h2>' + (wn ? 'שבוע ' + wn + ' ' : 'שבוע ') + '<small>' + esc(rangeText(SC.wk, kAdd(SC.wk, days.length - 1))) + '</small></h2><span class="sc-pr"></span>' +
      '<span class="sc-arr"><button type="button" class="iconbtn" data-sc="wk" data-v="-1" aria-label="השבוע הקודם"' + (SC.wk <= b.a ? ' disabled' : '') + '>' + ic('chev', 'flip') + '</button>' +
      '<button type="button" class="iconbtn" data-sc="wk" data-v="1" aria-label="השבוע הבא"' + (SC.wk >= b.z ? ' disabled' : '') + '>' + ic('chev') + '</button></span>' +
      '<button type="button" class="btn ghost sm sc-today" data-sc="today"' + (onWeek ? ' aria-disabled="true"' : '') + '>היום</button>' +
      '<div class="seg only-d" role="group" aria-label="תצוגת הלוח"><button type="button" data-sc="view" data-v="day" aria-pressed="' + (v === 'day') + '">יום</button><button type="button" data-sc="view" data-v="week" aria-pressed="' + (v === 'week') + '">שבוע</button></div></div>' +
      (v === 'day' ? '<div class="sc-days" role="group" aria-label="הימים בשבוע">' + days.map(function (k) {
        var n = ofDay(k).filter(function (e) { return e.kind !== 'breaks'; }).length;
        return '<button type="button" data-sc="day" data-v="' + k + '" aria-pressed="' + (k === SC.day) + '" class="' + (k === today ? 'today' : '') + '" aria-label="' + esc(kLong(k) + (k === today ? ', היום' : '') + ', ' + (n ? n + ' מפגשים' : 'אין מפגשים')) + '">' +
          '<small>' + DAYL[kWd(k)] + '</small><b class="num">' + kp(k).d + '</b><i class="' + (n ? 'has' : '') + '"></i></button>';
      }).join('') + '</div>' + cal([SC.day], today, true) : cal(days, today, false)) +
      '<div class="sc-legend">' + Object.keys(KIND).filter(function (k) { return kinds[k]; }).map(function (k) { return '<span class="t-' + KIND[k][1] + (k === 'breaks' ? ' brk' : k === 'internal' ? ' int' : '') + '"><span class="kd"></span>' + KIND[k][0] + '</span>'; }).join('') +
      (staff ? '<button type="button" class="sc-stf" data-sc="staff" aria-pressed="' + !hideStaff() + '" title="כיבוי מציג את הלוח כפי שחניכים רואים אותו">' + STAFF_TAG + 'מפגשי סגל</button>' : '') + '</div></section>';
  }
  window.addEventListener('beforeprint', function () {            /* a schedule changes, so the page that hangs on a wall says when it was printed */
    var e = document.querySelector('.sc-pr'), k = dayOf(Date.now()); if (e) e.textContent = 'נכון ליום ' + DAYN[kWd(k)] + ', ' + kp(k).d + '.' + kp(k).m + ', בשעה ' + hm(Date.now());
  });
  function scheduleFoot() {
    var b = SC.b, t = [];
    if (b.source === 'sample') t.push('זה לוח לדוגמה באותו קצב של תכנון הקורס, עם נושאי הספר בלבד.' + (b.connected ? '' : ' כשיומן הקורס יחובר, הלוח האמיתי יופיע כאן ויתעדכן מעצמו.'));
    else {
      t.push('כל עוד המסך פתוח, הלוח מתעדכן מיומן הקורס בכל דקה. כל שינוי מסומן עד שלוחצים "ראיתי".');
      if (b.staffLayer === 'on') t.push('מפגשים עם התווית "סגל" מגיעים מיומן הסגל. רק סגל הקורס רואה אותם.');
      else if (b.staffLayer === 'error') t.push('אין כרגע חיבור ליומן הסגל, ולכן מוצג כאן רק לוח החניכים.');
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
    else { t = (w === 'expired' ? 'פג תוקף הכניסה. ' : '') + 'הלוח פתוח לחניכי הקורס ולסגל, אחרי כניסה לחשבון.'; act = '<a class="btn pri" href="../account/index.html">לכניסה</a>'; }
    return '<div class="empty"><h2>לוח הזמנים של הקורס</h2><p>' + esc(t) + '</p><div class="acts">' + act +
      '<button type="button" class="' + (act ? 'lnk' : 'btn') + '" data-sc="sample">בינתיים, לוח לדוגמה</button></div></div>';
  }
  function scheduleBody() {
    var b = SC.b, today = dayOf(Date.now());
    if (!b) {
      if (SC.need) return schedGate();
      if (SETUP[SC.err]) return '<div class="empty"><h2>החיבור ליומן הקורס עוד בהגדרה</h2><p>לכן הלוח האמיתי לא מוצג כרגע. בינתיים אפשר לראות לוח לדוגמה באותו קצב של הקורס.</p><button type="button" class="btn pri" data-sc="sample">ללוח לדוגמה</button></div>';
      if (SC.off) return '<div class="empty"><h2>אין חיבור ליומן הקורס</h2><p>הלוח מתעדכן מיומן הקורס, ולכן צריך חיבור לאינטרנט. כשהחיבור יחזור, הלוח יופיע כאן מעצמו.</p><button type="button" class="btn ghost" data-sc="retry">לנסות שוב</button></div>';
      return '<div class="card sc-wait"><p class="mut">טוען את הלוח…</p></div>';
    }
    if (SC.on !== today) { if (SC.on) { SC.wk = SC.open = ''; } SC.on = today; }      /* a screen that stayed open since yesterday opens on today */
    anchor();
    return trackOf(today) + nowNext() + changes() + board(today) + scheduleFoot();
  }
  function schedStatus() {
    var b = SC.b, cls = '', t;
    if (!b) t = SC.need ? 'הלוח סגור לחשבון הזה' : SETUP[SC.err] ? 'הלוח האמיתי עוד בהגדרה' : SC.off ? 'אין חיבור ליומן' : 'טוען את הלוח…';
    else if (SC.off) { cls = 'off'; t = 'אין חיבור כרגע. מוצג עותק שמור מ-' + hm(SC.at); }
    else if (b.source === 'sample') { cls = 'sample'; t = 'לוח לדוגמה, לא היומן של הקורס' + (b.connected ? '' : '. יומן הקורס עוד לא חובר'); }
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
    function shut() {                             /* the card goes away, its session gets the focus back, and the page stays where it is */
      var k = SC.open, b; SC.open = ''; paintSchedule();
      b = APP.querySelector('.sc-board [data-sc="ev"]' + attrSel('data-v', k));
      if (b) b.focus({ preventScroll: true });
    }
    APP.innerHTML = bar(pr) + '<main class="wrap sched" id="main"><div class="hello"><h1>לוח הזמנים</h1><p class="sc-st" id="scSt"></p><p class="sr" id="scNews" aria-live="polite"></p></div>' +
      '<div class="sc" id="scBody"></div></main>' + tabbar(pr);
    APP.onclick = function (ev) {
      var t = ev.target.closest && ev.target.closest('[data-sc]');
      /* a press outside the card of a session puts the card away (as in a calendar) */
      if (!t && SC.open && !(ev.target.closest && ev.target.closest('.sc-pop'))) { SC.open = ''; paintSchedule(); return; }
      if (!t || t.disabled) return;
      var a = t.getAttribute('data-sc'), v = t.getAttribute('data-v'), e;
      if (a !== 'ev' && a !== 'close') SC.open = '';
      if (a === 'wk' || a === 'week') {
        SC.wk = a === 'wk' ? kAdd(SC.wk, 7 * +v) : v;
        SC.day = dayIn(SC.wk);
      } else if (a === 'today') { SC.day = dayNow(); SC.wk = kSun(SC.day); }
      else if (a === 'close') { shut(); return; }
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
      var card = a === 'ev' && APP.querySelector('.sc-pop'), low = card ? card.getBoundingClientRect().bottom + 16 - innerHeight : 0;
      if (low > 0) scrollBy({ top: low, behavior: still() ? 'auto' : smooth() });      /* the card of a session at the foot of the window comes into view */
    };
    APP.onkeydown = function (ev) {
      if (ev.key === 'Escape' && SC.open) shut();
    };
    backdrop('', 'full');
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
  var CI = { at: null, t: 0, err: '', msg: '', busy: '', ask: false, how: false, hist: false, fresh: false };   /* how, hist: the rows that are open (kept when the screen is drawn again); fresh: today was marked just now */
  var SAID = {
    outside: 'המיקום שהתקבל מחוץ לאזור הבסיס, ולכן הנוכחות לא סומנה. אם המכשיר בבסיס: יוצאים לשטח פתוח, מוודאים שה-GPS פועל ומנסים שוב, או מבקשים מסגל הקורס לסמן ידנית.',
    low_accuracy: 'המכשיר לא הצליח לקבוע מיקום מדויק מספיק. יוצאים לשטח פתוח, ממתינים כמה שניות ומנסים שוב.',
    too_many: 'היו יותר מדי ניסיונות היום. סגל הקורס יכול לסמן את הנוכחות ידנית.',
    timeout: 'המכשיר לא הצליח לקבוע מיקום בזמן. בודקים שהמיקום (GPS) פועל ומנסים שוב.',
    unavailable: 'המכשיר לא הצליח לקבוע מיקום. בודקים שהמיקום (GPS) פועל ומנסים שוב.',
    unsupported: 'הדפדפן הזה לא תומך בבדיקת מיקום. סגל הקורס יכול לסמן את הנוכחות ידנית.'
  };
  /* The two answers that only the person can change, and in every device in another place: no permission, and a permission for a rough
     location only (an iPhone and Chrome on Android offer that; it comes as a circle of kilometres). It is read at the gate of the base in
     the morning, so the steps are those of the device in the hand. */
  function ciSteps(why) {
    var ua = navigator.userAgent, apple = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), droid = /Android/.test(ua),
      by = /CriOS/.test(ua) ? 'Chrome' : 'Safari', rough = why === 'rough', back = 'חוזרים לכאן ולוחצים שוב על "אני כאן".',
      at = 'לוחצים על הסמל שליד הכתובת של האתר', s;
    if (rough && !apple && !droid) return 'המחשב נותן מיקום משוער בלבד, ולכן הנוכחות לא סומנה. נכנסים לאתר מהטלפון ומסמנים ממנו.';
    if (apple && !rough && navigator.standalone) s = ['פותחים את האתר ב-\u2060Safari, ולא מהסמל שבמסך הבית.', 'לוחצים שם על "אני כאן" ומאשרים את המיקום.'];
    else if (apple && rough) s = ['בהגדרות המכשיר: פרטיות ואבטחה, שירותי מיקום, ואז ' + by + '.', 'מדליקים "מיקום מדויק".', back];
    else if (apple && by === 'Chrome') s = ['בהגדרות המכשיר נכנסים ל-\u2060Chrome, ואז ל"מיקום", ומאשרים.', back];
    else if (apple) s = [at + ', ונכנסים להגדרות האתר.', 'ב"מיקום" בוחרים לאפשר.', back, 'עדיין לא עובד? בהגדרות המכשיר, תחת פרטיות ואבטחה, מפעילים את שירותי המיקום ומאשרים שם את Safari.'];
    else if (droid) s = [at + ', ונכנסים להרשאות.', rough ? 'ב"מיקום" בוחרים מיקום מדויק, ולא משוער.' : 'מאשרים את המיקום. אם יש בחירה, בוחרים מיקום מדויק.', back];
    else s = [at + ', ומאשרים את המיקום.', back];
    return { t: rough ? 'האתר קיבל מיקום משוער בלבד, ולכן הנוכחות לא סומנה.' : 'האתר לא קיבל הרשאה למיקום, ולכן הנוכחות לא סומנה.', s: s };
  }
  var ATTW = { present: 'נוכחות', late: 'איחור', absent: 'חיסור', excused: 'היעדרות מוצדקת' };
  function locate() {
    return new Promise(function (res, rej) {
      if (!navigator.geolocation) return rej({ geo: 'unsupported' });
      navigator.geolocation.getCurrentPosition(function (p) { res(p.coords); },
        function (e) { rej({ geo: e.code === 1 ? 'denied' : e.code === 3 ? 'timeout' : 'unavailable' }); },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
    });
  }
  /* self: nobody pressed, the screen is open and waits (for the hour of the opening, or for a mark by hand): it is drawn only when the answer is another one */
  function ciLoad(self) {
    var A = window.CampusAuth, was = JSON.stringify(CI.at), q = CI.q = (CI.q || 0) + 1, nw;
    CI.t = Date.now();
    if (!A || !A.rpc) { CI.err = 'אין חיבור לחשבון כרגע. כדאי לרענן את המסך.'; paintCheckin(); return Promise.resolve(); }
    return A.rpc('my_attendance').then(function (x) { if (q !== CI.q) return; CI.at = x || { enrolled: false }; CI.err = ''; TODAY.att = CI.at; TODAY.ta = TODAY.td = CI.t; todayKeep(); },
      function (e) { CI.err = (e && e.text) || 'הנוכחות לא נטענה. כדאי לנסות שוב בעוד רגע.'; }).then(function () {
      if (q !== CI.q || self && was !== 'null' && was === JSON.stringify(CI.at)) return;      /* asked again meanwhile, or nothing new */
      paintCheckin();
      if (self && (nw = document.getElementById('ciNews'))) nw.textContent = (document.querySelector('#ciBody h1') || nw).textContent;
    });
  }
  function ciDay() { var old = !!CI.at && pastDay(CI.t); if (old) { CI.at = null; CI.err = CI.msg = ''; } return old; }      /* the mark of yesterday is not shown as if it were of today */
  function ciWeek(at) {                          /* the five days of this week, a mark for each */
    var sun = kSun(at.today), by = {}, say = [], html = '', d, k, st;
    (at.days || []).forEach(function (x) { by[x.day] = x.status; });
    if (at.mark) by[at.today] = at.mark.status;
    for (d = 0; d < 5; d++) {
      k = kAdd(sun, d); st = ATTW[by[k]] ? by[k] : '';
      html += '<i class="' + (st ? 'm-' + st + (k === at.today && CI.fresh ? ' new' : '') : k === at.today ? 't' : k > at.today ? 'f' : '') + '">' + DAYL[d] + '</i>';
      if (st || k === at.today) say.push(DAYN[d] + ', ' + (st ? ATTW[st] : 'עוד לא סומן'));
    }
    return say.length ? '<div class="week wa" role="img" aria-label="' + esc('השבוע: ' + say.join('. ')) + '">' + html + '</div>' : '';
  }
  function ciLead(at, x) {
    var day = esc('נוכחות' + (at && at.today ? ', ' + kLong(at.today) : '')) + (at && at.cohort ? ', <span>' + esc(at.cohort) + '</span>' : '');
    return '<div class="lead ci-now"><p class="nm" id="ciDay">' + day + '</p><h1>' + esc(x.h) + '</h1>' + (x.p ? '<p>' + esc(x.p) + '</p>' : '') +
      (x.msg ? '<div class="ci-msg" role="alert"><p>' + esc(x.msg.t || x.msg) + '</p>' + (x.msg.s ? '<ol>' + x.msg.s.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol><small>לא הסתדר? סגל הקורס יכול לסמן ידנית.</small>' : '') + '</div>' : '') + (x.msg && x.msg.s ? '' : x.wk || '') + (x.b ? '<div class="acts">' + x.b + '</div>' : '') + '</div>';
  }
  function ciBtn(act, text, wait) { return '<button type="button" class="btn" data-ci="' + act + '"' + (CI.busy ? ' disabled' : '') + '>' + (CI.busy === act ? wait : text) + '</button>'; }
  function ciToday(at) {
    var w = at.window || {}, m = at.mark, x = { b: '<a class="btn" href="#/sys/schedule">ללוח הזמנים</a>', wk: at.state === 'off' ? '' : ciWeek(at) };
    function say(h, p) { x.h = h; x.p = p; return x; }
    if (m) {
      var by = m.source === 'self' ? 'סומן ב-' + hm(Date.parse(m.at)) + ', באזור הבסיס.' : 'סומן על ידי סגל הקורס ב-' + hm(Date.parse(m.at)) + '.';
      if (m.status === 'absent') return say('נרשם חיסור', by + ' אם זו טעות, פונים לסגל הקורס.');
      return say(m.status === 'late' ? 'הנוכחות של היום סומנה, באיחור' : m.status === 'excused' ? 'היעדרות מוצדקת' : 'הנוכחות של היום סומנה', by);
    }
    if (at.state === 'off') return say('אין סימון נוכחות', 'סגל הקורס עוד לא הפעיל סימון נוכחות במחזור הזה.');
    if (at.state === 'not_course_day') return say('אין קורס היום', 'היום אין סימון נוכחות.');
    if (at.state === 'before') return say('הסימון נפתח ב-' + w.from, 'מסמנים "אני כאן" כשמגיעים לבסיס. הסימון נסגר ב-' + (w.late_until || w.until) + '.');
    if (at.state === 'closed') return say('חלון הסימון נסגר', 'הסימון העצמי היה פתוח עד ' + (w.late_until || w.until) + '. מי שבבסיס ולא סימן מבקש מסגל הקורס לסמן ידנית.');
    if (!at.area_set) return say('הסימון עוד לא מוכן', 'סגל הקורס עוד לא הגדיר את אזור הבסיס. בינתיים הסגל מסמן את הנוכחות ידנית.');
    if (CI.msg) x.msg = CI.msg;
    if (!at.consent) {
      x.b = ciBtn('consent', 'מסכימים לבדיקת מיקום', 'שומר…');
      return say('רגע לפני הסימון הראשון', 'כדי לסמן נוכחות לבד, המערכת בודקת פעם אחת, ברגע הלחיצה, אם המכשיר באזור הבסיס. נשמרת רק התשובה, כן או לא. בלי ההסכמה, סגל הקורס מסמן ידנית.');
    }
    var first = (at.days || []).length || at.tries_today || CI.msg ? '' : ' בלחיצה הראשונה הדפדפן שואל אם לתת לאתר את המיקום, וצריך לאשר.';
    x.b = ciBtn('here', 'אני כאן', 'בודק מיקום…') + (at.tries_today ? '<span class="ci-tries num">ניסיונות היום: ' + at.tries_today + ' מתוך 12</span>' : '');
    return at.state === 'late' ? say('מסמנים נוכחות, באיחור', 'שעת ההתייצבות (' + w.until + ') עברה, ולכן הסימון יירשם כאיחור. אפשר לסמן עד ' + w.late_until + '.' + first)
      : say('מסמנים נוכחות', 'אפשר לסמן עד ' + w.until + (w.late_until ? ', ועם איחור עד ' + w.late_until : '') + '.' + first);
  }
  function ciHist(at) {
    var days = at.days || [], n = { late: 0, absent: 0 }, val;
    days.forEach(function (d) { if (d.status in n) n[d.status]++; });
    val = !days.length ? 'עוד אין ימים' : daysWord(days.length) + (n.late ? ', ' + (n.late === 1 ? 'איחור אחד' : n.late + ' איחורים') : '') + (n.absent ? ', ' + (n.absent === 1 ? 'חיסור אחד' : n.absent + ' חיסורים') : '');
    return fold('הנוכחות שלי', val, days.length ? '<p>30 הימים האחרונים</p><ul class="hd">' + days.map(function (d) {
      return '<li><i class="m-' + esc(d.status) + '" aria-hidden="true"></i><span><b class="num">' + DAYL[kWd(d.day)] + ' ' + kShort(d.day) + '</b><small>' + esc(ATTW[d.status] || d.status) + '</small></span></li>';
    }).join('') + '</ul>' : '<p>כל יום שמסומן יופיע כאן.</p>', 'ci-hist', CI.hist);
  }
  function ciHow(at) {
    var off = '';
    if (at.consent) {
      off = CI.ask ? '<div class="ci-ask" role="group" aria-label="לבטל את ההסכמה?"><p>בלי ההסכמה אי אפשר לסמן נוכחות לבד, וסגל הקורס מסמן ידנית. אפשר להסכים שוב בכל רגע.</p>' +
          '<div class="row"><button type="button" class="btn sm" data-ci="revoke-no">להשאיר</button><button type="button" class="btn ghost sm" data-ci="revoke-yes"' + (CI.busy ? ' disabled' : '') + '>לבטל את ההסכמה</button></div></div>'
        : '<button type="button" class="link" data-ci="revoke">לבטל את ההסכמה לבדיקת מיקום</button>';
    }
    return fold('מה בדיוק נבדק ונשמר', '', '<ul>' +
      '<li>המיקום נבדק פעם אחת, ברגע הלחיצה על "אני כאן". אין מעקב רציף, גם לא כשהמסך פתוח.</li>' +
      '<li>נשמר רק אם הסימון היה באזור הבסיס, ומתי. המיקום עצמו לא נשמר ולא מוצג לאף אחד.</li>' +
      '<li>ניסיון לסמן מחוץ לאזור הבסיס נרשם כניסיון, עם השעה ובלי המיקום, והסגל רואה שהיה כזה.</li>' +
      '<li>המפקדים והסגל הבכיר יכולים לסמן ולתקן נוכחות ידנית.</li></ul>' + off, 'ci-how', CI.ask || CI.how);
  }
  function paintCheckin() { inPlace(document.getElementById('ciBody'), function () { drawCheckin(); windowFoot(); }); }
  function drawCheckin() {
    var box = document.getElementById('ciBody'), at = CI.at, h = hint() || {};
    if (!box) return;
    if (CI.err && !at) { box.innerHTML = ciLead(null, { h: 'הנוכחות לא נטענה', p: CI.err, b: '<button type="button" class="btn" data-ci="retry">לנסות שוב</button>' }); return; }
    if (!at) { box.innerHTML = '<div class="lead ci-now"><p class="app-load">בודקים את הנוכחות של היום…</p></div>'; return; }
    if (!at.enrolled) {
      box.innerHTML = ciLead(at, h.s || h.a
        ? { h: 'הנוכחות כאן היא של חניכי הקורס', p: 'את הנוכחות של החניכים רואים ומסמנים במערכת המפקדים.', b: '<a class="btn" href="' + SYS_LINKS.staff + '/attendance">לנוכחות במערכת המפקדים</a>' }
        : { h: 'הנוכחות פתוחה לחניכי הקורס', p: 'החשבון הזה עוד לא שייך לקורס הפרונטלי. שולחים בקשת הצטרפות מהחשבון, וסגל הקורס מאשר אותה.', b: '<a class="btn" href="../account/index.html#join">לבקשת הצטרפות</a>' });
      return;
    }
    box.innerHTML = ciLead(at, ciToday(at)) + '<div class="folds">' + ciHist(at) + ciHow(at) + '</div>';
  }
  function checkIn() {
    var A = window.CampusAuth;
    var far = false;
    CI.msg = ''; CI.busy = 'here'; paintCheckin();
    locate().then(function (c) { far = c.accuracy >= 1000; return A.rpc('check_in', { p_lat: c.latitude, p_lng: c.longitude, p_accuracy: c.accuracy }); }).then(function (r) {
      if (!r || r.result !== 'marked') CI.msg = r && r.result === 'low_accuracy' && far ? ciSteps('rough') : SAID[r && r.result] || 'הנוכחות לא סומנה. כדאי לנסות שוב.';
      else { CI.fresh = true; if (window.CampusFx) { CampusFx.play('right'); CampusFx.buzz(12); } }
      return ciLoad();
    }, function (e) { CI.msg = e && e.geo ? SAID[e.geo] || ciSteps(e.geo) : (e && e.text) || 'משהו לא עבד. כדאי לנסות שוב בעוד רגע.'; }).then(function () {
      CI.busy = ''; paintCheckin(); CI.fresh = false;
      var f = document.querySelector('#ciBody .ci-msg') || document.querySelector('#ciBody .ci-now h1');
      if (f) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
    });
  }
  function setConsent(on) {
    var A = window.CampusAuth;
    CI.busy = on ? 'consent' : 'revoke'; paintCheckin();
    A.rpc('set_location_consent', { p_enrollment: CI.at.enrollment_id, p_on: on }).then(function () { CI.at.consent = on; CI.ask = false; if (!on) CI.msg = ''; },
      function (e) { CI.msg = (e && e.text) || 'השינוי לא נשמר. כדאי לנסות שוב.'; }).then(function () {
      CI.busy = ''; paintCheckin();
      var f = document.querySelector(on ? '#ciBody [data-ci="here"]' : '#ciBody [data-ci="revoke"]') || document.querySelector('#ciBody .ci-now h1');
      if (f) { if (!/^(BUTTON|A)$/.test(f.tagName)) f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
    });
  }
  function checkinScreen() {
    var s = state(), pr = practice(s);
    APP.innerHTML = bar(pr) + '<main class="plc ci" id="main"><div id="ciBody"></div><p class="sr" id="ciNews" aria-live="polite"></p></main>' + tabbar(pr);
    photo(C.cat.wall);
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
    CI.msg = ''; CI.ask = CI.how = CI.hist = false; ciDay();
    paintCheckin();
    if (!CI.at || Date.now() - CI.t > 20000) ciLoad();
  }
  document.addEventListener('toggle', function (e) { var c = e.target.classList; if (c && c.contains('ci-how')) CI.how = e.target.open; else if (c && c.contains('ci-hist')) CI.hist = e.target.open; else if (c && e.target.closest('.sc-ch')) SC.all = e.target.open; }, true);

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
  var RDAYS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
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
  function srsSave(s) { put(SK + 'srs', s); nextPut(); }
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
    var out = { n: 0, best: 0, l: [], freezes: 1, today: !!s.days[t], t: t, frozen: {} };      /* l: 1 for every day of practice until yesterday, 0 for one that was missed. A day that a freeze kept is not in it */
    if (!keys.length) return out;
    var run = 0, earned = 0;
    for (var d = keys[0]; d < t; d++) {
      if (s.days[d]) { run++; earned++; out.l.push(1); if (earned % 7 === 0) out.freezes = Math.min(2, out.freezes + 1); }
      else if (!rest(d)) { if (out.freezes > 0) { out.freezes--; out.frozen[d] = 1; } else { out.l.push(0); run = 0; } }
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
  function rvMin(n) { return Math.max(3, Math.round(n * 0.45)); }

  /* ---- the screen: the session of today in a few words, and under it rows that open: the memory of every chapter, the streak
     and its freezes, what waits in the next days, the last sessions, a reminder, and the method ---- */
  function rvBoard(s, infos, t) {                /* the memory of the chapters that are in the practice, and extra practice of one */
    var later = RV.I.chapters.filter(function (c, ci) { return !infos[ci].open; });
    return '<p>כמה מהרעיונות של הפרק אפשר לשלוף היום מהזיכרון. המספר יורד עם הזמן, ועולה אחרי כל חזרה.</p><ul class="rows">' + RV.I.chapters.map(function (c, ci) {
      var i = infos[ci], ch = chapter('ap' + c.id.slice(-2)), pc = Math.round(100 * i.strength);
      if (!i.open) return '';
      return '<li><span class="grow"><b>' + esc('פרק ' + c.n + ', ' + (ch ? ch.short : c.title)) + '</b><small>' + esc(i.due ? (i.due === 1 ? 'רעיון אחד מחכה' : i.due + ' רעיונות מחכים') + ' היום' : 'החזרה הבאה ' + inDays(i.next - t)) + '</small></span>' +
        '<span class="pc num" role="img" aria-label="' + esc('נשאר בזיכרון ' + pc + ' אחוז') + '"><i style="width:' + pc + '%"></i>' + pc + '%</span><a class="link" href="' + SYS.practice + '/ch/' + c.id + '" aria-label="' + esc('תרגול נוסף של פרק ' + c.n) + '">לתרגל</a></li>';
    }).join('') + '</ul><p>' + (later.length ? esc(later.length === 1 ? 'פרק ' + later[0].n + ' נכנס לכאן אחרי הנושא הראשון שלו. ' : 'עוד ' + later.length + ' פרקים נכנסים לכאן אחרי הנושא הראשון של כל אחד. ') : '') + 'תרגול של פרק אחד לא משנה את מועדי החזרות ולא נספר ברצף.</p>';
  }
  function rvWeeks(s, st, t) {
    var keys = Object.keys(s.days).map(Number), first = keys.length ? Math.min.apply(null, keys) : null, w0 = t - rvWd(t);
    var kept = false;
    function strip(start, label) {
      var out = '', say = [];
      for (var i = 0; i < 7; i++) {
        var d = start + i, k = s.days[d] ? 'd' : d > t ? 'f' : d === t ? 't' : first == null || d < first ? 'f' : st.frozen[d] ? 'z' : rest(d) ? 'f' : '';
        out += '<i class="' + k + '">' + RDAYS[i].charAt(0) + '</i>';
        if (k === 'z') kept = true;
        if (k === 'd' || k === 'z') say.push('יום ' + RDAYS[i] + (k === 'z' ? ' בהקפאה' : ''));
      }
      return '<div class="wk2"><span>' + label + '</span><div class="week" role="img" aria-label="' + esc(label + ': ' + (say.join(', ') || 'בלי תרגול')) + '">' + out + '</div></div>';
    }
    return strip(w0 - 7, 'שבוע שעבר') + strip(w0, 'השבוע') + '<p>' + (kept ? 'עיגול מקווקו הוא יום שההקפאה שמרה. ' : '') + 'יום חול בלי תרגול מנצל הקפאה אחת, והרצף נשמר. מקבלים הקפאה על כל 7 ימי תרגול, עד שתיים. שישי ושבת לא שוברים את הרצף.' + (st.best > st.n ? ' השיא שלך: ' + daysWord(st.best) + '.' : '') + '</p>';
  }
  function rvDue(s, d, t) { return Object.keys(s.atoms).filter(function (a) { return d <= t ? s.atoms[a].due <= t : s.atoms[a].due === d; }).length; }   /* the ideas whose day is d; those that are late belong to today */
  function rvForecast(s, t) {
    var days = [], mx = 1, i, n;
    for (i = 0; i < 10; i++) { n = rvDue(s, t + i, t); days.push([t + i, n]); mx = Math.max(mx, n); }
    return '<div class="rv-bars" role="img" aria-label="' + esc('מספר הרעיונות לחזרה בכל אחד מעשרת הימים הקרובים: ' + days.map(function (x) { return x[1]; }).join(', ')) + '">' +
      days.map(function (x, k) { return '<div' + (k === 0 ? ' class="now"' : '') + '><b class="num">' + (x[1] || '') + '</b><i style="height:' + Math.round(2 + 64 * x[1] / mx) + 'px"></i><span>' + (k === 0 ? 'היום' : RDAYS[rvWd(x[0])]) + '</span></div>'; }).join('') +
      '</div><p>כמה רעיונות מגיעים לחזרה בכל יום. ביום שיש בו פחות מ-' + RV_TARGET + ' מוסיפים גם רעיונות שעומדים להישכח, וביום עמוס חלק עובר למחר.</p>';
  }
  function rvRecent(s, t) {
    return '<ul class="rows">' + s.log.slice(0, 6).map(function (x) {
      return '<li><span class="grow"><b>' + esc(agoDays(t - x.d)) + '</b><small>' + (x.x ? 'תרגול נוסף של פרק אחד' : 'המפגש היומי') + '</small></span><span class="num">' + x.ok + ' מתוך ' + x.n + '</span></li>';
    }).join('') + '</ul><p>כמה נשלפו נכון בפעם הראשונה.</p>';
  }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()); }
  function rvWhen(v) {
    var m = /^(\d{1,2}):(\d{2})/.exec(v || '20:00') || [0, 20, 0], h = +m[1], mi = +m[2], now = new Date(), d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, mi);
    while (d <= now || d.getDay() > 4) d.setDate(d.getDate() + 1);      /* the first one is on a day of the reminder too: a calendar shows the date it starts on whatever the rule says */
    var e = new Date(d.getTime() + 10 * 60000);
    return { s: ymd(d) + 'T' + two(h) + two(mi) + '00', e: ymd(e) + 'T' + two(e.getHours()) + two(e.getMinutes()) + '00' };
  }
  /* the reminder is a line in the learner's own calendar, for the practice of the campus or for the one of the in-person system */
  function rvLink() { return location.href.split('#')[0] + (SP.sys ? '#/sys/practice/go' : '#/practice'); }
  function rvName() { return 'תרגול יומי ב' + (SP.sys ? 'אפולו' : 'קמפוס חלל'); }
  function rvAsk() { return 'כמה דקות של שליפה מהזיכרון, כדי שהחומר יישאר. לפתוח את התרגול של היום:\n' + rvLink(); }
  function rvHour() { return SP.sys && ls(SK + 'remindAt') || setting('r'); }
  function rvGcal(v) {
    var w = rvWhen(v), tz = 'Asia/Jerusalem';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) {}
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(rvName()) + '&details=' + encodeURIComponent(rvAsk()) +
      '&dates=' + w.s + '/' + w.e + '&ctz=' + encodeURIComponent(tz) + '&recur=' + encodeURIComponent('RRULE:FREQ=DAILY;BYDAY=SU,MO,TU,WE,TH');
  }
  function rvIcs(v) {
    var w = rvWhen(v), stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''), title = rvName(), body = rvAsk();
    function e(x) { return x.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;'); }
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Campus//Daily practice//HE', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:practice-' + (SP.sys ? 'apollo-' : '') + stamp + '@campus', 'DTSTAMP:' + stamp,
      'DTSTART:' + w.s, 'DTEND:' + w.e, 'RRULE:FREQ=DAILY;BYDAY=SU,MO,TU,WE,TH', 'SUMMARY:' + e(title), 'DESCRIPTION:' + e(body), 'URL:' + rvLink(),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + e(title), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })); a.download = 'daily-practice.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function rvRemind() {
    var at = rvHour();
    return '<p>הרגל נבנה מאותה שעה בכל יום.</p>' +
      '<div class="rv-rem"><label><span>שעה</span><input type="time" id="rvAt" value="' + esc(at) + '" dir="ltr"></label></div><div id="rvNt" hidden></div>' +
      setRow('אירוע ביומן', 'בימים א׳ עד ה׳, עם קישור ישר לתרגול', '<div class="rv-rem"><a class="btn ghost sm" id="rvG" target="_blank" rel="noopener" href="' + esc(rvGcal(at)) + '">ליומן גוגל</a><button type="button" class="btn ghost sm" data-rv="ics">ליומן אחר</button></div>');
  }
  function rvLive() {                              /* the hour is kept as it is chosen, and the link and the row that opened it follow */
    var inp = document.getElementById('rvAt'), g = document.getElementById('rvG'), nt = document.getElementById('rvNt');
    inp.addEventListener('input', function () { g.href = rvGcal(inp.value); });
    inp.addEventListener('change', function () { if (!inp.value) return; if (SP.sys || ls(SK + 'remindAt')) put(SK + 'remindAt', inp.value); settingPut('r', inp.value); inp.closest('.fold').querySelector('summary .num').textContent = inp.value; });
    if (!PEEK) ntLoad().then(function (N) { N.row(nt); }).catch(function () { /* the calendar is there */ });
  }
  function rvPress(e) { if (e.target.closest && e.target.closest('[data-rv="ics"]')) rvIcs(document.getElementById('rvAt').value); }
  function rvHow() {
    return '<ul>' + [
      'כל רעיון חוזר אחרי 3, 7, 14 ו-30 ימים מהיום שבו הושלם הנושא, ואחר כך ביום 90 וביום 180. בכל פעם השאלה מעמיקה.',
      'אחרי תשובה נכונה מסמנים אם ידעת, התלבטת או ניחשת. ניחוש לא מקדם, והתלבטות מקרבת את החזרה הבאה.',
      'רעיון שלא נשלף חוזר מחר. שני פספוסים ברצף מחזירים אותו צעד אחד אחורה.',
      'יום נספר ברצף אחרי מפגש שלם של כ-' + RV_TARGET + ' שאלות. מפגש שנקטע נשמר, ואפשר להמשיך אותו באותו יום.',
      SEEN_NOTE
    ].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><a class="link" href="#/sys/practice/why">' + WHY + '</a>';
  }
  function practiceSys() {
    var at = location.hash, s0 = state(), pr = practice(s0), on = onward(s0), go = '#/sys/practice/go', why = ['#/sys/practice/why', WHY];
    if (!APP.querySelector('.plc .folds')) place(pr, null, '', runNow(s0, pr));          /* what stands here already stays until it is written again (byClock()) */
    rvReady().then(function (s) {
      if (location.hash !== at) return;
      var t = sysDay(), st = rvStreak(s), sess = rvBuild(s), r = sess && sess.resume, n = sess ? sess.entries.length : 0, k = Object.keys(s.atoms).length, run = runNow(s0, k ? practice(s0) : { k: 'new' }), infos = RV.I.chapters.map(function (c, ci) { return rvInfo(ci, s); });
      var open = 0, w = 0, tm = rvDue(s, t + 1, t), left, x;
      infos.forEach(function (i) { if (i.open) { open += i.open; w += i.strength * i.open; } });
      put(SK + 'streak', { n: st.n, best: st.best, day: st.today ? t : t - 1 });     /* the home pages read this */
      if (r) { left = n + r.again.length; x = runAsk(run, left === 1 ? 'נשארה שאלה אחת' : 'נשארו ' + left + ' שאלות'); x.p += r.idx ? ' התשובות שלך נשמרו.' : ''; x.u = go; x.b = 'להמשיך'; x.more = why; }
      else if (!k) x = { h: 'התרגול מתחיל אחרי הנושא הראשון', p: 'הרעיונות של כל נושא שהושלם נכנסים לכאן, וחוזרים אחרי 3, 7, 14 ו-30 ימים. ' + LEAD, u: on[0], b: on[1], more: why };
      else if (st.today) { x = runDone(run); x.next = runNext(run, tm); x.u = on[0]; x.b = on[1]; x.more = run.fly ? [SYS.practice + '/launchers', 'לכל המשגרים'] : [go, 'עוד סבב']; }
      else { x = runAsk(run, askText(n) + ', בערך ' + minText(rvMin(n))); x.u = go; x.b = x.b || 'להתחיל'; x.more = why; }
      inPlace(APP, function () { place(pr, x, (k ? fold('הזיכרון לפי פרק', open ? Math.round(100 * w / open) + '%' : '', rvBoard(s, infos, t)) + fold('הרצף וההקפאות', st.freezes ? st.freezes === 1 ? 'הקפאה אחת' : 'שתי הקפאות' : 'אין הקפאות', rvWeeks(s, st, t)) +
        fold('עשרת הימים הקרובים', tm ? 'מחר ' + tm : '', rvForecast(s, t)) + (s.log.length ? fold('התרגולים האחרונים', s.log[0].ok + ' מתוך ' + s.log[0].n, rvRecent(s, t)) : '') : '') + fold('תזכורת יומית', rvHour(), rvRemind()) + fold('איך התרגול עובד', '', rvHow()), run); });
      rvLive(); APP.onclick = rvPress;
    }).catch(function (e) { if (e && e.stack) console.error(e.stack); if (location.hash === at) { place(pr, { h: 'התרגול לא נטען', p: 'אולי החיבור נפל לרגע. כדאי לנסות שוב.', u: at, b: 'לנסות שוב' }, '', runNow(s0, pr)); reopen(document.getElementById('main')); } });
  }

  /* ---- a session: one question per screen, in the frame of every run of questions (focus()); the rules of the old page ---- */
  function rvQ(it) {                               /* an item of the chapter pages, in the shape of Question() */
    if (it.k === 'm') return { type: 'mcq', q: it.q, options: it.o.map(function (o) { return o[0]; }), ok: it.o.map(function (o) { return o[1]; }).indexOf(1), why: it.o.map(function (o) { return o[2]; }), explain: it.x || '' };
    if (it.k === 'n') return { type: 'num', q: it.q, answer: it.n, unit: it.u || '', abs: it.tol != null ? it.tol : Math.abs(it.n) * 0.05, explain: it.x || '' };
    return null;
  }
  function practiceRun(cid) {                      /* cid: extra practice of one chapter (apollo-NN); else today's session */
    var o = { close: PREV === SYS.home && !cid ? SYS.home : SYS.practice, title: 'תרגול יומי', run: Object.assign(runNow(state(), practice(state())), { extra: !!cid }), at: true }, ci = null, at = location.hash;
    if (cid) o.title = 'תרגול נוסף, פרק ' + (+cid.slice(-2)); else ntWarm();
    waiting(o);
    rvIndex().then(function () {
      RV.I.chapters.forEach(function (c, i) { if (c.id === cid) ci = i; });
      return rvReady(ci);
    }).then(function (s) {
      if (location.hash !== at) return;
      if (cid && ci == null) { instead(o.close); return; }
      var sess = ci != null ? rvExtra(s, ci) : rvBuild(s);
      if (!sess || !sess.entries.length && !(sess.resume && sess.resume.again.length)) { instead(o.close); return; }
      rvRun(sess, o);
    }).catch(function (e) { if (e && e.stack) console.error(e.stack); if (location.hash === at) failed(o, 'השאלות לא נטענו'); });
  }
  function rvRun(sess, o) {
    var extra = sess.extra != null, rs = sess.resume || {}, s = srs(), queue = sess.entries.slice(), total = rs.total || queue.length, run = o.run;
    var again = (rs.again || []).slice(), res = rs.res || { knew: 0, hes: 0, guess: 0, miss: 0 }, up = rs.up || 0, idx = rs.idx || 0, step0 = 0, hinted = false, cur = null, t0 = Date.now(), ask, foot, leave;
    focus(o, '<div class="ask" id="ask"></div><div class="pfoot" id="pfoot"></div>'); BG.classList.add('list');
    ask = document.getElementById('ask'); foot = document.getElementById('pfoot'); leave = LEAVE;
    LEAVE = function () { leave(); document.removeEventListener('keydown', onKey); };
    function persist() {                           /* what is left, the question on screen too if it was not answered yet */
      if (extra) return;
      var q = queue.slice(), ag = again.slice();
      if (cur && !cur.done) (cur.retry ? ag : q).unshift(cur.e);
      function ser(e) { return { id: e.it.id, a: e.atom, k: e.kind }; }
      put(SK + 'sessNow', { day: sess.day, q: q.map(ser), again: ag.map(ser), total: total, idx: idx, res: res, up: up, due: sess.due, fill: sess.fill });
    }
    function tick() { var sec = Math.min(240, Math.round((Date.now() - t0) / 1000)); t0 = Date.now(); rvTime(sec); }
    function count() { far(total, idx, cur.retry ? 'עוד ניסיון' : Math.min(total, idx + (cur.done ? 0 : 1)) + ' מתוך ' + total); }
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
      tick(); persist(); count();
    }
    function step() {
      var e = queue.shift(), retry = false;
      if (!e && again.length) { e = again.shift(); retry = true; }
      if (!e) { cur = null; return end(); }
      cur = { e: e, retry: retry, done: false, shown: false };
      persist();
      var it = e.it, c = RV.I.chapters[it.c], ch = chapter('ap' + c.id.slice(-2)), q = rvQ(it);
      cur.q = q ? Question(q) : null;
      ask.setAttribute('data-bq', step0++);
      ask.innerHTML = '<p class="kick">' + esc('פרק ' + c.n + ', ' + (ch ? ch.short : c.title)) + '</p>' +
        (cur.q ? cur.q.html() : '<h3 class="q-t">' + prose(it.q) + '</h3><label class="own"><span class="sr">התשובה שלך</span><textarea rows="4" placeholder="לכתוב במילים שלך, ואז להשוות לתשובה לדוגמה"></textarea></label><div id="rvModel"></div>');
      if (it.s === 1 && it.k === 'm' && !retry && !hinted) { hinted = true; ask.querySelector('.opts').insertAdjacentHTML('beforebegin', '<p class="hint">קודם מנסים להיזכר, ורק אז מסתכלים על התשובות.</p>'); }   /* once in a session */
      count();
      if (cur.q) cur.q.wire(ask, function () { if (cur.q.q.type !== 'mcq') under(); else if (cur.q.picked != null && !cur.q.checked) check(); });
      under(); window.scrollTo(0, 0); fits(); heading();
    }
    function idk() {                               /* "show me": the answer, at once; the idea comes back */
      if (cur.q) { cur.q.revealed = true; cur.q.check(true); } else { ask.querySelector('textarea').disabled = true; model(); }
      cur.idk = true; settle('miss'); under(true);
    }
    function model() {
      var it = cur.e.it; cur.shown = true;
      document.getElementById('rvModel').innerHTML = '<div class="fb" data-own><b>תשובה לדוגמה</b><p>' + prose(it.m) + '</p>' + (it.sc && it.sc.length ? '<b>מה צריך להופיע בה</b><ul>' + it.sc.map(function (x) { return '<li>' + prose(x) + '</li>'; }).join('') + '</ul>' : '') + (it.x ? '<p>' + prose(it.x) + '</p>' : '') + '</div>';
    }
    function under(said) {                         /* what stands under the question: the way to check, what was right, and the way on */
      var q = cur.q, next = '<button type="button" class="btn" data-rv="next">' + (queue.length + again.length ? 'לשאלה הבאה' : 'לסיום') + '</button>', show = '<button type="button" class="lnk" data-rv="idk">' + SHOW_ME + '</button>';
      function rate(say, list) { return '<div class="rate" role="group" aria-label="' + say + '"><span>' + say + '</span>' + list.map(function (x) { return '<button type="button" class="btn ghost sm" data-out="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
      if (!q) foot.innerHTML = cur.done ? next : cur.shown ? rate('איך יצא?', [['knew', 'ידעתי'], ['hes', 'חלקית'], ['miss', 'לא ידעתי']]) : '<button type="button" class="btn" data-rv="model">לתשובה לדוגמה</button>' + show;
      else if (!q.checked) foot.innerHTML = (q.q.type === 'mcq' ? '' : '<button type="button" class="btn" data-rv="check"' + (q.picked == null ? ' disabled' : '') + '>לבדוק</button>') + show;
      else {
        if (said) ask.insertAdjacentHTML('beforeend', feedback(q.ok, q.why(), q.revealed));
        foot.innerHTML = q.ok && !cur.done ? rate('איך הגעת לתשובה?', [['knew', 'ידעתי'], ['hes', 'התלבטתי'], ['guess', 'ניחשתי']]) : next;
      }
      if (said) { fits(true); var b = foot.querySelector('[data-out], [data-rv="next"]'); if (b) b.focus({ preventScroll: true }); }
    }
    function check() {                             /* the answer is checked the moment it is chosen */
      cur.q.check(false);
      if (!cur.q.ok) settle('miss'); else if (cur.retry) settle('knew');
      under(true);
    }
    foot.onclick = function (ev) {
      var b = ev.target.closest('[data-rv],[data-out]'), a = b && b.getAttribute('data-rv'), out = b && b.getAttribute('data-out');
      if (!b || b.disabled) return;
      if (out) { settle(out); step(); }
      else if (a === 'next') step();
      else if (a === 'idk') idk();
      else if (a === 'model') { ask.querySelector('textarea').readOnly = true; model(); under(true); }
      else if (a === 'check') check();
    };
    function onKey(e) {                            /* Enter: choose the answer in focus (it is checked at once), then go on */
      if (e.key !== 'Enter' || e.target.closest('textarea, a, .lnk, [data-out]')) return;
      var op = e.target.closest('.opt'), b = foot.querySelector('[data-rv="check"]:not([disabled]), [data-rv="next"]');
      if (op && !op.disabled && !op.classList.contains('sel')) { e.preventDefault(); op.click(); }
      else if (b) { e.preventDefault(); b.click(); }
    }
    function end() {
      var t = sess.day, first = res.knew + res.hes, c, st, tm;
      LEAVE(); LEAVE = null;
      s = srs();
      s.log.unshift(extra ? { d: t, n: total, ok: first, up: 0, x: 1 } : { d: t, n: total, ok: first, up: up }); if (s.log.length > 60) s.log.length = 60;
      if (extra) {
        srsSave(s); rvAct(0, first * 5); c = RV.I.chapters[sess.extra];
        ended(o, { kind: 'done', h: 'סיימת סבב נוסף', p: [scoreText(first, total), 'תרגול של פרק אחד לא משנה את מועדי החזרות ולא נספר ברצף.' + (res.miss + res.guess ? ' מה שלא נשלף יחזור מחר.' : '')], go: [SYS.practice, 'לתרגול היומי'], or: [SYS.practice + '/ch/' + c.id, 'עוד סבב בפרק ' + c.n] });
        return;
      }
      put(SK + 'sessNow', null);
      s.days[t] = 1; srsSave(s);
      st = rvStreak(s); put(SK + 'streak', { n: st.n, best: st.best, day: t });
      rvAct(3, first * 10 + 20); tm = rvDue(s, t + 1, t);
      var s2 = state(), now = runNow(s2, practice(s2)), x = runDone(now, run);
      runEnds(now, run, function () { o.run = now; o.at = false; ended(o, { kind: 'streak', run: now, from: LIFT - run.on, h: x.h, p: [x.p, scoreText(first, total)], next: runNext(now, tm), go: onward(s2), or: now.fly ? [SYS.practice + '/launchers', 'לכל המשגרים'] : [SYS.practice, 'לתרגול היומי'] }); });
    }
    document.addEventListener('keydown', onKey);
    step();
  }

  /* ---------- how far I am in the in-person course (#/sys/me) ----------
     The mirror of the campus (#/me, myScreen()) for one course: its constellation, a star for every chapter, and beside it the same words
     and the same numbers. It reads the record of the system (the keys above, the practice record srs, Riki's results
     campus:course:apollo:riki); which ideas every topic has, the pass marks and the exams of the parts come from data/apollo-me.json
     (tools/build_maslul.py). What is worth strengthening stands under the words. What one looks for once in a while (every topic, the
     exams, the memory, the time) is a row that opens. Nothing is written here, except the practice taking in the ideas of the topics that
     were finished since (rvSync), as on the practice screen, and how large the stars were. A commander opens the same screen for a
     trainee, read only (#/sys/me/view). [Apollo adaptation] */
  var ME = { d: null, p: null, who: null };      /* who: whose progress stands on the screen, '' for my own */
  var STATION = ['לפני החזרה הראשונה', 'אחרי החזרה של יום 3', 'אחרי החזרה של יום 7', 'אחרי החזרה של יום 14', 'אחרי החזרה של יום 30'];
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
  function num(v) { return typeof v === 'number' && isFinite(v) ? v : null; }

  /* Everything the screen shows, read once. A topic x: best and tries of its questions, at: the step it stopped in, on: its ideas
     that are in the practice, lvl: 0 not begun, 1 on the way, 2 done, 3 all its ideas passed the repeat of day 7, 4 of day 30.
     A chapter c: its topics (ls), k of them done, its exam. wk: the topics that were finished since Sunday */
  function meModel(s, view) {
    var d = ME.d, t = sysDay(), S = srs(), mm = ls(SK + 'maslul') || {}, time = ls(SK + 'time') || {}, riki = ((ls(SK + 'riki') || {}).topics) || {}, seen = {}, i;
    var M = { view: !!view, t: t, S: S, run: rvStreak(S), now: nowStep(s), chs: [], tops: [], exams: [], on: [], ideas: 0, wk: 0, days: time.days || {} };
    C.chapters.forEach(function (ch) {
      var cd = d.ch[ch.id]; if (!cd) return;
      var k = 'campus:' + sysId(ch.id) + ':', read = ls(k + 'read') || {}, done = ls(k + 'done') || {}, hist = ls(k + 'hist') || {}, ex = ls(k + 'exam'), eh = hist.exam || [], last = eh[eh.length - 1] || {};
      var c = { ch: ch, x: cd.x, exam: ex && typeof ex === 'object' ? ex : null, time: +(time.by || {})[sysId(ch.id)] || 0, ls: [] };
      ch.lessons.forEach(function (L, n) {
        var tk = 't' + (n + 1), tp = cd.t[n] || { a: [] }, m = mm[ch.id + '/' + L.id] || {}, h = hist['quiz:' + tk] || [], rk = riki[sysId(ch.id) + '/' + tk], got = 0, some = false, j, f, low, day;
        var x = { ch: ch, L: L, tk: tk, best: num(ls(k + 'quiz:' + tk)), pass: tp.q || 0.8, done: !!done[tk], part: (last.t && last.t[tk]) || null, on: [] };
        for (j = 1; j <= L.steps; j++) { f = +read[tk + '-s' + j] || 0; if (f >= 1) got++; if (f > 0) some = true; }
        x.tries = Math.max(h.length, x.best != null ? 1 : 0);
        x.whole = L.steps > 0 && got === L.steps;
        x.at = Math.max(+m.st || 0, got + 1);
        tp.a.forEach(function (a) {
          var z = { st: S.atoms[a[0]] || null, top: x };
          if (z.st) x.on.push(z);
          if (!seen[a[0]]) { seen[a[0]] = 1; M.ideas++; if (z.st) M.on.push(z); }
        });
        x.riki = rk && (rk.best != null || rk.self != null) ? { proven: !!rk.proven, gaps: rk.gaps || [] } : null;
        low = x.on.length && x.on.length === tp.a.length ? Math.min.apply(null, x.on.map(function (z) { return z.st.lvl; })) : 0;
        x.lvl = x.done ? (low >= 4 ? 4 : low >= 2 ? 3 : 2) : some || x.tries || +m.st > 1 ? 1 : 0;
        day = x.done && (h.filter(function (a) { return a.s >= x.pass; })[0] || h[h.length - 1] || { d: x.on.length ? Math.min.apply(null, x.on.map(function (z) { return z.st.learned; })) : 0 }).d;      /* the day it was finished: the first time its questions were passed */
        if (day >= t - rvWd(t)) M.wk++;
        c.ls.push(x); M.tops.push(x);
      });
      c.k = c.ls.filter(function (x) { return x.done; }).length;
      c.passed = !!(c.exam && c.exam.passed) || !!ls(k + 'rv');
      c.begun = !!ls(k + 'pos') || !!c.exam || c.ls.some(function (x) { return x.lvl > 0; });
      c.res = c.exam ? pct(c.exam.best != null ? c.exam.best : c.exam.score) : null;
      if (c.exam) M.exams.push({ t: 'פרק ' + ch.num + ', ' + ch.short, res: c.res, pass: pct(cd.x ? cd.x.pass : 0.7), ok: !!c.exam.passed, hist: eh });
      M.chs.push(c);
    });
    (d.parts || []).forEach(function (p) {
      var id = p.x && p.x.id, ex = id ? ls('campus:' + id + ':exam') : null;
      if (ex) M.exams.push({ t: p.x.t, res: pct(ex.best != null ? ex.best : ex.score), pass: pct(p.x.pass), ok: !!ex.passed, part: true, hist: ((ls('campus:' + id + ':hist') || {}).exam) || [] });
    });
    M.strength = M.on.length ? avg(M.on.map(function (z) { return recall(z.st, t); })) : null;
    M.k = M.tops.filter(function (x) { return x.done; }).length;
    M.full = M.chs.filter(function (c) { return c.passed; }).length;
    M.week = 0; for (i = t - 6; i <= t; i++) M.week += +M.days[i] || 0;
    M.time = Object.keys(M.days).reduce(function (a, x) { return a + (+M.days[x] || 0); }, 0);
    M.right = (S.log || []).reduce(function (a, l) { return a + (+l.ok || 0); }, 0);
    M.any = M.chs.some(function (c) { return c.begun; }) || M.exams.length > 0 || M.on.length > 0;
    return M;
  }

  /* the same course as "my progress" of the campus knows it (myCourse()), for its sky and its words. A chapter shines by how much of its ideas is
     remembered: on the day of a repeat that is about a half, and less than that is a repeat that was missed */
  function meCourse(M, s) {
    var ex = M.exams, m = { id: C.id, n: C.name, far: howFar(s, C.chapters), sys: true, view: M.view, of: M.tops.length, dn: M.k, full: M.full, part: 0, wk: M.wk, run: M.run.n, exams: ex.length, avg: ex.length ? Math.round(avg(ex.map(function (e) { return e.res; }))) : null, mem: M.on.length > 2 ? pct(M.strength) : null, weak: null };
    m.ch = M.chs.map(function (c) {
      var a = M.on.filter(function (z) { return z.top.ch === c.ch; }), x = { id: c.ch.id, num: c.ch.num, n: c.ch.short, dn: c.k, of: c.ls.length, p: howFar(s, [c.ch]).f, res: c.res, k: c.passed ? 'full' : c.begun ? 'part' : 'none' };
      x.mem = a.length > 2 ? avg(a.map(function (z) { return recall(z.st, M.t); })) : null; x.m = x.mem == null ? 1 : Math.max(0, Math.min(1, (x.mem - 0.4) / 0.4));
      x.now = M.any && M.now.ch === c.ch && !c.passed; x.low = c.exam && !c.passed ? 2 - x.res / 100 : x.mem != null && x.mem < 0.5 ? 1 - x.mem : 0;
      if (x.low && (!m.weak || x.low > m.weak.low)) m.weak = x;
      if (x.k === 'part') m.part++;
      return x;
    });
    m.on = m.dn || m.part || m.full;
    return m;
  }

  /* ---- the words ---- */
  function topicSay(x) {                         /* where a topic stands */
    var r = x.best != null ? 'תוצאה ' + pct(x.best) : '';
    if (x.done) return ['הושלם', 'בזיכרון', 'בשליטה'][x.lvl - 2] + (r ? ', ' + r : '');
    if (r) return r + ', עוברים מ-' + pct(x.pass);
    return !x.lvl ? '' : x.whole || x.at > x.L.steps ? 'נשארו השאלות' : 'צעד ' + x.at + ' מתוך ' + x.L.steps;
  }

  /* ---- what to strengthen, the most important first: a topic is named once, with the one reason that matters most ---- */
  function meGaps(M) {
    var out = [], named = [], t = M.t;
    function topic(x, say, u) { if (named.indexOf(x) < 0) { named.push(x); out.push({ t: x.L.n, d: 'פרק ' + x.ch.num + '. ' + say, u: u || lessonHref(x.ch, x.L) }); } }
    function weak(z) { return recall(z.st, t) < 0.5 || z.st.fails > 0 || z.st.due < t - 1; }
    function kept(x) { return avg(x.on.filter(weak).map(function (z) { return recall(z.st, t); })); }
    M.tops.forEach(function (x) { if (!x.done && x.best != null) topic(x, 'תוצאה ' + pct(x.best) + ' בשאלות של הנושא, עוברים מ-' + pct(x.pass)); });
    M.tops.forEach(function (x) { if (x.part && x.part[1] && x.part[0] / x.part[1] < 0.6) topic(x, (x.part[0] === 1 ? 'תשובה נכונה אחת' : x.part[0] ? x.part[0] + ' תשובות נכונות' : 'אף תשובה נכונה') + ' מתוך ' + x.part[1] + ' במבחן התרגול של הפרק'); });
    M.tops.filter(function (x) { return x.on.some(weak); }).sort(function (a, b) { return kept(a) - kept(b); }).forEach(function (x) {
      var a = x.on.filter(weak), one = a.length === 1, due = a.some(function (z) { return z.st.due <= t; });
      topic(x, (one ? 'רעיון אחד נחלש' : a.length + ' רעיונות נחלשו') + (due ? one ? ', ומחכה בתרגול היומי' : ', ומחכים בתרגול היומי' : ''), due ? SYS.practice : '#/sys/practice/ch/' + sysId(x.ch.id));
    });
    M.tops.forEach(function (x) { var g = x.riki && !x.riki.proven ? x.riki.gaps.filter(function (g) { return g && g.text; }) : []; if (g.length) topic(x, 'ריקי עוד לא הבינה ' + (g.length === 1 ? 'דבר אחד' : g.length + ' דברים'), rkLessonHref(sysId(x.ch.id), g[0].anchor)); });
    M.tops.forEach(function (x) { if (x.lvl === 1 && !x.tries && x.L !== M.now.L) topic(x, 'הנושא נעצר באמצע, ' + topicSay(x)); });
    return out;
  }

  /* ---- achievements: name, how, reached, and how far for those that are counted ---- */
  function meBadges(M) {
    function of(n, all) { return n > 0 && n < all ? n + ' מתוך ' + all : ''; }
    return [
      ['הצעד הראשון', 'נושא ראשון שהושלם', M.k >= 1],
      ['נושא שלם', 'כל הצעדים של נושא אחד', M.tops.some(function (x) { return x.whole; })],
      ['בלי טעויות', '100 בשאלות של נושא אחד', M.tops.some(function (x) { return x.best != null && x.best >= 1; })],
      ['פרק שלם', 'מעבר של מבחן תרגול בסוף פרק', M.full >= 1],
      ['90 ומעלה', 'במבחן תרגול אחד', M.exams.some(function (e) { return e.res >= 90; })],
      ['20 שליפות', '20 תשובות נכונות בתרגול היומי', M.right >= 20, of(M.right, 20)],
      ['3 ימים ברצף', 'של תרגול יומי', M.run.best >= 3, of(M.run.n, 3)],
      ['שבוע ברצף', 'של תרגול יומי', M.run.best >= 7, of(M.run.n, 7)],
      ['חודש בזיכרון', 'רעיון שעבר את החזרה של יום 30', M.on.some(function (z) { return z.st.lvl >= 4; })],
      ['מורה לריקי', 'ריקי ענתה נכון על כל השאלות בנושא אחד', M.tops.some(function (x) { return x.riki && x.riki.proven; })],
      ['חלק שלם', 'מעבר של המבחן בסוף חלק בקורס', M.exams.some(function (e) { return e.part && e.ok; })]
    ];
  }

  /* ---- drawing ---- */
  /* the topics of a chapter, its practice exam, and teaching Riki what was learnt */
  function meChapter(M, c, x, open) {
    var n = c.ls.length, on = M.any && M.now.ch === c.ch, taught = c.ls.filter(function (x) { return x.riki && x.riki.proven; }).length, free = c.ls.filter(function (x) { return x.done && !(x.riki && x.riki.proven); })[0];
    function row(u, name, say, done, here) { return '<li><a' + (M.view ? '' : ' href="' + u + '"') + (here ? ' class="here"' : '') + '><span class="m">' + (done ? ic('check') : '<i></i>') + '</span><span class="t">' + held(esc(name)) + '</span><small>' + esc(say) + '</small></a></li>'; }
    return fold('פרק ' + c.ch.num + ', ' + c.ch.short, myState(x, false, M.view), '<ol class="tps">' +
      c.ls.map(function (x) { return row(lessonHref(c.ch, x.L), x.L.n, topicSay(x), x.done, on && M.now.L === x.L); }).join('') +
      row(SYS.exam + c.ch.id, 'מבחן התרגול של הפרק', c.res != null ? 'תוצאה ' + c.res + (c.passed ? '' : ', עוברים מ-' + pct(c.x ? c.x.pass : 0.7)) : !M.view && exsBit(exsOf(sysId(c.ch.id))) ? exsBit(exsOf(sysId(c.ch.id))) : c.x ? c.x.n + ' שאלות, עוברים מ-' + pct(c.x.pass) : '', c.passed, on && !M.now.L) +
      (ME.d.riki && c.k ? row(free ? rkHref(sysId(c.ch.id), free.tk) : '#/sys/riki', M.view ? 'מה ריקי למדה' : 'ללמד את ריקי', (taught === 1 ? 'נושא אחד' : taught || 'עוד לא') + (taught ? ' מתוך ' + n : ''), taught === n) : '') + '</ol>' +
      (c.time >= 60 ? '<p>' + esc(longText(c.time / 60) + ' של למידה בפרק.') + '</p>' : ''), 'of-' + c.ch.id, open);
  }
  function meGapsHtml(M) {
    var G = meGaps(M);
    function list(a) { return '<ul class="rows me-gs">' + a.map(function (g) { return '<li><a' + (M.view ? '' : ' href="' + g.u + '"') + '><span class="grow"><b>' + held(esc(g.t)) + '</b><small>' + esc(g.d) + '</small></span>' + (M.view ? '' : ic('chev')) + '</a></li>'; }).join('') + '</ul>'; }
    return G.length ? '<section id="me-gaps"><h2>מה כדאי לחזק</h2>' + list(G.slice(0, 3)) + (G.length > 3 ? fold('עוד ' + topicsText(G.length - 3), '', list(G.slice(3))) : '') + '</section>' : '';
  }
  function meExams(M) {
    return '<ul class="rows">' + M.exams.map(function (e) {
      return '<li><span class="grow"><b>' + esc(e.t) + '</b><small>' + esc((e.ok ? '' : 'עוברים מ-' + e.pass + '. ') + (e.hist.length > 1 ? 'הניסיונות לפי הסדר: ' + e.hist.map(function (a) { return pct(a.s); }).join(', ') : '')) + '</small></span>' +
        '<span class="pc num" role="img" aria-label="' + esc('תוצאה ' + e.res) + '"><i style="width:' + e.res + '%"></i>' + e.res + '</span></li>';
    }).join('') + '</ul><p>' + esc(noteText()) + '</p>';
  }
  function meMemory(M) {                         /* the ideas by the last repeat they passed */
    var b = [0, 0, 0, 0, 0], more = M.ideas - M.on.length;
    M.on.forEach(function (z) { b[Math.min(4, z.st.lvl)]++; });
    return '<p>כל רעיון חוזר בתרגול היומי אחרי 3, 7, 14 ו-30 ימים, ואחרי כל חזרה הוא נשאר בזיכרון לזמן ארוך יותר.</p>' +
      '<ul class="rows">' + b.map(function (n, k) { return n ? '<li><span class="grow">' + STATION[k] + '</span><span class="pc num" role="img" aria-label="' + (n === 1 ? 'רעיון אחד' : n + ' רעיונות') + '"><i style="width:' + Math.round(100 * n / M.on.length) + '%"></i>' + n + '</span></li>' : ''; }).join('') + '</ul>' +
      (more ? '<p>' + (more === 1 ? 'עוד רעיון אחד ייכנס' : 'עוד ' + more + ' רעיונות ייכנסו') + ' לתרגול עם הנושאים הבאים.</p>' : '');
  }
  function meTime(M) {
    var days = [], mx = 20, k;
    for (k = M.t - 6; k <= M.t; k++) { days.push([k, Math.round((+M.days[k] || 0) / 60)]); mx = Math.max(mx, days[days.length - 1][1]); }
    return '<div class="rv-bars" role="img" aria-label="' + esc('דקות של למידה בשבעת הימים האחרונים: ' + days.map(function (x) { return x[1]; }).join(', ')) + '">' +
      days.map(function (x) { var now = x[0] === M.t; return '<div' + (now ? ' class="now"' : '') + '><b class="num">' + (x[1] || '') + '</b><i style="height:' + Math.round(2 + 64 * x[1] / mx) + 'px"></i><span>' + (now ? 'היום' : RDAYS[rvWd(x[0])]) + '</span></div>'; }).join('') +
      '</div><p>' + esc('דקות של למידה בכל יום' + (M.week >= 60 ? '. בשבעת הימים האחרונים: ' + longText(M.week / 60) : '') + '.') + '</p>';
  }
  function meAch(B) {                            /* those that were reached first */
    return '<ul class="rows me-bdg">' + B.filter(function (b) { return b[2]; }).concat(B.filter(function (b) { return !b[2]; })).map(function (b) {
      return '<li' + (b[2] ? ' class="got"' : '') + '><span class="m">' + (b[2] ? ic('check') : '<i></i>') + '</span><span class="grow"><b>' + esc(b[0]) + (b[2] ? '<span class="sr">, הושג</span>' : '') + '</b><small>' + esc(b[1]) + '</small></span>' + (!b[2] && b[3] ? '<span class="num">' + b[3] + '</span>' : '') + '</li>';
    }).join('') + '</ul>';
  }
  function meHow(M) {
    return '<ul>' + ['נושא הושלם כשעוברים את השאלות שלו. בזיכרון: כל הרעיונות שלו עברו את החזרה של יום 7. בשליטה: גם את החזרה של יום 30.',
      'הממוצע במבחנים הוא של התוצאה הטובה ביותר בכל מבחן תרגול.',
      'מה שנשאר בזיכרון הוא הערכה של הסיכוי להיזכר ברעיון היום. הוא יורד עם הזמן, ועולה אחרי כל חזרה מוצלחת.',
      'זמן הלמידה נספר רק כשהמסך פתוח ונעשה בו משהו בשתי הדקות האחרונות.', SEEN_NOTE, EXS.d && EXS.d.control ? 'את מבחן הפרק ואת מבחן החלק פותח הסגל למחזור, עם ניסיון אחד. מועד ב נותן המפקד.' : '', 'ההתקדמות נשמרת בחשבון ועוברת בין מכשירים.'].filter(Boolean).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      (M.view ? '' : '<button class="btn ghost sm" type="button" data-me="save">לשמור עותק של ההתקדמות</button>');
  }
  function meMore(M, m) {                        /* what one looks for once in a while */
    var on = M.chs.filter(function (c) { return c.begun; }), B = meBadges(M), E = M.exams;
    return '<div class="mp-more">' + (on.length ? fold('נושא אחר נושא', '', on.map(function (c) { return meChapter(M, c, m.ch[M.chs.indexOf(c)], on.length === 1); }).join(''), 'me-tp') : '') +
      (E.length ? fold('מבחני התרגול', E.length === 1 ? 'מבחן אחד' : E.length + ' מבחנים', meExams(M), 'me-x') : '') +
      (M.on.length ? fold('הזיכרון לטווח ארוך', M.on.length === 1 ? 'רעיון אחד' : M.on.length + ' רעיונות', meMemory(M), 'me-mem') : '') +
      (M.time >= 60 ? fold('זמן הלמידה', longText(M.time / 60), meTime(M), 'me-time') : '') +
      (M.any ? fold('הישגים', B.filter(function (b) { return b[2]; }).length + ' מתוך ' + B.length, meAch(B), 'me-ach') : '') + fold('איך זה נמדד, ומי רואה', '', meHow(M), 'me-how') + '</div>';
  }
  function meSave() {                              /* a copy of the whole record of this browser, as the old page gives it */
    var data = {}, k;
    try { for (var i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (k && k.indexOf('campus:') === 0) data[k] = JSON.parse(localStorage.getItem(k)); } } catch (e) { /* a value that is not JSON */ }
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ course: 'apollo', saved: new Date().toISOString(), data: data }, null, 2)], { type: 'application/json' }));
    a.download = 'apollo-progress.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  /* the trainee's progress, opened by a commander from the commanders' system (#/sys/me/view): the same screen, read from the
     record the commanders' system fetched (sessionStorage campus-view, as the page /apollo/me/?view=1 of the previous system) */
  var VIEW_HASH = '#/sys/me/view';
  function peekOf() {
    try { var v = JSON.parse(sessionStorage.getItem('campus-view') || 'null'); if (v && v.state && typeof v.state === 'object') return { name: String(v.name || ''), state: v.state, at: v.at || '', back: /^#\/sys\/staff/.test(v.back || '') || /\/maslul\/#\/sys\/staff/.test(v.back || '') ? v.back : SYS_LINKS.staff + '/trainees' }; } catch (e) {}
    return null;
  }
  function meScreen(peek) {
    var view = peek ? peekOf() : null, who = view ? view.name + view.at : '', at = location.hash, sky = C.cat.sky, main = APP.querySelector('.mp.sys'), name, when, top, pr;
    if (peek && !view) { instead(SYS_LINKS.staff + '/trainees'); return; }
    name = view ? 'ההתקדמות של ' + (view.name || 'החניך/ה') : 'ההתקדמות שלי'; when = view && Date.parse(view.at);
    top = (view ? '<a class="back" href="' + esc(view.back) + '">' + ic('chev', 'flip') + 'למערכת המפקדים</a>' : '') + '<p class="mp-c">' + esc(name) + '</p>';
    function topAt(m) { return m.far.p ? top.replace(/<\/p>$/, ' <span>' + m.far.p + '%</span></p>') : top; }
    if (main && ME.who === who) BG_ASKED = true;      /* what stands here already stays until it is written again (byClock()) */
    else {
      ME.who = who; pr = practice(state());
      APP.innerHTML = bar(pr) + '<div class="sky-me" aria-hidden="true"></div><main class="mp sys" id="main" aria-label="' + esc(name) + '" style="--r:' + skyTall(C).toFixed(2) + '"><div class="mp-say">' + top + '<p class="app-load">טוען את ההתקדמות…</p></div></main>' + tabbar(pr);
      main = document.getElementById('main'); underSky();
    }
    Promise.all([meData(), rvIndex()]).then(function () {
      if (location.hash !== at) return;
      var s, M, m, html;
      PEEK = view ? { state: view.state } : null;
      try {
        rvSync(srs()); s = state(); M = meModel(s, view); m = meCourse(M, s);
        html = '<div class="mp-say">' + topAt(m) + '<div class="mp-w">' + myWords(s, m, view ? null : myNext(s, m)) + '</div>' + (view ? '<p class="mp-who">' + esc('לצפייה בלבד, מהחשבון' + (when ? '. עודכן ' + whenOf(when) : '') + '.') + '</p>' : '') + meGapsHtml(M) + '</div><ol class="mp-map">' + myMap(m) + '</ol>' + skyNote(sky) + meMore(M, m);
      } finally { PEEK = null; }
      gotIt('screen'); inPlace(main, function () { main.innerHTML = html; }); if (isDay()) windowFoot();
      skyOver(main, sky, m.ch, view ? null : 'sys:' + C.id);
      APP.onclick = function (e) {
        var t = e.target.closest && e.target.closest('.mp-map [data-ch],[data-me="save"]'), id = t && t.getAttribute('data-ch'), d;
        if (!t) return;
        if (!id) meSave();
        else if (!view) (VIEW.at = VIEW.at || {})['sys:' + C.id] = id;      /* the page of the course opens on this chapter */
        else { d = main.querySelector('.of-' + id); d.open = main.querySelector('.me-tp').open = true; d.firstChild.focus({ preventScroll: true }); d.scrollIntoView({ block: 'start', behavior: still() ? 'auto' : 'smooth' }); }      /* a commander reads what was done in it */
      };
    }).catch(function (e) {
      if (e && e.stack) console.error(e.stack);
      if (location.hash !== at) return;
      main.innerHTML = '<div class="mp-say">' + top + '<div class="mp-w"><h1>ההתקדמות לא נטענה</h1><p class="mp-p">אולי החיבור נפל לרגע. כדאי לנסות שוב.</p><div class="mp-n"><button class="btn" type="button" data-me="retry">לנסות שוב</button></div></div></div>';
      main.classList.add('lit'); reopen(main);
      APP.onclick = function (ev) { if (ev.target.closest && ev.target.closest('[data-me="retry"]')) meScreen(peek); };
    });
  }

  /* ---------- Riki: learning by teaching (#/sys/riki, #/sys/riki/<apollo-NN>/<tk>, and the talk itself: …/go) ----------
     The learner explains a topic to a virtual student who starts with the topic's common mistakes, writes in her notebook only
     what she understood from them, and at the end answers a short quiz only from that notebook. A separate judge reads the whole
     talk. Both run in the service supabase/functions/riki, which answers only a signed-in, registered account; without it (not
     signed in, no key, the daily quota used) Riki asks scripted questions and the learner checks their own answers ("self",
     stored apart and marked as such).
     Three screens, made of the same parts as the others. The place (rkHome): she says her mistake, and one button answers it. The
     talk (rkTeach), a screen of one thing: her words, the learner's, and a line to write in or to speak to. How it ended
     (rkJudge, rkSelf), as after every run of questions.
     Record: campus:course:apollo:riki = { v:1, topics: { "<apollo-NN>/<tk>": { best, self, n, proven, last, hist, gaps } } },
     the key the old page, "my progress" and the staff screens read (docs/riki.md). Data: ../apollo/riki/data.json, the
     file the service itself reads. A finished talk counts for the day, as on the old page. */
  var RK = { d: null, p: null, be: { ready: null, why: '' }, at: 0, chk: null, S: null, who: {}, go: '' };      /* who: the Riki that was picked for a topic. go: the topic whose button was pressed */
  var RK_KEY = SK + 'riki', RK_TALK = 'apollo:talk', RK_LONG = 1200;
  /* said before the first word is typed: where the text goes, and what not to write */
  var RK_SENT = 'מה שתכתבו נשלח ל-Claude של Anthropic, כדי שריקי תוכל לענות. אל תכתבו לריקי מידע אישי, מסווג או מבצעי.';
  var RK_KEPT = 'השיחה לא נשמרת בשרת של הקורס. עד שמסיימים אותה היא נשארת בדפדפן הזה, ואחר כך נשמרים רק התוצאה ומה שכדאי לחזק.';
  var RK_ACCOUNT = {
    sign_in: 'כדי שריקי תענה צריך להיכנס לחשבון.',
    expired: 'הכניסה פגה, וכדי שריקי תענה צריך להיכנס שוב.',
    register: 'כדי שריקי תענה צריך קודם להיכנס לקמפוס מדף החשבון.',
    blocked: 'הגישה של החשבון הזה נחסמה, ולכן ריקי לא זמינה בו.',
    not_member: 'ריקי פתוחה לחניכי הקורס ולסגל בלבד.'
  };
  var RK_ERR = {
    no_backend: 'ריקי עוד לא מחוברת לשרת.',
    not_configured: 'השרת של ריקי עוד לא הופעל.',
    quota_device: 'מכסת השיחות שלך עם ריקי להיום נגמרה, ומחר היא מתחדשת.',
    quota_ip: 'מכסת השיחות של הרשת הזאת להיום נגמרה, ומחר היא מתחדשת.',
    quota_day: 'ריקי עייפה: מכסת השיחות של כל הקורס להיום נגמרה, ומחר היא מתחדשת.',
    quota_month: 'מכסת השיחות של ריקי לחודש הזה נגמרה.',
    refused: 'ריקי לא יכולה לענות על זה. כדאי לנסח אחרת, ולהישאר בנושא.',
    timeout: 'ריקי חשבה יותר מדי זמן.',
    network: 'אין עכשיו חיבור לריקי.',
    upstream: 'יש תקלה רגעית אצל ריקי.',
    unknown_topic: 'ריקי עוד לא מכירה את הנושא הזה. היא לומדת על נושא חדש כמה דקות אחרי שהוא עולה לאתר.'
  };
  function rkIsAccount(code) { return Object.prototype.hasOwnProperty.call(RK_ACCOUNT, code || ''); }
  function rkErr(e) { var c = e && e.code || e; return RK_ACCOUNT[c] || RK_ERR[c] || 'משהו השתבש אצל ריקי (' + (c || 'שגיאה') + ').'; }
  function rkData() {
    if (RK.d) return Promise.resolve(RK.d);
    return RK.p || (RK.p = getJson('../apollo/riki/data.json').then(function (d) { RK.d = d; return d; }, function (e) { RK.p = null; throw e; }));
  }
  function rkLoad() { var s = ls(RK_KEY); return s && s.topics ? s : { v: 1, topics: {} }; }
  function rkHref(cid, tk) { return '#/sys/riki/' + cid + '/' + tk; }
  function rkCh(cid) { return chapter('ap' + String(cid).slice(-2)); }                  /* apollo-NN -> the chapter of these screens */
  /* a place in a topic: "t3-s2" -> the second step of topic 3 of that chapter, "t3" -> the topic */
  function rkLessonHref(cid, anchor) {
    var m = /^t(\d+)(?:-s(\d+))?/.exec(anchor || ''), ch = rkCh(cid), L = m && ch && ch.lessons[m[1] - 1];
    return L ? SYS.lesson + ch.id + '/' + L.id + (m[2] ? '/s' + m[2] : '') : SYS.course;
  }
  /* every topic she can be taught: its record, how well she understood it (best, or the learner's own mark), and whether it was passed */
  function rkAll() {
    var s = state(), st = rkLoad().topics, all = [];
    RK.d.chapters.forEach(function (c) {
      var ch = rkCh(c.id);
      if (c.built && ch) c.topics.forEach(function (t, i) {
        var r = st[c.id + '/' + t.id] || null, L = ch.lessons[i];
        all.push({ id: c.id + '/' + t.id, c: c, t: t, ch: ch, r: r, v: r ? (r.best != null ? +r.best : r.self != null ? +r.self : null) : null, ok: !!(r && r.proven), done: !!(L && lessonRec(s, ch.id, L.id).done) });
      });
    });
    return all;
  }
  /* the one that waits: the talk that was left in the middle, else the last topic that was passed and never taught, else the weakest of
     those she does not understand yet */
  function rkPick(all) {
    var K = rkTalks().t, mid = null, last = null, low = null;
    all.forEach(function (x) {
      if (K[x.id] && (!mid || K[x.id].at > K[mid.id].at)) mid = x;
      if (x.done && !x.r) last = x;
      if (x.done && x.r && !x.ok && (!low || x.v < low.v)) low = x;
    });
    return mid || last || low;
  }
  function rkPersona(id) { var P = RK.d.personas; return P.filter(function (p) { return p.id === id; })[0] || P[0]; }
  function rkWho(x) {                            /* who learns today: the one that was picked, else someone new since the last time */
    var P = RK.d.personas, last = x.r && x.r.last && x.r.last.persona, i = P.map(function (p) { return p.id; }).indexOf(last);
    return RK.who[x.id] ? rkPersona(RK.who[x.id]) : P[(i + 1) % P.length];
  }
  function rkHoles(t, pid) {
    return ((t.personas || {})[pid] || []).map(function (id) { return t.holes.filter(function (h) { return h.id === id; })[0]; }).filter(Boolean);
  }
  function rkAsks(h) { return h ? h.belief.replace(/\.$/, '') + ', נכון?' : 'מה הכי חשוב לדעת על הנושא הזה?'; }      /* a mistake, as she says it */
  function rkDevice() {
    var id = ls('campus:device');
    if (!id) {
      var b = new Uint8Array(12);
      if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(b); else for (var i = 0; i < b.length; i++) b[i] = Math.random() * 256;
      id = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); put('campus:device', id);
    }
    return id;
  }
  /* A talk in the middle stays in this tab until it is finished, so a call, a page that was drawn again or a press on "back" do not lose
     what was explained: { uid, t: { "<apollo-NN>/<tk>": the talk } }. Only for the account that wrote it, and never sent to the account:
     the key does not begin with campus: */
  function rkTalks() { var k; try { k = JSON.parse(sessionStorage.getItem(RK_TALK)); } catch (e) { k = null; } return k && k.t && k.uid === meNow() ? k : { uid: meNow(), t: {} }; }
  function rkKeep(id, talk) {
    var k = rkTalks(); if (talk) k.t[id] = talk; else delete k.t[id];
    try { if (Object.keys(k.t).length) sessionStorage.setItem(RK_TALK, JSON.stringify(k)); else sessionStorage.removeItem(RK_TALK); } catch (e) { /* it stays on the screen */ }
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
  function rkOff(why) { RK.be = { ready: false, why: why }; RK.at = Date.now(); }
  /* is Riki connected? Asked once, and again after half a minute while she is not (the learner may have signed in since). Whoever has
     to know waits for it: the button of the talk with the two characters (FRIENDS_TALK) */
  function rkCheck() {
    if (RK.chk || RK.be.ready === true || (RK.be.ready === false && Date.now() - RK.at < 30000)) return RK.chk || Promise.resolve();
    return (RK.chk = rkCall('status', {}, 9000).then(function (j) { if (j.ready) RK.be = { ready: true, why: '' }; else rkOff(j.why || 'not_configured'); }, function (e) { rkOff((e && e.code) || 'network'); })
      .then(function () { RK.chk = null; var n = APP.querySelector('[data-rk-note]'); if (n) n.innerHTML = rkNote(); }));
  }
  function rkStep(code) {
    if (code === 'sign_in' || code === 'expired') return '<a class="link" href="../account/?next=' + esc(encodeURIComponent(location.pathname + location.hash)) + '">להיכנס לחשבון</a>';
    return code === 'register' ? '<a class="link" href="../account/index.html">לדף החשבון</a>' : '';
  }
  /* what stands under the button before the first word: where the words go, or why she only asks today */
  function rkNote() { var b = RK.be; return b.ready !== false ? held(esc(RK_SENT)) : esc(rkErr(b.why)) + ' בינתיים היא שואלת שאלות קבועות, ובסוף משווים להסבר הנכון. ' + rkStep(b.why); }

  /* Riki: three still pictures of one person, one for each mood her service answers with (data-emotion). The mood changes which one
     is seen (app.css), so nothing is loaded in the middle of a talk. She is a student: a notebook, a pencil and good questions
     (the user, 2026-12-27). How the pictures were made and what stays the same in a new one: docs/riki.md. */
  function rkFace(m) {
    return '<div class="rk-av" data-rk-face data-emotion="' + (m || 'curious') + '">' + ['curious', 'happy', 'confused'].map(function (e) { return '<img src="faces/riki-' + e + '.webp" data-m="' + e + '" alt="" width="1280" height="1280" decoding="sync">'; }).join('') + '</div>';
  }
  function rkMood(m) { [].forEach.call(APP.querySelectorAll('[data-rk-face]'), function (f) { f.setAttribute('data-emotion', /^(happy|confused)$/.test(m) ? m : 'curious'); }); }

  /* ---------- the place ---------- */
  function rkPlace(lead, folds) {
    var pr = practice(state());
    APP.innerHTML = bar(pr) + '<main class="plc rk" id="main">' + tripHtml(rkFace()) + '<div class="lead">' + lead + '</div>' + (folds ? '<div class="folds">' + folds + '</div>' : '') + '</main>' + tabbar(pr);
    APP.onclick = null; photo(STARS, 'stars');
  }
  function rkScreen(cid, tk, go) {
    var at = location.hash, o = { close: cid ? rkHref(cid, tk) : '', title: 'מלמדים את ריקי', fig: rkFace(), cls: 'rk-talk' }, x;
    if (!RK.d) {
      if (go) waiting(o); else rkPlace('<p class="app-load">טוען…</p>');
      rkData().then(function () { if (location.hash !== at) return; rkScreen(cid, tk, go); windowFoot(); tabName(); }, function () {
        if (location.hash !== at) return;
        if (go) { failed(o, 'ריקי לא נטענה'); return; }
        rkPlace('<h1>ריקי לא נטענה</h1><p>אולי החיבור נפל לרגע. כדאי לנסות שוב.</p><div class="acts"><a class="btn" href="' + esc(at) + '">לנסות שוב</a></div>');
        windowFoot(); reopen(APP.querySelector('.lead'));
      });
      return;
    }
    x = cid && rkAll().filter(function (y) { return y.id === cid + '/' + tk; })[0];
    if (cid && !x) { instead(SYS_LINKS.riki); return; }
    rkCheck();
    if (go) rkTeach(x); else rkHome(x);
  }
  function rkHome(x) {
    var all = rkAll(), s = state(), n = all.filter(function (y) { return y.ok; }).length, mid, book, folds;      /* n: as on "my progress", what she has understood */
    x = x || rkPick(all); mid = x && rkTalks().t[x.id]; book = x && rkLessonHref(x.c.id, x.t.id);
    function lead() {
      if (!x) {
        var any = all.some(function (y) { return y.done; }), on = onward(s);
        return leadHtml(all.every(function (y) { return y.ok; }) ? { h: 'ריקי הבינה את כל הקורס', p: 'אפשר ללמד אותה שוב כל נושא, מהרשימה.', u: on[0], b: on[1] }
          : any ? { h: 'ריקי הבינה את כל מה שלמדת', p: 'הנושא הבא שלך יחכה לה כאן.', u: on[0], b: on[1] }
            : { h: 'ריקי מחכה להסבר הראשון שלך', p: 'אחרי הנושא הראשון היא תגיע לכאן עם טעות נפוצה, ותבקש הסבר.', u: on[0], b: on[1] });
      }
      if (mid) return '<h1>השיחה מחכה לך</h1><p>עצרת באמצע ההסבר על ״' + held(esc(x.t.title)) + '״. ריקי זוכרת מה שכבר סיפרת לה.</p><div class="acts"><a class="btn" href="' + rkHref(x.c.id, x.t.id) + '/go">להמשיך את השיחה</a><button type="button" class="lnk" data-rk="anew">להתחיל מחדש</button></div>';
      return '<p class="nm">ריקי שואלת</p><h1>״' + prose(rkAsks(rkHoles(x.t, rkWho(x).id)[0])) + '״</h1><p>זו טעות נפוצה בנושא ״' + held(esc(x.t.title)) + '״. ' +
        (x.done || x.r ? 'ריקי מחכה להסבר שלך, ' + (window.SpeechRecognition || window.webkitSpeechRecognition ? 'בכתב או בקול' : 'במילים שלך') + '.' : 'עוד לא עברת אותו, וכדאי לקרוא קודם.') +
        (x.r && x.r.best != null ? ' השיא שלך עד עכשיו: ' + pct(x.r.best) + '%.' : '') + '</p>' +
        '<div class="acts"><a class="btn" href="' + rkHref(x.c.id, x.t.id) + '/go" data-rk="go">להסביר לריקי</a><a class="lnk" href="' + book + '">' + (x.done ? 'לקרוא שוב את הנושא' : 'לקרוא את הנושא') + '</a></div><p class="rk-note" data-rk-note role="status">' + rkNote() + '</p>';
    }
    folds = (x && !mid ? fold('ריקי היום', rkWho(x).n, '<div class="rk-pers" role="radiogroup" aria-label="מי לומדת ממך היום">' + RK.d.personas.map(function (p) {
        return '<button type="button" role="radio" aria-checked="' + (p === rkWho(x)) + '" data-rk-p="' + esc(p.id) + '"><span class="m">' + ic('check') + '</span><b>' + esc(p.n) + '</b><small>' + esc(p.card || p.who) + '</small></button>';
      }).join('') + '</div>', 'rk-day') : '') +
      fold('כל הנושאים', n ? 'ריקי הבינה ' + n + ' מתוך ' + all.length : topicsText(all.length), rkList(all), 'me-tp') +
      fold('איך זה עובד', '', '<ul>' + ['ריקי מגיעה לכל נושא עם כמה טעויות נפוצות. אחת היא אומרת מיד, והאחרות יוצאות תוך כדי השיחה.',
        'אחרי שלושה הסברים אפשר לסיים. ריקי עונה על בוחן קצר רק ממה שרשמה במחברת שלה, ושופט נפרד קורא את כל השיחה.',
        'מי שמסביר לאחרים מגלה מהר מה עוד לא ברור.', RK_SENT + ' ' + RK_KEPT].map(function (t) { return '<li>' + held(esc(t)) + '</li>'; }).join('') + '</ul>');
    rkPlace(lead(), folds);
    APP.onclick = function (e) {
      var p = e.target.closest('[data-rk-p]'), b = e.target.closest('[data-rk]'), d = p && p.closest('.fold'), L = APP.querySelector('.plc .lead');
      if (p) {                                   /* somebody else learns today: she comes with a mistake of her own */
        RK.who[x.id] = p.getAttribute('data-rk-p');
        [].forEach.call(d.querySelectorAll('[data-rk-p]'), function (y) { y.setAttribute('aria-checked', String(y === p)); });
        d.querySelector('summary .num').textContent = rkWho(x).n; d.open = false; d.firstChild.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: smooth() }); swap(L, function () { L.innerHTML = lead(); });
      } else if (b && b.getAttribute('data-rk') === 'go') RK.go = x.id;
      else if (b && b.getAttribute('data-rk') === 'anew') { rkKeep(x.id, null); rkHome(x); heading(); }
    };
  }
  function rkList(all) {                         /* the topics, chapter by chapter: what she understood, and what waits */
    var K = rkTalks().t, by = [];
    all.forEach(function (x) { var g = by[by.length - 1]; if (!g || g.ch !== x.ch) by.push(g = { ch: x.ch, a: [] }); g.a.push(x); });
    return by.map(function (g) {
      var n = g.a.filter(function (x) { return x.ok; }).length;
      return fold('פרק ' + g.ch.num + ', ' + g.ch.short, n ? n + ' מתוך ' + g.a.length : topicsText(g.a.length), '<ol class="tps">' + g.a.map(function (x) {
        var say = K[x.id] ? 'השיחה מחכה לך' : !x.r ? (x.done ? 'עוד לא לימדת' : 'עוד לא עברת את הנושא') : (x.ok ? 'ריקי הבינה, ' : x.r.best != null ? 'ריקי עוד לא הבינה הכול, ' : 'הערכה עצמית, ') + pct(x.v) + '%';
        return '<li><a href="' + rkHref(x.c.id, x.t.id) + '"' + (x.r && !x.ok ? ' class="redo"' : '') + '><span class="m">' + (x.ok ? ic('check') : '<i></i>') + '</span><span class="t">' + held(esc(x.t.title)) + '</span><small>' + esc(say) + '</small></a></li>';
      }).join('') + '</ol>', 'of-' + g.ch.id);
    }).join('');
  }

  /* ---------- the talk ----------
     S: { mode 'ai' or 'self', pid who learns, log [{who 'riki' or 'me', text, note what she wrote in her notebook}], asked [{hole, q, a}]
     what the scripted Riki asked and what was answered, step the next scripted question, mood, draft what is written and not sent, at} */
  /* the scripted Riki of the self-check: one question per mistake, then "why?" about the steps of the topic */
  function rkScript(t, holes) {
    return holes.map(function (h, i) { return (i ? 'רשמתי. ועוד משהו שאני חושבת: ' : '') + rkAsks(h); })
      .concat((t.subs || []).slice(0, 3).map(function (s) { return 'ואיך זה מתחבר ל״' + s.title + '״? אני מחפשת את הקשר.'; }), ['ולמה זה ככה? מה היה קורה אם זה לא היה נכון?', 'תודה! יש עוד משהו שחשוב שאדע?']);
  }
  function rkMine(S) { return S.log.filter(function (x) { return x.who === 'me'; }); }
  function rkBook(S) { return S.log.map(function (x) { return x.note; }).filter(Boolean).slice(-20); }      /* as many as the service reads */
  function rkSaid(S, n) { return S.log.slice(-n).map(function (x) { return { who: x.who, text: x.text }; }); }
  /* dictation, by the browser: the words come into the line, and are sent like words that were typed */
  function rkMic(b, ta, say) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null;
    function stop() {
      if (!rec) return; var r = rec; rec = null; r.onresult = r.onerror = r.onend = null;      /* a last result that comes after the words were sent would write them again */
      try { r.stop(); } catch (e) { /* it has stopped */ }
      b.setAttribute('aria-pressed', 'false'); say('');
    }
    if (!SR) { b.remove(); return stop; }
    b.addEventListener('click', function () {
      if (rec) { stop(); return; }
      var r = rec = new SR(), base = ta.value ? ta.value.replace(/\s*$/, ' ') : '';
      r.lang = 'he-IL'; r.interimResults = true; r.continuous = true;
      r.onresult = function (e) { var s = '', i; for (i = 0; i < e.results.length; i++) s += e.results[i][0].transcript; ta.value = base + s; ta.dispatchEvent(new Event('input')); };
      r.onerror = function (e) { stop(); if (e.error !== 'no-speech' && e.error !== 'aborted') say(e.error === 'not-allowed' ? 'הדפדפן לא קיבל אישור להשתמש במיקרופון. אפשר לכתוב.' : 'ההקלטה לא עובדת עכשיו בדפדפן הזה. אפשר לכתוב.'); };
      r.onend = stop;
      try { r.start(); b.setAttribute('aria-pressed', 'true'); say('אפשר לדבר. לחיצה נוספת על המיקרופון עוצרת.'); } catch (e) { stop(); }
    });
    return stop;
  }
  function rkFrame(x) { return { close: rkHref(x.c.id, x.t.id), title: x.t.title, fig: rkFace(), cls: 'rk-talk' }; }
  function rkTeach(x) {
    var D = RK.d, MIN = D.minTurns || 3, o = rkFrame(x), at = location.hash, S = rkTalks().t[x.id], fresh = !S, P, log, fin, form, ta, send, tip, mic, leave, persona, holes, script, busy = false;
    if (fresh && RK.go !== x.id) { instead(o.close); return; }      /* an address of a talk that is over: her place */
    if (fresh && RK.chk) { focus(o, '<p class="app-load">ריקי מגיעה…</p>'); RK.chk.then(function () { if (location.hash === at) rkTeach(x); }); return; }
    RK.go = '';
    /* on a touch keyboard Enter is the only way to start a new line, so there only the button sends */
    var touch = !!(window.matchMedia && matchMedia('(pointer:coarse)').matches && !matchMedia('(hover:hover)').matches);
    if (fresh) S = { mode: RK.be.ready ? 'ai' : 'self', pid: rkWho(x).id, log: [], asked: [], step: 1, mood: 'curious', draft: '' };
    persona = rkPersona(S.pid); holes = rkHoles(x.t, persona.id); script = rkScript(x.t, holes);
    if (fresh) {
      S.log.push({ who: 'riki', text: 'היי, אני ריקי, ' + persona.who.replace(/,.*$/, '') + '. ' + rkAsks(holes[0]) });
      S.asked.push({ hole: holes[0] ? holes[0].id : null, q: S.log[0].text });
    } else if (S.log[S.log.length - 1].who === 'me') {      /* it was left before she answered: what was written waits to be sent again */
      S.draft = S.log.pop().text; if (S.mode === 'self') S.asked[S.asked.length - 1].a = null;
    }
    focus(o, '<div class="rk-log" role="log" aria-label="השיחה עם ריקי"></div><div class="rk-fin"></div><form class="rk-say"><div class="rk-box"><label class="sr" for="rk-in">ההסבר שלך לריקי</label>' +
      '<textarea id="rk-in" rows="1" placeholder="להסביר לריקי…"' + (touch ? ' enterkeyhint="enter"' : '') + '></textarea>' +
      '<button type="button" class="rk-mic" aria-pressed="false" aria-label="לדבר במקום לכתוב" title="לדבר במקום לכתוב">' + ic('mic') + '</button><button type="submit" class="btn" data-rk-send' + (touch ? '' : ' title="Enter שולח, Shift+Enter שורה חדשה"') + '>' + ic('send') + '<span>לשלוח</span></button></div><p class="rk-tip" role="status"></p></form>');
    leave = LEAVE; LEAVE = function () { mic(); keep(); window.removeEventListener('pagehide', keep); P.classList.remove('on', 'long'); leave(); RK.S = null; };
    RK.S = S; window.addEventListener('pagehide', keep);
    P = APP.querySelector('.player'); log = P.querySelector('.rk-log'); fin = P.querySelector('.rk-fin'); form = P.querySelector('.rk-say'); ta = form.querySelector('textarea'); send = form.querySelector('[data-rk-send]'); tip = form.querySelector('.rk-tip');
    mic = rkMic(form.querySelector('.rk-mic'), ta, say);
    P.classList.add('long');
    function keep() { if (RK.S !== S || S.over) return; S.draft = ta.value; S.at = Date.now(); rkKeep(x.id, S.log.length > 1 || S.draft.trim() ? S : null); }
    function say(t) { tip.innerHTML = held(esc(t || (S.mode === 'ai' ? 'לא כותבים כאן מידע אישי, מסווג או מבצעי.' : 'תרגול עצמי: ריקי שואלת שאלות קבועות, ובסוף משווים להסבר הנכון.'))); }
    function grow() { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; }
    function line(m) {
      return '<div class="rk-l ' + (m.who === 'me' ? 'me' : 'her') + '"><span class="sr">' + (m.who === 'me' ? 'ההסבר שלך:' : 'ריקי:') + '</span><p>' + prose(m.text) + '</p>' +
        (m.note ? '<p class="rk-nt">' + ic('book') + '<span>במחברת: ' + prose(m.note) + '</span></p>' : '') + '</div>';
    }
    /* the way to finish comes with the third explanation, under the last words. Until then the bar says how many are left */
    function under() {
      var k = rkMine(S).length;
      far(MIN, Math.min(k, MIN), k >= MIN ? 'אפשר לסיים' : MIN - k === 1 ? 'עוד הסבר אחד' : 'עוד ' + (MIN - k) + ' הסברים');
      P.classList.toggle('on', S.log.length > 1);
      fin.innerHTML = k >= MIN && !busy ? '<button type="button" class="btn ghost" data-rk="finish">לסיים ולראות מה ריקי הבינה</button>' : '';
    }
    function down(how) { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: how || smooth() }); }
    function add(m) { S.log.push(m); log.insertAdjacentHTML('beforeend', line(m)); log.lastChild.classList.add('new'); }
    function gone(q) { [].forEach.call(log.querySelectorAll(q), function (e) { e.remove(); }); }
    /* what fn adds or takes away moves the lines that stand there: they go from where they are seen now to their new place, and do not
       jump (.up in fx.css). The page is sent to its end before they are, so their way does not count in its height */
    function moves(fn) {
      var a = log.firstElementChild, y = a.getBoundingClientRect().top;
      fn(); log.classList.remove('up'); y -= a.getBoundingClientRect().top; down();
      if (Math.abs(y) > 1) { log.style.setProperty('--up', y + 'px'); log.classList.add('up'); }
    }
    log.innerHTML = S.log.map(line).join(''); ta.value = S.draft || ''; rkMood(S.mood); say(''); under(); grow(); down('auto');
    ta.addEventListener('input', function () { grow(); if (ta.value.length <= RK_LONG && tip.hasAttribute('data-long')) { tip.removeAttribute('data-long'); say(''); } });
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !touch && !e.isComposing) { e.preventDefault(); submit(); } });
    form.addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });      /* the line keeps the focus, and a phone its keyboard */
    form.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
    function submit() {
      var msg = ta.value.trim(); if (!msg || busy) return;
      if (msg.length > RK_LONG) { tip.setAttribute('data-long', ''); say('זה ארוך מדי לפעם אחת. כדאי לחלק לשני הסברים.'); return; }
      mic(); moves(function () { ta.value = ''; grow(); tell(msg); });
    }
    function tell(msg) {
      var before = rkSaid(S, 20);
      busy = true; send.disabled = true; gone('.err'); add({ who: 'me', text: msg }); under(); keep();
      log.insertAdjacentHTML('beforeend', '<div class="rk-l her wait"><span class="sr">ריקי חושבת</span><i></i><i></i><i></i></div>'); rkMood('curious');
      if (S.mode === 'self') {
        var q = S.asked[S.asked.length - 1]; if (q && q.a == null) q.a = msg;
        setTimeout(function () {
          if (RK.S !== S) return;
          var i = S.step++, t = script[i] || 'הבנתי. יש עוד משהו?'; S.asked.push({ hole: i < holes.length ? holes[i].id : null, q: t });
          answer({ who: 'riki', text: t }, i < holes.length ? 'curious' : 'happy');
        }, 450);
        return;
      }
      rkCall('turn', { chapter: x.c.id, topic: x.t.id, persona: persona.id, history: before, notebook: rkBook(S), message: msg }, 70000).then(function (r) {
        if (RK.S === S) answer({ who: 'riki', text: String(r.say || '').trim() || 'אה. אפשר עוד קצת?', note: String(r.note || '').trim() || undefined }, r.emotion);
      }, function (e) {
        if (RK.S !== S) return;
        var c = e.code || '', off = /^quota_/.test(c) || c === 'not_configured' || rkIsAccount(c), acts = (rkIsAccount(c) ? rkStep(c) : '') + (off ? '<button type="button" class="btn ghost" data-rk="toself">להמשיך בתרגול עצמי</button>' : '');
        busy = false; send.disabled = false;
        if (off) rkOff(c);
        moves(function () {                      /* it did not reach her: the words go back to the line */
          gone('.wait'); S.log.pop(); log.querySelector('.rk-l:last-child').remove();
          if (!ta.value) ta.value = msg; grow(); under(); keep();
          log.insertAdjacentHTML('beforeend', '<div class="rk-l her err" role="alert"><p>' + esc(rkErr(e)) + (off || c === 'refused' ? '' : ' מה שכתבת חזר לשורה, ואפשר לשלוח שוב.') + '</p>' + (acts ? '<div class="acts">' + acts + '</div>' : '') + '</div>');
        });
        if (!touch) ta.focus({ preventScroll: true });
      });
    }
    function answer(m, mood) {
      busy = false; send.disabled = false; S.mood = mood || 'curious'; rkMood(S.mood);
      moves(function () { gone('.wait'); add(m); under(); }); keep();
      if (!touch) ta.focus({ preventScroll: true });
    }
    APP.onclick = function (e) {
      var b = e.target.closest('[data-rk]'), k = b && b.getAttribute('data-rk'), msg;
      if (k === 'finish') { if (S.mode === 'ai') rkJudge(x, S, persona, holes); else rkSelf(x, S, persona, holes); }
      else if (k === 'toself') {                 /* the same talk goes on: from here she asks what was prepared */
        S.mode = 'self';
        if (rkMine(S).length) { S.asked[0].a = rkMine(S)[0].text; S.asked.push({ hole: null, q: S.log[S.log.length - 1].text }); }
        gone('.err'); say(''); msg = ta.value.trim(); if (msg) submit(); else if (!touch) ta.focus();
      }
    };
    if (!touch) ta.focus({ preventScroll: true });
  }

  /* ---------- how it ended ---------- */
  function rkRecord(x, S, res) {
    var st = rkLoad(), r = st.topics[x.id] || { n: 0, hist: [] }, now = new Date().toISOString(), prev = r.best != null ? +r.best : null;
    var entry = { d: now, score: res.score, holes: [res.holesFixed, res.holesTotal], quiz: [res.quizOk, res.quizTotal], persona: S.pid, mode: S.mode, pass: !!res.pass };
    r.n = (r.n || 0) + 1; r.hist = (r.hist || []).concat([entry]).slice(-12); r.last = { t: now, persona: S.pid, mode: S.mode, score: res.score };
    if (S.mode === 'ai') { r.best = Math.max(r.best || 0, res.score); if (res.pass && !r.proven) r.proven = now; } else r.self = res.score;
    r.gaps = res.gaps || [];
    st.topics[x.id] = r; put(RK_KEY, st);
    S.over = true; rkKeep(x.id, null); delete RK.who[x.id];
    rvAct(3, Math.round(res.score * 40) + (res.pass ? 20 : 0));           /* a whole talk is retrieval practice: it counts for the day */
    return prev;
  }
  /* the end of a talk: how well she understood, the button to what is missing, and what is behind the number in rows that open */
  function rkEnd(x, e, gaps) {
    var again = [rkHref(x.c.id, x.t.id), 'ללמד שוב'];
    e.go = gaps.length && !e.ok ? [rkLessonHref(x.c.id, gaps[0].anchor), 'לקרוא את מה שחסר'] : [SYS_LINKS.riki, 'ללמד עוד נושא'];
    e.or = gaps.length && !e.ok ? again : onward(state()); e.kind = e.ok ? 'done' : 'again';
    ended(rkFrame(x), e); rkMood(e.ok ? 'happy' : 'curious');
  }
  function rkRow(ok, h, small, p, href) { return '<li class="' + (ok ? 'ok' : 'no') + '"><b>' + h + '</b>' + (small ? '<small>' + small + '</small>' : '') + (p || href ? '<p>' + (p || '') + (href ? ' <a class="link" href="' + href + '">לצעד בנושא</a>' : '') + '</p>' : '') + '</li>'; }
  function rkJudge(x, S, persona, holes) {
    var at = location.hash, o = rkFrame(x);
    focus(o, '<div class="done-s rk-exam" role="status"><h1>ריקי נבחנת עכשיו</h1><p>היא עונה על בוחן קצר רק ממה שרשמה במחברת, ושופט נפרד קורא את כל השיחה.</p><p class="rk-dots" aria-hidden="true"><i></i><i></i><i></i></p></div>');
    heading(); var box = APP.querySelector('.rk-exam');
    rkCall('judge', { chapter: x.c.id, topic: x.t.id, persona: persona.id, history: rkSaid(S, 40), notebook: rkBook(S) }, 150000).then(function (r) {
      if (location.hash !== at || !box.isConnected) return;
      var H = r.holes || [], Q = r.quiz || [], fixed = H.filter(function (h) { return h.closed; }).length, right = Q.filter(function (q) { return q.ok; }).length, score = +r.score || 0, prev, gaps;
      gaps = H.filter(function (h) { return !h.closed; }).map(function (h) { return { kind: 'hole', text: h.belief, anchor: h.anchor }; }).concat(Q.filter(function (q) { return !q.ok; }).map(function (q) { return { kind: 'quiz', text: q.q, anchor: q.anchor }; }));
      prev = rkRecord(x, S, { score: score, pass: !!r.pass, holesFixed: fixed, holesTotal: H.length, quizOk: right, quizTotal: Q.length, gaps: gaps });
      rkEnd(x, { ok: !!r.pass, h: r.pass ? 'ריקי הבינה' : 'ריקי עוד לא הבינה הכול',
        p: ['רמת ההבנה: ' + pct(score) + '%' + (prev == null ? '.' : pct(score) > pct(prev) ? ', לעומת ' + pct(prev) + '% בשיא הקודם.' : pct(score) < pct(prev) ? '. השיא שלך נשאר ' + pct(prev) + '%.' : ', כמו השיא הקודם.')],
        more: '<div class="rk-words">' + [['מה עבד', r.worked], ['מה חסר', r.missing], ['הצעד הבא', r.next]].map(function (w) { return w[1] ? '<p><b>' + w[0] + ':</b> ' + prose(w[1]) + '</p>' : ''; }).join('') + '</div>',
        folds: fold('הטעויות של ריקי', fixed + ' מתוך ' + H.length + ' תוקנו', '<ol class="ex-rev">' + H.map(function (h) {
          return rkRow(h.closed, prose(h.belief), h.closed ? 'תוקנה' : 'עוד לא תוקנה', h.closed ? (h.quote ? 'ההסבר שלך: ״' + prose(h.quote) + '״' : '') : prose(h.fix), h.closed ? '' : rkLessonHref(x.c.id, h.anchor));
        }).join('') + '</ol>') + fold('הבוחן מהמחברת', right + ' מתוך ' + Q.length, '<ol class="ex-rev">' + Q.map(function (q) {
          return rkRow(q.ok, prose(q.q), 'ריקי: ' + prose(q.riki || 'אין לי את זה במחברת'), q.ok ? '' : 'התשובה: ' + prose(q.a), q.ok ? '' : rkLessonHref(x.c.id, q.anchor));
        }).join('') + '</ol>') }, gaps);
    }, function (e) {
      if (location.hash !== at || !box.isConnected) return;
      focus(o, '<div class="done-s"><h1>הבדיקה לא הצליחה</h1><p>' + esc(rkErr(e)) + ' השיחה נשמרה, ואפשר לבדוק שוב.</p><div class="acts"><button type="button" class="btn" data-rk="rejudge">לבדוק שוב</button><button type="button" class="lnk" data-rk="alone">לבדוק את עצמי במקום</button></div></div>');
      heading();
      APP.onclick = function (ev) { var b = ev.target.closest('[data-rk]'), k = b && b.getAttribute('data-rk'); if (k === 'rejudge') rkJudge(x, S, persona, holes); else if (k === 'alone') rkSelf(x, S, persona, holes); };
    });
  }
  /* without her service the learner is the judge, one thing at a time: first every mistake of hers, with what was said to it beside the
     right explanation, then the questions she would have been asked, answered from memory */
  function rkSelf(x, S, persona, holes) {
    var o = rkFrame(x), list = holes.map(function (h) { return { h: h }; }).concat(x.t.quiz.map(function (q) { return { q: q }; })), n = list.length, i = 0, ask, foot, P;
    S.mode = 'self';
    focus(o, '<div class="ask" id="ask"></div><div class="pfoot" id="pfoot"></div>');
    P = APP.querySelector('.player'); P.classList.add('on'); ask = document.getElementById('ask'); foot = document.getElementById('pfoot');
    var leave = LEAVE; LEAVE = function () { P.classList.remove('on', 'long'); leave(); };
    function said(h) {
      var a = (S.asked.filter(function (y) { return y.hole === h.id; })[0] || {}).a;
      return a || rkMine(S).map(function (y) { return y.text; }).join(' ').slice(0, 400);
    }
    function rate(say, l) { return '<div class="rate" role="group" aria-label="' + say + '"><span>' + say + '</span>' + l.map(function (y) { return '<button type="button" class="btn ghost sm" data-v="' + y[0] + '">' + y[1] + '</button>'; }).join('') + '</div>'; }
    function draw(shown) {
      var y = list[i], h = y.h;
      if (h) {
        ask.innerHTML = '<p class="kick">ריקי חשבה</p><h3 class="q-t">״' + prose(h.belief.replace(/\.$/, '')) + '״</h3><div class="fb" data-own><b>ההסבר שלך</b><p>' + prose(said(h)) + '</p><b>ההסבר הנכון</b><p>' + prose(h.fix) + '</p></div>';
        foot.innerHTML = rate('ההסבר שלך תיקן את הטעות?', [[1, 'כן'], [0.5, 'חלקית'], [0, 'לא']]);
      } else {
        if (shown) ask.insertAdjacentHTML('beforeend', '<div class="fb" data-own><b>התשובה</b><p>' + prose(y.q.a) + '</p></div>');
        else ask.innerHTML = '<p class="kick">שאלה מהבוחן של ריקי. מה היית עונה?</p><h3 class="q-t">' + prose(y.q.q) + '</h3>';
        foot.innerHTML = shown ? rate('ידעת לענות?', [[1, 'ידעתי'], [0, 'לא ידעתי']]) : '<button type="button" class="btn" data-rk="show">לתשובה</button>';
      }
      far(n, i, (i + 1) + ' מתוך ' + n);
      if (shown) { fits(true); foot.querySelector('button').focus({ preventScroll: true }); } else { window.scrollTo(0, 0); fits(); heading(); }
    }
    foot.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.getAttribute('data-rk') === 'show') { draw(true); return; }
      list[i].v = +b.getAttribute('data-v'); i++;
      if (i < n) draw(); else sum();
    };
    function sum() {
      function mean(a) { return a.length ? a.reduce(function (m, y) { return m + y.v; }, 0) / a.length : 0; }
      var H = list.filter(function (y) { return y.h; }), Q = list.filter(function (y) { return y.q; }), low = list.filter(function (y) { return y.v < 1; }), score = H.length && Q.length ? (mean(H) + mean(Q)) / 2 : mean(list), res, was = (x.r || {}).self;
      res = { score: Math.round(score * 100) / 100, pass: false, holesFixed: H.filter(function (y) { return y.v === 1; }).length, holesTotal: H.length, quizOk: Q.filter(function (y) { return y.v === 1; }).length, quizTotal: Q.length,
        gaps: low.map(function (y) { return y.h ? { kind: 'hole', text: y.h.belief, anchor: y.h.anchor } : { kind: 'quiz', text: y.q.q, anchor: y.q.anchor }; }) };
      rkRecord(x, S, res);
      rkEnd(x, { ok: res.score >= 0.75, h: res.score >= 0.75 ? 'נראה טוב' : 'יש מה לחזק', p: ['הערכה עצמית: ' + pct(res.score) + '%' + (was == null || pct(was) === pct(res.score) ? '.' : ', לעומת ' + pct(was) + '% בפעם הקודמת.')],
        note: 'הערכה עצמית לא נכנסת לרמת ההבנה. כשריקי מחוברת, שופט נפרד בודק את ההסבר.',
        folds: low.length ? fold('מה לחזק', low.length === 1 ? 'דבר אחד' : low.length + ' דברים', '<ol class="ex-rev">' + low.map(function (y) { return y.h ? rkRow(false, prose(y.h.belief), '', prose(y.h.fix), rkLessonHref(x.c.id, y.h.anchor)) : rkRow(false, prose(y.q.q), '', prose(y.q.a), rkLessonHref(x.c.id, y.q.anchor)); }).join('') + '</ol>') : '' }, res.gaps);
    }
    draw();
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
    window.STAFF_CFG.base = SYS_LINKS.staff + '/'; window.STAFF_CFG.site = '../'; window.STAFF_CFG.dash = SYS_LINKS.admin; window.STAFF_CFG.view = VIEW_HASH; window.STAFF_CFG.heard = staffHeard;
    window.STAFF_CFG.back = function () { return !!BACK; };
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
    APP.innerHTML = bar(pr) + '<main class="wrap stf" id="main"><div id="stf" aria-busy="true"><p class="app-load">טוען את מערכת המפקדים…</p></div></main>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>' + tabbar(pr);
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
    var s = state(), pr = practice(s);
    APP.innerHTML = bar(pr) + '<main class="wrap adm" id="main"><div id="adm" aria-busy="true"><p class="app-load">טוען את לוח הבקרה…</p></div></main>' + tabbar(pr);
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
  /* the address of an account, or its user name when it signs in with one (campus/auth.js) */
  function mailOf(e) { var A = window.CampusAuth; return A && A.mail ? A.mail(e) : e || ''; }
  function errText(e) { var A = window.CampusAuth; return (e && e.text) || (A && A.explain ? A.explain(e) : 'משהו לא עבד. כדאי לנסות שוב בעוד רגע.'); }
  function dateOf(at) { var t = Date.parse(at); return isFinite(t) ? fmtT(t, { day: 'numeric', month: 'numeric', year: 'numeric' }) : ''; }

  /* ---------- forms: the fields of a questionnaire kept in the database, in the shape of the registration form ----------
     [{key, label, type: text | textarea | number | select, required, options, max, min, help}] (campus_private.check_form).
     fField draws one, fRead returns the answers or marks what is missing, fFail shows the server's answer by its field. */
  function fField(d, v, pre) {
    var id = pre + d.key, a = ' id="' + esc(id) + '" name="' + esc(d.key) + '"' + (d.required ? ' aria-required="true"' : '') + (d.help ? ' aria-describedby="' + esc(id) + 'h"' : '');
    var inp = d.type === 'select'
      ? '<span class="fsel"><select class="in"' + a + '><option value="">בחירה…</option>' + (d.options || []).map(function (o) { return '<option' + (String(v) === String(o) ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>' + ic('chev') + '</span>'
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

  /* ---------- the account of the learner: who they are, their roles, and editing it [core] ----------
     On the screens of the settings, and on the progress in the in-person course. Read from the account, and saved to it
     (campus.register, as on the account page). */
  var ENR = { requested: ['ממתינה לאישור', 'sun'], approved: ['אושרה', 'ok'], rejected: ['לא אושרה', 'coral'], withdrawn: ['בוטלה', ''], removed: ['הוסרה על ידי סגל הקורס', 'coral'], staff: ['בסגל הקורס', 'ok'] };
  var STAFF_W = { admin: 'מנהל/ת', lead: 'סגל בכיר', commander: 'מפקד/ת אישי/ת', lecturer: 'מרצה' };
  function myRoles(m) {
    var rows = [], z = (m && m.campus) || {};
    if (m.is_admin) rows.push(['קמפוס חלל', 'מנהל/ת מערכת', '']);
    (z.owner_of || []).forEach(function (id) { var o = COURSES[id]; rows.push([o ? o.n || o.name : id, 'אחראי/ת קורס', '']); });
    if (z.commander) rows.push(['קמפוס חלל', 'מנהל/ת' + (+z.team ? ', ' + (+z.team === 1 ? 'אדם אחד' : +z.team + ' אנשים') : ''), '']);
    (m.staff || []).forEach(function (r) { rows.push(['קורס פרונטלי, ' + r.cohort, STAFF_W[r.role] || r.role, '']); });
    (m.enrollments || []).forEach(function (e) {
      var st = ENR[e.status] || [e.status, ''];
      if (e.status === 'staff' && (m.staff || []).some(function (r) { return r.cohort_id === e.cohort_id; })) return;
      rows.push(['קורס פרונטלי, ' + e.cohort, st[0], st[1]]);
    });
    return rows.length ? '<div class="me-in"><small>התפקידים שלי</small><ul>' + rows.map(function (r) { return '<li><span>' + esc(r[0]) + '</span><span class="chip ' + r[2] + '">' + esc(r[1]) + '</span></li>'; }).join('') + '</ul></div>' : '';
  }
  /* who is shown my progress (the user: managers see the progress and the results of the practice exams, 2026-12-24): the learner is told who they are, and what they see */
  var CMD_SEE = 'את ההתקדמות שלך בקורסים הדיגיטליים, ימי הלימוד האחרונים, הרצף, והתוצאה הטובה ביותר שלך בכל מבחן תרגול. את התשובות עצמן לא רואים.';
  function myCommanders(m) {
    var names = (((m && m.campus) || {}).commanders || []).map(function (c) { return String((c && c.name) || '').trim(); }).filter(Boolean);
    return names.length ? '<div class="me-in" id="myCmd"><small>' + (names.length === 1 ? 'המנהל/ת שלי בקמפוס' : 'המנהלים שלי בקמפוס') + '</small><p class="my-cmd"><b>' + esc(names.join(', ')) + '</b></p>' +
      '<p class="rv-dim">' + (names.length === 1 ? 'רואה' : 'רואים') + ' ' + CMD_SEE + '</p></div>' : '';
  }
  var MY_BASE = [{ key: 'full_name', label: 'שם מלא', required: true, max: 80, autocomplete: 'name' },
    { key: 'phone', label: 'טלפון נייד (לא חובה)', max: 20, input: 'tel', dir: 'ltr', autocomplete: 'tel', placeholder: '0501234567' }];
  function myAcct() {
    var m = MY.me, p = (m && m.profile) || {}, name = String(p.full_name || p.display_name || '').trim() || (hint() || {}).n || '', page = '../account/index.html';
    var out = '<button class="btn ghost sm" type="button" data-my="out">יציאה מהחשבון</button>';
    if (MY.st === 'load') return '<p class="rv-dim">טוען את הפרטים מהחשבון…</p>';
    if (MY.st === 'err') return '<p><b>הפרטים לא נטענו</b></p><p class="rv-dim">לא הצלחנו להגיע לחשבון כרגע. ההתקדמות נשמרת כרגיל.</p><div class="me-acts"><button class="btn ghost sm" type="button" data-my="again">לנסות שוב</button></div>';
    if (MY.st === 'out' || !m) return '<p><b>עוד לא נכנסת לחשבון</b></p><p class="rv-dim">הפרטים האישיים נשמרים בחשבון.</p><div class="me-acts"><a class="btn pri sm" href="' + page + '">כניסה</a></div>';
    var mail = '<bdi>' + esc(mailOf(m.email)) + '</bdi>';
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
    return '<div class="me-id"><span class="av big" aria-hidden="true">' + esc(first(name) || '·') + '</span><span class="grow"><b>' + esc(name) + '</b><small>' + mail + '</small></span></div>' +
      (kv.length ? '<dl class="me-kv">' + kv.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>' : '') + myRoles(m) + myCommanders(m) +
      '<div class="me-acts"><button class="btn ghost sm" type="button" data-my="edit">' + ic('edit') + 'עריכת הפרטים</button>' + (window.CampusAuth && window.CampusAuth.isUser && window.CampusAuth.isUser(m.email) ? '<a class="btn ghost sm" href="' + page + '#password">החלפת סיסמה</a>' : '') + out + '</div>' +
      '<p class="rv-dim">' + (SP.sys ? 'את הפרטים רואים מנהלי הקמפוס ומפקדי הקורס שלך.' : 'את הפרטים רואים מנהלי הקמפוס. אחראי/ת קורס ומנהל/ת רואים רק שם, מייל והתקדמות, ומנהל/ת גם את תוצאות מבחני התרגול.') + '</p>';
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
  function myPress(e) {
    var b = e.target.closest && e.target.closest('button[data-my]'), w = b && b.getAttribute('data-my');
    if (w === 'edit') { MY.edit = true; MY.said = null; paintMy(); }
    else if (w === 'cancel') { MY.edit = false; MY.said = null; paintMy(); }
    else if (w === 'again') { MY.st = 'load'; MY.said = null; paintMy(); acct(true).then(function () { paintMy(); }); }
    else if (w === 'out' && window.CampusAuth && window.CampusAuth.signOut) { b.disabled = true; window.CampusAuth.signOut(); }
  }
  function myLoad() { var at = location.hash; acct(false).then(function () { if (location.hash === at && !MY.edit) paintMy(); }); }

  /* ---------- "my progress" (#/me) [core] ----------
     A mirror (the user, 2026-12-24): how far I am is seen at once, and nothing crowds the eye. One course at a time. It is a real
     constellation, and every chapter is a star of it, with its name beside it (sky.js). The words at its side say each thing once: how
     much of the course, how the practice exams went, how much is still remembered, this week and the days in a row, then the next step
     and the one button. The names of the courses stand above them, and a press on one changes the sky and the words in place. */
  var SKYJS = null, MINE = {};                   /* MINE: the course that was chosen here, and the one the learner was in then. When they go on to another one, that one is shown */
  function skyJs() {
    if (!SKYJS) {
      SKYJS = new Promise(function (ok, no) {
        var sc = document.createElement('script'); sc.src = 'sky.js'; sc.onload = function () { ok(window.CampusSky); }; sc.onerror = function () { SKYJS = null; no(new Error('sky.js')); };
        document.head.appendChild(sc);
      });
    }
    return SKYJS;
  }
  /* a course as its learner did it. ch: its chapters in order, also those in preparation: k (sky.js), p how much of its topics, res the result of its practice
     exam, mem how much of its questions is remembered today (three answers at least, else it says nothing), m the same as a light, now: the
     learner is in it. weak: the one chapter that is most worth a review */
  function myCourse(s, o) {
    return inCourse(o, function () {
      var now = Date.now(), sun = new Date(now), at = !away(o) && anyStarted(s) ? nowStep(s).ch : null, seenOp = openSeen(), kept = {}, all = [0, 0], ex = [], m = { id: o.id, n: o.name, of: 0, dn: 0, far: howFar(s, C.chapters), full: 0, part: 0, wk: 0, ch: [], weak: null };
      sun.setHours(0, 0, 0, 0); sun.setDate(sun.getDate() - sun.getDay());
      Object.keys(s.cards || {}).forEach(function (id) {
        var c = s.cards[id], r, k; if (!c || !c.last || !c.S || CH_OF[c.topic] !== o) return;
        r = retr(daysFrom(c.last, now), c.S); k = kept[c.topic] = kept[c.topic] || [0, 0]; k[0] += r; k[1]++; all[0] += r; all[1]++;
      });
      C.parts.forEach(function (P) { m.ch = m.ch.concat(stations(P)); });
      m.ch = m.ch.sort(function (a, b) { return (+a.num || 0) - (+b.num || 0); }).map(function (c) {
        if (c.soon) return { num: c.num, n: c.short, k: 'soon', p: 0, m: 0 };
        var p = progress(s, c), t = s.topics[c.id] || {}, q = t.test, k = kept[c.id], fast = fastOf(s, c.id), x = { id: c.id, num: c.num, n: c.short, dn: goneOf(s, c), of: p.of, p: howFar(s, [c]).f };
        x.res = q && q.of ? Math.round(100 * q.score / q.of) : q && q.pct != null ? Math.round(q.pct) : null;
        x.mem = k && k[1] > 2 ? k[0] / k[1] : null; x.m = x.mem == null ? 1 : Math.max(0, Math.min(1, (x.mem - 0.6) / 0.3));
        x.k = p.passed ? 'full' : x.dn || p.started || seenOp[c.id] || Object.keys(fast).length ? 'part' : 'none'; x.now = c === at && !p.passed;
        x.low = x.k === 'none' ? 0 : x.mem != null && x.mem < 0.8 ? 1 - x.mem : x.res != null && x.res < 80 && (t.miss || []).length ? 0.1 - x.res / 1000 : 0;
        if (x.low && (!m.weak || x.low > m.weak.low)) m.weak = x;
        m.of += x.of; m.dn += x.dn; if (x.k === 'full') m.full++; if (x.k === 'part') m.part++; if (x.res != null) ex.push(x.res);
        c.lessons.forEach(function (L) { var d = lessonRec(s, c.id, L.id).done || quick(s) && fast[L.id]; if (typeof d === 'string' && new Date(d) >= sun) m.wk++; });
        return x;
      });
      bigs().forEach(function (b) { var e = bigRec(s, b); if (e.at) ex.push(bestOf(e)); });
      m.on = m.dn || m.part || m.full; m.exams = ex.length; m.avg = ex.length ? Math.round(ex.reduce(function (a, b) { return a + b; }) / ex.length) : null; m.mem = all[1] > 2 ? Math.round(100 * all[0] / all[1]) : null;
      return m;
    });
  }
  function mySay(m) {                            /* the chapters in one sentence, and the time that is left */
    var on = m.ch.filter(function (x) { return x.k !== 'soon'; }).length, a = [];
    if (!m.dn && !m.full) return 'הנושא הראשון ידליק את הכוכב הראשון.';
    if (m.full === on) return on < m.ch.length ? 'כל הפרקים שנפתחו הושלמו.' : 'כל הפרקים הושלמו.';
    if (m.full) a.push(m.full === 1 ? 'פרק אחד הושלם' : m.full + ' פרקים הושלמו');
    if (m.part) a.push(m.full ? (m.part === 1 ? 'ואחד באמצע' : 'ו-' + m.part + ' באמצע') : m.part === 1 ? 'פרק אחד באמצע' : m.part + ' פרקים באמצע');
    return a.join(', ') + '. ' + (m.far.n ? leftSay(m.far.left) : examsLeft(m.far.ex)) + '.';
  }
  /* what stands under the name of a chapter: its exam, how much of it, or what is left. view: a commander reads it */
  function myState(x, weak, view) {
    var res = x.res != null ? 'מבחן ' + x.res : '';
    if (weak) return (res ? res + ', ' : '') + 'כדאי לחזור';
    return x.k === 'soon' ? 'בהכנה' : x.k === 'full' ? res || 'הושלם' : x.k === 'none' ? '' : x.dn === x.of && x.of ? res || 'נשאר מבחן התרגול' : x.p ? inPc(x.p) + '%' : view ? 'התחיל' : 'התחלת';
  }
  /* what is next: s a quiet line, h what it is, b and u the one button */
  function myNext(s, m) {
    var o = COURSES[m.id];
    if (!SP.sys && away(o)) return { s: 'הקורס הפרונטלי שלך', h: 'ההתקדמות שלך נמצאת במערכת הקורס', b: 'למערכת הקורס', u: SYS_LINKS.me };      /* [Apollo adaptation] learnt in its system: what was learnt here before stays, and the rest is there */
    return inCourse(o, function () {
      var e = exsNow(), x = e ? sysLead(s) : step(s), n = nowStep(s), on = !e && !x.all && n.L && stageNow(s, n.ch) === 'open' ? n.ch : null;      /* on: a chapter that was not opened yet is next: it has the name that stands at its star */
      if (!e && waitsExam(s, n.ch)) return { s: 'מבחן התרגול של פרק ' + n.ch.num + ' עוד סגור', h: 'בינתיים התרגול היומי שומר את החומר טרי', b: x.b, u: x.u };
      return !e && !m.on || on ? { s: m.on ? 'הפרק הבא' : 'הפרק הראשון', h: (m.on ? on : o.chapters[0]).short, b: x.b, u: x.u } : x.all ? { h: x.p, b: x.b, u: x.u } : { s: x.p.replace(/\.$/, ''), h: x.h, b: x.b, u: x.u };
    });
  }
  function myWords(s, m, n) {                    /* n: myNext(), or none where a commander reads it */
    var o = COURSES[m.id], run = m.sys ? m.run : streak(s), f = [], goal = m.sys ? '' : goalText(s, o);
    if (m.avg != null) f.push([m.exams > 1 ? 'ממוצע במבחנים' : 'במבחן התרגול', m.avg]);
    if (m.mem != null) f.push(['נשאר בזיכרון', m.mem + '%']);
    if (m.dn || m.full) f.push([m.wk === 1 ? 'נושא השבוע' : 'נושאים השבוע', m.wk]);
    if (m.dn || m.full || run > 1) f.push([run === 1 ? 'יום ברצף' : 'ימים ברצף', run]);
    return '<h1>' + (m.dn ? m.dn + ' מתוך ' + topicsText(m.of) : m.view ? 'עוד לא הושלם נושא' : m.far.f === 1 ? (m.sys ? 'עברת את כל הפרקים' : 'סיימת את הקורס') : m.on ? 'התחלת את הקורס' : 'עוד לא התחלת') + '</h1><p class="mp-p">' + held(esc(!m.sys && away(o) ? 'מה שלמדת כאן לפני ההצטרפות למחזור.' : mySay(m))) + '</p>' + (goal ? '<p class="mp-p goal">' + esc(goal) + '</p>' : '') +
      (n ? '<div class="mp-n"><p>' + (n.s ? '<small>' + held(esc(n.s)) + '</small>' : '') + '<b>' + held(esc(n.h)) + '</b></p><a class="btn" href="' + n.u + '">' + esc(n.b) + '</a></div>' : '') +
      (f.length ? '<dl class="mp-f">' + f.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' : '');
  }
  /* the chapters. A press on one leads to it on the page of its course, and a commander reads what was done in it (meScreen()) */
  function myMap(m) {
    var to = m.sys ? SYS.course : courseHref(COURSES[m.id]);
    return m.ch.map(function (x) {
      var weak = m.weak === x, st = myState(x, weak, m.view), say = 'פרק ' + x.num + ', ' + x.n + (x.now ? ', כאן עכשיו' : '') + (x.k === 'none' ? ', עוד לא ' + (m.view ? 'התחיל' : 'התחלת') : ', ' + (x.k === 'part' && x.dn && !weak ? topicsText(x.dn) + ' מתוך ' + x.of : st.replace('מבחן ', 'תוצאה במבחן התרגול ')));
      var in_ = '<i aria-hidden="true">' + x.num + '</i><b>' + held(esc(x.n)) + '</b>' + (st ? '<small>' + (x.now && !weak ? '<span>כאן עכשיו, </span>' : '') + esc(st) + '</small>' : ''), at = ' data-ch="' + x.id + '" aria-label="' + esc(say) + '">';
      return '<li class="k-' + x.k + (x.now ? ' k-here' : '') + (weak ? ' k-weak' : '') + '">' + (!x.id || m.view && x.k === 'none' ? '<span>' + in_ + '</span>' : m.view ? '<button type="button"' + at + in_ + '</button>' : '<a href="' + to + '"' + at + in_ + '</a>') + '</li>';
    }).join('');
  }
  function skyNote(sky) { return '<p class="sk-n"><b>' + esc(sky.n) + '</b>כל כוכב הוא פרק: הוא גדל כשמתקדמים, ומתעמעם כשהחומר נשכח.</p>'; }
  function skyTall(o) {                          /* how tall the constellation of a course is for its width (--r, app.css) */
    var x = o.cat.sky.p.map(function (p) { return p[0]; }), y = o.cat.sky.p.map(function (p) { return p[1]; }), M = Math.max, N = Math.min; return (M.apply(0, y) - N.apply(0, y)) / (M.apply(0, x) - N.apply(0, x));
  }
  /* the sky of these chapters comes behind the words, and what was learnt since it was last seen here grows (sky.js). id: under which name the
     sizes of the stars are kept on this browser; none: a commander looks, and nothing is kept */
  function skyOver(main, sky, ch, id) {
    var k = 'campus:sky', kept = ls(k) || {}, u = meNow(), was = kept.acct === u && kept.c || {};
    skyJs().then(function (S) { return S.show(main, sky, ch, { was: id ? was[id] : null, still: still() }); }).then(function (now) {
      if (now && id && JSON.stringify(was[id]) !== JSON.stringify(now)) { was[id] = now; lsSet(k, { acct: u, c: was }); }
    }, function () { /* without its stars the words are here, and so are the chapters */ });
  }
  function myName(m) { return esc(m.n) + (m.far.p ? ' <span>' + m.far.p + '%</span>' : ''); }
  /* the names of the courses this learner is in: one is a line, up to three stand side by side, and more open as a list under the name of the
     one that is shown */
  function myNames(list, id) {
    function row(m, cls) { return '<button type="button" class="' + cls + '" data-mine="' + m.id + '" aria-pressed="' + (m.id === id) + '">' + myName(m) + '</button>'; }
    if (list.length < 2) return '<p class="mp-c">' + (list.length ? myName(list[0]) : '') + '</p>';
    if (list.length < 4) return list.map(function (m) { return row(m, 'mp-c'); }).join('');
    return '<button type="button" class="mp-c" data-mine-open aria-expanded="false" aria-controls="mpMenu" aria-label="' + esc('הקורסים שלי, עכשיו ' + COURSES[id].name) + '">' + esc(COURSES[id].name) + ic('chev') + '</button>' +
      '<div class="menu" id="mpMenu" hidden>' + list.map(function (m) { return row(m, 'menu-i'); }).join('') + '</div>';
  }
  /* who is shown this progress: a learner who has a manager in the campus reads it here */
  function myWho() {
    var at = location.hash;
    acct(false).then(function (a) {
      var p = document.getElementById('myCmd'), n = (((a && a.campus) || {}).commanders || []).map(function (c) { return String((c && c.name) || '').trim(); }).filter(Boolean);
      if (!p || location.hash !== at || !n.length) return;
      p.textContent = (n.length === 1 ? 'המנהל/ת שלך בקמפוס, ' + n[0] + ', רואה ' : 'המנהלים שלך בקמפוס, ' + n.join(' ו') + ', רואים ') + CMD_SEE; p.hidden = false;
    });
  }
  function myScreen() {
    var s = state(), pr = practice(s), stood = APP.querySelector('.mp:not(.sys)'), here = stood && APP.querySelector('.sky-me.on'), L = digCourses().filter(function (o) { return mineOf(s, o); }).map(function (o) { return myCourse(s, o); }), m, sky;
    function has_(id) { return L.filter(function (x) { return x.id === id; })[0]; }
    m = (MINE.c === C.id && has_(MINE.id)) || has_(C.id) || L[0] || null; sky = (m ? COURSES[m.id] : C).cat.sky;
    APP.innerHTML = bar(pr) + '<div class="sky-me" aria-hidden="true"></div><main class="mp" id="main" aria-label="ההתקדמות שלי" style="--r:' + Math.max.apply(0, L.map(function (x) { return skyTall(COURSES[x.id]); }).concat(L.length ? [] : skyTall(C))).toFixed(2) + '"><div class="mp-say">' +
      '<div class="mp-cs" role="group" aria-label="הקורסים שלי">' + myNames(L, m && m.id) + '</div><div class="mp-w" id="mpw" aria-live="polite">' +
      (m ? myWords(s, m, myNext(s, m)) : '<h1>עוד לא התחלת</h1><p class="mp-p">הנושא הראשון ידליק את הכוכב הראשון.</p><div class="mp-n"><a class="btn" href="#/">לבחור קורס</a></div>') +
      '</div><p class="mp-who" id="myCmd" hidden></p></div><ol class="mp-map">' + (m ? myMap(m) : '') + '</ol>' + skyNote(sky) + '</main>' + tabbar(pr);
    if (here) { APP.querySelector('.sky-me').replaceWith(here); document.getElementById('main').classList.add('lit'); }      /* drawn again, by itself: nothing moves (sky.js lays the new sky over the one that is here) */
    paint(!stood); myWho();
    function paint(first) {
      if (first) underSky(); else BG_ASKED = true;      /* drawn again: what stands behind it stays */
      skyOver(document.getElementById('main'), sky, m ? m.ch : [], m && m.id);
    }
    function menu(on) {
      var b = APP.querySelector('[data-mine-open]'), p = document.getElementById('mpMenu'); if (!b || p.hidden === !on) return;
      p.hidden = !on; b.setAttribute('aria-expanded', String(on)); if (on) p.setAttribute('data-hold', ''); else p.removeAttribute('data-hold');
    }
    function pick(id) {
      var y = has_(id); menu(false); if (!y || y === m) return;
      m = y; MINE = { id: id, c: C.id }; sky = COURSES[id].cat.sky; s = state();
      [].forEach.call(APP.querySelectorAll('[data-mine]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mine') === id)); });
      var b = APP.querySelector('[data-mine-open]'); if (b) { b.firstChild.nodeValue = y.n; b.setAttribute('aria-label', 'הקורסים שלי, עכשיו ' + y.n); }
      var main = document.getElementById('main'); main.classList.remove('lit');
      swap(document.getElementById('mpw'), function () {
        document.getElementById('mpw').innerHTML = myWords(s, m, myNext(s, m)); main.querySelector('.mp-map').innerHTML = myMap(m); main.querySelector('.sk-n b').textContent = sky.n; paint();
      });
    }
    APP.onclick = function (e) {
      var t = e.target, c = t.closest && t.closest('.mp-map a[data-ch]'), b = t.closest && t.closest('[data-mine]');
      if (c) (VIEW.at = VIEW.at || {})[m.id] = c.getAttribute('data-ch');      /* the page of the course opens on this chapter */
      else if (b) pick(b.getAttribute('data-mine'));
      else menu(!!(t.closest && t.closest('[data-mine-open]')) && document.getElementById('mpMenu').hidden);
    };
    APP.onkeydown = function (e) { var p = document.getElementById('mpMenu'); if (e.key === 'Escape' && p && !p.hidden) { menu(false); APP.querySelector('[data-mine-open]').focus(); } };
  }

  /* ---------- the settings (#/settings, and #/sys/settings in the in-person system) [core] ----------
     What an account sets for itself: how the screens look, how it learns (setting(), above), its details, where it is signed
     in, what is kept about it, and asking to delete it. Only what works is here, each with one control. A row of the menu
     under the letter of the learner (menuRows). */
  var PRIVACY = [
    'השם וכתובת המייל של חשבון Google, או שם המשתמש, וטלפון אם הוספת. רואים אותם מנהלי הקמפוס. סיסמה נשמרת מוצפנת, ואף אחד לא רואה אותה.',
    'אחראי/ת של קורס דיגיטלי רואה את השם, המייל וההתקדמות של מי שרשום לקורס שלו או ביקש גישה אליו, ולא יותר.',
    'מנהל/ת שצורפת לרשימה שלו/ה רואה את השם, המייל, ההתקדמות בקורסים הדיגיטליים, ימי הלימוד האחרונים, הרצף, והתוצאה הטובה ביותר בכל מבחן תרגול. את התשובות עצמן לא רואים. מי המנהלים שלך כתוב ב"ההתקדמות שלי".',
    'מנהל/ת יכולים לקבוע לך תאריך יעד לקורס ולשלוח הודעה בתוך הקמפוס. רואים אותם מי ששלח ומנהלי הקמפוס, וגם אם ההודעה נקראה.',
    'אחרי אישור לקורס פרונטלי: המפקד/ת האישי/ת והסגל הבכיר רואים את כל התוצאות, גם של התרגול היומי, את ההתקדמות ואת הנוכחות, ונעזרים בהן בהערכה. אף תוצאה אינה ציון רשמי בקורס. הם יכולים גם לרשום הערות, כמו פטורים ואישורים, ולתת מועד נוסף למבחן, עם הסיבה לכך.',
    'ההתקדמות, בקורסים הדיגיטליים ובמערכת של קורס פרונטלי, נשמרת בחשבון ועוברת בין מכשירים.',
    'פנייה לצוות ובקשה לקורס חדש: רואים אותן מנהלי הקמפוס.',
    'אין במערכת מידע מסווג, ואסור להזין כזה.',
    'את החשבון ואת כל מה שנשמר עליו אפשר למחוק: מבקשים בהגדרות, ב"מחיקת החשבון".'];
  /* The design of the campus (the user, 2026-12-24: in the settings one button, "עיצוב המערכת", and behind it everything that is
     about the look). The rows of samples stand beside the photograph, so every pick is seen on it at once; on a phone it stays at
     the top of the screen, and the rows pass under it. With no background of their own the learner sees here the photograph of
     their course, as on the home. */
  function lookScreen() {
    var pr = practice(state());
    function part(key, name, tiles, say) { return '<section class="lks-p" aria-label="' + esc(name) + '"><h2>' + esc(name) + (say ? ' <span data-picked="' + key + '">' + esc(pickedName(key)) + '</span>' : '') + '</h2>' + tiles + '</section>'; }
    APP.innerHTML = bar(pr) + '<main class="wrap lks" id="main"><a class="back" href="' + setHref() + '">' + ic('chev', 'flip') + 'הגדרות</a>' +
      '<div class="lks-h"><h1>עיצוב המערכת</h1><button type="button" class="lnk" data-pick-any>' + ic('mix') + 'הפתעה</button></div>' +
      (CAN_DAY || READS[1] ? '<div class="lks-2">' + (CAN_DAY ? part('m', 'בהיר או חשוך', modeTiles()) : '') + (READS[1] ? part('r', 'קריאה של נושא', readTiles()) : '') + '</div>' : '') + part('b', 'רקע', skyTiles()) + part('c', 'צבעים', lookTiles(), true) + part('f', 'גופן', fontTiles()) +
      '<p class="set-src">הבחירה נשמרת בחשבון ומופיעה בכל מכשיר. לכל קורס, פרק ונושא יש צילום משלו, והוא לא משתנה. הצילומים: נאס״א, <bdi>ESA</bdi>, <bdi>STScI</bdi>, ושביל החלב: <bdi>ESO/S. Brunier</bdi>. מפת הכוכבים: <bdi>d3-celestial</bdi>.</p></main>' + tabbar(pr);
    backdrop(SP.sys ? SYS_WALL : C.cat.wall, 'look');
    [].forEach.call(APP.querySelectorAll('.lk-g'), function (g) {              /* a phone: a row that goes on under the edge opens where the learner's own choice is */
      var b = g.querySelector('[aria-pressed="true"]'), r = g.getBoundingClientRect(), s = b && b.getBoundingClientRect();
      if (s && (s.left < r.left + 8 || s.right > r.right - 8)) g.scrollLeft += s.left + s.width / 2 - r.left - r.width / 2;
    });
  }
  /* the row that leads there: what is picked now, in a window and in words */
  function lookRow() {
    var k = lookNow(), b = byId(SKIES, k.b);
    return '<a class="set-go" href="' + setHref() + '/look"><span class="lk-w" data-look="' + esc(k.c) + '" aria-hidden="true">' + skyOf(b) + '<i class="h"></i></span>' +
      '<span class="grow"><b>עיצוב המערכת</b><small>' + (CAN_DAY ? 'בהיר או חשוך, ' : '') + (READS[1] ? 'רקע, צבעים, גופן ודרך הקריאה' : 'רקע, צבעים וגופן') + '</small></span>' + ic('chev') + '</a>';
  }
  function settingsScreen() {
    var s = state(), pr = practice(s), fx = window.CampusFx;
    var was = [].map.call(APP.querySelectorAll('.set .fold[open]>summary>b'), function (b) { return b.textContent; });      /* drawn again (the name was saved): what was open stays open */
    MY.edit = false;
    APP.innerHTML = bar(pr) + '<main class="wrap set" id="main"><div class="hello"><h1>הגדרות</h1></div>' +
      lookRow() +
      setGroup('תרגול יומי', (SP.sys ? '' : setRow('אורך התרגול', '<span data-say="n">' + lengthText() + '</span>', setSeg('n', 'אורך התרגול', LENGTHS))) +
        fold('תזכורת יומית', rvHour(), rvRemind())) +
      /* the sounds of the site (maslul/fx.js): the switch lives here; the layer keeps the choice and paints the button */
      setGroup('סרטונים וצלילים', setRow('מהירות ההשמעה', 'בסרטונים ובפודקאסטים', setSeg('v', 'מהירות ההשמעה', SPEEDS.map(function (v) { return [v, '<span dir="ltr">' + v + '×</span>']; }))) +
        setRow('סרטונים מתחילים לבד', 'כשנכנסים לנושא חדש', setSwitch('data-set-a', setting('a'), 'סרטונים מתחילים לבד')) +
        (fx ? setRow('צלילים', 'צליל קצר בלחיצה, בתשובה ובסיום נושא', '<button type="button" class="sw" data-fx-sound aria-pressed="' + !!fx.sound() + '" aria-label="' + (fx.sound() ? 'צלילים: פועלים' : 'צלילים: כבויים') + '"><i aria-hidden="true"></i></button>') : '') +
        (friendsOpen() ? setRow('ריקי וגבאי', 'שתי הדמויות שמטיילות על המסך. בתוך נושא הן באות רק כשקוראים להן, ובמבחן הן לא מופיעות',
          '<button type="button" class="sw" data-friends aria-pressed="' + friendsOn() + '" aria-label="ריקי וגבאי: ' + (friendsOn() ? 'מוצגים' : 'מוסתרים') + '"><i aria-hidden="true"></i></button>') : '')) +
      setGroup('החשבון שלי', fold('הפרטים שלי', (hint() || {}).n || '', '<div id="myAcct">' + mySaid() + myAcct() + '</div>') +
        setRow('יציאה משאר המכשירים', '<span id="othSay" role="status">המכשיר הזה נשאר מחובר</span>', '<button type="button" class="btn ghost sm" data-others aria-label="לצאת מהחשבון בכל שאר המכשירים">לצאת</button>') +
        fold('מה נשמר עליי, ומי רואה את זה', '', '<ul>' + PRIVACY.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul><p><a class="link" href="../privacy/">מדיניות הפרטיות המלאה</a></p><p><a class="link" href="../terms/">תנאי השימוש</a></p>') +
        fold('מחיקת החשבון', '', '<p>נמחקים הפרטים שלך, ההתקדמות, התוצאות והנוכחות, ואי אפשר לשחזר אותם. הבקשה מגיעה לצוות הקמפוס, והצוות מוחק את החשבון.</p><div id="delAsk"></div>')) +
      '<p class="set-src">הבחירות נשמרות בחשבון ומופיעות בכל מכשיר, והצלילים במכשיר הזה.</p>' +
      '</main>' + tabbar(pr);
    [].forEach.call(APP.querySelectorAll('.set .fold'), function (d) {
      var n = d.querySelector('summary>b').textContent;
      if (n === 'מחיקת החשבון') d.addEventListener('toggle', function () { if (d.open) delOpen(); });
      if (was.indexOf(n) >= 0) d.open = true;
      if (n === FOLD_OPEN) { FOLD_OPEN = ''; d.open = true; d.scrollIntoView({ block: 'center' }); }      /* sent here to see what is in it */
    });
    beside(SP.sys ? SYS_WALL : C.cat.wall); rvLive(); myLoad();
    APP.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-set],[data-set-a],[data-others],[data-del]'), v;
      if (!b) { rvPress(e); myPress(e); return; }
      if (b.hasAttribute('data-others')) othersOut(b);
      else if (b.hasAttribute('data-del')) delPress(b);
      else if (b.hasAttribute('data-set-a')) { v = !setting('a'); settingPut('a', v ? 1 : 0); b.setAttribute('aria-pressed', String(v)); }
      else {
        v = b.getAttribute('data-set').split(':'); settingPut(v[0], +v[1]);
        [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        if (v[0] === 'n') APP.querySelector('[data-say="n"]').textContent = lengthText();
      }
    };
  }
  /* the rows of the settings: a group is a heading and thin lines under it. A row holds its name, a few words, and one control */
  function setGroup(name, rows) { return '<section class="set-g" aria-label="' + esc(name) + '"><h2>' + esc(name) + '</h2>' + rows + '</section>'; }
  function setRow(name, words, ctl) { return '<div class="set-sw' + (/^<div/.test(ctl) ? ' wide' : '') + '"><span class="grow"><b>' + esc(name) + '</b><small>' + words + '</small></span>' + ctl + '</div>'; }
  function setSeg(k, name, list) {
    return '<div class="seg" role="group" aria-label="' + esc(name) + '">' + list.map(function (x) { return '<button type="button" data-set="' + k + ':' + x[0] + '" aria-pressed="' + (x[0] === setting(k)) + '">' + x[1] + '</button>'; }).join('') + '</div>';
  }
  function setSwitch(attr, on, name) { return '<button type="button" class="sw" ' + attr + ' aria-pressed="' + !!on + '" aria-label="' + esc(name) + '"><i aria-hidden="true"></i></button>'; }
  function lengthText() { return 'עד ' + setting('n') + ' שאלות. מה שנשאר מחכה לפעם הבאה'; }
  function othersOut(b) {
    var A = window.CampusAuth, say = document.getElementById('othSay'); if (!A || !A.signOutOthers) return;
    b.disabled = true;
    A.signOutOthers().then(function () { say.textContent = 'בוצע. תוך שעה לכל היותר יצטרכו להיכנס שוב בכל מכשיר אחר'; b.remove(); }, function (e) { b.disabled = false; say.textContent = errText(e); });
  }
  /* deleting the account: the team does it by hand, after it is asked for (campus/legal/privacy.html). The request is a message
     to the team like any other (form:contact), so its answer stands in "יצירת קשר". One that still waits is not sent twice */
  var DEL_TEXT = 'בקשה למחיקת החשבון וכל המידע שנשמר עליו.';
  function delPaint(h) { var n = document.getElementById('delAsk'); if (n) n.innerHTML = h; return n; }
  function delAsk() { delPaint('<button type="button" class="btn ghost sm" data-del="ask">לבקש למחוק את החשבון</button>'); }
  function delSent(at) { delPaint('<p class="f-msg" role="status">הבקשה נשלחה' + (dateOf(at) ? ' ב-' + esc(dateOf(at)) : '') + ', והצוות מטפל בה.</p><a class="link" href="#/contact">לתשובת הצוות</a>'); }
  function delOpen() {
    delPaint('<p class="rv-dim">רגע…</p>');
    acct(false).then(function (m) { return m ? rpc('my_inquiries') : []; }).then(function (l) {
      var q = (l || []).filter(function (x) { return x.kind === 'contact' && x.status !== 'done' && (x.details || {}).text === DEL_TEXT; })[0];
      if (q) delSent(q.created_at); else delAsk();
    }, delAsk);
  }
  function delPress(b) {
    var w = b.getAttribute('data-del'), f = ((MY.me && MY.me.forms) || {}).contact || [], ans = {}, n;
    if (w === 'no') { delAsk(); return; }
    if (w === 'ask') {
      n = delPaint('<p><b>למחוק את החשבון ואת כל מה שנשמר עליו?</b></p><div class="me-acts"><button type="button" class="btn sm" data-del="send">כן, לשלוח את הבקשה</button><button type="button" class="btn ghost sm" data-del="no">להשאיר את החשבון</button></div>');
      n.querySelector('[data-del="no"]').focus(); return;
    }
    f.forEach(function (d) { if (d.key === 'text') ans.text = DEL_TEXT; else if (d.key === 'topic') ans.topic = (d.options || []).filter(function (o) { return /חשבון/.test(o); })[0] || (d.options || [])[0]; });
    if (!ans.text) { location.hash = '#/contact'; return; }      /* the questionnaire was changed by an admin: it is written there by hand */
    b.disabled = true;
    rpc('send_inquiry', { p_kind: 'contact', p_answers: ans, p_confirm: false }).then(function (r) { delSent((r && r.created_at) || Date.now()); }, function (e) {
      delAsk(); n = document.getElementById('delAsk'); if (n) n.insertAdjacentHTML('afterbegin', '<p class="f-msg bad" role="alert">' + esc(errText(e)) + '</p>');
    });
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
    APP.innerHTML = bar(pr) + '<main class="wrap narrow inq" id="main">' +
      '<div class="hello"><h1>' + (course ? 'בקשה לקורס חדש' : 'יצירת קשר') + '</h1><p>' + (course
        ? 'קורסים חדשים בקמפוס נבנים יחד עם צוות הקמפוס. כמה שאלות קצרות על הקורס, והצוות חוזר אליך עם תשובה כאן.'
        : 'שאלה, תקלה או רעיון: כותבים כאן לצוות הקמפוס, והתשובה מופיעה בעמוד הזה.') + '</p></div>' +
      '<div id="inq"><p class="mut">טוען את הטופס…</p></div><div id="inqMine"></div></main>' + tabbar(pr);
    beside(SYS_WALL);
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
          box.innerHTML = '<section class="card inq-ok" role="status"><b>' + (course ? 'הבקשה נשלחה' : 'הפנייה נשלחה') + '</b>' +
            '<p class="rv-dim">' + (course ? 'צוות הקמפוס יעבור על הבקשה ויחזור אליך. התשובה תופיע כאן, ברשימת הבקשות שלך.' : 'צוות הקמפוס יענה כאן, ברשימת הפניות שלך.') + '</p>' +
            '<div class="me-acts"><button class="btn ghost sm" type="button" id="inqMore">' + (course ? 'בקשה נוספת' : 'פנייה נוספת') + '</button><a class="btn ghost sm" href="#/">לקורסים שלי</a></div></section>';
          document.getElementById('inqMore').addEventListener('click', function () { form(m); });
          list();
        }, function (e) { if (gone()) return; fBusy(f, false); fSay(f, ''); fFail(f, e); });
      });
    }
    acct(false).then(function (m) {
      if (gone()) return;
      if (MY.st === 'err') return note('הטופס לא נטען', 'לא הצלחנו להגיע לחשבון כרגע.', '<div class="me-acts"><button class="btn ghost sm" type="button" data-again>לנסות שוב</button></div>');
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
    badgeAt('#/manage', n);
    var h = hint() || {}, A = window.CampusAuth;
    if ((+h.ib || 0) !== n && A && A.me) A.me(true).catch(function () {});
  }
  /* and the other way round: the note says how many wait now. The number changes at once on every screen, and the management screens, when they are
     open and no hand is on them, read who it is */
  function inboxHeard() {
    var n = manages() ? +(hint() || {}).ib || 0 : 0;
    badgeAt('#/manage', n);
    if (mngOpen() && window.CampusManage && Date.now() - HAND > 3e4) window.CampusManage.heard(n);
  }
  function manageScreen() {
    if (mngOpen()) return;
    var s = state(), pr = practice(s);
    if (!manages()) {            /* the address without the role: say so, with the way back (the database would refuse anyway) */
      APP.innerHTML = bar(pr) + '<main class="wrap narrow" id="main"><div class="empty"><h1>מסכי הניהול פתוחים למנהלים ולאחראי קורסים</h1>' +
        '<p>אם קיבלת תפקיד כזה ועוד לא רואים אותו כאן, כדאי לצאת מהחשבון ולהיכנס שוב, כדי שההרשאות יתעדכנו.</p><a class="btn pri" href="#/">לקורסים שלי</a></div></main>' + tabbar(pr);
      return;
    }
    APP.innerHTML = bar(pr) + '<main class="wrap mng" id="main"><div id="mng" aria-busy="true"><p class="app-load">טוען את מסכי הניהול…</p></div></main>' + tabbar(pr);
    var el = MNG.root = document.getElementById('mng');
    mngLoad().then(function () {
      if (!el.isConnected) return;
      el.removeAttribute('aria-busy');
      window.CampusManage.mount(el, { esc: esc, ic: ic, hint: hint, rpc: rpc, errText: errText, dateOf: dateOf, acct: acct, waiting: inboxShow, instead: instead, back: function () { return !!BACK; }, still: function () { return Date.now() - HAND > 3e3; }, first: first,
        win: function (id) { var e = CAT.filter(function (o) { return o.id === id; })[0]; return porthole(e && e.win, 0, e && e.win ? null : { ic: 'book' }); },
        courseName: function (id) { var o = COURSES[id]; return o ? o.name || o.n : ''; }, built: function (id) { return !!COURSES[id]; }, kind: function (id) { var o = COURSES[id]; return o ? courseKind(o) : 'base'; },
        courseIds: function () { return CAT.map(function (e) { return e.id; }); }, chapter: chapter, chapterAt: function (id, n) { var o = COURSES[id]; return o ? o.chapters.filter(function (c) { return c.num === n; })[0] || null : null; }, day: dayKey, days: daysWord, ago: agoDays, minutes: longText });
    }, function () {
      if (!el.isConnected) return;
      el.removeAttribute('aria-busy');
      el.innerHTML = '<div class="empty"><h1>מסכי הניהול לא נטענו</h1><p>כדאי לבדוק את החיבור ולנסות שוב.</p><button type="button" class="btn pri" data-mng-retry>לנסות שוב</button></div>';
      el.querySelector('[data-mng-retry]').addEventListener('click', function () { MNG.root = null; manageScreen(); });
    });
  }

  /* the two spaces have two names: on the tab of the browser, and under the icon when the screen is saved on a phone as an app */
  function spaceName(n) {
    var m = document.querySelector('meta[name="apple-mobile-web-app-title"]'), l = document.querySelector('link[rel="manifest"]'), f = '../assets/' + (SP.sys ? 'apollo' : 'campus') + '.webmanifest';
    OUT.n = n; if (m) m.setAttribute('content', n);
    if (l && l.getAttribute('href') !== f) l.setAttribute('href', f);
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); });      /* the browser does not offer by itself to install the campus: whoever wants to does it from its menu */
  /* ---------- the router ---------- */
  function route() {
    var h = location.hash || '#/', m, sys = /^#\/sys(\/|$)/.test(h), was = SP, wasC = C, ch, shut = null;
    dropLeave(); clearTimeout(WARM); WARM = 0; DREW = dayKey(Date.now()); BEHIND = false; EXS.wait = null;
    APP.onclick = null; APP.onkeydown = null;
    SP = sys ? SYS : DIG;
    /* the course of the screen: the in-person system is Apollo's; a chapter, an exam or media belong to the course of
       their chapter, a course home to its course, and the rest of the campus to the course the learner is in */
    use(sys ? COURSES[SYS_COURSE] : courseNow(digState()));
    if ((m = /^#\/(?:sys\/)?(?:lesson|exam|media)\/([a-z]{2,3}\d\d)\//.exec(h + '/'))) {
      ch = CH_OF[m[1]];
      if (!sys && away(ch)) { instead('#/sys' + h.slice(1)); return; }      /* [Apollo adaptation] learnt in its system: the same screen there */
      if (sys ? ch !== COURSES[SYS_COURSE] : !seen(ch) || locked(ch)) { instead(sys ? '#/sys/course' : seen(ch) ? '#/course/' + ch.id : '#/'); return; }   /* a chapter of no course here */
      use(ch);
    } else if ((m = /^#\/course\/([a-z][a-z0-9]*)(?:\/exam\/(p\d|all))?$/.exec(h))) {
      if (away(COURSES[m[1]])) { instead(m[2] && m[2] !== 'all' ? SYS.exam + 'part/' + m[2] : '#/sys/course'); return; }         /* [Apollo adaptation] the map of the course, and the exam of a part, in its system */
      if (!seen(COURSES[m[1]])) { instead('#/'); return; }
      if (m[2] && locked(COURSES[m[1]])) { instead('#/course/' + m[1]); return; }
      if (locked(COURSES[m[1]])) shut = COURSES[m[1]]; else use(COURSES[m[1]]);
    }
    if (SP !== was || C !== wasC) VIEW = {};
    spaceName(sys ? 'מערכת אפולו' : 'קמפוס חלל');
    BG_ASKED = false; OWN = null; RUN = null;
    if (sys && !member()) sysGate();
    else if ((m = /^#\/(?:sys\/)?lesson\/([a-z]{2,3}\d\d)\/(open|sum|fast|L\d+)(?:\/s(\d+))?$/.exec(h))) chapterScreen(m[1], m[2], m[3] ? +m[3] : null);
    else if ((m = /^#\/(?:sys\/)?exam\/([a-z]{2,3}\d\d)$/.exec(h))) exam(m[1]);
    else if ((m = /^#\/(?:sys\/)?exam\/([a-z]{2,3}\d\d)\/gaps$/.exec(h))) examGaps(m[1]);
    else if ((m = /^#\/(?:sys\/)?media\/([a-z]{2,3}\d\d)\/(podcast|slides|notebook)$/.exec(h))) mdScreen(m[1], m[2]);   /* nlm-media */
    else if (h === '#/sys/course') course();
    else if (h === '#/sys/schedule') scheduleScreen();
    else if (h === '#/sys/checkin') checkinScreen();
    else if (h === '#/sys/practice') practiceSys();
    else if (h === '#/sys/practice/go') practiceRun(null);
    else if (h === '#/sys/practice/why' || h === '#/practice/why') whyScreen();
    else if (h === '#/sys/practice/launchers' || h === '#/practice/launchers') fleetScreen();
    else if ((m = /^#\/sys\/practice\/ch\/(apollo-\d\d)$/.exec(h))) practiceRun(m[1]);
    else if (h === '#/sys/me') meScreen(false);
    else if (h === VIEW_HASH) meScreen(true);
    else if ((m = /^#\/sys\/exam\/part\/(p\d)$/.exec(h))) partExam(m[1]);
    else if (h === '#/sys/riki') rkScreen(null, null);
    else if ((m = /^#\/sys\/riki\/(apollo-\d\d)\/(t\d+)(\/go)?$/.exec(h))) rkScreen(m[1], m[2], !!m[3]);
    else if (h === SYS_LINKS.staff || h.indexOf(SYS_LINKS.staff + '/') === 0) staffScreen();
    else if (h === SYS_LINKS.admin || h.indexOf(SYS_LINKS.admin + '/') === 0) adminScreen();
    else if (h === '#/settings' || h === '#/sys/settings') settingsScreen();
    else if (h === '#/settings/look' || h === '#/sys/settings/look') lookScreen();
    else if (sys) sysHome();
    else if (h === '#/practice') practicePlace();
    else if (h === '#/practice/go' || h === '#/practice/more') practiceRound(h === '#/practice/more');
    else if (h === '#/me') myScreen();
    else if (h === '#/messages') messagesScreen();
    else if (h === '#/contact') inquiryScreen('contact');
    else if (h === '#/request-course') inquiryScreen('course');
    else if (h === '#/manage' || h.indexOf('#/manage/') === 0) manageScreen();
    else if (h === '#/in-person') inPerson();
    else if (h === '#/courses') allCourses();
    else if (shut) lockedCourse(shut);
    else if ((m = /^#\/course\/[a-z][a-z0-9]*\/exam\/(p\d|all)$/.exec(h))) bigExam(m[1]);
    else if (/^#\/course\/[a-z][a-z0-9]*$/.test(h)) course();
    else campus();
    if (!BG_ASKED) {                             /* a screen of rows, or one that fills its width (tables, all the courses): the picked background, and with none the plain ground */
      if (isDay() && APP.querySelector('.walls')) photo('');      /* in the light mode the courses are round windows themselves, and one more behind them would take their words */
      else backdrop('', APP.querySelector('.stf,.adm,.mng,.walls') ? 'full' : APP.querySelector('.wrap.narrow') ? 'look' : 'list');
    }
    LEFT = null;
    friends(); outside(); if (WAY) { tabName(); return; }       /* a topic is on its way, and the screen before it is still here */
    markNav(); windowFoot(); if (isDay()) barColor(); skyGoes();
    APP.removeAttribute('aria-busy');
    WARM = setTimeout(function () {
      var mine = WARM;
      afterPhoto(function () {
        if (mine !== WARM) return;               /* another screen is here meanwhile */
        var a = APP.querySelector('.lead a.btn'); warm(a && a.getAttribute('href')); if (APP.querySelector('.day:not(.off)')) runWarm();
        staffAsk(5 * MINUTE);
      });
    }, 600);
  }
  /* ---------- the way back ----------
     Whoever comes back to a screen finds it where they left it: a list of thirty people is not read from its head after each of them. Every place in the
     history of the browser has a number, at (a time, so it is a new one also after the page was loaded again), and the addresses that stand before it, way.
     SPOTS keeps how far down every place was and a number made of the words at its head: when they are others now (the next chapter, a practice that was
     done), it is read from the top. A topic keeps its place by itself, in its address. All this is done here and not by the browser, which would do it before the screen is
     drawn. When the page goes they are kept for this tab (keepsSpots()), because it may be loaded again.
     What closes something goes back too: a link that says so (.back), and in a topic, an exam or a practice every link that leads out of them. With a step
     forward what was closed would stand behind the screen, and the next swipe would open it again. When the screen does not stand behind, it comes in the
     place of what was closed, and so does what comes after an exam or a practice that ended, also the next chapter. A step that explains what was missed
     is a step forward, for whoever read it comes back to the exam. BACK: this screen was come back to, and where it was. */
  var SPOTS = {}, SPOT = { at: 0, way: [] }, BACK = null, COMES = null, INSTEAD = false, GOES = 0;      /* COMES: where this screen goes as soon as what it shows is here. GOES: a step back was asked for, and has not come yet */
  function byHand() { try { history.scrollRestoration = 'manual'; } catch (e) { /* an old browser */ } }      /* Safari asks for it at every place */
  function headOf() { var h = APP.querySelector('main h1,main h2'), t = h ? h.textContent : '', n = 0, i; for (i = 0; i < t.length; i++) n = (n * 31 + t.charCodeAt(i)) | 0; return n; }      /* a number and not the words: there can be a name in them */
  function spotNow() { if (SPOT.at) SPOTS[SPOT.at] = COMES || { y: window.scrollY, h: headOf() }; }      /* left before it was here: its place is still the one of before */
  function keepsSpots() { spotNow(); try { sessionStorage.setItem('campus-spots', JSON.stringify(SPOTS)); } catch (e) { /* no storage */ } }
  try { SPOTS = JSON.parse(sessionStorage.getItem('campus-spots')) || {}; } catch (e) { /* no storage */ }
  byHand(); window.addEventListener('pagehide', keepsSpots);
  document.addEventListener('visibilitychange', function () { if (document.hidden) keepsSpots(); });      /* a phone puts a tab away without a word */
  function instead(h) { if (h !== location.hash) { INSTEAD = true; location.replace(h); } }      /* another screen in the place of this one: it is still the same place in the history */
  function noPart(h) { return (h || '#/').replace(/\/s\d+$/, ''); }      /* a topic, without the place that is read in it */
  function movesOn() {                           /* the address has changed: the place that is left, and the one that came */
    var s = history.state || {}, was = SPOT; BACK = null; clearTimeout(GOES); GOES = 0; spotNow(); COMES = null;
    if (s.at && s.at !== was.at) { SPOT = { at: s.at, way: s.way || [] }; BACK = SPOTS[s.at] || {}; }
    else {
      if (INSTEAD || s.at) delete SPOTS[was.at];      /* Safari leaves the number with an address that was replaced */
      else SPOT = { at: Math.max(Date.now(), was.at + 1), way: lastHash == null ? [] : was.way.concat(noPart(lastHash)).slice(-30) };
      try { history.replaceState(Object.assign({}, s, SPOT), ''); } catch (e) { /* too many in a moment: this place is read from the top */ }
    }
    INSTEAD = false; byHand();
  }
  function comesTo(p) {                          /* before the screen is seen, or when what it waited for is here: a list that is being read. Not when the reader has moved it meanwhile */
    var t = Date.now(); COMES = p;
    (function look() {
      requestAnimationFrame(function () {
        if (COMES !== p) return;
        var room = R.scrollHeight - innerHeight, busy = APP.querySelector('.app-load,[aria-busy="true"]'), here = headOf() === p.h && (room >= p.y || !busy);
        if (HAND <= t && !here && busy && Date.now() - t < 5000) { look(); return; }
        COMES = null; if (here && HAND <= t) window.scrollTo(0, Math.min(p.y, room));
      });
    })();
  }
  /* After a swipe (campus:had, fx.js) the screen is drawn here and now. The event of the address comes one task later, and between the two a phone could
     paint the screen that was left, for a moment, over the one it has just shown. So the screens hear of it at once, and not again when it comes */
  var HEARD = '';
  document.addEventListener('campus:had', function () {
    var s = history.state; if (!s || !s.at || s.at === SPOT.at) return;      /* the same place: a picture that filled the screen of a topic was closed */
    HEARD = ''; window.dispatchEvent(new Event('hashchange')); HEARD = location.href;
  });
  window.addEventListener('hashchange', function (e) { if (HEARD === location.href) e.stopImmediatePropagation(); HEARD = ''; }, true);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#/"]'), h = a && a.getAttribute('href'), run = a && a.closest('.les,.player'), i, at = location.hash,
      on = /^#\/(sys\/)?(lesson|exam|media|course\/\w+\/exam)\//.test(h), over = on && a.closest('.done-s .acts') && !/\/s\d+$/.test(h);
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!a.matches('.back,.backbtn') && (!run || on && !over)) return;
    i = SPOT.way.lastIndexOf(noPart(h)); if (over && i < SPOT.way.length - 1) i = -1;
    if (i < 0 && !run) return;
    e.preventDefault(); if (i < 0) { instead(h); return; }
    if (GOES) return;                            /* pressed twice: it is one step */
    GOES = setTimeout(function () { GOES = 0; if (location.hash === at) location.hash = h; }, 1000);      /* the browser did not go: as any link */
    history.go(i - SPOT.way.length);
  });
  var WARM = 0, lastHash = null, PREV = '';                 /* PREV: the screen before this one (a practice session closes back to it) */
  function go() {
    var h = location.hash;
    if (h !== lastHash) {
      movesOn(); PREV = lastHash || ''; lastHash = h; leaves(h);
      if (!/^#\/(sys\/)?lesson\//.test(h)) { window.scrollTo(0, 0); if (BACK && BACK.y) comesTo(BACK); }      /* a topic has a scroll of its own, and the screen before it stays where it is until the topic is here */
    }
    if (lookRaw() !== LOOK_SEEN) lookShow();                                  /* picked on another device, and arrived with the sync */
    route();
  }
  /* a lesson, a talk with Riki, the commanders' system, the dashboard or the management of the campus in the middle is not
     drawn again, and neither is a screen with a form somebody is filling (data-hold) */
  function quiet() { return !WAY && !document.body.classList.contains('in-player') && !RK.S && !stfOpen() && !admOpen() && !mngOpen() && !document.querySelector('[data-hold]'); }
  /* ---------- a screen that stays open ----------
     A tab stays open for hours and for days, and what it says has to be true whenever somebody looks at it. The clock looks when the tab
     comes back to the front, and a moment after every whole minute while it is there. On a new day the screens that tell about today are
     drawn again. So are the screens that show the progress, when what was learnt on another device arrives from the account (campus-sync.js):
     a moment after the campus is opened, after the tab comes back, or while nobody uses it. Never under the hand (HAND), with a menu open or in
     the middle of something: then it waits for the next minute, or for the next screen. In the in-person system what is on now moves on by itself,
     and so does what the staff open or mark: the attendance, an exam. There only what changed is written, and nothing comes in with a motion.
     Whoever answers for the campus or for a course hears of somebody new who waits, on any screen of the campus (inboxHeard()). */
  var DREW = '', BEHIND = false, HAND = 0;         /* DREW: the day on which the screen was drawn (route()). BEHIND: another device has added to the progress since */
  var OF_TODAY = /^(#\/(sys\/)?(practice|me)?|#\/sys)?$/, OF_RECORD = /^#\/(sys\/)?courses?(\/[a-z][a-z0-9]*)?$/;
  ['pointerdown', 'keydown', 'wheel'].forEach(function (k) { window.addEventListener(k, function () { HAND = Date.now(); }, { capture: true, passive: true }); });
  /* a screen, or a part of it, is written again where it stands: what has the focus keeps it, and a row that was open stays open */
  function inPlace(box, draw) {
    function name(x) { return x.tagName + (x.querySelector('b') || x).textContent; }          /* a row is known by its name, not by the number beside it */
    function all(q) { return box ? [].slice.call(box.querySelectorAll(q)) : []; }
    var a = document.activeElement, was = all('a,button,summary').indexOf(a) < 0 ? '' : name(a), rows = all('details[open]>summary>b').map(name), f;
    draw();
    all('details>summary>b').forEach(function (b) { if (rows.indexOf(name(b)) >= 0) b.parentNode.parentNode.open = true; });
    f = was && all('a,button,summary').filter(function (x) { return name(x) === was; })[0]; if (f) f.focus({ preventScroll: true });
  }
  function byClock(back) {
    var h = location.hash, now = Date.now(), anew = DREW !== dayKey(now), gap = back ? MINUTE : 5 * MINUTE;
    if (document.hidden || !C) return;
    if (anew) outside(); else runGoesOn();
    staffAsk(gap); if (!SP.sys && manages() && window.CampusAuth && window.CampusAuth.refresh) window.CampusAuth.refresh(mngOpen() ? MINUTE : gap);
    if ((OF_TODAY.test(h) ? anew || BEHIND : BEHIND && OF_RECORD.test(h)) && now - HAND > 3e4 && quiet()) {
      if (lookRaw() !== LOOK_SEEN) lookShow();
      inPlace(APP, route);
    } else if (h === SYS.home) { loadToday(gap); sysWords(); if (now - EXS.at >= (exsDue() ? MINUTE : gap)) exsLoad(true).then(sysWords); }
    else if (h === SYS_LINKS.checkin && !CI.busy) { if (ciDay()) paintCheckin(); if (back || now - CI.t >= attGap(CI.at, CI.t)) ciLoad(true); }
    else if (h === SYS_LINKS.schedule && back) schedLoad(true);
    else if (EXS.wait) EXS.wait();
  }
  document.addEventListener('visibilitychange', function () { byClock(true); });
  document.addEventListener('campus:synced', function () { BEHIND = true; byClock(); });
  (function minute() { setTimeout(function () { minute(); byClock(); }, 61000 + Math.random() * 2000 - Date.now() % 60000); })();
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
    return doorOpen().then(function () { return getFile('data/catalog.json'); }).then(function (r) {
      if (r.status === 403) { toAccount(); return new Promise(function () {}); }          /* signed in, but the account is not open (yet) */
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (cat) {
      LOOKS = LOOKS.slice(0, 1).concat(cat.looks || []); SKIES = SKIES.slice(0, 1).concat(cat.skies || []);
      ROWS = cat.courses || []; NONE.cat.sky = (ROWS[0] || {}).sky;      /* the sky of "my progress" for who sees no course yet */
      return outlines();
    }).then(function () { lookShow(); });
  }
  /* The outline of every course this account sees (a few KB each). Its row is in the catalog, and a course that is a secret of the
     people who have it ("secret" in courses.json) is in no list: its row comes with its outline, which the door gives only to them.
     Asked again when the account note names a course that was not here (access was given), also when the note came while the files
     were still on their way. */
  var ROWS = [];
  function outlines() {
    var z = cz(), a = !!(hint() || {}).a, want = ROWS.filter(function (e) { return a || !z.s || has(z.s, e.id); }).map(function (e) { return { id: e.id, e: e }; });
    (z.s || []).forEach(function (id) { if (/^[a-z][a-z0-9]*$/.test(id) && !ROWS.some(function (e) { return e.id === id; })) want.push({ id: id }); });
    want = want.filter(function (x) { return !COURSES[x.id]; });
    return Promise.all(want.map(function (x) {
      return getFile('data/' + x.id + '.json').then(function (r) {
        if (r.status === 403 || (r.status === 404 && !x.e)) return null;            /* not this account's course (any more), or one with nothing built yet */
        if (!r.ok) throw new Error(r.status);
        return r.json().then(function (o) {
          if (COURSES[x.id] || !(x.e || o.row)) return;
          o.cat = x.e || o.row; COURSES[x.id] = o; CAT.push(o.cat);
          o.chapters.forEach(function (ch) { ch.course = x.id; CH_OF[ch.id] = o; });
        });
      });
    })).then(function () {
      function at(e) { var i = ROWS.indexOf(e); return i < 0 ? 1e3 : i; }
      CAT.sort(function (p, q) { return at(p) - at(q); });
      if (String(cz().s) !== String(z.s)) return outlines();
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
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-again]')) location.reload(); });      /* the same screen, from the start */
  function start() {
    loadData().then(function (d) {
      digBind(); use(courseNow(digState())); go(); setTimeout(keepRead, 400);      /* before route() fetches what may be needed next */
      if (ntHere()) setTimeout(function () { ntLoad().then(function (N) { N.refresh(); if (!OUT.on) N.clear(); }).catch(function () { /* the next visit */ }); }, 2500);      /* the practice was done on another device: its notice goes here too */
      window.addEventListener('hashchange', function () { go(); if (!freshApply()) freshCheck(180000); });
      document.addEventListener('click', function (e) {                       /* the settings, "עיצוב המערכת" */
        var b = e.target.closest && e.target.closest('[data-pick],[data-pick-any],[data-mode]'); if (!b) return;
        var q = b.getBoundingClientRect(), x = e.clientX || q.left + q.width / 2, y = e.clientY || q.top + q.height / 2, v, k = lookNow();
        if (b.hasAttribute('data-mode')) { whoOpen(false); lookPick('m', isDay() ? 'dark' : 'light', x, y); return; }      /* the row of the menu */
        if (b.hasAttribute('data-pick')) { v = b.getAttribute('data-pick').split(':'); lookPick(v[0], v[1], x, y); return; }
        v = SKIES.slice(1).filter(function (l) { return l.id !== k.b; }); lookPick('b', v[Math.floor(Math.random() * v.length)].id, x, y);      /* a surprise: another background, with its colours */
      });
      /* the account note arrived (the name, a new permission); one that says what the last one said changes nothing on the screen, and the number
         that waits for a manager is written by itself (inboxHeard()) */
      function noteNow() { var h = hint(); return h ? JSON.stringify(h, function (k, v) { return k === 'at' || k === 'ib' ? undefined : v; }) : ''; }
      var note = noteNow(), NOTE_K = String(cz().k);
      document.addEventListener('campus:acct', function () {
        var n = noteNow(), k = String(cz().k); inboxHeard(); if (n === note) return; note = n;
        if (k !== NOTE_K) { NOTE_K = k; CARDS = null; FITTED = false; }      /* another course may be learnt now: its questions join */
        outlines().catch(function () {}).then(function () { if (quiet()) route(); });
      });
      /* the progress of the account arrived on a new device (campus-sync.js): the screen is drawn again from it, never
         reloaded under the hand; a lesson in the middle holds the record it opened with, so it alone starts again from it */
      document.addEventListener('campus:restored', function () { lookShow(); digBind(); if (quiet()) route(); else if (document.body.classList.contains('in-player')) location.reload(); });
      document.addEventListener('visibilitychange', function () { if (!document.hidden && APP.querySelector('.home.ask')) askAgain(); });
      window.addEventListener('pageshow', function (e) { if (e.persisted && quiet()) route(); });
      window.addEventListener('storage', function (e) {
        if (e.key === LOOK_KEY) lookShow();
        else if ((e.key === STATE_KEY || e.key === DIG_KEY || (SP.sys && /^campus:/.test(e.key || ''))) && quiet()) inPlace(APP, route);
      });
    }).catch(function (e) { console.error(e && e.stack); photo('');
      APP.innerHTML = '<main class="wrap"><div class="empty"><h1>הקמפוס לא נטען</h1><p>כדאי לרענן את העמוד בעוד רגע.</p><button class="btn pri" type="button" data-again>לרענן</button></div></main>';
      APP.removeAttribute('aria-busy'); tryAgain('screen', function () { location.reload(); }, true);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
