// לוח הבקרה למפתחים של מערכת קורס אפולו.
// ארבעה מסכים קצרים: סקירה, קורס, לומדים (עם עמוד לכל חניך), תקינות.
// הנתונים מגיעים משלוש פונקציות בבאקאנד שעונות רק למנהל פעיל:
//   campus.admin_dashboard, campus.admin_user, campus.admin_health.
// מבנה הקורס (חלקים, פרקים, שמות) נקרא מקובצי הקורס שבריפו: courses/courses.json ו-courses/<id>/course.json.
// כל טקסט שמגיע מהנתונים נכנס לדף כטקסט בלבד (textContent), אף פעם לא כ-HTML.
(function () {
  'use strict';

  var CFG = window.CAMPUS_BACKEND || {};
  var DEMO = new URLSearchParams(location.search).has('demo') || !CFG.url || !CFG.key;
  var TZ = 'Asia/Jerusalem';
  var DB_LIMIT = 500 * 1048576;          // מגבלת הנפח בתוכנית החינמית של Supabase
  var REFRESH_MS = 5 * 60 * 1000;
  var PASS = 0.7;                        // ציון המעבר במבחנים, כמו במנוע הפרקים
  var C = { s1: 'var(--s1)', s2: 'var(--s2)', s3: 'var(--s3)', s4: 'var(--s4)', err: 'var(--err)' };   // CSS variables, so charts follow light / dark mode
  var TITLES = { overview: 'סקירה', course: 'קורס', learners: 'לומדים', health: 'תקינות' };

  var state = {
    tab: 'overview', userId: null, data: null, structure: undefined, demo: null, loading: false,
    courseId: null, filter: 'all', query: '', sort: { key: 'last_active', dir: -1 },
    openErr: null, moreInsights: false, me: null, users: {}
  };
  var sb = null;
  var $ = function (id) { return document.getElementById(id); };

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
  function dDate(iso) {
    if (!iso) return '–';
    var o = parts(iso, { day: 'numeric', month: 'numeric', year: 'numeric' });
    return ltr(o.day + '/' + o.month + '/' + o.year);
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
    return 'לפני ' + Math.round(m / 1440) + ' ימים';
  }
  function daysSince(iso) { return iso ? (Date.now() - new Date(iso).getTime()) / 86400000 : Infinity; }
  function plural(count, one, many) { return count === 1 ? one : n(count) + ' ' + many; }
  var DOW = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  var ROLE = { student: 'חניך', instructor: 'מדריך', admin: 'מנהל' };
  var AUDIT = { signup_pending: 'נרשם וממתין לאישור', invite_created: 'נוספה הזמנה', invite_deleted: 'נמחקה הזמנה', invite_accepted: 'מוזמן נכנס למערכת', profile_access_changed: 'שונתה הרשאה' };
  var ICON = { ok: '✓', good: '✓', warn: '!', bad: '✕', info: 'i', na: '–' };

  // ---------------------------------------------------------------- חלון מידע צף
  var tip = $('tip');
  document.addEventListener('pointermove', function (e) {
    var t = e.target.closest ? e.target.closest('[data-tip]') : null;
    if (!t) { tip.hidden = true; return; }
    tip.textContent = t.getAttribute('data-tip');
    tip.hidden = false;
    var w = tip.offsetWidth, hh = tip.offsetHeight;
    var x = Math.min(window.innerWidth - w - 8, Math.max(8, e.clientX + 14));
    var y = e.clientY + 18 + hh > window.innerHeight ? e.clientY - hh - 12 : e.clientY + 18;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  });
  document.addEventListener('pointerleave', function () { tip.hidden = true; });
  window.addEventListener('scroll', function () { tip.hidden = true; }, true);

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
      foot || note(' '));
  }
  function delta(cur, prev, points) {
    if (prev === null || prev === undefined || cur === null || cur === undefined || (!prev && !cur)) return note('אין עדיין השוואה');
    var diff = points ? (cur - prev) * 100 : prev ? (cur - prev) / prev * 100 : 100;
    var up = diff > 0.5, down = diff < -0.5;
    var txt = (up ? '▲ ' : '▼ ') + Math.abs(diff).toFixed(0) + (points ? ' נק׳' : '%');
    return h('span', { class: 'delta' + (up ? ' up' : down ? ' down' : '') }, h('b', null, up || down ? txt : 'ללא שינוי'), ' מול השבוע הקודם');
  }
  function miniBar(share, color) { return h('span', { class: 'mini-bar' }, h('i', { style: 'width:' + Math.max(0, Math.min(100, share * 100)) + '%' + (color ? ';background:' + color : '') })); }
  function insightRow(i) {
    return h('div', { class: 'ins ' + i.tone }, h('span', { class: 'ic', 'aria-hidden': 'true' }, ICON[i.tone]), h('div', null, h('b', null, i.title), h('span', null, i.text)));
  }
  function table(head, rows) { return h('div', { class: 'tbl-wrap' }, h('table', null, head ? h('thead', null, h('tr', null, head)) : null, h('tbody', null, rows))); }
  function num(text, tipText) { return h('td', { class: 'num', 'data-tip': tipText || null }, text); }
  function thNum(text) { return h('th', { class: 'num' }, text); }
  function go(hash) { location.hash = hash; }
  function clickable(fn) {
    return { class: 'clickable', tabindex: '0', on: { click: fn, keydown: function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fn(); } } } };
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
            chapters: (p.chapters || []).map(function (slug) { var ch = bySlug[slug]; return ch ? { id: ch.id, n: ch.n, title: ch.title } : null; }).filter(Boolean)
          };
        })
      };
    }).filter(Boolean);
  }
  function fetchStructure() {
    var base = CFG.coursesPath || '../courses/';
    function get(path) { return fetch(base + path, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
    return get('courses.json').then(function (j) {
      var list = j.courses || [];
      return Promise.all(list.map(function (c) { return get(c.id + '/course.json').catch(function () { return null; }); })).then(function (defs) {
        var byId = {};
        list.forEach(function (c, i) { if (defs[i]) byId[c.id] = defs[i]; });
        return { list: list, byId: byId };
      });
    }).catch(function () { return null; });
  }
  function resultMap(rows) { var m = {}; (rows || []).forEach(function (r) { m[r.exam_id] = r; }); return m; }
  // הציון של משתמש אחד בחלק אחד. אם לחלק יש מבחן מסכם משלו, זה הציון בו.
  // אם עוד אין, זה ממוצע מבחני הפרקים של החלק שהמשתמש כבר עשה.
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
  function buildModel(data) {
    var d = data.dashboard, courses = normCourses(data.structure);
    var students = d.learners.filter(function (l) { return l.role === 'student' && l.status === 'active'; });
    var isStudent = {}, byUser = {}, byExam = {}, seen = {};
    students.forEach(function (l) { isStudent[l.id] = 1; });
    (d.exam_results || []).forEach(function (r) {
      seen[r.exam_id] = 1;
      (byUser[r.user_id] || (byUser[r.user_id] = {}))[r.exam_id] = r;
      if (isStudent[r.user_id]) (byExam[r.exam_id] || (byExam[r.exam_id] = [])).push(r);
    });
    // חלק שעוד לא הצהיר על מבחן בקובץ הקורס, אבל כבר יש תוצאות במזהה המוסכם (apollo-p1): משתמשים בהן
    courses.forEach(function (c) { c.parts.forEach(function (p) { if (!p.examId && seen[p.guessId]) p.examId = p.guessId; }); });
    var started = {};
    (d.chapters || []).forEach(function (c) { started[c.chapter_id] = c.started; });
    var allParts = [];
    courses.forEach(function (c) { allParts = allParts.concat(c.parts); });
    function userAvg(res) {
      var sc = allParts.length
        ? allParts.map(function (p) { return partScore(res, p); }).filter(Boolean).map(function (x) { return x.score; })
        : Object.keys(res).map(function (k) { return res[k].best; });
      return mean(sc);
    }
    var examAvg = {};
    d.learners.forEach(function (l) { examAvg[l.id] = userAvg(byUser[l.id] || {}); });
    var studentAvgs = students.map(function (l) { return examAvg[l.id]; }).filter(function (v) { return v !== null; });
    return {
      courses: courses,
      course: courses.filter(function (c) { return c.id === state.courseId; })[0] || courses[0] || null,
      students: students, byUser: byUser, byExam: byExam, examAvg: examAvg,
      overall: { avg: mean(studentAvgs), count: studentAvgs.length },
      partStats: function (part) {
        var sc = students.map(function (l) { return partScore(byUser[l.id] || {}, part); }).filter(Boolean);
        return { takers: sc.length, avg: mean(sc.map(function (x) { return x.score; })), passed: sc.filter(function (x) { return x.passed; }).length };
      },
      chapterStats: function (ch) {
        var rows = byExam[ch.id] || [];
        return { started: started[ch.id] || 0, takers: rows.length, avg: mean(rows.map(function (r) { return r.best; })), passed: rows.filter(function (r) { return r.passed; }).length };
      }
    };
  }

  // ---------------------------------------------------------------- ניתוח: בריאות ותובנות
  function dormantOf(d) {
    return d.learners.filter(function (l) { return l.role === 'student' && l.status === 'active' && daysSince(l.last_active) > 7 && daysSince(l.joined_at) > 7; });
  }
  function consistencyIssues(c) {
    var out = [];
    if (c.users_without_profile > 0) out.push(['bad', 'משתמשים בלי פרופיל', plural(c.users_without_profile, 'משתמש אחד נרשם', 'משתמשים נרשמו') + ' בלי שנוצר להם פרופיל. הם לא יוכלו ללמוד.']);
    if (c.reviews_in_future > 0) out.push(['warn', 'תשובות עם תאריך עתידי', n(c.reviews_in_future) + ' שורות ביומן התרגול. כנראה שעון שגוי במכשיר או באג.']);
    if (c.passed_without_date > 0) out.push(['warn', 'נושאים שעברו בוחן בלי תאריך', n(c.passed_without_date) + ' שורות. בלי תאריך, שעון החזרות של הנושא לא מתחיל.']);
    if (c.reviews_7d > 20 && c.late_sync_7d / c.reviews_7d > 0.2) out.push(['warn', 'הרבה תשובות מסתנכרנות באיחור', pct(c.late_sync_7d / c.reviews_7d) + ' מהתשובות השבוע הגיעו לשרת יותר משעה אחרי שנענו.']);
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
    return { level: issues.some(function (i) { return i.tone === 'bad'; }) ? 'bad' : issues.length ? 'warn' : 'ok', issues: issues };
  }
  function buildInsights(data, health, M) {
    var d = data.dashboard, t = d.totals, out = [];
    function push(tone, title, text) { out.push({ tone: tone, title: title, text: text }); }
    health.issues.forEach(function (i) { out.push(i); });
    if (t.pending) push('warn', plural(t.pending, 'משתמש אחד ממתין', 'משתמשים ממתינים') + ' לאישור', 'הם התחברו עם Google אבל המייל שלהם לא ברשימת המוזמנים.');
    if (!t.reviews_total) {
      push('info', 'עדיין אין פעילות למידה', 'ברגע שלומדים יתחילו לענות על שאלות, יופיעו כאן מגמות ותובנות.');
      return out;
    }
    if (t.active_prev_7d >= 3) {
      var ch = (t.active_7d - t.active_prev_7d) / t.active_prev_7d;
      if (ch <= -0.2) push('warn', 'פחות לומדים פעילים השבוע', n(t.active_7d) + ' לומדים פעילים, לעומת ' + n(t.active_prev_7d) + ' בשבוע הקודם.');
      else if (ch >= 0.2) push('good', 'יותר לומדים פעילים השבוע', n(t.active_7d) + ' לומדים פעילים, לעומת ' + n(t.active_prev_7d) + ' בשבוע הקודם.');
    }
    var dorm = dormantOf(d);
    if (dorm.length) push(dorm.length >= M.students.length * 0.25 ? 'warn' : 'info', plural(dorm.length, 'חניך אחד לא למד', 'חניכים לא למדו') + ' יותר משבוע',
      dorm.slice(0, 3).map(function (l) { return l.display_name; }).join(', ') + (dorm.length > 3 ? ' ועוד ' + (dorm.length - 3) : '') + '. הרשימה המלאה במסך "לומדים".');
    if (M.course) {
      var weak = M.course.parts.map(function (p) { return { p: p, st: M.partStats(p) }; }).filter(function (x) { return x.st.takers >= 3; }).sort(function (a, b) { return a.st.avg - b.st.avg; })[0];
      if (weak && weak.st.avg < PASS + 0.05) push('warn', 'הציונים ב' + weak.p.label + ' נמוכים', 'ציון ממוצע ' + grade(weak.st.avg) + ' אצל ' + n(weak.st.takers) + ' נבחנים. ציון המעבר הוא ' + grade(PASS) + '.');
    }
    var hard = d.hard_items.filter(function (i) { return i.accuracy < 0.5 && i.attempts >= 8; });
    if (hard.length) push('warn', plural(hard.length, 'שאלה אחת', 'שאלות') + ' שרוב הלומדים טועים בהן', 'הקשה ביותר: ' + ltr(hard[0].item_id) + ', עם ' + pct(hard[0].accuracy) + ' הצלחה. כדאי לבדוק את הניסוח. הרשימה במסך "קורס".');
    if (t.active_prev_7d >= 3) {
      var ret = t.retained_7d / t.active_prev_7d;
      push(ret >= 0.8 ? 'good' : ret < 0.6 ? 'warn' : 'info', pct(ret) + ' מהלומדים של השבוע שעבר חזרו גם השבוע', n(t.retained_7d) + ' מתוך ' + n(t.active_prev_7d) + '. ' + (ret < 0.6 ? 'שווה לבדוק מה עצר את האחרים.' : 'זה המדד הכי חשוב להרגל למידה.'));
    }
    if (t.accuracy_7d !== null && t.reviews_7d >= 30) {
      if (t.accuracy_7d > 0.92) push('info', 'התרגול אולי קל מדי', 'הדיוק השבוע הוא ' + pct(t.accuracy_7d) + '. למידה יעילה נמצאת בדרך כלל סביב 80 עד 90 אחוז.');
      else if (t.accuracy_7d < 0.65) push('warn', 'הדיוק בתרגול נמוך השבוע', 'רק ' + pct(t.accuracy_7d) + ' מהתשובות נכונות. ייתכן שהחומר קשה מדי או שהשאלות לא ברורות.');
    }
    var risk = d.learners.filter(function (l) { return l.streak_days >= 3 && !l.today_done; });
    if (risk.length) push('info', plural(risk.length, 'רצף אחד', 'רצפים') + ' בסיכון היום', 'לומדים עם רצף של 3 ימים ומעלה שעוד לא תרגלו היום.');
    if (d.hours && d.hours.length) {
      var byHour = {}, tot = 0, best = 0, bestH = 0;
      d.hours.forEach(function (x) { byHour[x.hour] = (byHour[x.hour] || 0) + x.reviews; tot += x.reviews; });
      for (var hr = 0; hr < 22; hr++) { var sum = (byHour[hr] || 0) + (byHour[hr + 1] || 0) + (byHour[hr + 2] || 0); if (sum > best) { best = sum; bestH = hr; } }
      if (tot >= 30) push('info', 'שעת השיא: ' + bestH + ':00 עד ' + (bestH + 3) + ':00', pct(best / tot) + ' מהלמידה קורית בחלון הזה. זה הזמן לתזכורות, ולא הזמן לעדכוני מערכת.');
    }
    var order = { bad: 0, warn: 1, good: 2, info: 3 };
    return out.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return order[a.x.tone] - order[b.x.tone] || a.i - b.i; }).map(function (o) { return o.x; });
  }

  // ---------------------------------------------------------------- מסך: סקירה
  function statusBar(health) {
    var bad = health.issues.filter(function (i) { return i.tone === 'bad'; });
    var txt = {
      ok: ['הכול תקין', 'הבאקאנד עונה, אין תקלות חריגות והנתונים עקביים.'],
      warn: ['דורש תשומת לב', health.issues.map(function (i) { return i.title; }).join(' · ')],
      bad: ['יש תקלה', bad.map(function (i) { return i.title; }).join(' · ')]
    }[health.level];
    return h('div', { class: 'status ' + health.level }, h('span', { class: 'dot', 'aria-hidden': 'true' }, ICON[health.level]),
      h('div', null, h('b', null, 'מצב המערכת: ' + txt[0]), h('span', null, txt[1])),
      state.tab !== 'health' ? h('a', { class: 'btn ghost sm', href: '#health' }, 'לפרטים') : null);
  }
  function renderOverview(data, health, M) {
    var d = data.dashboard, t = d.totals;
    var ins = buildInsights(data, health, M).filter(function (i) { return health.issues.indexOf(i) < 0; });   // בעיות התקינות כבר בשורת המצב
    var shown = state.moreInsights ? ins : ins.slice(0, 3);
    return [
      statusBar(health),
      h('div', { class: 'grid g-kpi' },
        kpi('פעילים היום', n(t.active_today), 'מתוך ' + n(M.students.length) + ' חניכים', null, true),
        kpi('פעילים השבוע', n(t.active_7d), null, delta(t.active_7d, t.active_prev_7d)),
        kpi('דיוק בתרגול השבוע', pct(t.accuracy_7d), null, delta(t.accuracy_7d, t.accuracy_prev_7d, true)),
        kpi('ציון ממוצע במבחנים', grade(M.overall.avg), null, note(M.overall.count ? plural(M.overall.count, 'חניך אחד נבחן', 'חניכים נבחנו') : 'עוד לא נבחנו'))),
      h('div', { class: 'grid g-2' },
        card('לומדים פעילים בכל יום', '30 הימים האחרונים. פעיל הוא מי שענה על שאלה אחת לפחות באותו יום.',
          t.reviews_total ? barChart(d.daily.map(function (r) { return { date: r.date, v: r.active_users, tip: n(r.active_users) + ' לומדים פעילים\n' + dShort(r.date) + ' · ' + n(r.reviews) + ' תשובות' }; }), { color: C.s1, label: 'לומדים פעילים בכל יום', height: 300 }) : empty('עדיין אין פעילות להציג.')),
        card('תובנות', 'מה שבולט בנתונים כרגע.',
          h('div', { class: 'insights' }, shown.length ? shown.map(insightRow) : empty('אין כרגע שום דבר חריג.')),
          ins.length > 3 ? h('button', { class: 'more', type: 'button', on: { click: function () { state.moreInsights = !state.moreInsights; render(); } } }, state.moreInsights ? 'פחות' : 'עוד ' + (ins.length - 3) + ' תובנות') : null))
    ];
  }

  // ---------------------------------------------------------------- מסך: קורס
  // כרטיס ציון לחלק אחד. sc: {avg|score, foot}
  function partTile(part, value, foot, small) {
    return h('div', { class: 'card part' + (small ? ' small' : '') },
      h('span', { class: 'lbl' }, part.label), h('span', { class: 'pname' }, part.name || ' '),
      h('span', { class: 'val' }, grade(value)),
      h('div', { class: 'meter' + (value !== null && value < PASS ? ' warn' : '') }, h('i', { style: 'width:' + (value === null ? 0 : Math.round(value * 100)) + '%' })),
      note(foot));
  }
  function hardItemsCard(items, title, sub) {
    return card(title, sub, items.length ? table(
      [h('th', null, 'שאלה'), h('th', null, 'תשובות נכונות'), thNum('ניסיונות')],
      items.map(function (i) { return h('tr', null, h('td', null, h('code', null, i.item_id)), h('td', null, miniBar(i.accuracy, i.accuracy < 0.5 ? C.s2 : null), pct(i.accuracy)), num(n(i.attempts))); })) : empty('אין עדיין שאלות עם מספיק ניסיונות.'));
  }
  function renderCourse(data, health, M) {
    var d = data.dashboard, c = M.course;
    if (!c) {
      // מבנה הקורס לא נטען (הדף לא מוגש לצד תיקיית courses). מציגים את המבחנים לפי המזהה שלהם.
      var ids = Object.keys(M.byExam).sort();
      return [
        card('ציון ממוצע בכל מבחן', 'קובצי הקורס לא נטענו, לכן המבחנים מוצגים לפי המזהה שלהם ולא לפי חלקי הקורס.',
          ids.length ? table([h('th', null, 'מבחן'), thNum('נבחנו'), thNum('עברו'), thNum('ציון ממוצע')], ids.map(function (id) {
            var rows = M.byExam[id];
            return h('tr', null, h('td', null, h('code', null, id)), num(n(rows.length)), num(pct(rows.filter(function (r) { return r.passed; }).length / rows.length)), num(grade(mean(rows.map(function (r) { return r.best; })))));
          })) : empty('עוד אין תוצאות מבחנים.')),
        h('div', { class: 'grid', style: 'margin-top:16px' }, hardItemsCard(d.hard_items.slice(0, 5), 'שאלות שכדאי לבדוק', 'השאלות שהכי הרבה לומדים טועים בהן ב-30 הימים האחרונים.'))
      ];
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
          num(st.takers ? n(st.passed) : '–', st.takers ? n(st.passed) + ' עברו מתוך ' + n(st.takers) + ' שנבחנו' : 'עוד לא נבחנו'),
          num(grade(st.avg))));
      });
    });
    return [
      M.courses.length > 1 ? h('div', { class: 'seg', role: 'group', 'aria-label': 'קורס', style: 'width:max-content;margin-bottom:16px' }, M.courses.map(function (x) {
        return h('button', { type: 'button', 'aria-pressed': String(x.id === c.id), on: { click: function () { state.courseId = x.id; render(); } } }, x.name);
      })) : null,
      h('h2', { class: 'sec' }, c.parts.some(function (p) { return p.examId; }) ? 'ציון ממוצע במבחן המסכם של כל חלק' : 'ציון ממוצע בכל חלק של הקורס'),
      h('div', { class: 'grid g-parts' }, c.parts.map(function (p) {
        var st = M.partStats(p);
        var foot = !st.takers ? 'עוד לא נבחנו' : p.examId ? n(st.takers) + ' נבחנו · ' + pct(st.passed / st.takers) + ' עברו' : plural(st.takers, 'חניך אחד', 'חניכים') + ' · לפי מבחני הפרקים';
        return partTile(p, st.avg, foot);
      })),
      h('p', { class: 'foot-note' }, 'הציונים בין 0 ל-100, וציון המעבר הוא ' + grade(PASS) + '. לכל חניך נספר הציון הטוב ביותר שלו.' +
        (derived ? ' לחלק שעוד אין לו מבחן מסכם משלו מוצג ממוצע מבחני הפרקים שלו.' : '')),
      h('div', { class: 'grid' }, card('התקדמות לפי פרק', 'כמה חניכים התחילו כל פרק, כמה עברו את מבחן הפרק, ומה הציון הממוצע בו.',
        table([h('th', null, 'פרק'), thNum('התחילו'), thNum('עברו את המבחן'), thNum('ציון ממוצע')], rows))),
      h('div', { class: 'grid' }, hardItemsCard(d.hard_items.slice(0, 5), 'שאלות שכדאי לבדוק', 'השאלות שהכי הרבה לומדים טועים בהן ב-30 הימים האחרונים. דיוק נמוך מאוד מעיד לרוב על ניסוח לא ברור, לא על חומר קשה.'))
    ];
  }

  // ---------------------------------------------------------------- מסך: לומדים
  function statusChip(l, dormant) {
    if (l.status === 'pending') return h('span', { class: 'chip warn' }, '! ממתין לאישור');
    if (l.status === 'blocked') return h('span', { class: 'chip bad' }, '✕ חסום');
    if (l.role !== 'student') return h('span', { class: 'chip' }, ROLE[l.role] || l.role);
    if (dormant) return h('span', { class: 'chip warn' }, '! לא למד שבוע');
    return h('span', { class: 'chip ok' }, '✓ פעיל');
  }
  function renderLearners(data, health, M) {
    var d = data.dashboard, t = d.totals;
    var dormIds = {};
    dormantOf(d).forEach(function (l) { dormIds[l.id] = 1; });
    var filters = [['all', 'כולם', d.learners.length], ['dormant', 'לא למדו שבוע ומעלה', Object.keys(dormIds).length], ['pending', 'ממתינים לאישור', t.pending], ['staff', 'צוות', t.instructors + t.admins]];
    var q = state.query.trim().toLowerCase();
    var list = d.learners.filter(function (l) {
      if (state.filter === 'dormant' && !dormIds[l.id]) return false;
      if (state.filter === 'pending' && l.status !== 'pending') return false;
      if (state.filter === 'staff' && l.role === 'student') return false;
      return !q || (l.display_name || '').toLowerCase().indexOf(q) >= 0 || (l.email || '').toLowerCase().indexOf(q) >= 0;
    });
    var k = state.sort.key, dir = state.sort.dir;
    function val(l) { return k === 'exam_avg' ? M.examAvg[l.id] : l[k]; }
    list.sort(function (a, b) {
      var x = val(a), y = val(b);
      if (x === null || x === undefined) return 1;
      if (y === null || y === undefined) return -1;
      return (x < y ? -1 : x > y ? 1 : 0) * dir;
    });
    function th(label, key, isNum) {
      return h('th', { class: isNum ? 'num' : null }, h('button', { type: 'button', 'aria-sort': k === key ? (dir > 0 ? 'ascending' : 'descending') : null, on: { click: function () { state.sort = { key: key, dir: k === key ? -dir : (isNum || key === 'last_active' ? -1 : 1) }; render(); } } }, label + (k === key ? (dir > 0 ? ' ▲' : ' ▼') : '')));
    }
    var search = h('input', { type: 'search', placeholder: 'חיפוש לפי שם או מייל', value: state.query, 'aria-label': 'חיפוש לומד', on: { input: function (ev) {
      state.query = ev.target.value;
      var pos = ev.target.selectionStart;
      render();
      var el = document.querySelector('.toolbar input');
      el.focus(); el.setSelectionRange(pos, pos);
    } } });
    return [
      card(null, 'לחיצה על שורה פותחת את כל הפרטים על המשתמש.',
        h('div', { class: 'toolbar' },
          h('div', { class: 'seg', role: 'group', 'aria-label': 'סינון' }, filters.map(function (f) { return h('button', { type: 'button', 'aria-pressed': String(state.filter === f[0]), on: { click: function () { state.filter = f[0]; render(); } } }, f[1] + ' (' + n(f[2]) + ')'); })),
          search),
        list.length ? table(
          [th('שם', 'display_name'), h('th', null, 'מצב'), th('פעילות אחרונה', 'last_active'), th('נושאים שעברו', 'topics_passed', true), th('ציון מבחנים', 'exam_avg', true), th('רצף', 'streak_days', true)],
          list.map(function (l) {
            return h('tr', clickable(function () { go('learners/' + l.id); }),
              h('td', null, h('b', { class: 'name' }, l.display_name || '(בלי שם)'), l.cohort ? h('div', { class: 'sm' }, l.cohort) : null),
              h('td', null, statusChip(l, dormIds[l.id])),
              h('td', { 'data-tip': l.last_active ? dTime(l.last_active) : 'עוד אין תשובות' }, ago(l.last_active)),
              num(n(l.topics_passed)), num(grade(M.examAvg[l.id])),
              num(n(l.streak_days), 'רצף נוכחי: ' + n(l.streak_days) + ' ימים\nהשיא: ' + n(l.longest_streak) + ' ימים'));
          })) : empty('אין משתמשים שמתאימים לסינון.'))
    ];
  }

  // ---------------------------------------------------------------- עמוד משתמש
  function loadUser(id) {
    state.users[id] = { loading: true };
    var p = DEMO ? Promise.resolve().then(function () { return state.demo.user(id); })
      : sb.rpc('admin_user', { p_user: id }).then(function (r) { if (r.error) throw r.error; return r.data; });
    p.then(function (u) { state.users[id] = u ? { data: u } : { error: 'המשתמש לא נמצא.' }; })
      .catch(function (e) { state.users[id] = { error: /not found/i.test(e.message || '') ? 'המשתמש לא נמצא.' : 'טעינת הפרטים נכשלה: ' + (e.message || e) }; })
      .then(render);
  }
  function renderUser(data, health, M) {
    var back = h('a', { class: 'back', href: '#learners' }, '→ כל הלומדים');
    var entry = state.users[state.userId];
    if (!entry || entry.loading) return [back, empty('טוען את פרטי המשתמש…')];
    if (entry.error) return [back, empty(entry.error)];
    var u = entry.data, p = u.profile, t = u.totals || {}, st = u.streak || {};
    var res = resultMap(u.exams);
    var chById = {};
    (u.chapters || []).forEach(function (c) { chById[c.chapter_id] = c; });
    var dormant = p.role === 'student' && p.status === 'active' && daysSince(t.last_active) > 7 && daysSince(p.joined_at) > 7;
    var meta = [
      p.email ? h('span', { class: 'mono' }, p.email) : null,
      p.cohort ? p.cohort : null,
      'הצטרפות: ' + dDate(p.joined_at),
      'כניסה אחרונה: ' + ago(p.last_sign_in),
      u.pause ? 'הרצף בהשהיה עד ' + dShort(u.pause.until_date) : null
    ].filter(Boolean);
    var out = [
      back,
      h('div', { class: 'card who-card' },
        h('span', { class: 'avatar', 'aria-hidden': 'true' }, (p.display_name || '?').trim().charAt(0)),
        h('div', { class: 'who-main' },
          h('h1', null, p.display_name || '(בלי שם)'),
          h('div', { class: 'meta' }, statusChip(p, dormant), p.role === 'student' ? h('span', { class: 'chip' }, ROLE.student) : null, meta.map(function (m) { return h('span', null, m); })))),
      h('div', { class: 'grid g-kpi' },
        kpi('רצף נוכחי', n(st.current || 0), 'ימים', note('השיא: ' + n(st.best || 0) + ' ימים' + (st.today_done ? ' · כולל היום' : '')), true),
        kpi('ימי למידה', n(t.active_days_30d || 0), 'מתוך 30', note('פעילות אחרונה: ' + ago(t.last_active))),
        kpi('דיוק בתרגול', pct(t.accuracy_30d), null, note(n(t.reviews_30d || 0) + ' תשובות ב-30 יום')),
        kpi('ציון ממוצע במבחנים', grade(M.examAvg[p.id]), null, note(plural((u.exams || []).length, 'מבחן אחד', 'מבחנים') + ' עד עכשיו')))
    ];
    // משתמש בלי שום נתוני למידה (ממתין לאישור, צוות, או חניך שעוד לא התחיל): שורה אחת במקום כרטיסים ריקים
    if (!t.reviews_total && !(u.exams || []).length && !(u.chapters || []).length) {
      out.pop();
      out.push(empty(p.status === 'pending' ? 'המשתמש ממתין לאישור. אחרי שהמייל שלו יתווסף לרשימת המוזמנים יופיעו כאן נתוני הלמידה.' : 'עוד אין נתוני למידה למשתמש הזה.'));
      return out;
    }
    if (!M.courses.length && (u.exams || []).length) {
      out.push(h('div', { class: 'grid' }, card('ציוני מבחנים', null, table([h('th', null, 'מבחן'), thNum('ציון'), h('th', null, 'תוצאה')], u.exams.map(function (r) {
        return h('tr', null, h('td', null, h('code', null, r.exam_id)), num(grade(r.best)), h('td', null, r.passed ? h('span', { class: 'chip ok' }, '✓ עבר') : h('span', { class: 'chip warn' }, '! לא עבר')));
      })))));
    }
    M.courses.forEach(function (c) {
      var touched = c.parts.some(function (part) { return partScore(res, part) || part.chapters.some(function (ch) { return chById[ch.id]; }); });
      if (!touched && c !== M.course) return;
      out.push(h('h2', { class: 'sec' }, 'ציונים במבחנים המסכמים' + (M.courses.length > 1 ? ' · ' + c.name : '')));
      out.push(h('div', { class: 'grid g-parts' }, c.parts.map(function (part) {
        var ps = partScore(res, part);
        var foot = !ps ? 'אין ציון עדיין' : part.examId ? (ps.passed ? '✓ עבר' : '! מתחת לציון המעבר') : ps.taken + ' מתוך ' + ps.of + ' מבחני פרק';
        return partTile(part, ps ? ps.score : null, foot, true);
      })));
      var rows = [];
      c.parts.forEach(function (part) {
        part.chapters.forEach(function (ch) {
          var cp = chById[ch.id], ex = res[ch.id];
          if (!cp && !ex) return;
          rows.push(h('tr', null,
            h('td', { class: 'ch-title' }, h('span', { class: 'ch-n' }, ch.n), ch.title),
            num(cp ? n(cp.topics_passed) : '–', cp ? n(cp.topics_passed) + ' נושאים עם בוחן עובר, מתוך ' + n(cp.topics_started) + ' שנפתחו' : null),
            num(ex ? grade(ex.best) : '–'),
            h('td', null, !ex ? h('span', { class: 'sm-note' }, 'אין ציון עדיין') : ex.passed ? h('span', { class: 'chip ok' }, '✓ עבר') : h('span', { class: 'chip warn' }, '! לא עבר'))));
        });
      });
      out.push(h('div', { class: 'grid' }, card('התקדמות לפי פרק', 'מוצגים רק פרקים שכבר התחילו.',
        rows.length ? table([h('th', null, 'פרק'), thNum('נושאים שעברו'), thNum('ציון במבחן הפרק'), h('th', null, 'תוצאה')], rows) : empty('עוד אין התקדמות בקורס.'))));
    });
    var hasActivity = (u.daily || []).some(function (r) { return r.reviews; });
    out.push(h('div', { class: 'grid g-2' },
      card('פעילות ב-30 הימים האחרונים', 'מספר התשובות בכל יום.',
        hasActivity ? barChart(u.daily.map(function (r) { return { date: r.date, v: r.reviews, tip: n(r.reviews) + ' תשובות\n' + dShort(r.date) + (r.reviews ? ' · ' + pct(r.correct / r.reviews) + ' נכונות' : '') }; }), { color: C.s3, label: 'תשובות בכל יום', height: 170 }) : empty('אין פעילות ב-30 הימים האחרונים.')),
      hardItemsCard(u.weak_items || [], 'שאלות שחוזרות עם טעויות', 'שאלות שנענו 3 פעמים לפחות, ופחות מ-70% מהן נכון.')));
    if ((u.errors || []).length) {
      out.push(h('div', { class: 'grid' }, card('תקלות שהמשתמש נתקל בהן', 'חמש האחרונות, מתוך יומן התקלות של האתר.', table(null, u.errors.map(function (e) {
        return h('tr', null, h('td', { style: 'white-space:nowrap' }, dTime(e.created_at)), h('td', null, h('span', { dir: 'auto' }, e.message), e.page ? h('div', { class: 'sm' }, h('span', { class: 'mono' }, e.page)) : null));
      })))));
    }
    return out;
  }

  // ---------------------------------------------------------------- מסך: תקינות
  function check(level, title, text, value) {
    return h('div', { class: 'chk ' + level }, h('span', { class: 'ic', 'aria-hidden': 'true' }, ICON[level]), h('div', null, h('b', null, title), text ? h('span', null, text) : null), h('span', { class: 'cv' }, value === undefined ? '' : value));
  }
  function renderHealth(data, health) {
    var H = data.health, P = data.ping || {};
    if (!H) return [statusBar(health)];
    var e = H.errors, db = H.database, conn = H.connections, ref = CFG.ref;
    var cons = consistencyIssues(H.checks || {});
    var share = db ? db.size_bytes / DB_LIMIT : 0;
    var checks = [
      check(P.rpc_ms === undefined ? 'na' : P.rpc_ms > 3000 ? 'warn' : 'ok', 'בסיס הנתונים עונה', 'זמן התשובה לבקשה של הלוח הזה', P.rpc_ms === undefined ? '–' : ltr(n(P.rpc_ms) + ' ms')),
      check(P.auth_ok === undefined ? 'na' : P.auth_ok ? 'ok' : 'bad', 'שירות ההתחברות', P.auth_ok === false ? 'לא עונה. לומדים לא יוכלו להיכנס.' : H.auth ? n(H.auth.signed_in_24h) + ' כניסות ביממה האחרונה · אחרונה ' + ago(H.auth.last_sign_in) : 'עונה', P.auth_ms === undefined ? '' : ltr(n(P.auth_ms) + ' ms')),
      check(e.last_1h >= 10 ? 'bad' : e.last_24h >= 5 && e.last_24h >= 2 * (e.prev_24h || 0) ? 'warn' : 'ok', 'תקלות ביממה האחרונה', 'ביממה שלפניה: ' + n(e.prev_24h) + ' · נפגעו ' + plural(e.users_affected_24h || 0, 'משתמש אחד', 'משתמשים'), n(e.last_24h)),
      check(cons.some(function (i) { return i[0] === 'bad'; }) ? 'bad' : cons.length ? 'warn' : 'ok', 'הנתונים עקביים', cons.length ? cons.map(function (i) { return i[1]; }).join(' · ') : 'לכל משתמש יש פרופיל, ואין תאריכים חסרים או שגויים', cons.length ? n(cons.length) : ''),
      check(!db ? 'na' : share > 0.85 ? 'bad' : share > 0.7 ? 'warn' : 'ok', 'מקום בבסיס הנתונים', db ? bytes(db.size_bytes) + ' מתוך ' + ltr('500 MB') + ' בתוכנית החינמית' : 'לא זמין', db ? pct(share) : '–'),
      check(!conn ? 'na' : conn.total / conn.max > 0.8 || conn.waiting_on_lock > 0 ? 'warn' : 'ok', 'חיבורים לבסיס הנתונים', conn ? (conn.waiting_on_lock > 0 ? n(conn.waiting_on_lock) + ' ממתינים לנעילה' : 'אין שאילתות תקועות') : 'לא זמין', conn ? ltr(n(conn.total) + ' / ' + n(conn.max)) : '–')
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
      h('div', { class: 'grid' }, card('תקלות שהאתר דיווח עליהן', n(e.last_7d) + ' בשבוע האחרון. אותה תקלה מקובצת לשורה אחת, ולחיצה על שורה פותחת את הפרטים הטכניים.',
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
          card('שינויי הרשאות אחרונים', null,
            data.dashboard.audit.length ? table(null, data.dashboard.audit.slice(0, 8).map(function (a) {
              return h('tr', null, h('td', { style: 'white-space:nowrap' }, dTime(a.at)), h('td', null, AUDIT[a.action] || a.action, h('div', { class: 'sm' }, a.target_name || (a.details && a.details.email) || '')), h('td', null, a.actor_name || 'המערכת'));
            })) : empty('היומן ריק.'))),
        ref ? h('div', { class: 'links' }, link('יומן ה-API', '/logs/edge-logs'), link('יומן בסיס הנתונים', '/logs/postgres-logs'), link('יומן ההתחברות', '/logs/auth-logs'),
          h('a', { class: 'btn ghost sm', href: 'https://status.supabase.com', target: '_blank', rel: 'noopener' }, 'מצב השירות של Supabase ↗')) : null)
    ];
  }

  // ---------------------------------------------------------------- ציור וניווט
  function render() {
    var view = $('view');
    view.classList.toggle('loading', state.loading);
    if (!state.data) return;
    var data = state.data, health = evalHealth(data), M = buildModel(data);
    var badge = $('health-badge'), count = health.issues.length;
    badge.hidden = !count; badge.textContent = count; badge.className = 'tb-badge' + (health.level === 'warn' ? ' warn' : '');
    var onUser = state.tab === 'learners' && state.userId;
    if (onUser && !state.users[state.userId]) { loadUser(state.userId); }
    var body = onUser ? renderUser(data, health, M) : { overview: renderOverview, course: renderCourse, learners: renderLearners, health: renderHealth }[state.tab](data, health, M);
    var title = state.tab === 'course' && M.course ? M.course.name + (M.course.add ? ' · ' + M.course.add : '') : TITLES[state.tab];
    view.textContent = '';
    if (!onUser) add(view, h('h1', { class: 'page-title' }, title));
    add(view, body);
    $('updated').textContent = 'עודכן ב-' + hm(data.dashboard.generated_at);
  }
  function route() {
    var raw = location.hash.replace(/^#/, ''), bits;
    try { bits = decodeURIComponent(raw).split('/'); } catch (e) { bits = raw.split('/'); }
    var tab = TITLES[bits[0]] ? bits[0] : 'overview';
    var userId = tab === 'learners' && bits[1] ? bits[1] : null;
    var moved = tab !== state.tab || userId !== state.userId;
    state.tab = tab; state.userId = userId;
    Array.prototype.forEach.call(document.querySelectorAll('#tabs .tb-btn'), function (b) {
      if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    render();
    if (moved) window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------- טעינת נתונים
  function timed(promise) { var t0 = performance.now(); return promise.then(function (r) { r.ms = Math.round(performance.now() - t0); return r; }); }
  function fetchReal() {
    var auth = timed(fetch(CFG.url + '/auth/v1/health', { headers: { apikey: CFG.key } }).then(function (r) { return { ok: r.ok }; }).catch(function () { return { ok: false }; }));
    var structure = state.structure ? Promise.resolve(state.structure) : fetchStructure();
    return Promise.all([timed(sb.rpc('admin_dashboard', { p_days: 30 })), sb.rpc('admin_health'), auth, structure]).then(function (res) {
      if (res[0].error) throw res[0].error;
      state.structure = res[3];
      return { dashboard: res[0].data, health: res[1].error ? null : res[1].data, ping: { rpc_ms: res[0].ms, auth_ms: res[2].ms, auth_ok: res[2].ok }, structure: res[3] };
    });
  }
  function fetchDemo() {
    state.demo = window.CAMPUS_DEMO();
    return Promise.resolve({ dashboard: state.demo.dashboard, health: state.demo.health, ping: state.demo.ping, structure: state.demo.courses });
  }
  function load() {
    state.loading = true; render();
    return (DEMO ? fetchDemo() : fetchReal()).then(function (data) {
      state.data = data; state.loading = false; state.users = {};
      $('gate').hidden = true; $('app').hidden = false;
      render();
    }).catch(function (err) {
      state.loading = false;
      showError(err);
    });
  }
  function gate(title, text, actions, fine) {
    $('app').hidden = true; $('gate').hidden = false;
    $('gate-title').textContent = title; $('gate-text').textContent = text;
    var a = $('gate-actions'); a.textContent = ''; add(a, actions);
    $('gate-fine').textContent = fine || '';
  }
  function signOutBtn(label) { return h('button', { class: 'btn ghost', type: 'button', on: { click: function () { sb.auth.signOut().then(function () { location.reload(); }); } } }, label || 'יציאה'); }
  function retryBtn() { return h('button', { class: 'btn', type: 'button', on: { click: function () { location.reload(); } } }, 'ניסיון נוסף'); }
  function showError(err) {
    var code = err && err.code, msg = (err && err.message) || String(err);
    if (code === '42501' || /admin only|permission denied/i.test(msg))
      return gate('אין הרשאה', 'החשבון ' + ((state.me && state.me.email) || '') + ' אינו מנהל פעיל במערכת. לוח הבקרה פתוח למנהלים בלבד.', signOutBtn('יציאה והחלפת חשבון'));
    if (code === 'PGRST106' || /schema must be one of/i.test(msg))
      return gate('נדרשת הגדרה', 'הסכמה campus עוד לא נחשפה ל-API של Supabase. צריך להוסיף אותה תחת Project Settings ← Data API ← Exposed schemas.', retryBtn(), msg);
    if (code === 'PGRST202' || /could not find the function/i.test(msg))
      return gate('נדרש עדכון', 'הפונקציות של לוח הבקרה עוד לא הותקנו בבסיס הנתונים. הן מותקנות אוטומטית כשהשינוי ממוזג.', retryBtn(), msg);
    if (state.data) { render(); $('updated').textContent = 'הרענון נכשל · ' + msg; return; }
    gate('אין חיבור', 'לא הצלחנו לקבל נתונים מהבאקאנד. ייתכן שאין רשת, או שהפרויקט ב-Supabase מושהה.', retryBtn(), msg);
  }

  // ---------------------------------------------------------------- אתחול
  function start() {
    window.addEventListener('hashchange', route);
    $('refresh').addEventListener('click', load);
    setInterval(function () { if (!document.hidden && state.data) load(); }, REFRESH_MS);
    route();
    if (DEMO) {
      $('demo-banner').hidden = false;
      $('who').textContent = 'מצב הדגמה';
      $('app').hidden = false;
      return load();
    }
    sb = window.supabase.createClient(CFG.url, CFG.key, { db: { schema: 'campus' } });
    $('signout').hidden = false;
    $('signout').addEventListener('click', function () { sb.auth.signOut().then(function () { location.reload(); }); });
    sb.auth.getSession().then(function (res) {
      var session = res.data && res.data.session;
      if (!session) {
        var fine = location.protocol === 'file:' ? 'התחברות עם Google עובדת רק כשהדף מוגש מכתובת אינטרנט, לא מקובץ מקומי.' : 'ההרשאה נבדקת בשרת. מי שאינו מנהל לא מקבל שום נתון.';
        return gate('לוח בקרה', 'הכניסה למנהלי המערכת בלבד.', [
          h('button', { class: 'btn', type: 'button', on: { click: function () { sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }).then(function (r) { if (r.error) $('gate-fine').textContent = 'ההתחברות נכשלה: ' + r.error.message; }); } } }, 'התחברות עם Google'),
          h('a', { class: 'btn ghost', href: '?demo' }, 'הצגה עם נתוני הדגמה')], fine);
      }
      state.me = session.user;
      $('who').textContent = session.user.email || '';
      return load();
    }).catch(showError);
  }
  start();
})();
