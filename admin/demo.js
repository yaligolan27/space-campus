// נתוני הדגמה ללוח הבקרה: מחזיר את אותו מבנה שהפונקציות campus.admin_dashboard ו-campus.admin_health מחזירות,
// עם נתונים מומצאים. משמש רק במצב הדגמה (?demo בכתובת), כדי לראות את הלוח לפני שיש לומדים אמיתיים.
window.CAMPUS_DEMO = function (days) {
  'use strict';
  var seed = 20261207;
  function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }

  var DAY = 86400000;
  var now = new Date();
  function ymd(d) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(d); }
  var first = ['נועה', 'איתי', 'מאיה', 'יונתן', 'שירה', 'עומר', 'תמר', 'דניאל', 'רוני', 'אורי', 'ליאור', 'הילה', 'גיא', 'יעל', 'עידו', 'מיכל', 'אלון', 'נטע', 'רועי', 'עדי', 'טל', 'שחר', 'אביב', 'ענבר'];
  var last = ['כהן', 'לוי', 'מזרחי', 'פרץ', 'ביטון', 'אברהם', 'פרידמן', 'דהן', 'אזולאי', 'שפירא', 'גולן', 'בן דוד'];
  var chapters = ['apollo-01', 'apollo-02', 'apollo-03', 'apollo-04', 'apollo-05'];

  // --- משתמשים ---
  var users = [];
  for (var i = 0; i < 46; i++) {
    var joinedAgo = ri(3, 80);
    var kind = rnd();   // 0-0.55 קבוע, 0.55-0.8 מזדמן, 0.8-0.93 נשר, השאר לא התחיל
    users.push({
      id: 'demo-' + i, display_name: pick(first) + ' ' + pick(last), email: 'user' + i + '@example.com',
      role: 'student', status: 'active', cohort: i % 2 ? 'מחזור ב' : 'מחזור א',
      joined_at: new Date(now - joinedAgo * DAY).toISOString(), joinedAgo: joinedAgo, kind: kind,
      skill: 0.62 + rnd() * 0.3, speed: Math.round(kind < 0.55 ? ri(2, 5) : ri(1, 3)), daysActive: {}
    });
  }
  users.push({ id: 'demo-t1', display_name: 'רס"ן דנה אלון', email: 'dana@example.com', role: 'instructor', status: 'active', cohort: null, joined_at: new Date(now - 85 * DAY).toISOString(), joinedAgo: 85, kind: 2 });
  users.push({ id: 'demo-a1', display_name: 'מנהל המערכת', email: 'admin@example.com', role: 'admin', status: 'active', cohort: null, joined_at: new Date(now - 90 * DAY).toISOString(), joinedAgo: 90, kind: 2 });
  users.push({ id: 'demo-p1', display_name: 'אורח חדש', email: 'guest1@example.com', role: 'student', status: 'pending', cohort: null, joined_at: new Date(now - 1 * DAY).toISOString(), joinedAgo: 1, kind: 2 });
  users.push({ id: 'demo-p2', display_name: 'ניר סלע', email: 'guest2@example.com', role: 'student', status: 'pending', cohort: null, joined_at: new Date(now - 0.2 * DAY).toISOString(), joinedAgo: 0, kind: 2 });

  // --- פעילות יומית ---
  var HIST = 90;
  var perDay = [];          // אינדקס 0 = היום
  var hours = {};           // 'dow-hour' -> count
  var items = {};           // item_id -> {attempts, correct, users:{}}
  var srcCount = { lesson: 0, quiz: 0, review: 0, mini: 0, exam: 0 };
  var srcCorrect = { lesson: 0, quiz: 0, review: 0, mini: 0, exam: 0 };
  var ratings = [0, 0, 0, 0, 0];
  var hardIds = { 'apollo-02-t3-q7': 0.31, 'apollo-03-t2-q4': 0.42, 'apollo-01-t4-q9': 0.47, 'apollo-04-t1-q2': 0.52 };
  for (var d = HIST - 1; d >= 0; d--) {
    var date = new Date(now - d * DAY);
    var dow = new Date(ymd(date) + 'T12:00:00Z').getUTCDay();
    var weekend = dow === 5 || dow === 6;
    var rec = { date: ymd(date), active_users: 0, reviews: 0, correct: 0, new_users: 0, quiz_passes: 0 };
    users.forEach(function (u) {
      if (Math.round(u.joinedAgo) === d && u.status === 'active') rec.new_users++;
      if (u.kind >= 0.93 || u.joinedAgo < d) return;
      var p = u.kind < 0.55 ? 0.78 : u.kind < 0.8 ? 0.33 : (d > 12 ? 0.6 : 0.02);
      if (weekend) p *= 0.3;
      if (d === 0) p *= 0.55;                       // היום עוד לא נגמר
      if (rnd() > p) return;
      var n = ri(6, 16);
      u.daysActive[d] = n;
      rec.active_users++;
      var baseHour = u.kind < 0.3 ? 7 : 20;
      for (var k = 0; k < n; k++) {
        var ch = chapters[Math.min(chapters.length - 1, Math.floor((u.joinedAgo - d) / (22 / u.speed)))];
        var t = ri(1, 4), q = ri(1, 12);
        var id = rnd() < 0.09 ? pick(Object.keys(hardIds)) : ch + '-t' + t + '-q' + q;
        var pc = hardIds[id] || u.skill;
        var ok = rnd() < pc;
        var src = rnd() < 0.62 ? 'review' : rnd() < 0.5 ? 'quiz' : rnd() < 0.6 ? 'lesson' : rnd() < 0.8 ? 'mini' : 'exam';
        rec.reviews++; if (ok) rec.correct++;
        srcCount[src]++; if (ok) srcCorrect[src]++;
        if (d < days) {
          var hr = Math.max(0, Math.min(23, baseHour + ri(-1, 2) + (rnd() < 0.15 ? ri(-8, 4) : 0)));
          hours[dow + '-' + hr] = (hours[dow + '-' + hr] || 0) + 1;
          var it = items[id] || (items[id] = { attempts: 0, correct: 0, users: {} });
          it.attempts++; if (ok) it.correct++; it.users[u.id] = 1;
          ratings[ok ? (rnd() < 0.55 ? 3 : rnd() < 0.6 ? 4 : 2) : 1]++;
        }
      }
      if (rnd() < 0.16) rec.quiz_passes++;
    });
    perDay[d] = rec;
  }
  function sumDays(from, to, f) { var s = 0; for (var x = from; x < to; x++) s += f(perDay[x]); return s; }
  function activeIn(from, to) { return users.filter(function (u) { for (var x = from; x < to; x++) if (u.daysActive && u.daysActive[x]) return true; return false; }); }

  // --- לומדים ---
  var learners = users.map(function (u) {
    var da = u.daysActive || {};
    var lastD = null, r7 = 0, r30 = 0;
    for (var x = 0; x < HIST; x++) { if (da[x]) { if (lastD === null) lastD = x; if (x < 7) r7 += da[x]; if (x < 30) r30 += da[x]; } }
    var streak = 0, x2 = da[0] ? 0 : 1;
    for (; x2 < HIST; x2++) {
      if (da[x2] >= 3) streak++;
      else { var wd = new Date(ymd(new Date(now - x2 * DAY)) + 'T12:00:00Z').getUTCDay(); if (wd !== 5 && wd !== 6) break; }
    }
    var passed = u.kind < 0.93 ? Math.min(20, Math.floor((Object.keys(da).length) / 3.2)) : 0;
    return {
      id: u.id, display_name: u.display_name, email: u.email, role: u.role, status: u.status, cohort: u.cohort, joined_at: u.joined_at,
      last_active: lastD === null ? null : new Date(now - lastD * DAY - ri(0, 5) * 3600000).toISOString(),
      reviews_7d: r7, reviews_30d: r30, accuracy_30d: r30 ? Math.round((u.skill - 0.03 + rnd() * 0.06) * 1000) / 1000 : null,
      topics_passed: passed, streak_days: streak, longest_streak: Math.max(streak, ri(streak, streak + 9)), today_done: (da[0] || 0) >= 3
    };
  }).sort(function (a, b) { return (b.last_active || '').localeCompare(a.last_active || ''); });

  // --- נושאים ---
  var topics = [];
  var students = learners.filter(function (l) { return l.role === 'student' && l.status === 'active'; });
  chapters.forEach(function (ch, ci) {
    for (var t = 1; t <= 4; t++) {
      var idx = ci * 4 + t;
      var started = students.filter(function (l) { return l.topics_passed + 1 >= idx; }).length;
      var passed = students.filter(function (l) { return l.topics_passed >= idx; }).length;
      if (ch === 'apollo-02' && t === 3) passed = Math.round(passed * 0.55);   // צוואר בקבוק מכוון
      var mastered = Math.round(passed * (0.55 - ci * 0.09));
      if (!started) continue;
      topics.push({ course_id: 'apollo', chapter_id: ch, topic_id: ch + '-t' + t, started: started, in_progress: started - passed, passed: passed, mastered: Math.max(0, mastered), avg_best_score: Math.round((88 - ci * 3 - (t === 3 ? 6 : 0) + rnd() * 4) * 10) / 10 });
    }
  });

  var hard = Object.keys(items).map(function (id) {
    var it = items[id];
    return { course_id: 'apollo', topic_id: id.replace(/-q\d+$/, ''), item_id: id, attempts: it.attempts, learners: Object.keys(it.users).length, accuracy: Math.round(it.correct / it.attempts * 1000) / 1000, median_ms: ri(5200, 19000) };
  }).filter(function (i) { return i.attempts >= 5; }).sort(function (a, b) { return a.accuracy - b.accuracy; }).slice(0, 15);

  var a7 = activeIn(0, 7), ap7 = activeIn(7, 14);
  var rev7 = sumDays(0, 7, function (r) { return r.reviews; }), revp7 = sumDays(7, 14, function (r) { return r.reviews; });
  var dashboard = {
    generated_at: now.toISOString(), days: days, today: ymd(now),
    totals: {
      users: users.length, students: users.filter(function (u) { return u.role === 'student'; }).length, instructors: 1, admins: 1,
      pending: 2, blocked: 0, invites_open: 6, invites_total: 54,
      new_users_7d: users.filter(function (u) { return u.joinedAgo < 7; }).length,
      active_today: perDay[0].active_users, active_7d: a7.length, active_prev_7d: ap7.length,
      retained_7d: ap7.filter(function (u) { return a7.indexOf(u) >= 0; }).length,
      active_30d: activeIn(0, 30).length,
      reviews_total: sumDays(0, HIST, function (r) { return r.reviews; }), reviews_7d: rev7, reviews_prev_7d: revp7,
      accuracy_7d: Math.round(sumDays(0, 7, function (r) { return r.correct; }) / rev7 * 10000) / 10000,
      accuracy_prev_7d: Math.round(sumDays(7, 14, function (r) { return r.correct; }) / revp7 * 10000) / 10000,
      median_response_ms: 8400,
      topics_passed: learners.reduce(function (s, l) { return s + l.topics_passed; }, 0),
      topics_passed_7d: sumDays(0, 7, function (r) { return r.quiz_passes; })
    },
    daily: perDay.slice(0, days).reverse(),
    hours: Object.keys(hours).map(function (k) { var p = k.split('-'); return { dow: +p[0], hour: +p[1], reviews: hours[k] }; }),
    sources: Object.keys(srcCount).map(function (s) { return { source: s, reviews: srcCount[s], correct: srcCorrect[s] }; }).sort(function (a, b) { return b.reviews - a.reviews; }),
    ratings: [1, 2, 3, 4].map(function (r) { return { rating: r, reviews: ratings[r] }; }),
    topics: topics, hard_items: hard, learners: learners,
    cohorts: ['מחזור א', 'מחזור ב'].map(function (n) {
      var m = learners.filter(function (l) { return l.cohort === n; });
      return { name: n, starts_on: null, members: m.length, active_7d: m.filter(function (l) { return l.reviews_7d > 0; }).length };
    }),
    audit: [
      { at: new Date(now - 0.2 * DAY).toISOString(), action: 'signup_pending', details: { email: 'guest2@example.com' }, actor_name: null, target_name: 'ניר סלע' },
      { at: new Date(now - 1.1 * DAY).toISOString(), action: 'invite_created', details: { email: 'new.cadet@example.com', role: 'student' }, actor_name: 'מנהל המערכת', target_name: null },
      { at: new Date(now - 2.4 * DAY).toISOString(), action: 'profile_access_changed', details: { role: ['student', 'instructor'] }, actor_name: 'מנהל המערכת', target_name: 'רס"ן דנה אלון' },
      { at: new Date(now - 3 * DAY).toISOString(), action: 'invite_accepted', details: { email: 'user12@example.com', role: 'student' }, actor_name: null, target_name: learners[5].display_name }
    ]
  };

  // --- בריאות ---
  var errDaily = [];
  for (var e = 13; e >= 0; e--) errDaily.push({ date: ymd(new Date(now - e * DAY)), errors: e === 0 ? 9 : e === 1 ? 4 : ri(0, 3), warnings: ri(0, 4) });
  var ua = 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1';
  var health = {
    generated_at: now.toISOString(), postgres_version: '17.12',
    database: { size_bytes: 61 * 1048576, commits: 184220, rollbacks: 41, deadlocks: 0, conflicts: 0, temp_files: 0, stats_reset: new Date(now - 20 * DAY).toISOString() },
    connections: { total: 11, active: 1, idle_in_transaction: 0, waiting_on_lock: 0, longest_query_seconds: 0, max: 60 },
    tables: [
      { table: 'review_log', rows: dashboard.totals.reviews_total, size_bytes: 9.4 * 1048576 },
      { table: 'user_state', rows: 612, size_bytes: 2.1 * 1048576 },
      { table: 'topic_progress', rows: dashboard.totals.topics_passed + 61, size_bytes: 180224 },
      { table: 'client_errors', rows: 58, size_bytes: 98304 },
      { table: 'audit_log', rows: 133, size_bytes: 65536 },
      { table: 'profiles', rows: users.length, size_bytes: 49152 },
      { table: 'invites', rows: 54, size_bytes: 32768 },
      { table: 'streak_pauses', rows: 7, size_bytes: 16384 },
      { table: 'cohorts', rows: 2, size_bytes: 16384 }
    ],
    migrations: [
      { version: '20261208090000', name: 'campus_admin_dashboard', applied_at: new Date(now - 2 * DAY).toISOString() },
      { version: '20261207200000', name: 'campus_access_and_security', applied_at: new Date(now - 3 * DAY).toISOString() },
      { version: '20261207190000', name: 'campus_init', applied_at: new Date(now - 3 * DAY).toISOString() }
    ],
    slow_queries: [
      { query: 'select campus.admin_dashboard($1)', calls: 212, mean_ms: 38.2, max_ms: 140.5 },
      { query: 'select campus.streak($1)', calls: 5120, mean_ms: 3.1, max_ms: 44.0 }
    ],
    auth: { users: users.length, signed_in_24h: perDay[0].active_users + 3, signed_in_7d: a7.length + 2, never_signed_in: 0, last_sign_in: new Date(now - 240000).toISOString() },
    errors: {
      last_1h: 2, last_24h: 9, prev_24h: 4, last_7d: 21, users_affected_24h: 5, daily: errDaily,
      groups: [
        { source: 'sync', level: 'error', message: 'סנכרון נכשל: Failed to fetch', count: 6, users: 4, first_seen: new Date(now - 26 * 3600000).toISOString(), last_seen: new Date(now - 35 * 60000).toISOString(), page: '/site/apollo/03-ground-track-and-passes.html' },
        { source: 'page', level: 'error', message: "TypeError: Cannot read properties of undefined (reading 'atoms')", count: 5, users: 3, first_seen: new Date(now - 3 * DAY).toISOString(), last_seen: new Date(now - 5 * 3600000).toISOString(), page: '/site/apollo/02-orbital-elements.html' },
        { source: 'auth', level: 'warn', message: 'ההתחברות עם Google בוטלה על ידי המשתמש', count: 4, users: 4, first_seen: new Date(now - 6 * DAY).toISOString(), last_seen: new Date(now - 30 * 3600000).toISOString(), page: '/site/index.html' }
      ],
      recent: [
        { id: 58, created_at: new Date(now - 35 * 60000).toISOString(), level: 'error', source: 'sync', page: '/site/apollo/03-ground-track-and-passes.html', message: 'סנכרון נכשל: Failed to fetch', stack: 'TypeError: Failed to fetch\n    at syncReviews (campus.js:812:19)\n    at flushQueue (campus.js:790:11)', context: { queued: 14, online: false }, user_agent: ua, app_version: '0.4.1', user_name: learners[2].display_name },
        { id: 57, created_at: new Date(now - 2 * 3600000).toISOString(), level: 'error', source: 'sync', page: '/site/apollo/01-orbital-mechanics.html', message: 'סנכרון נכשל: Failed to fetch', stack: 'TypeError: Failed to fetch\n    at syncReviews (campus.js:812:19)', context: { queued: 3, online: true }, user_agent: ua, app_version: '0.4.1', user_name: learners[7].display_name },
        { id: 56, created_at: new Date(now - 5 * 3600000).toISOString(), level: 'error', source: 'page', page: '/site/apollo/02-orbital-elements.html', message: "TypeError: Cannot read properties of undefined (reading 'atoms')", stack: "TypeError: Cannot read properties of undefined (reading 'atoms')\n    at buildSession (campus.js:455:31)\n    at startReview (campus.js:431:5)\n    at HTMLButtonElement.<anonymous> (campus.js:120:9)", context: { topic: 'apollo-02-t3' }, user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/142.0 Safari/537.36', app_version: '0.4.1', user_name: learners[4].display_name },
        { id: 55, created_at: new Date(now - 30 * 3600000).toISOString(), level: 'warn', source: 'auth', page: '/site/index.html', message: 'ההתחברות עם Google בוטלה על ידי המשתמש', stack: null, context: null, user_agent: ua, app_version: '0.4.1', user_name: null }
      ]
    },
    checks: { users_without_profile: 0, reviews_in_future: 0, passed_without_date: 2, active_without_reviews_14d: 3, late_sync_7d: Math.round(rev7 * 0.04), reviews_7d: rev7 }
  };

  return { dashboard: dashboard, health: health, ping: { rpc_ms: 142, auth_ms: 96, auth_ok: true } };
};
