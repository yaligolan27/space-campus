// נתוני הדגמה ללוח הבקרה. מחזיר את אותו מבנה שהבאקאנד מחזיר
// (campus.admin_dashboard, campus.admin_health, campus.staff_course_stats) ואת מבנה הקורס, עם נתונים מומצאים.
// משמש רק במצב הדגמה: ?demo בכתובת מציג את הלוח של מנהל, ?demo=lead של סגל בכיר, ?demo=commander של מפקד אישי.
window.CAMPUS_DEMO = function (role) {
  'use strict';
  role = role === 'commander' || role === 'lead' ? role : 'admin';
  var seed = 20261209;
  function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function clamp(v) { return Math.round(Math.max(0.35, Math.min(1, v)) * 100) / 100; }

  var DAY = 86400000, HIST = 40;
  var now = new Date();
  function ymd(d) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(d); }
  function daysAgo(x) { return new Date(now - x * DAY); }
  function dowOf(x) { return new Date(ymd(daysAgo(x)) + 'T12:00:00Z').getUTCDay(); }

  // --- מבנה הקורס: כמו courses/apollo/course.json, עם מבחן מסכם לכל חלק ---
  var titles = ['מכניקה מסלולית: כוחות, כבידה ותנועה במסלול', 'גאומטריית מסלולים: חוקי קפלר והאלמנטים המסלוליים', 'המסלול ביחס לקרקע: עקבת קרקע, כיסוי וחליפות', 'סוגי מסלולים והתאמתם למשימה', 'הפרעות מסלול ותמרונים',
    'זמן, מערכות צירים והכוונת הלוויין', 'סביבת החלל', 'אופטיקה וחישה אלקטרו-אופטית', 'אותות ותקשורת RF', 'מכ"ם ו-SAR', 'ניווט לווייני ואיכון משדרים', 'עיבוד תמונה ודחיסה', 'תחנת הקרקע ושרשרת המשימה'];
  var chapters = titles.map(function (t, i) { var nn = ('0' + (i + 1)).slice(-2); return { n: i + 1, id: 'apollo-' + nn, slug: nn, title: t }; });
  var partDefs = [['p1', 'חלק א · מכניקה ומסלולים', 1, 5, 0], ['p2', 'חלק ב · הלוויין בסביבתו', 6, 7, 0.03], ['p3', 'חלק ג · חישה מרחוק ואותות', 8, 11, -0.1], ['p4', 'חלק ד · מהנתונים אל הקרקע', 12, 13, 0.01]];
  var courses = {
    list: [{ id: 'apollo', name: 'אפולו', add: 'לוויינות וחלל' }],
    byId: { apollo: {
      id: 'apollo', name: 'אפולו', add: 'לוויינות וחלל', chapters: chapters,
      parts: partDefs.map(function (p) {
        return { id: p[0], title: p[1], exam: { id: 'apollo-' + p[0] }, chapters: chapters.filter(function (c) { return c.n >= p[2] && c.n <= p[3]; }).map(function (c) { return c.slug; }) };
      })
    } }
  };
  var chDiff = { 2: -0.03, 5: -0.04, 9: -0.07, 10: -0.11 };   // פרקים קשים יותר

  // --- אנשים: מחזור אחד עם ארבעה מפקדים אישיים, ועוד לומדים רשומים שאינם במחזור ---
  var first = ['נועה', 'איתי', 'מאיה', 'יונתן', 'שירה', 'עומר', 'תמר', 'דניאל', 'רוני', 'אורי', 'ליאור', 'הילה', 'גיא', 'יעל', 'עידו', 'מיכל', 'אלון', 'נטע', 'רועי', 'עדי', 'טל', 'שחר', 'אביב', 'ענבר'];
  var last = ['כהן', 'לוי', 'מזרחי', 'פרץ', 'ביטון', 'אברהם', 'פרידמן', 'דהן', 'אזולאי', 'שפירא', 'גולן', 'בן דוד'];
  var COHORT = { id: 'demo-cohort-1', name: 'מחזור ינואר', course_id: 'apollo', starts_on: ymd(daysAgo(34)) };
  var users = [];
  for (var i = 0; i < 44; i++) {
    var inCohort = i < 36;
    var joinedAgo = inCohort ? ri(30, 34) : ri(5, 25);
    var kind = rnd();     // עד 0.55 לומד קבוע, עד 0.8 מזדמן, עד 0.93 הפסיק, השאר לא התחיל
    var done = kind < 0.55 ? joinedAgo * 0.38 : kind < 0.8 ? joinedAgo * 0.25 : kind < 0.93 ? (joinedAgo - 10) * 0.3 : 0;
    users.push({
      id: 'demo-' + i, name: pick(first) + ' ' + pick(last), enrollment: inCohort ? 'demo-enr-' + i : null, commander: inCohort ? i % 4 : null,
      joinedAgo: joinedAgo, kind: kind, skill: 0.66 + rnd() * 0.28,
      progress: Math.max(0, Math.min(13, Math.floor(done))), extra: kind < 0.93 ? ri(0, 3) : 0, days: {}
    });
  }

  // --- זמן לימוד יומי (שניות), כמו שהדפדפן שומר ב-campus:course:apollo:time ---
  var perDay = [];
  for (var d = HIST - 1; d >= 0; d--) {
    var dow = dowOf(d), weekend = dow === 5 || dow === 6;
    var rec = { date: ymd(daysAgo(d)), active_users: 0, minutes: 0, new_users: 0, sec: 0 };
    users.forEach(function (u) {
      if (Math.round(u.joinedAgo) === d) rec.new_users++;
      if (u.kind >= 0.93 || u.joinedAgo < d) return;
      var p = u.kind < 0.55 ? 0.8 : u.kind < 0.8 ? 0.35 : (d > 10 ? 0.6 : 0.02);
      if (weekend) p *= 0.3;
      if (d === 0) p *= 0.55;                       // היום עוד לא נגמר
      if (rnd() > p) return;
      var sec = ri(8, 45) * 60;
      u.days[d] = sec;
      rec.active_users++; rec.sec += sec;
    });
    rec.minutes = Math.round(rec.sec / 60);
    perDay[d] = rec;
  }
  function activeIn(from, to) { return users.filter(function (u) { for (var x = from; x < to; x++) if (u.days[x]) return true; return false; }); }
  function secIn(u, from, to) { var t = 0; for (var x = from; x < to; x++) t += u.days[x] || 0; return t; }
  function minutesIn(from, to) { var t = 0; for (var x = from; x < to; x++) t += perDay[x].sec; return Math.round(t / 60); }
  function streakOf(u) {
    var cur = 0;
    for (var x = u.days[0] ? 0 : 1; x < HIST; x++) {
      if (u.days[x]) cur++;
      else { var wd = dowOf(x); if (wd !== 5 && wd !== 6) break; }
    }
    return cur;
  }

  // --- שורה לכל אדם, כמו people ב-staff_course_stats: מבחנים והסיכום שהדפדפן שלו שמר ---
  var people = users.map(function (u) {
    var exams = [];
    function push(id, score, ago) {
      var best = clamp(score), lastTry = rnd() < 0.25 ? clamp(best - rnd() * 0.12) : best;
      exams.push({ exam_id: id, best: best, score: lastTry, passed: best >= 0.7, day: ymd(daysAgo(ago)), updated_at: daysAgo(ago).toISOString() });
    }
    for (var c = 1; c <= u.progress; c++) push(chapters[c - 1].id, u.skill + (chDiff[c] || 0) + (rnd() - 0.5) * 0.16, Math.max(0, u.joinedAgo * (1 - c / (u.progress + 1))));
    partDefs.forEach(function (p) { if (u.progress >= p[3]) push('apollo-' + p[0], u.skill + p[4] + (rnd() - 0.5) * 0.14, Math.max(0, u.joinedAgo * (1 - p[3] / (u.progress + 1)) - 0.5)); });
    var lastD = null, total = secIn(u, 0, HIST), ch = {};
    for (var x = 0; x < HIST; x++) if (u.days[x]) { lastD = x; break; }
    for (var k = 1; k <= Math.min(13, u.progress + (u.extra ? 1 : 0)); k++) {
      var full = k <= u.progress;
      ch[chapters[k - 1].id] = { r: full ? 1 : 0.25 * u.extra, p: full ? 4 : Math.max(0, u.extra - 1), n: 4, q: full ? clamp(u.skill + 0.05) : null };
    }
    var summary = total ? { v: 1, read: Math.round(Math.min(1, (u.progress + 0.25 * u.extra) / 13) * 1000) / 1000, topics: [u.progress * 4 + Math.max(0, u.extra - 1), 52], ch: ch,
      t7: secIn(u, 0, 7), time: total, streak: streakOf(u), last: lastD === null ? null : ymd(daysAgo(lastD)), day: ymd(now) } : null;
    return { user_id: u.id, enrollment_id: u.enrollment, commander: u.commander, joined_at: daysAgo(u.joinedAgo).toISOString(), name: u.name, exams: exams, summary: summary,
      last_sync: lastD === null ? null : new Date(now - lastD * DAY - ri(0, 5) * 3600000).toISOString() };
  }).sort(function (a, b) { return a.name.localeCompare(b.name, 'he'); });

  // --- שאלות הבדיקה שהכי הרבה טועים בהן בניסיון הראשון, עם הנוסח שלהן (כמו apollo/checks.json) ---
  var hardDefs = [
    ['apollo-02', 'q-t3-c2', 0.31, 'לוויין נמצא באפוגיאה של מסלול אליפטי. מה נכון לגבי המהירות שלו בנקודה הזו, ביחס לשאר המסלול?', 'חוקי קפלר'],
    ['apollo-10', 'q-t2-c1', 0.42, 'למה תמונת SAR של אותו אזור נראית שונה כשהלוויין מצלם מצד מזרח לעומת צד מערב?', 'גאומטריית צילום במכ"ם'],
    ['apollo-01', 'q-t4-c3', 0.47, 'אסטרונאוט בתחנת החלל מרחף. איזה משפט מתאר נכון את הכוחות שפועלים עליו?', 'תנועה מעגלית ותנועת לוויין'],
    ['apollo-09', 'q-t1-c2', 0.52, 'מכפילים את המרחק בין המשדר למקלט. מה קורה לעוצמת האות שמתקבל?', 'הפסדי מרחב חופשי'],
    ['apollo-05', 'q-t2-c4', 0.58, 'לוויין במסלול נמוך מאבד גובה בגלל גרר. מה קורה למהירות שלו?', 'גרר אטמוספרי'],
    ['apollo-03', 'q-t1-c3', 0.61, 'למה עקבת הקרקע של לוויין זזה מערבה מהקפה להקפה?', 'עקבת קרקע']
  ];
  var checks = {};
  hardDefs.forEach(function (x) { (checks[x[0]] || (checks[x[0]] = {}))[x[1]] = { p: x[3], t: x[4], a: 't1' }; });

  function statsFor(scope) {
    var list = people.filter(function (p) {
      if (scope === 'all') return role === 'admin';
      return p.enrollment_id && (role !== 'commander' || p.commander === 0);
    });
    var share = list.length / people.length;
    return {
      generated_at: now.toISOString(), today: ymd(now), role: role, course_id: 'apollo',
      cohort: scope === 'all' ? null : { id: COHORT.id, name: COHORT.name },
      cohorts: [{ id: COHORT.id, name: COHORT.name, course_id: 'apollo', starts_on: COHORT.starts_on, role: role,
        trainees: people.filter(function (p) { return p.enrollment_id && (role !== 'commander' || p.commander === 0); }).length }],
      people: list,
      hard_items: hardDefs.map(function (x) { return { chapter_id: x[0], item_id: x[1], score: x[2], learners: Math.max(3, Math.round(ri(26, 38) * share)) }; })
        .filter(function () { return list.length >= 3; })
    };
  }

  var a7 = activeIn(0, 7), ap7 = activeIn(7, 14);
  var dashboard = {
    generated_at: now.toISOString(), days: 30, today: ymd(now),
    totals: {
      users: users.length + 9, registered: users.length + 6, learners: users.length, admins: 2, staff: 5,
      pending: 0, unregistered: 3, blocked: 0, new_users_7d: users.filter(function (u) { return u.joinedAgo < 7; }).length,
      cohorts: 1, trainees: 36, requests: 2, registration_mode: 'open',
      synced_users: users.filter(function (u) { return Object.keys(u.days).length; }).length, last_sync: new Date(now - 4 * 60000).toISOString(),
      active_today: perDay[0].active_users, active_7d: a7.length, active_prev_7d: ap7.length,
      retained_7d: ap7.filter(function (u) { return a7.indexOf(u) >= 0; }).length, active_30d: activeIn(0, 30).length,
      minutes_7d: minutesIn(0, 7), minutes_prev_7d: minutesIn(7, 14)
    },
    daily: perDay.slice(0, 30).reverse().map(function (r) { return { date: r.date, active_users: r.active_users, minutes: r.minutes, new_users: r.new_users }; }),
    audit: [
      { at: daysAgo(0.1).toISOString(), action: 'enrollment_requested', details: {}, actor_name: 'ניר סלע', target_name: 'ניר סלע' },
      { at: daysAgo(0.4).toISOString(), action: 'attendance_marked', details: {}, actor_name: 'סרן דנה אלון', target_name: people[3].name },
      { at: daysAgo(1.1).toISOString(), action: 'commander_assigned', details: {}, actor_name: 'רס"ן יעל שגב', target_name: people[7].name },
      { at: daysAgo(2.4).toISOString(), action: 'staff_set', details: { role: 'commander' }, actor_name: 'רס"ן יעל שגב', target_name: 'סרן דנה אלון' },
      { at: daysAgo(3).toISOString(), action: 'enrollment_approved', details: {}, actor_name: 'רס"ן יעל שגב', target_name: people[5].name }
    ]
  };

  // --- בריאות ---
  var errDaily = [];
  for (var e = 13; e >= 0; e--) errDaily.push({ date: ymd(daysAgo(e)), errors: e === 0 ? 9 : e === 1 ? 4 : ri(0, 3), warnings: ri(0, 4) });
  var ua = 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1';
  var errSync = { level: 'error', source: 'sync', page: '/apollo/03-ground-track-and-passes/index.html', message: 'סנכרון ההתקדמות נכשל: state quota' };
  var errPage = { level: 'error', source: 'page', page: '/apollo/02-orbital-elements/index.html', message: "TypeError: Cannot read properties of undefined (reading 'atoms')" };
  var errRpc = { level: 'error', source: 'rpc', page: '/apollo-system/checkin/index.html', message: 'check_in: canceling statement due to statement timeout' };
  function mix(a, b) { var o = {}; [a, b].forEach(function (x) { Object.keys(x).forEach(function (k) { o[k] = x[k]; }); }); return o; }
  // campus.admin_backup_status(): עותק יומי בתוך בסיס הנתונים, וגיבוי מוצפן מחוץ ל-Supabase
  var backup = {
    last_at: new Date(now - 7 * 3600000).toISOString(), last_reason: 'daily', last_tables: 19, last_rows: 4211, last_bytes: 8.1 * 1048576, fresh: true,
    count: 17, oldest_at: daysAgo(41).toISOString(), stored_bytes: 46 * 1048576, scheduled: true, schedule: '15 0 * * *',
    last_run: { status: 'succeeded', at: new Date(now - 7 * 3600000).toISOString(), message: null },
    offsite_last_at: new Date(now - 6.5 * 3600000).toISOString(), offsite_count: 12
  };
  var health = {
    generated_at: now.toISOString(), postgres_version: '17.12',
    database: { size_bytes: 61 * 1048576, commits: 184220, rollbacks: 41, deadlocks: 0, conflicts: 0, temp_files: 0, stats_reset: daysAgo(20).toISOString() },
    connections: { total: 11, active: 1, idle_in_transaction: 0, waiting_on_lock: 0, longest_query_seconds: 0, max: 60 },
    tables: [
      { table: 'user_state', rows: 2140, size_bytes: 7.3 * 1048576 },
      { table: 'attendance', rows: 812, size_bytes: 196608 },
      { table: 'audit_log', rows: 933, size_bytes: 262144 },
      { table: 'client_errors', rows: 58, size_bytes: 98304 },
      { table: 'enrollments', rows: 38, size_bytes: 49152 },
      { table: 'profiles', rows: users.length + 9, size_bytes: 49152 }
    ],
    migrations: [
      { version: '20261209190000', name: 'campus_dashboard_scope', applied_at: daysAgo(0.2).toISOString() },
      { version: '20261209170000', name: 'campus_accounts_and_command', applied_at: daysAgo(0.3).toISOString() },
      { version: '20261209120000', name: 'campus_ai_usage', applied_at: daysAgo(0.5).toISOString() }
    ],
    slow_queries: [
      { query: 'select campus.staff_roster($1)', calls: 412, mean_ms: 41.7, max_ms: 180.2 },
      { query: 'select campus.admin_dashboard($1)', calls: 212, mean_ms: 38.2, max_ms: 140.5 }
    ],
    auth: { users: users.length + 9, signed_in_24h: perDay[0].active_users + 3, signed_in_7d: a7.length + 2, never_signed_in: 0, last_sign_in: new Date(now - 240000).toISOString() },
    errors: {
      last_1h: 2, last_24h: 9, prev_24h: 4, last_7d: 21, users_affected_24h: 5, daily: errDaily,
      groups: [
        mix(errSync, { count: 6, users: 4, first_seen: daysAgo(1.1).toISOString(), last_seen: new Date(now - 35 * 60000).toISOString() }),
        mix(errPage, { count: 5, users: 3, first_seen: daysAgo(3).toISOString(), last_seen: new Date(now - 5 * 3600000).toISOString() }),
        mix(errRpc, { count: 4, users: 4, first_seen: daysAgo(6).toISOString(), last_seen: new Date(now - 30 * 3600000).toISOString() })
      ],
      recent: [
        mix(errSync, { id: 58, created_at: new Date(now - 35 * 60000).toISOString(), stack: null, context: { code: 'P0001' }, user_agent: ua, app_version: null, user_name: people[2].name }),
        mix(errPage, { id: 56, created_at: new Date(now - 5 * 3600000).toISOString(), stack: "TypeError: Cannot read properties of undefined (reading 'atoms')\n    at buildSession (index.html:455:31)\n    at startReview (index.html:431:5)", context: { file: '/apollo/02-orbital-elements/index.html', line: 455 }, user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/142.0', app_version: null, user_name: people[9].name }),
        mix(errRpc, { id: 55, created_at: new Date(now - 30 * 3600000).toISOString(), stack: null, context: { fn: 'check_in', code: '57014' }, user_agent: ua, app_version: null, user_name: null })
      ]
    },
    checks: { users_without_profile: 0, reviews_in_future: 0, passed_without_date: 0, active_without_reviews_14d: 0, late_sync_7d: 0, reviews_7d: 0 }
  };

  // --- מבנה הבאקאנד ---
  function tb(schema, name, rows, about) { return { schema: schema, name: name, rows: rows, rls: true, policies: 1, api_read: schema === 'campus', about: about, size_bytes: 16384 + rows * 420 }; }
  var structure = {
    generated_at: now.toISOString(),
    tables: [
      tb('campus', 'profiles', users.length + 9, 'פרופיל לכל משתמש'), tb('campus', 'invites', 6, 'הזמנות'), tb('campus', 'settings', 5, 'הגדרות המערכת'), tb('campus', 'audit_log', 933, 'יומן פעולות'),
      tb('campus', 'cohorts', 2, 'מחזורים'), tb('campus', 'enrollments', 38, 'בקשות הצטרפות'), tb('campus', 'course_staff', 5, 'סגל הקורס'), tb('campus', 'trainee_notes', 64, 'הערות סגל'),
      tb('campus', 'attendance', 812, 'נוכחות'), tb('campus', 'checkin_attempts', 1240, 'ניסיונות סימון'), tb('campus_private', 'geofences', 1, 'אזור הבסיס'),
      tb('campus', 'user_state', 2140, 'ההתקדמות שנשמרת בחשבון'), tb('campus', 'topic_progress', 0, 'התקדמות לפי נושא'), tb('campus', 'review_log', 0, 'יומן חזרות'), tb('campus', 'streaks', 0, 'רצף'), tb('campus', 'streak_pauses', 0, 'הפסקות רצף'),
      tb('campus', 'client_errors', 58, 'יומן תקלות'), tb('campus', 'ai_usage', 310, 'מוני שימוש של ריקי')
    ],
    functions: ['me', 'register', 'request_enrollment', 'course_access', 'check_in', 'my_attendance', 'streak', 'log_client_error',
      'staff_home', 'staff_roster', 'staff_trainee', 'staff_requests', 'staff_decide', 'staff_attendance', 'staff_mark', 'staff_note', 'staff_course_stats',
      'admin_dashboard', 'admin_health', 'admin_structure', 'admin_users', 'admin_set_role', 'admin_settings'].map(function (x) { return { name: x, about: null, api: true }; }),
    migrations: [
      { version: '20261213100000', name: 'campus_admin_structure', applied_at: daysAgo(0.05).toISOString() },
      { version: '20261213090000', name: 'campus_invite_raises_role', applied_at: daysAgo(0.1).toISOString() },
      { version: '20261209200000', name: 'campus_staff_home_admin_role', applied_at: daysAgo(4).toISOString() }
    ].concat(health.migrations),
    settings: { registration_mode: 'open', cohorts: 2, areas_set: 1 }
  };
  var repo = { at: Date.now(),
    open: [{ n: 0, title: 'תזכורות יומיות לחזרה', draft: true, url: '#backend', at: daysAgo(0.1).toISOString() }],
    merged: [
      { n: 0, title: 'מסך מבנה הבאקאנד בלוח הבקרה', url: '#backend', at: daysAgo(0.05).toISOString() },
      { n: 0, title: 'הזמנה למי שכבר נרשם מעלה את התפקיד שלו', url: '#backend', at: daysAgo(0.1).toISOString() },
      { n: 0, title: 'פרקים 8 עד 13 בקורס אפולו', url: '#backend', at: daysAgo(2).toISOString() }
    ],
    migrations: ['20261213100000_campus_admin_structure', '20261213090000_campus_invite_raises_role', '20261214080000_campus_daily_reminders'] };

  return {
    role: role,
    me: { email: role === 'admin' ? 'admin@example.com' : 'commander@example.com', is_admin: role === 'admin',
      profile: { status: 'active', display_name: role === 'admin' ? 'מנהל המערכת' : 'סרן דנה אלון' },
      staff: role === 'admin' ? [] : [{ cohort_id: COHORT.id, course_id: 'apollo', role: role }] },
    dashboard: dashboard, health: health, backup: backup, structure: structure, repo: repo, ping: { rpc_ms: 142, auth_ms: 96, auth_ok: true },
    courses: courses, checks: { apollo: checks }, stats: statsFor
  };
};
