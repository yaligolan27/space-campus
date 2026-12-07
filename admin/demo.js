// נתוני הדגמה ללוח הבקרה. מחזיר את אותו מבנה שהבאקאנד מחזיר
// (campus.admin_dashboard, campus.admin_health, campus.admin_user) ואת מבנה הקורס, עם נתונים מומצאים.
// משמש רק במצב הדגמה (?demo בכתובת), כדי לראות את הלוח לפני שיש לומדים אמיתיים.
window.CAMPUS_DEMO = function () {
  'use strict';
  var seed = 20261207;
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

  // --- משתמשים ---
  var first = ['נועה', 'איתי', 'מאיה', 'יונתן', 'שירה', 'עומר', 'תמר', 'דניאל', 'רוני', 'אורי', 'ליאור', 'הילה', 'גיא', 'יעל', 'עידו', 'מיכל', 'אלון', 'נטע', 'רועי', 'עדי', 'טל', 'שחר', 'אביב', 'ענבר'];
  var last = ['כהן', 'לוי', 'מזרחי', 'פרץ', 'ביטון', 'אברהם', 'פרידמן', 'דהן', 'אזולאי', 'שפירא', 'גולן', 'בן דוד'];
  var users = [];
  for (var i = 0; i < 46; i++) {
    var early = i % 2 === 0;
    var joinedAgo = early ? ri(30, 36) : ri(12, 17);
    var kind = rnd();     // עד 0.55 לומד קבוע, עד 0.8 מזדמן, עד 0.93 הפסיק, השאר לא התחיל
    var done = kind < 0.55 ? joinedAgo * 0.38 : kind < 0.8 ? joinedAgo * 0.25 : kind < 0.93 ? (joinedAgo - 10) * 0.3 : 0;
    users.push({
      id: 'demo-' + i, display_name: pick(first) + ' ' + pick(last), email: 'user' + i + '@example.com', role: 'student', status: 'active',
      cohort: early ? 'מחזור א' : 'מחזור ב', joinedAgo: joinedAgo, kind: kind, skill: 0.66 + rnd() * 0.28,
      progress: Math.max(0, Math.min(13, Math.floor(done))), extra: kind < 0.93 ? ri(0, 3) : 0, days: {}
    });
  }
  [['demo-t1', 'רס"ן דנה אלון', 'dana@example.com', 'instructor', 'active', 38], ['demo-a1', 'מנהל המערכת', 'admin@example.com', 'admin', 'active', 39],
    ['demo-p1', 'אורח חדש', 'guest1@example.com', 'student', 'pending', 1], ['demo-p2', 'ניר סלע', 'guest2@example.com', 'student', 'pending', 0.2]].forEach(function (x) {
    users.push({ id: x[0], display_name: x[1], email: x[2], role: x[3], status: x[4], cohort: null, joinedAgo: x[5], kind: 2, skill: 0, progress: 0, extra: 0, days: {} });
  });

  // --- פעילות יומית ---
  var perDay = [], hours = {};
  for (var d = HIST - 1; d >= 0; d--) {
    var dow = dowOf(d), weekend = dow === 5 || dow === 6;
    var rec = { date: ymd(daysAgo(d)), active_users: 0, reviews: 0, correct: 0, new_users: 0, quiz_passes: 0 };
    users.forEach(function (u) {
      if (Math.round(u.joinedAgo) === d && u.status === 'active') rec.new_users++;
      if (u.kind >= 0.93 || u.joinedAgo < d) return;
      var p = u.kind < 0.55 ? 0.8 : u.kind < 0.8 ? 0.35 : (d > 10 ? 0.6 : 0.02);
      if (weekend) p *= 0.3;
      if (d === 0) p *= 0.55;                       // היום עוד לא נגמר
      if (rnd() > p) return;
      var count = ri(6, 18), ok = 0;
      for (var k = 0; k < count; k++) if (rnd() < u.skill) ok++;
      u.days[d] = { n: count, ok: ok };
      rec.active_users++; rec.reviews += count; rec.correct += ok;
      if (rnd() < 0.2) rec.quiz_passes++;
      if (d < 30) { var hr = Math.max(0, Math.min(23, (u.kind < 0.3 ? 7 : 20) + ri(-1, 2))); hours[dow + '-' + hr] = (hours[dow + '-' + hr] || 0) + count; }
    });
    perDay[d] = rec;
  }
  function sumDays(from, to, f) { var t = 0; for (var x = from; x < to; x++) t += f(perDay[x]); return t; }
  function activeIn(from, to) { return users.filter(function (u) { for (var x = from; x < to; x++) if (u.days[x]) return true; return false; }); }
  function sumUser(u, from, to, key) { var t = 0; for (var x = from; x < to; x++) if (u.days[x]) t += u.days[x][key]; return t; }
  function streakOf(u) {
    var cur = 0;
    for (var x = u.days[0] ? 0 : 1; x < HIST; x++) {
      if (u.days[x] && u.days[x].n >= 3) cur++;
      else { var wd = dowOf(x); if (wd !== 5 && wd !== 6) break; }
    }
    return cur;
  }

  // --- מבחנים: מבחן בסוף כל פרק, ומבחן מסכם בסוף כל חלק ---
  var exams = [];
  users.forEach(function (u) {
    function push(id, score, ago) {
      var best = clamp(score), lastTry = rnd() < 0.25 ? clamp(best - rnd() * 0.12) : best;
      exams.push({ user_id: u.id, exam_id: id, best: best, score: lastTry, passed: best >= 0.7, day: ymd(daysAgo(ago)), updated_at: daysAgo(ago).toISOString() });
    }
    for (var c = 1; c <= u.progress; c++) push(chapters[c - 1].id, u.skill + (chDiff[c] || 0) + (rnd() - 0.5) * 0.16, Math.max(0, u.joinedAgo * (1 - c / (u.progress + 1))));
    partDefs.forEach(function (p) { if (u.progress >= p[3]) push('apollo-' + p[0], u.skill + p[4] + (rnd() - 0.5) * 0.14, Math.max(0, u.joinedAgo * (1 - p[3] / (u.progress + 1)) - 0.5)); });
  });

  // --- לומדים ---
  var learners = users.map(function (u) {
    var lastD = null;
    for (var x = 0; x < HIST; x++) if (u.days[x]) { lastD = x; break; }
    var r30 = sumUser(u, 0, 30, 'n'), st = streakOf(u);
    u.streak = st; u.best = st + ri(0, 6);
    u.last_active = lastD === null ? null : new Date(now - lastD * DAY - ri(0, 5) * 3600000).toISOString();
    return {
      id: u.id, display_name: u.display_name, email: u.email, role: u.role, status: u.status, cohort: u.cohort, joined_at: daysAgo(u.joinedAgo).toISOString(),
      last_active: u.last_active, reviews_7d: sumUser(u, 0, 7, 'n'), reviews_30d: r30, accuracy_30d: r30 ? Math.round(sumUser(u, 0, 30, 'ok') / r30 * 1000) / 1000 : null,
      topics_passed: u.progress * 4 + (u.progress < 13 ? u.extra : 0), streak_days: st, longest_streak: u.best, today_done: !!u.days[0] && u.days[0].n >= 3
    };
  }).sort(function (a, b) { return (b.last_active || '').localeCompare(a.last_active || ''); });

  var students = users.filter(function (u) { return u.role === 'student' && u.status === 'active'; });
  var chapterRows = chapters.map(function (c) {
    var st = students.filter(function (u) { return u.progress >= c.n || (u.progress === c.n - 1 && u.extra > 0); });
    return { course_id: 'apollo', chapter_id: c.id, started: st.length, topics_passed: st.reduce(function (t, u) { return t + (u.progress >= c.n ? 4 : u.extra); }, 0) };
  }).filter(function (r) { return r.started; });

  var hard = [['apollo-02-t3-q7', 0.31, 58, 31], ['apollo-10-t2-q4', 0.42, 37, 14], ['apollo-01-t4-q9', 0.47, 66, 35], ['apollo-09-t1-q2', 0.52, 41, 16], ['apollo-05-t2-q6', 0.58, 49, 27], ['apollo-03-t1-q3', 0.61, 72, 38]].map(function (x) {
    return { course_id: 'apollo', topic_id: x[0].replace(/-q\d+$/, ''), item_id: x[0], accuracy: x[1], attempts: x[2], learners: x[3], median_ms: ri(5200, 19000) };
  });

  var a7 = activeIn(0, 7), ap7 = activeIn(7, 14);
  var rev7 = sumDays(0, 7, function (r) { return r.reviews; }), revp7 = sumDays(7, 14, function (r) { return r.reviews; });
  var dashboard = {
    generated_at: now.toISOString(), days: 30, today: ymd(now),
    totals: {
      users: users.length, students: users.filter(function (u) { return u.role === 'student'; }).length, instructors: 1, admins: 1,
      pending: 2, blocked: 0, invites_open: 6, invites_total: 54,
      new_users_7d: users.filter(function (u) { return u.joinedAgo < 7; }).length,
      active_today: perDay[0].active_users, active_7d: a7.length, active_prev_7d: ap7.length,
      retained_7d: ap7.filter(function (u) { return a7.indexOf(u) >= 0; }).length, active_30d: activeIn(0, 30).length,
      reviews_total: sumDays(0, HIST, function (r) { return r.reviews; }), reviews_7d: rev7, reviews_prev_7d: revp7,
      accuracy_7d: Math.round(sumDays(0, 7, function (r) { return r.correct; }) / rev7 * 10000) / 10000,
      accuracy_prev_7d: Math.round(sumDays(7, 14, function (r) { return r.correct; }) / revp7 * 10000) / 10000,
      median_response_ms: 8400,
      topics_passed: learners.reduce(function (t, l) { return t + l.topics_passed; }, 0),
      topics_passed_7d: sumDays(0, 7, function (r) { return r.quiz_passes; })
    },
    daily: perDay.slice(0, 30).reverse(),
    hours: Object.keys(hours).map(function (k) { var p = k.split('-'); return { dow: +p[0], hour: +p[1], reviews: hours[k] }; }),
    topics: [], chapters: chapterRows, exam_results: exams, hard_items: hard, learners: learners,
    audit: [
      { at: daysAgo(0.2).toISOString(), action: 'signup_pending', details: { email: 'guest2@example.com' }, actor_name: null, target_name: 'ניר סלע' },
      { at: daysAgo(1.1).toISOString(), action: 'invite_created', details: { email: 'new.cadet@example.com', role: 'student' }, actor_name: 'מנהל המערכת', target_name: null },
      { at: daysAgo(2.4).toISOString(), action: 'profile_access_changed', details: { role: ['student', 'instructor'] }, actor_name: 'מנהל המערכת', target_name: 'רס"ן דנה אלון' },
      { at: daysAgo(3).toISOString(), action: 'invite_accepted', details: { email: 'user12@example.com', role: 'student' }, actor_name: null, target_name: learners[5].display_name }
    ]
  };

  // --- בריאות ---
  var errDaily = [];
  for (var e = 13; e >= 0; e--) errDaily.push({ date: ymd(daysAgo(e)), errors: e === 0 ? 9 : e === 1 ? 4 : ri(0, 3), warnings: ri(0, 4) });
  var ua = 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1';
  var errSync = { level: 'error', source: 'sync', page: '/courses/apollo/03-ground-track-and-passes.html', message: 'סנכרון נכשל: Failed to fetch' };
  var errPage = { level: 'error', source: 'page', page: '/courses/apollo/02-orbital-elements.html', message: "TypeError: Cannot read properties of undefined (reading 'atoms')" };
  var errAuth = { level: 'warn', source: 'auth', page: '/index.html', message: 'ההתחברות עם Google בוטלה על ידי המשתמש' };
  function mix(a, b) { var o = {}; [a, b].forEach(function (x) { Object.keys(x).forEach(function (k) { o[k] = x[k]; }); }); return o; }
  var health = {
    generated_at: now.toISOString(), postgres_version: '17.12',
    database: { size_bytes: 61 * 1048576, commits: 184220, rollbacks: 41, deadlocks: 0, conflicts: 0, temp_files: 0, stats_reset: daysAgo(20).toISOString() },
    connections: { total: 11, active: 1, idle_in_transaction: 0, waiting_on_lock: 0, longest_query_seconds: 0, max: 60 },
    tables: [
      { table: 'review_log', rows: dashboard.totals.reviews_total, size_bytes: 9.4 * 1048576 },
      { table: 'user_state', rows: 612, size_bytes: 2.1 * 1048576 },
      { table: 'topic_progress', rows: dashboard.totals.topics_passed + 61, size_bytes: 180224 },
      { table: 'client_errors', rows: 58, size_bytes: 98304 },
      { table: 'audit_log', rows: 133, size_bytes: 65536 },
      { table: 'profiles', rows: users.length, size_bytes: 49152 },
      { table: 'invites', rows: 54, size_bytes: 32768 }
    ],
    migrations: [
      { version: '20261208090000', name: 'campus_admin_dashboard', applied_at: daysAgo(2).toISOString() },
      { version: '20261207200000', name: 'campus_access_and_security', applied_at: daysAgo(3).toISOString() },
      { version: '20261207190000', name: 'campus_init', applied_at: daysAgo(3).toISOString() }
    ],
    slow_queries: [
      { query: 'select campus.admin_dashboard($1)', calls: 212, mean_ms: 38.2, max_ms: 140.5 },
      { query: 'select campus.streak($1)', calls: 5120, mean_ms: 3.1, max_ms: 44.0 }
    ],
    auth: { users: users.length, signed_in_24h: perDay[0].active_users + 3, signed_in_7d: a7.length + 2, never_signed_in: 0, last_sign_in: new Date(now - 240000).toISOString() },
    errors: {
      last_1h: 2, last_24h: 9, prev_24h: 4, last_7d: 21, users_affected_24h: 5, daily: errDaily,
      groups: [
        mix(errSync, { count: 6, users: 4, first_seen: daysAgo(1.1).toISOString(), last_seen: new Date(now - 35 * 60000).toISOString() }),
        mix(errPage, { count: 5, users: 3, first_seen: daysAgo(3).toISOString(), last_seen: new Date(now - 5 * 3600000).toISOString() }),
        mix(errAuth, { count: 4, users: 4, first_seen: daysAgo(6).toISOString(), last_seen: new Date(now - 30 * 3600000).toISOString() })
      ],
      recent: [
        mix(errSync, { id: 58, created_at: new Date(now - 35 * 60000).toISOString(), stack: 'TypeError: Failed to fetch\n    at syncReviews (campus.js:812:19)\n    at flushQueue (campus.js:790:11)', context: { queued: 14, online: false }, user_agent: ua, app_version: '0.4.1', user_name: learners[2].display_name }),
        mix(errPage, { id: 56, created_at: new Date(now - 5 * 3600000).toISOString(), stack: "TypeError: Cannot read properties of undefined (reading 'atoms')\n    at buildSession (campus.js:455:31)\n    at startReview (campus.js:431:5)", context: { topic: 'apollo-02-t3' }, user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/142.0 Safari/537.36', app_version: '0.4.1', user_name: learners[4].display_name }),
        mix(errAuth, { id: 55, created_at: new Date(now - 30 * 3600000).toISOString(), stack: null, context: null, user_agent: ua, app_version: '0.4.1', user_name: null })
      ]
    },
    checks: { users_without_profile: 0, reviews_in_future: 0, passed_without_date: 0, active_without_reviews_14d: 3, late_sync_7d: Math.round(rev7 * 0.04), reviews_7d: rev7 }
  };

  // --- כל הפרטים על משתמש אחד (כמו campus.admin_user) ---
  function user(id) {
    var u = users.filter(function (x) { return x.id === id; })[0];
    if (!u) return null;
    var daily = [], activeDays = 0, firstD = null;
    for (var x = 29; x >= 0; x--) { var day = u.days[x]; daily.push({ date: ymd(daysAgo(x)), reviews: day ? day.n : 0, correct: day ? day.ok : 0 }); if (day) activeDays++; }
    for (var y = HIST - 1; y >= 0; y--) if (u.days[y]) { firstD = y; break; }
    var total = sumUser(u, 0, HIST, 'n'), r30 = sumUser(u, 0, 30, 'n');
    var chap = [];
    for (var c = 1; c <= Math.min(13, u.progress + (u.extra ? 1 : 0)); c++) {
      var full = c <= u.progress;
      chap.push({ course_id: 'apollo', chapter_id: chapters[c - 1].id, topics_started: full ? 4 : Math.min(4, u.extra + 1), topics_passed: full ? 4 : u.extra, topics_mastered: full ? 2 : 0, avg_best_score: Math.round(u.skill * 1000) / 10, updated_at: daysAgo(1).toISOString() });
    }
    var weak = total > 40 ? hard.slice(0, 3 - Math.round(u.skill * 2 - 1.3)).map(function (it, k) {
      return { course_id: 'apollo', topic_id: it.topic_id, item_id: it.item_id, attempts: 3 + k, accuracy: [0.25, 0.33, 0.5][k], last_reviewed: daysAgo(k + 1).toISOString() };
    }) : [];
    return {
      generated_at: now.toISOString(),
      profile: { id: u.id, display_name: u.display_name, email: u.email, avatar_url: null, role: u.role, status: u.status, cohort: u.cohort, joined_at: daysAgo(u.joinedAgo).toISOString(), invited_at: daysAgo(u.joinedAgo + 2).toISOString(), last_sign_in: u.last_active || (u.status === 'pending' ? daysAgo(u.joinedAgo).toISOString() : null) },
      streak: total ? { current: u.streak, best: u.best, total_days: Object.keys(u.days).length, today_done: !!u.days[0] && u.days[0].n >= 3, today_count: u.days[0] ? u.days[0].n : 0, today: ymd(now) } : null,
      pause: null,
      totals: { reviews_total: total, reviews_7d: sumUser(u, 0, 7, 'n'), reviews_30d: r30, accuracy_30d: r30 ? Math.round(sumUser(u, 0, 30, 'ok') / r30 * 1000) / 1000 : null, accuracy_all: total ? Math.round(sumUser(u, 0, HIST, 'ok') / total * 1000) / 1000 : null, active_days_30d: activeDays, first_active: firstD === null ? null : daysAgo(firstD).toISOString(), last_active: u.last_active },
      daily: daily, chapters: chap,
      exams: exams.filter(function (x2) { return x2.user_id === id; }),
      weak_items: weak,
      errors: u.display_name === learners[2].display_name ? [{ created_at: new Date(now - 35 * 60000).toISOString(), level: 'error', source: 'sync', page: errSync.page, message: errSync.message }] : []
    };
  }

  return { dashboard: dashboard, health: health, ping: { rpc_ms: 142, auth_ms: 96, auth_ok: true }, courses: courses, user: user };
};
