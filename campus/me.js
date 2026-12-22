/* The personal area ("האזור האישי", until 2026-12-13 "ההתקדמות שלי"): who I am in the campus (my details, from the campus
   account, campus/auth.js) and everything I have done in the course, read from the keys the chapter engine,
   the exams and the daily review write in this browser (see "learner tracking" in engine/campus.js). Nothing here is written
   except the review engine's own sync, which opens the ideas of newly passed topics exactly as the course page does.
   The same keys go to the backend as they are once sync exists, so the commander dashboard can show the same picture.

   Understanding level of a topic (0..5), shown as one cell per topic:
     0 not started · 1 started (read something, answered a check or tried the quiz) · 2 read (80% of the sub-topics, or every check)
     3 passed the topic quiz · 4 every idea of the topic passed the day-7 review · 5 every idea passed the day-30 review
   Understanding score (0..100): weighted mean of first-try answers to the inline checks (x1), best topic quiz (x2)
   and the topic's share of the last chapter exam (x2), and teaching the topic to Riki (her AI-judged score x2, or the
   learner's own self-check x1 when there is no AI score), over whichever of them exist. */
(function () {
  'use strict';
  var M = window.ME, raw = Campus.raw, R = window.CampusReview || null;
  function el(t, a, k) { return Campus.el(t, a, k == null ? k : [].concat(k).filter(function (x) { return x != null && x !== false && x !== ''; })); }
  var VIEW = Campus.view;                                            /* a commander looking at a trainee's progress: read only */
  if (!VIEW && /[?&]view=1(&|$)/.test(location.search)) { location.replace('../../apollo-system/staff/index.html'); return; }
  Campus.boot({ meta: { id: 'me-' + M.id, course_id: M.id }, questions: {} });
  var root = document.getElementById('me'), tip = document.getElementById('tip'), T = Campus.today();
  var DAYS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'], DAYN = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  var HALF = [4, 8, 16, 32, 90, 200, 400];                          /* same memory model as recall() in campus/review.js */
  var LEVELS = [
    { t: 'עוד לא התחלתי', d: 'עוד לא נקרא ולא נענה כלום בנושא.' },
    { t: 'התחלתי', d: 'התחלת לקרוא, לענות על שאלות או לנסות את מבחן התרגול.' },
    { t: 'קראתי', d: 'קראת את רוב תתי-הנושאים, או ענית על כל השאלות בטקסט. מבחן התרגול עוד מחכה.' },
    { t: 'עברתי מבחן תרגול', d: 'עברת את מבחן התרגול של הנושא, והרעיונות שלו נכנסו לחזרות היומיות.' },
    { t: 'בזיכרון', d: 'כל הרעיונות של הנושא עברו את החזרה של יום 7.' },
    { t: 'שליטה', d: 'כל הרעיונות של הנושא עברו את החזרה של יום 30.' }
  ];
  var STATION = ['לפני החזרה הראשונה', 'עברו את יום 3', 'עברו את יום 7', 'עברו את יום 14', 'עברו את יום 30'];

  function recall(st) { return R && R.recall ? R.recall(st, T) : Math.pow(0.5, Math.max(0, T - st.last) / HALF[Math.min(st.lvl, 6)]); }
  function avg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function flat(a) { return [].concat.apply([], a); }
  function pct(x) { return Math.round((x || 0) * 100); }
  function wd(d) { return ((d + 4) % 7 + 7) % 7; }                  /* 0 = Sunday */
  function dur(sec) { var m = Math.round((sec || 0) / 60); return m < 60 ? m + ' דק׳' : Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2) + ' ש׳'; }
  function ch(id, k, d) { var v = raw.get('campus:' + id + ':' + k, null); return v == null ? d : v; }
  function href(c, anchor) { return '../' + c.slug + '/index.html' + (anchor ? '#' + anchor : ''); }
  function short(t) { return String(t || '').split(':')[0]; }
  var PRACTICE = '../practice/index.html';                          /* the daily review session lives on the practice page */
  function svg(path, cls) { return el('span', { class: 'ic' + (cls ? ' ' + cls : ''), 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"/></svg>' }); }
  var IC = {
    flame: 'M12 22c-4 0-7-3-7-7 0-4 3-6 4-10 2 2 3 4 3 6 1-1 2-2 2-4 3 2 5 5 5 8 0 4-3 7-7 7z',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 7v5l3 2',
    book: 'M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14',
    check: 'M4 12.5l5 5L20 6.5',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z',
    flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
    star: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.8l-5.3 2.6 1.2-6-4.5-4.1 6-.7z',
    trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6',
    cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    orbit: 'M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM3 12c0-2.8 4-5 9-5s9 2.2 9 5-4 5-9 5-9-2.2-9-5z',
    play: 'M8 5l11 7-11 7z',
    ask: 'M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 18h.01',
    target: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
    loop: 'M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M20 4v5h-5M4 20v-5h5',
    down: 'M6 9l6 6 6-6',
    file: 'M12 4v11M7 10l5 5 5-5M5 20h14',
    riki: 'M4 5h16v11H9l-5 4zM8 9.5h8M8 12.5h5',
    medal: 'M8 3h8l-2 6h-4zM18 15a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM12 12.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z'
  };

  /* ---------- tooltip (built from nodes, never from HTML strings) ---------- */
  function hideTip() { tip.style.display = 'none'; }
  function tipOn(node, build) {
    function show() {
      tip.innerHTML = ''; [].concat(build()).forEach(function (n) { if (n != null) tip.appendChild(typeof n === 'string' ? document.createTextNode(n) : n); });
      tip.style.display = 'block';
      var r = node.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
      var x = Math.max(8, Math.min(window.innerWidth - tw - 8, r.left + r.width / 2 - tw / 2)), y = r.top - th - 10;
      if (y < 64) y = r.bottom + 10;
      tip.style.left = (x + window.scrollX) + 'px'; tip.style.top = (y + window.scrollY) + 'px';
    }
    node.addEventListener('mouseenter', show); node.addEventListener('focus', show);
    node.addEventListener('mouseleave', hideTip); node.addEventListener('blur', hideTip);
  }
  window.addEventListener('scroll', hideTip, { passive: true });

  /* ---------- reading the learner's state ---------- */
  var SRS = { atoms: {}, days: {}, log: [] }, ST = { n: 0, best: 0, days: {}, t: T, today: false, freezes: 0 }, SESSION = null;
  if (R) { try { SRS = R.sync(R.load()); ST = R.streak(SRS); SESSION = R.build(SRS); } catch (e) { console.error('daily review state', e); } }
  var TIME = Campus.cstore.get('time', null) || {}; TIME.days = TIME.days || {}; TIME.by = TIME.by || {};
  /* Riki ("learning by teaching", campus/riki.js): {topics: {"<chapter>/<topic>": {best, self, n, proven, gaps}}} */
  var RIKI = (Campus.cstore.get('riki', null) || {}).topics || {}, RIKI_PAGE = M.riki || null;
  function rikiHref(c, t) { return RIKI_PAGE ? RIKI_PAGE + '#' + c.id + '/' + t.id : null; }

  function topicState(t, i, c, s, st) {
    var x = { t: t, i: i, c: c, s: s };
    x.subs = t.subs.map(function (u) { return { u: u, f: Math.max(0, Math.min(1, +st.read[u.a] || 0)) }; });
    x.readN = x.subs.filter(function (u) { return u.f >= 1; }).length;
    x.readF = avg(x.subs.map(function (u) { return u.f; })) || 0;
    x.answered = t.checks.filter(function (k) { return st.checks[k.id]; }).length;
    var fs = t.checks.filter(function (k) { return k.id in st.first; });
    x.firstN = fs.length; x.firstOk = avg(fs.map(function (k) { return +st.first[k.id]; }));
    x.wrong = fs.filter(function (k) { return +st.first[k.id] === 0; });
    x.quizBest = t.quiz ? ch(c.id, 'quiz:' + t.quiz.id, null) : null;
    x.quizHist = t.quiz ? (st.hist['quiz:' + t.quiz.id] || []) : [];
    x.quizN = Math.max(x.quizHist.length, x.quizBest != null ? 1 : 0);
    x.passed = !!st.done[t.id];
    x.examPart = (st.lastExam && st.lastExam.t && st.lastExam.t[t.id]) || null;
    x.atoms = t.atoms.map(function (a) { return { a: a, st: SRS.atoms[a.id] || null }; });
    var on = x.atoms.filter(function (z) { return z.st; });
    x.on = on.length;
    x.minLvl = on.length && on.length === x.atoms.length ? Math.min.apply(null, on.map(function (z) { return z.st.lvl; })) : 0;
    x.strength = on.length ? avg(on.map(function (z) { return recall(z.st); })) : null;
    x.video = t.video ? +(s.vid[t.id] || 0) : null;
    var rk = RIKI[c.id + '/' + t.id] || null;
    x.riki = rk && (rk.best != null || rk.self != null) ? { ai: rk.best != null ? +rk.best : null, self: rk.self != null ? +rk.self : null, proven: !!rk.proven, n: +rk.n || 0, gaps: rk.gaps || [] } : null;
    var w = 0, tot = 0; x.why = [];
    if (x.firstOk != null) { w += 1; tot += x.firstOk; x.why.push(['שאלות בטקסט, בניסיון הראשון', x.firstOk]); }
    if (x.quizBest != null) { w += 2; tot += 2 * x.quizBest; x.why.push(['מבחן התרגול של הנושא, התוצאה הטובה', x.quizBest]); }
    if (x.examPart && x.examPart[1]) { var e = x.examPart[0] / x.examPart[1]; w += 2; tot += 2 * e; x.why.push(['מבחן התרגול המסכם האחרון, ' + x.examPart[0] + ' מתוך ' + x.examPart[1], e]); }
    if (x.riki && x.riki.ai != null) { w += 2; tot += 2 * x.riki.ai; x.why.push(['לימדת את ריקי, התוצאה הטובה', x.riki.ai]); }
    else if (x.riki && x.riki.self != null) { w += 1; tot += x.riki.self; x.why.push(['תרגול עצמי עם ריקי', x.riki.self]); }
    x.score = w ? tot / w : null;
    var started = x.readF > 0 || x.answered > 0 || x.quizN > 0;
    var readEnough = (x.subs.length && x.readN / x.subs.length >= 0.8) || (t.checks.length && x.answered === t.checks.length);
    var all = x.atoms.length && x.on === x.atoms.length;
    x.lvl = x.passed ? (all && x.minLvl >= 4 ? 5 : all && x.minLvl >= 2 ? 4 : 3) : readEnough ? 2 : started ? 1 : 0;
    return x;
  }
  var CH = M.chapters.map(function (c) {
    var s = { c: c, built: !!c.built, topics: [] };
    if (!s.built) return s;
    var st = { done: ch(c.id, 'done', {}), read: ch(c.id, 'read', {}), checks: ch(c.id, 'checks', {}), first: ch(c.id, 'first', {}), hist: ch(c.id, 'hist', {}) };
    s.vid = ch(c.id, 'vid', {}); s.exam = ch(c.id, 'exam', null); s.examHist = st.hist.exam || []; s.pos = ch(c.id, 'pos', null);
    st.lastExam = s.examHist[s.examHist.length - 1] || null;
    s.passed = !!ch(c.id, 'rv', null) || !!(s.exam && s.exam.passed);
    s.time = TIME.by[c.id] || 0;
    s.topics = (c.topics || []).map(function (t, i) { return topicState(t, i, c, s, st); });
    var subs = flat(s.topics.map(function (x) { return x.subs; }));
    s.subsN = subs.length; s.readN = subs.filter(function (u) { return u.f >= 1; }).length; s.readF = avg(subs.map(function (u) { return u.f; })) || 0;
    s.nPassed = s.topics.filter(function (x) { return x.passed; }).length;
    s.started = !!s.pos || s.topics.some(function (x) { return x.lvl > 0; });
    s.vids = (c.videos || []).map(function (v) { return { v: v, f: +(s.vid[v.id] || 0) }; });
    var minT = s.topics.length ? Math.min.apply(null, s.topics.map(function (x) { return x.lvl; })) : 0;
    s.medal = s.passed ? (minT >= 5 ? 'gold' : minT >= 4 ? 'silver' : 'bronze') : null;
    return s;
  });
  var BUILT = CH.filter(function (s) { return s.built; }), TOP = flat(BUILT.map(function (s) { return s.topics; }));
  var PX = (M.parts || []).filter(function (p) { return p.exam && p.exam.id; }).map(function (p) {
    return { p: p, res: raw.get('campus:' + p.exam.id + ':exam', null), hist: ((raw.get('campus:' + p.exam.id + ':hist', null) || {}).exam) || [] };
  });

  /* every exam the learner has taken, best result first per exam */
  function lastS(h) { return h.length ? h[h.length - 1].s : null; }
  var EXAMS = [];
  BUILT.forEach(function (s) {
    s.topics.forEach(function (x) {
      if (!x.t.quiz || x.quizBest == null) return;
      EXAMS.push({ kind: 'quiz', s: s, title: x.t.title, where: 'פרק ' + s.c.n + ' · מבחן תרגול ' + (x.i + 1), best: x.quizBest, last: lastS(x.quizHist), n: x.quizN, pass: x.t.quiz.pass || 0.8, passed: x.passed || x.quizBest >= (x.t.quiz.pass || 0.8), href: href(s.c, x.t.anchor), hist: x.quizHist });
    });
    if (s.exam) EXAMS.push({ kind: 'exam', s: s, title: ((s.c.exam && s.c.exam.title) || '').replace(/^מבחן תרגול מסכם:\s*/, '') || short(s.c.title), where: 'פרק ' + s.c.n + ' · מבחן תרגול מסכם', best: s.exam.best != null ? s.exam.best : s.exam.score, last: s.exam.score, n: Math.max(s.examHist.length, 1), pass: (s.c.exam && s.c.exam.pass) || 0.7, passed: !!s.exam.passed, href: href(s.c), hist: s.examHist });
  });
  PX.forEach(function (e) {
    if (!e.res) return;
    EXAMS.push({ kind: 'part', title: e.p.exam.title || 'מבחן תרגול לחלק', where: e.p.title, best: e.res.best != null ? e.res.best : e.res.score, last: e.res.score, n: Math.max(e.hist.length, 1), pass: e.p.exam.pass || 0.7, passed: !!e.res.passed, href: '../' + e.p.exam.href, hist: e.hist });
  });

  /* totals */
  var nTopics = TOP.length, nPassed = TOP.filter(function (x) { return x.passed; }).length;
  var SUBS = flat(TOP.map(function (x) { return x.subs; })), readN = SUBS.filter(function (u) { return u.f >= 1; }).length, readF = avg(SUBS.map(function (u) { return u.f; })) || 0;
  var ATOMS = flat(TOP.map(function (x) { return x.atoms; })), ON = ATOMS.filter(function (z) { return z.st; });
  var strength = ON.length ? avg(ON.map(function (z) { return recall(z.st); })) : null;
  var weekSec = 0, d0; for (d0 = T - 6; d0 <= T; d0++) weekSec += TIME.days[d0] || 0;
  var allSec = sum(Object.keys(TIME.days).map(function (k) { return TIME.days[k]; }));
  var examAvg = EXAMS.length ? avg(EXAMS.map(function (e) { return e.best; })) : null, examPassed = EXAMS.filter(function (e) { return e.passed; }).length;
  var anything = TOP.some(function (x) { return x.lvl > 0; }) || EXAMS.length > 0 || ON.length > 0 || allSec > 0;

  /* ---------- the next step: one clear thing to do now ---------- */
  function nextStep() {
    if (SESSION && SESSION.due && !ST.today)
      return { k: 'היום', t: 'מפגש החזרות של היום מחכה', d: (SESSION.due === 1 ? 'רעיון אחד הגיע' : SESSION.due + ' רעיונות הגיעו') + ' לחזרה. כ-' + Math.max(3, Math.round(SESSION.entries.length * 0.45)) + ' דקות, וזה גם שומר על הרצף.', href: PRACTICE, b: 'לתרגול היומי' };
    var failed = TOP.filter(function (x) { return !x.passed && x.quizN > 0; })[0];
    if (failed) return { k: 'מבחן תרגול', t: 'לנסות שוב את מבחן התרגול', d: 'פרק ' + failed.c.n + ' · ' + failed.t.title + '. הכי טוב שלך ' + pct(failed.quizBest) + '%, ועוברים מ-' + pct(failed.t.quiz.pass || 0.8) + '%.', href: href(failed.c, failed.t.anchor), b: 'לנושא' };
    var last = Campus.cstore.get('last', null), cur = last && BUILT.filter(function (s) { return s.c.id === last.chapter; })[0];
    if (cur && cur.pos && !cur.passed && cur.nPassed < cur.topics.length) return { k: 'המשך', t: 'להמשיך מאיפה שעצרת', d: 'פרק ' + cur.c.n + ' · ' + (cur.pos.title || short(cur.c.title)), href: href(cur.c, cur.pos.anchor), b: 'להמשיך' };
    var nx = TOP.filter(function (x) { return !x.passed; })[0];
    if (nx) return { k: nx.lvl ? 'המשך' : 'התחלה', t: nx.lvl ? 'הנושא הבא שלך' : 'להתחיל ללמוד', d: 'פרק ' + nx.c.n + ' · נושא ' + (nx.i + 1) + ': ' + nx.t.title, href: href(nx.c, nx.t.anchor), b: nx.lvl ? 'להמשיך' : 'להתחיל' };
    var openEx = BUILT.filter(function (s) { return !s.passed; })[0];
    if (openEx) return { k: 'מבחן תרגול', t: 'מבחן התרגול המסכם של פרק ' + openEx.c.n, d: 'עברת את כל הנושאים בפרק. מבחן התרגול המסכם סוגר אותו.', href: href(openEx.c), b: 'לפרק' };
    return { k: 'מצוין', t: 'עברת את כל מה שעלה עד עכשיו', d: 'החזרות היומיות ישמרו את החומר טרי עד שהפרקים הבאים יעלו.', href: '../index.html', b: 'למפת הקורס' };
  }

  /* ---------- what to strengthen ---------- */
  function gaps() {
    var out = [];
    TOP.forEach(function (x) {
      var where = 'פרק ' + x.c.n + ' · נושא ' + (x.i + 1);
      if (!x.passed && x.quizN > 0)
        out.push({ p: 1, k: 'מבחן תרגול', ic: IC.target, t: x.t.title, where: where, d: 'הכי טוב שלך ' + pct(x.quizBest) + '%, ועוברים מ-' + pct(x.t.quiz.pass || 0.8) + '%. כדאי לחזור על מה שטעית בו ולנסות שוב.', href: href(x.c, x.t.anchor), b: 'לנושא' });
      if (x.examPart && x.examPart[1] && x.examPart[0] / x.examPart[1] < 0.6)
        out.push({ p: 2, k: 'מבחן תרגול מסכם', ic: IC.trophy, t: x.t.title, where: where, d: 'במבחן התרגול המסכם האחרון ענית נכון על ' + x.examPart[0] + ' מתוך ' + x.examPart[1] + ' השאלות בנושא הזה.', href: href(x.c, x.t.anchor), b: 'לחזור לנושא' });
    });
    var weak = [];
    TOP.forEach(function (x) { x.atoms.forEach(function (z) { if (!z.st) return; var r = recall(z.st); if (r < 0.5 || z.st.fails > 0 || z.st.due < T - 1) weak.push({ x: x, z: z, r: r }); }); });
    weak.sort(function (a, b) { return a.r - b.r; }).slice(0, 3).forEach(function (w) {
      out.push({ p: 3, k: 'רעיון שנחלש', ic: IC.bulb, t: w.z.a.x, where: 'פרק ' + w.x.c.n + ' · ' + w.x.t.title, d: 'חוזק הזיכרון ' + pct(w.r) + '%' + (w.z.st.fails ? '. בחזרה האחרונה הוא לא נשלף' : '') + (w.z.st.due <= T ? '. הוא כבר במפגש התרגול של היום.' : '. כדאי לקרוא שוב את ההסבר.'), href: w.z.st.due <= T ? PRACTICE : href(w.x.c, w.x.t.anchor), b: w.z.st.due <= T ? 'לתרגול' : 'להסבר' });
    });
    var wrong = [];
    TOP.forEach(function (x) { if (!x.passed) x.wrong.forEach(function (k) { wrong.push({ x: x, k: k }); }); });
    wrong.slice(0, 3).forEach(function (w) {
      out.push({ p: 4, k: 'שאלה שטעית בה', ic: IC.ask, t: w.k.p, where: 'פרק ' + w.x.c.n + ' · ' + w.x.t.title, d: 'טעית בה בניסיון הראשון. שווה לקרוא שוב את ההסבר לפני מבחן התרגול.', href: href(w.x.c, w.k.a), b: 'להסבר' });
    });
    var rg = [];
    TOP.forEach(function (x) { if (x.riki && !x.riki.proven) x.riki.gaps.forEach(function (g) { if (g && g.text && !rg.some(function (o) { return o.g.anchor === g.anchor && o.x === x; })) rg.push({ x: x, g: g }); }); });
    rg.slice(0, 2).forEach(function (r) {
      var hole = r.g.kind === 'hole';
      out.push({ p: 3.5, k: hole ? 'טעות שריקי עוד מחזיקה בה' : 'שאלה שריקי לא ידעה', ic: IC.riki, t: r.g.text, where: 'פרק ' + r.x.c.n + ' · ' + r.x.t.title, d: hole ? 'אחרי ההסבר שלך ריקי עדיין חושבת כך. שווה לקרוא שוב את הסעיף ולנסות ללמד אותה שוב.' : 'ריקי לא ידעה לענות עליה רק ממה שרשמה מההסבר שלך.', href: r.g.anchor ? href(r.x.c, r.g.anchor) : href(r.x.c, r.x.t.anchor), b: 'להסבר' });
    });
    TOP.forEach(function (x) {
      var miss = x.subs.filter(function (u) { return u.f < 1; });
      if (!miss.length || x.readF === 0) return;                    /* only topics the learner began reading and skipped parts of */
      out.push({ p: 5, k: 'עוד לא נקרא', ic: IC.book, t: x.t.title, where: 'פרק ' + x.c.n + ' · נושא ' + (x.i + 1), d: 'עוד לא קראת עד הסוף: ' + miss.map(function (u) { return u.u.t; }).join(' · ') + '.', href: href(x.c, miss[0].u.a), b: 'לקרוא' });
    });
    return out.sort(function (a, b) { return a.p - b.p; });
  }

  /* ---------- achievements ---------- */
  var reviewOk = sum((SRS.log || []).map(function (l) { return l.ok || 0; }));
  var answeredAll = sum(TOP.map(function (x) { return x.answered; }));
  var BADGES = [
    { n: 'הצעד הראשון', how: 'לעבור מבחן תרגול ראשון', ic: IC.flag, got: nPassed >= 1 },
    { n: 'קורא עד הסוף', how: 'לקרוא נושא שלם, כל תתי-הנושאים', ic: IC.book, got: TOP.some(function (x) { return x.subs.length && x.readN === x.subs.length; }) },
    { n: 'סקרן', how: 'לענות על 25 שאלות בתוך הטקסט', ic: IC.ask, got: answeredAll >= 25, prog: [answeredAll, 25] },
    { n: 'תרגול מושלם', how: '100 במבחן תרגול של נושא', ic: IC.target, got: TOP.some(function (x) { return x.quizBest != null && x.quizBest >= 1; }) },
    { n: 'צופה עד הסוף', how: 'לצפות בסרטון עד הסוף', ic: IC.play, got: BUILT.some(function (s) { return s.vids.some(function (v) { return v.f >= 1; }); }) },
    { n: 'פרק שלם', how: 'לעבור מבחן תרגול מסכם של פרק', ic: IC.trophy, got: BUILT.some(function (s) { return s.passed; }) },
    { n: '90 ומעלה', how: '90 ומעלה במבחן תרגול מסכם', ic: IC.star, got: EXAMS.some(function (e) { return e.kind !== 'quiz' && e.best >= 0.9; }) },
    { n: '20 שליפות', how: '20 תשובות נכונות במפגשי החזרות', ic: IC.loop, got: reviewOk >= 20, prog: [reviewOk, 20] },
    { n: '3 ימים ברצף', how: 'שלושה ימי חזרות ברצף', ic: IC.flame, got: ST.best >= 3, prog: [ST.n, 3] },
    { n: 'שבוע ברצף', how: 'שבעה ימי חזרות ברצף', ic: IC.cal, got: ST.best >= 7, prog: [ST.n, 7] },
    { n: 'תחנת 30', how: 'רעיון שעבר את החזרה של יום 30', ic: IC.orbit, got: ON.some(function (z) { return z.st.lvl >= 4; }) },
    { n: 'מורה לריקי', how: 'ללמד את ריקי נושא עד שהיא עוברת את הבוחן רק ממה שרשמה', ic: IC.riki, got: TOP.some(function (x) { return x.riki && x.riki.proven; }) },
    { n: 'סוגרים חלק', how: 'לעבור את מבחן התרגול של חלק בקורס', ic: IC.medal, got: PX.some(function (e) { return e.res && e.res.passed; }) }
  ];

  /* ======================================================================== drawing */
  function section(id, title, side, kids) {
    return el('section', { class: 'me-sec', id: id, 'aria-labelledby': id + '-h' }, [el('div', { class: 'sec-h' }, [el('h2', { id: id + '-h' }, title), side || null])].concat(kids));
  }
  function meter(f, cls, label) { return el('span', { class: 'mtr' + (cls ? ' ' + cls : ''), role: label ? 'img' : null, 'aria-label': label || null }, el('i', { style: 'width:' + Math.round(Math.max(0, Math.min(1, f)) * 100) + '%' })); }
  function lvlChip(n) { return el('span', { class: 'lv-chip lv' + n }, [el('i', { 'aria-hidden': 'true' }), LEVELS[n].t]); }

  function draw() {
    root.innerHTML = '';
    if (VIEW) {
      var when = VIEW.at ? new Date(VIEW.at) : null;
      root.appendChild(el('div', { class: 'view-banner', role: 'status' }, [
        el('span', {}, ['צפייה בהתקדמות של ', el('b', {}, VIEW.name || 'חניך'), ' · קריאה בלבד',
          when && !isNaN(when) ? el('small', {}, 'סונכרן לאחרונה ב-' + when.toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' }) + ' ' + when.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })) : el('small', {}, 'עוד לא סונכרן מהמכשיר של החניך')]),
        el('a', { class: 'btn ghost sm', href: VIEW.back || '../../apollo-system/staff/index.html' }, 'חזרה למערכת המפקדים')]));
    }
    var ns = nextStep();
    /* hero */
    var lead = anything
      ? 'עברת ' + nPassed + ' מתוך ' + nTopics + ' נושאים וקראת ' + pct(readF) + '% מהחומר שעלה עד עכשיו.' + (ON.length ? ' ' + ON.length + ' רעיונות כבר בחזרות היומיות.' : '')
      : 'כאן רואים הכול: מה כבר קראת, אילו נושאים סיימת, התוצאות במבחני התרגול, ועד כמה החומר יושב טוב. הכול מתמלא תוך כדי לימוד.';
    root.appendChild(el('section', { class: 'me-hero card' }, [
      el('div', { class: 'me-id' }, [
        (avaNode = el('div', { class: 'ava', 'aria-hidden': 'true', html: STAR })),
        el('div', { class: 'me-id-t' }, [el('p', { class: 'eyebrow' }, M.name), el('h1', {}, VIEW ? 'ההתקדמות של ' + (VIEW.name || 'החניך') : 'האזור האישי'),
          VIEW ? null : (whoNode = el('p', { class: 'me-who' })), el('p', { class: 'me-lead' }, lead)])
      ]),
      el('div', { class: 'ring', style: '--p:' + (nTopics ? nPassed / nTopics * 100 : 0), role: 'img', 'aria-label': nPassed + ' מתוך ' + nTopics + ' נושאים עברו' }, [
        el('span', { class: 'rl' }, [el('b', {}, [String(nPassed), el('i', {}, '/' + nTopics)]), el('small', {}, 'נושאים שעברת')])
      ]),
      el('a', { class: 'me-next', href: ns.href }, [
        el('span', { class: 'me-next-t' }, [el('small', {}, 'הצעד הבא · ' + ns.k), el('b', {}, ns.t), el('span', {}, ns.d)]),
        el('span', { class: 'btn sm' }, ns.b)
      ])
    ]));

    /* tiles */
    var dots = el('span', { class: 'dots7', 'aria-hidden': 'true' }), sun = T - wd(T), i;
    for (i = 0; i < 7; i++) dots.appendChild(el('i', { class: (ST.days[sun + i] ? 'on ' : '') + (sun + i === T ? 'now ' : '') + (i >= 5 ? 'rest' : ''), title: DAYN[i] }));
    var tiles = [
      { c: 'var(--b)', ic: IC.flame, v: String(ST.n), l: 'ימים ברצף', s: 'שיא ' + ST.best + (ST.today ? ' · היום נספר' : ''), x: dots },
      { c: 'var(--a)', ic: IC.clock, v: dur(weekSec), l: 'זמן למידה השבוע', s: 'מתחילת הקורס: ' + dur(allSec) },
      { c: 'var(--c)', ic: IC.book, v: pct(readF) + '%', l: 'מהחומר נקרא', s: readN + ' מתוך ' + SUBS.length + ' תתי-נושאים עד הסוף' },
      { c: 'var(--star)', ic: IC.check, v: examAvg == null ? '–' : String(pct(examAvg)), l: 'ממוצע במבחני התרגול', s: EXAMS.length ? 'עברת ' + examPassed + ' מתוך ' + EXAMS.length + ' שניסית' : 'עוד לא ניסית מבחן תרגול' },
      { c: 'var(--e)', ic: IC.bulb, v: String(ON.length), l: 'רעיונות בחזרות', s: strength == null ? 'מתחילים אחרי מבחן התרגול הראשון' : 'חוזק זיכרון ממוצע ' + pct(strength) + '%' }
    ];
    root.appendChild(el('div', { class: 'me-tiles' }, tiles.map(function (t) {
      return el('div', { class: 'mt', style: '--c:' + t.c }, [svg(t.ic), el('b', {}, t.v), el('span', { class: 'mt-l' }, t.l), el('small', {}, t.s), t.x || null]);
    })));

    drawUnderstanding();
    drawGapsAndExams();
    drawMemoryAndWeek();
    drawBadges();
    if (!VIEW) { root.appendChild(section('details', 'הפרטים שלי', null, [(acctNode = el('div', { class: 'me-acct card' }))])); paintAcct(); }
    drawFoot();
  }

  /* ---------- who I am: the line under the title and the "my details" card ----------
     The details live in the campus account (campus/auth.js, loaded after this script). They are shown here and edited on the
     account page, where registration and the request to join the in-person course are too. */
  var STAR = '<svg viewBox="0 0 32 32"><path d="M16 3 L17.4 14.6 L29 16 L17.4 17.4 L16 29 L14.6 17.4 L3 16 L14.6 14.6 Z"/></svg>';
  var ACCOUNT = '../../account/index.html', ENR = { requested: ['ממתינה לאישור', 'gold'], approved: ['אושרה', 'ok'], rejected: ['לא אושרה', 'bad'], withdrawn: ['בוטלה', ''], removed: ['הוסרה על ידי סגל הקורס', 'bad'], staff: ['בסגל הקורס', 'ok'] };
  var STAFF = { admin: 'מנהל/ת', lead: 'סגל בכיר', commander: 'מפקד/ת אישי/ת', lecturer: 'מרצה' };   /* the same words as campus/app.js */
  var ROLE = { trainee: 'חניך/ה', commander: 'מפקד/ת', lecturer: 'מרצה', lead: 'מפקד/ת בכיר/ה' };
  var avaNode = null, whoNode = null, acctNode = null, acct = { st: signedIn() ? 'load' : 'out', me: null };
  function hintName() { try { return (JSON.parse(localStorage.getItem('campus-acct') || 'null') || {}).n || ''; } catch (e) { return ''; } }
  function initials(name) { var w = String(name || '').trim().split(/\s+/); return (w[0] || '').charAt(0) + (w.length > 1 ? w[w.length - 1].charAt(0) : ''); }
  function sep() { return el('i', { class: 'sep', 'aria-hidden': 'true' }, ' · '); }
  function fill(node, kids) { node.innerHTML = ''; [].concat(kids).forEach(function (k) { if (k != null && k !== false) node.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); }); }
  function paintAcct() {
    if (!whoNode || !acctNode) return;
    var m = acct.me, p = (m && m.profile) || {}, name = String(p.full_name || p.display_name || '').trim() || hintName();
    var toDetails = el('a', { href: '#details' }, 'הפרטים שלי');
    var edit = el('a', { class: 'btn ghost sm', href: ACCOUNT }, 'עריכת הפרטים');
    var out = el('button', { class: 'btn ghost sm', type: 'button' }, 'יציאה מהחשבון');
    out.addEventListener('click', function () { if (window.CampusAuth) { out.disabled = true; window.CampusAuth.signOut(); } });
    /* the avatar: initials once we know the name, the campus star until then */
    if (name && initials(name)) { avaNode.textContent = initials(name); avaNode.classList.add('ini'); } else { avaNode.innerHTML = STAR; avaNode.classList.remove('ini'); }
    acctNode.classList.toggle('full', acct.st === 'ok' && !!p.registered_at && p.status === 'active');
    if (acct.st === 'out') {
      fill(whoNode, ['בלי חשבון, ההתקדמות נשמרת רק בדפדפן הזה. ', el('a', { href: ACCOUNT }, 'כניסה לקמפוס')]);
      fill(acctNode, [el('div', { class: 'ma-t' }, [el('b', {}, 'עוד לא נכנסת לחשבון'),
        el('p', {}, 'הלימוד פתוח גם בלי חשבון, אבל ההתקדמות נשמרת רק בדפדפן הזה. כניסה עם Google שומרת אותה בחשבון, מעבירה אותה בין מכשירים, ומאפשרת לבקש להצטרף לקורס הפרונטלי.')]),
        el('div', { class: 'ma-acts' }, el('a', { class: 'btn', href: ACCOUNT }, 'כניסה לקמפוס'))]);
      return;
    }
    if (acct.st === 'load') {
      fill(whoNode, [name ? el('b', {}, name) : 'מחובר/ת לחשבון', sep(), toDetails]);
      fill(acctNode, el('p', { class: 'ma-wait' }, 'טוען את הפרטים מהחשבון…'));
      return;
    }
    if (acct.st === 'err') {
      var again = el('button', { class: 'btn ghost sm', type: 'button' }, 'לנסות שוב');
      again.addEventListener('click', function () { acct.st = 'load'; paintAcct(); loadAcct(true); });
      fill(whoNode, [name ? el('b', {}, name) : 'מחובר/ת לחשבון', sep(), toDetails]);
      fill(acctNode, [el('div', { class: 'ma-t' }, [el('b', {}, 'הפרטים לא נטענו'), el('p', {}, 'לא הצלחנו להגיע לחשבון כרגע. ההתקדמות שבדף הזה נשמרת כרגיל.')]), el('div', { class: 'ma-acts' }, [again, el('a', { class: 'btn ghost sm', href: ACCOUNT }, 'לדף החשבון')])]);
      return;
    }
    var mail = el('bdi', {}, m.email || '');
    if (!p.registered_at || p.status !== 'active') {                 /* signed in, but registration is not finished, waits for approval, or is blocked */
      var txt = p.status === 'blocked' ? 'הגישה של החשבון הזה לקמפוס נחסמה.' : !p.registered_at ? 'נשאר רק להיכנס לקמפוס מדף החשבון.' : m.registration_mode === 'open' ? 'ההרשמה לקמפוס נפתחה, ונשאר רק להיכנס מדף החשבון.' : 'ההרשמה התקבלה ומחכה לאישור של מנהלי הקמפוס.';
      fill(whoNode, [mail, sep(), toDetails]);
      fill(acctNode, [el('div', { class: 'ma-t' }, [el('b', {}, ['נכנסת עם ', mail.cloneNode(true)]), el('p', {}, txt)]),
        el('div', { class: 'ma-acts' }, [el('a', { class: p.registered_at ? 'btn ghost sm' : 'btn', href: ACCOUNT }, p.registered_at ? 'לדף החשבון' : 'להיכנס לקמפוס'), out])]);
      return;
    }
    fill(whoNode, [el('b', {}, name), sep(), mail, sep(), toDetails]);
    var dl = el('dl', { class: 'ma-kv' }, [el('dt', {}, 'שם מלא'), el('dd', {}, p.full_name || name)]);
    if (p.phone) { dl.appendChild(el('dt', {}, 'טלפון')); dl.appendChild(el('dd', {}, el('bdi', {}, p.phone))); }
    ((m.forms && m.forms.profile) || []).forEach(function (f) {
      var v = (p.org || {})[f.key];
      if (v != null && v !== '') { dl.appendChild(el('dt', {}, f.label)); dl.appendChild(el('dd', {}, String(v))); }
    });
    dl.appendChild(el('dt', {}, 'חשבון Google')); dl.appendChild(el('dd', {}, mail.cloneNode(true)));
    /* my place in the campus: the courses I am in and, for staff, my roles */
    var rows = [el('li', {}, [el('span', {}, 'אפולו · הקורס הדיגיטלי'), el('i', { class: 'ma-chip ok' }, 'פתוח לך')])];
    (m.enrollments || []).forEach(function (e) {
      var st = ENR[e.status] || [e.status, ''], role = e.requested_role || 'trainee';
      if (e.status === 'staff' && (m.staff || []).some(function (r) { return r.cohort_id === e.cohort_id; })) return;   /* shown below, as a role */
      rows.push(el('li', {}, [el('span', {}, role === 'trainee' ? 'הקורס הפרונטלי · ' + e.cohort : 'סגל · ' + e.cohort + ' · ' + (ROLE[role] || role)), el('i', { class: 'ma-chip ' + st[1] }, st[0])]));
    });
    if (m.is_admin) rows.push(el('li', {}, [el('span', {}, 'קמפוס חלל'), el('i', { class: 'ma-chip gold' }, STAFF.admin)]));
    (m.staff || []).forEach(function (r) { rows.push(el('li', {}, [el('span', {}, 'סגל · ' + r.cohort), el('i', { class: 'ma-chip gold' }, STAFF[r.role] || r.role)])); });
    fill(acctNode, [
      el('div', { class: 'ma-id' }, [el('span', { class: 'ma-ava', 'aria-hidden': 'true' }, initials(name) || '·'), el('span', { class: 'ma-n' }, [el('b', {}, name), mail.cloneNode(true)])]),
      dl,
      el('div', { class: 'ma-in' }, [el('small', {}, 'הקורסים והתפקידים שלי'), el('ul', {}, rows)]),
      el('div', { class: 'ma-acts' }, [edit, out]),
      el('p', { class: 'ma-note' }, ['את הפרטים רואים מנהלי הקמפוס, ואחרי הצטרפות לקורס הפרונטלי גם מפקדי הקורס שלך. בקשת הצטרפות ועריכה נעשות ב', el('a', { href: ACCOUNT }, 'דף החשבון'), '.'])
    ]);
  }
  function loadAcct(force) {
    var A = window.CampusAuth;
    if (!A || !A.wanted || !A.wanted()) { acct = { st: 'out', me: null }; return paintAcct(); }
    A.me(force).then(function (m) { acct = m ? { st: 'ok', me: m } : { st: 'out', me: null }; paintAcct(); }, function () { acct = { st: 'err', me: acct.me }; paintAcct(); });
  }
  if (!VIEW) {                                                       /* campus/auth.js is a deferred script: it is ready once the page has been read */
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { loadAcct(false); }); else setTimeout(function () { loadAcct(false); }, 0);
  }

  /* ---------- understanding map: one row per chapter, one cell per topic; a row opens to the topic table ---------- */
  var openCh = {};
  function drawUnderstanding() {
    var legend = el('div', { class: 'lv-legend', 'aria-label': 'מקרא רמות ההבנה' }, LEVELS.map(function (L, n) { return el('span', { class: 'lv' + n }, [el('i', { 'aria-hidden': 'true' }), L.t]); }));
    var box = el('div', { class: 'um' });
    var hasOpen = Object.keys(openCh).length > 0;
    if (!hasOpen) { var auto = BUILT.filter(function (s) { return s.started && !s.passed; })[0] || BUILT.filter(function (s) { return s.started; })[0]; if (auto) openCh[auto.c.id] = 1; }
    (M.parts && M.parts.length ? M.parts : [{ title: '', chapters: M.chapters.map(function (c) { return c.slug; }) }]).forEach(function (p) {
      var list = CH.filter(function (s) { return p.chapters.indexOf(s.c.slug) >= 0; }), built = list.filter(function (s) { return s.built; });
      if (!list.length) return;
      box.appendChild(el('div', { class: 'um-part' }, [el('b', {}, p.title), el('span', {}, built.length < list.length ? (built.length ? built.length + ' מתוך ' + list.length + ' פרקים זמינים' : 'הפרקים יעלו בהמשך') : list.length + ' פרקים')]));
      built.forEach(function (s) { box.appendChild(chapterRow(s)); });
      var soon = list.filter(function (s) { return !s.built; });
      if (soon.length) box.appendChild(el('div', { class: 'um-soon' }, [el('span', { class: 'um-soon-h' }, 'יעלו בהמשך')].concat(soon.map(function (s) { return el('span', { class: 'um-soon-c' }, [el('b', {}, String(s.c.n)), short(s.c.title)]); }))));
    });
    root.appendChild(section('understanding', 'רמת ההבנה, נושא אחרי נושא', legend, [
      el('p', { class: 'sec-lead' }, 'כל משבצת היא נושא. הצבע מעמיק ככל שמתקדמים: מקריאה, דרך מבחן התרגול, ועד רעיונות שנשמרים בזיכרון גם אחרי חודש. לחיצה על פרק פותחת את הפירוט.'),
      box]));
  }
  function chapterRow(s) {
    var c = s.c, open = !!openCh[c.id], id = 'um-d-' + c.id;
    var cells = el('div', { class: 'um-cells', role: 'group', 'aria-label': 'נושאי פרק ' + c.n });
    s.topics.forEach(function (x) {
      var b = el('button', { type: 'button', class: 'cell lv' + x.lvl, 'aria-label': 'נושא ' + c.n + '.' + (x.i + 1) + ', ' + x.t.title + ': ' + LEVELS[x.lvl].t + (x.score != null ? ', מדד הבנה ' + pct(x.score) : '') }, String(x.i + 1));
      b.addEventListener('click', function () { openCh[c.id] = 1; draw(); var r = document.getElementById('tr-' + c.id + '-' + x.t.id); if (r) { r.scrollIntoView({ block: 'center', behavior: 'smooth' }); r.classList.remove('flash'); void r.offsetWidth; r.classList.add('flash'); } });
      tipOn(b, function () { return [el('b', {}, x.t.title), el('br'), LEVELS[x.lvl].t + (x.score != null ? ' · מדד הבנה ' + pct(x.score) : '') + ' · קראת ' + x.readN + '/' + x.subs.length, el('span', { class: 'hint' }, LEVELS[x.lvl].d)]; });
      cells.appendChild(b);
    });
    var side = el('span', { class: 'um-side' }, [
      el('span', { class: 'um-stat', title: 'כמה מהחומר של הפרק נקרא' }, [meter(s.readF, 'thin'), el('small', {}, 'קריאה ' + pct(s.readF) + '%')]),
      el('span', { class: 'um-stat' }, s.exam ? el('small', {}, ['תרגול מסכם ', el('b', {}, String(pct(s.exam.best != null ? s.exam.best : s.exam.score)))]) : el('small', {}, 'תרגול מסכם: עוד לא')),
      s.medal ? el('span', { class: 'medal ' + s.medal }, { bronze: 'ארד', silver: 'כסף', gold: 'זהב' }[s.medal]) : null
    ]);
    var tog = el('button', { type: 'button', class: 'um-tog', 'aria-expanded': String(open), 'aria-controls': id }, [
      el('span', { class: 'um-n' + (s.passed ? ' done' : '') }, s.passed ? '✓' : String(c.n)),
      el('span', { class: 'um-t' }, [el('b', {}, c.title), el('small', {}, s.nPassed + ' מתוך ' + s.topics.length + ' נושאים עברו' + (s.time ? ' · ' + dur(s.time) + ' בפרק' : ''))]),
      svg(IC.down, 'chev')
    ]);
    tog.addEventListener('click', function () { if (openCh[c.id]) delete openCh[c.id]; else openCh[c.id] = 1; draw(); var n = document.getElementById('um-' + c.id); if (n) n.querySelector('.um-tog').focus(); });
    var row = el('div', { class: 'um-row card' + (open ? ' open' : ''), id: 'um-' + c.id }, [el('div', { class: 'um-head' }, [tog, cells, side])]);
    if (open) row.appendChild(chapterDetail(s, id));
    return row;
  }
  function chapterDetail(s, id) {
    var c = s.c, box = el('div', { class: 'um-detail', id: id });
    var head = el('div', { class: 'tt-row tt-head', 'aria-hidden': 'true' }, ['נושא', 'מה קראתי', 'שאלות בטקסט', 'מבחן תרגול', 'זיכרון', 'רמת הבנה'].map(function (h) { return el('span', {}, h); }));
    box.appendChild(head);
    s.topics.forEach(function (x) {
      var dots = el('span', { class: 'sub-dots' });
      x.subs.forEach(function (u, j) {
        var st = u.f >= 1 ? 'read' : u.f > 0 ? 'part' : 'none', a = el('a', { class: 'sd ' + st, href: href(c, u.u.a), style: '--f:' + Math.round(u.f * 100) + '%', 'aria-label': (j + 1) + '. ' + u.u.t + ': ' + (st === 'read' ? 'נקרא' : st === 'part' ? 'נקרא בחלקו' : 'עוד לא נקרא') });
        tipOn(a, function () { return [el('b', {}, u.u.t), el('br'), st === 'read' ? 'נקרא עד הסוף' : st === 'part' ? 'נקרא בחלקו (' + Math.round(u.f * 100) + '%)' : 'עוד לא נקרא', el('span', { class: 'hint' }, 'לחיצה פותחת את תת-הנושא בפרק')]; });
        dots.appendChild(a);
      });
      var quiz = x.t.quiz ? (x.quizBest != null
        ? el('span', { class: 'tt-quiz' }, [el('b', {}, String(pct(x.quizBest))), el('span', { class: 'badge ' + (x.passed ? 'pass' : 'fail') }, x.passed ? '✓ עברת' : 'עוד לא'), el('small', {}, x.quizN === 1 ? 'ניסיון אחד' : x.quizN + ' ניסיונות')])
        : el('small', { class: 'muted' }, 'עוד לא ניסית')) : el('small', { class: 'muted' }, 'אין מבחן תרגול');
      var mem;
      if (!x.atoms.length) mem = el('small', { class: 'muted' }, 'אין רעיונות לחזרה');
      else if (!x.on) mem = el('small', { class: 'muted' }, x.atoms.length + ' רעיונות ייכנסו לחזרות אחרי מבחן התרגול');
      else {
        var top = Math.min.apply(null, x.atoms.map(function (z) { return z.st ? Math.min(4, z.st.lvl) : 0; }));
        mem = el('span', { class: 'tt-mem' }, [meter(x.strength, 'mem', 'חוזק זיכרון ' + pct(x.strength) + '%'), el('small', {}, 'חוזק ' + pct(x.strength) + '% · ' + (top ? STATION[top] : 'לפני החזרה הראשונה'))]);
      }
      var score = x.score != null ? el('small', { class: 'tt-score' }, ['מדד הבנה ', el('b', {}, String(pct(x.score)))]) : null;
      if (score) tipOn(score, function () { return [el('b', {}, 'מדד הבנה ' + pct(x.score))].concat(flat(x.why.map(function (w) { return [el('br'), w[0] + ': ' + pct(w[1])]; }))).concat([el('span', { class: 'hint' }, 'ממוצע משוקלל: מבחני התרגול וריקי שווים פי 2 מהשאלות בטקסט')]); });
      function rikiLink(x) {
        var u = rikiHref(c, x.t), r = x.riki;
        if (!u || (!r && !x.passed)) return null;                   /* Riki is offered once the topic quiz is passed, as in the chapter */
        var best = r ? (r.ai != null ? r.ai : r.self) : null;
        return el('a', { class: 'tt-riki' + (r && r.proven ? ' ok' : r ? '' : ' new'), href: u }, [svg(IC.riki), r && r.proven ? 'לימדת את ריקי ✓' : r ? 'ריקי ' + pct(best) + '%' + (r.ai == null ? ' (תרגול עצמי)' : '') : 'ללמד את ריקי']);
      }
      var row = el('div', { class: 'tt-row', id: 'tr-' + c.id + '-' + x.t.id }, [
        el('span', { class: 'tt-topic' }, [el('a', { href: href(c, x.t.anchor) }, [el('small', {}, 'נושא ' + (x.i + 1)), x.t.title]), x.video != null ? el('small', { class: 'tt-vid' + (x.video >= 1 ? ' done' : '') }, [svg(IC.play), x.video >= 1 ? 'צפית בסרטון הסיכום' : x.video > 0 ? 'צפית ב-' + pct(x.video) + '% מסרטון הסיכום' : 'סרטון סיכום: עוד לא']) : null]),
        el('span', { class: 'tt-cell', 'data-h': 'מה קראתי' }, [dots, el('small', {}, x.readN + ' מתוך ' + x.subs.length + ' תתי-נושאים')]),
        el('span', { class: 'tt-cell', 'data-h': 'שאלות בטקסט' }, x.t.checks.length ? [el('b', {}, x.answered + '/' + x.t.checks.length), el('small', {}, x.firstN ? pct(x.firstOk) + '% נכון בניסיון הראשון' : x.answered ? 'נענו' : 'עוד לא נענו')] : el('small', { class: 'muted' }, 'אין')),
        el('span', { class: 'tt-cell', 'data-h': 'מבחן תרגול' }, quiz),
        el('span', { class: 'tt-cell', 'data-h': 'זיכרון' }, mem),
        el('span', { class: 'tt-cell', 'data-h': 'רמת הבנה' }, [lvlChip(x.lvl), score, rikiLink(x)])
      ]);
      box.appendChild(row);
    });
    /* chapter footer: exam, videos, time, link */
    var foot = el('div', { class: 'um-foot' });
    if (s.exam) foot.appendChild(el('span', {}, [svg(IC.trophy), 'מבחן תרגול מסכם: הכי טוב ', el('b', {}, String(pct(s.exam.best != null ? s.exam.best : s.exam.score))), ' · אחרון ' + pct(s.exam.score) + ' · ' + (s.examHist.length > 1 ? s.examHist.length + ' ניסיונות' : 'ניסיון אחד') + ' · ', el('span', { class: 'badge ' + (s.exam.passed ? 'pass' : 'fail') }, s.exam.passed ? '✓ עברת' : 'עוד לא')]));
    else foot.appendChild(el('span', {}, [svg(IC.trophy), 'מבחן תרגול מסכם: עוד לא ניסית' + (c.exam ? ' · ' + (c.exam.count || 20) + ' שאלות, עוברים מ-' + pct(c.exam.pass || 0.7) : '')]));
    if (s.vids.length) foot.appendChild(el('span', {}, [svg(IC.play), 'סרטונים: ' + s.vids.filter(function (v) { return v.f >= 0.9; }).length + ' מתוך ' + s.vids.length + ' נצפו']));
    if (s.time) foot.appendChild(el('span', {}, [svg(IC.clock), dur(s.time) + ' של למידה בפרק']));
    foot.appendChild(el('a', { class: 'btn ghost sm', href: s.pos && s.pos.anchor ? href(c, s.pos.anchor) : href(c) }, s.started ? 'להמשיך בפרק' : 'לפתוח את הפרק'));
    box.appendChild(foot);
    return box;
  }

  /* ---------- gaps + exams ---------- */
  var showAllGaps = false;
  function drawGapsAndExams() {
    var two = el('div', { class: 'me-two' });
    var G = gaps(), gl = el('div', { class: 'gaps' });
    if (!anything) gl.appendChild(el('p', { class: 'empty' }, 'כאן יופיעו הנושאים, הרעיונות והשאלות שכדאי לחזק, ברגע שמתחילים לקרוא ולענות.'));
    else if (!G.length) gl.appendChild(el('p', { class: 'empty ok' }, [svg(IC.check), 'לא מצאנו כרגע פערים. כל מה שלמדת יושב טוב.']));
    (showAllGaps ? G : G.slice(0, 5)).forEach(function (g) {
      gl.appendChild(el('a', { class: 'gap', href: g.href }, [
        svg(g.ic),
        el('span', { class: 'gap-t' }, [el('small', {}, g.k + ' · ' + g.where), el('b', {}, g.t), el('span', {}, g.d)]),
        el('span', { class: 'gap-go' }, g.b + ' ←')
      ]));
    });
    if (G.length > 5) gl.appendChild(el('button', { class: 'btn ghost sm more', type: 'button', onclick: function () { showAllGaps = !showAllGaps; draw(); var n = document.getElementById('gaps'); if (n) n.scrollIntoView({ block: 'start' }); } }, showAllGaps ? 'להציג פחות' : 'עוד ' + (G.length - 5)));
    two.appendChild(section('gaps', 'מה כדאי לחזק', null, [gl]));

    var ex = el('div', { class: 'exams' });
    if (!EXAMS.length) {
      var first = TOP[0];
      ex.appendChild(el('p', { class: 'empty' }, 'עוד לא ניסית מבחן תרגול. ' + (first ? 'הראשון מחכה בסוף נושא 1 בפרק ' + first.c.n + ', ואפשר לנסות כל אחד כמה פעמים.' : '')));
    } else {
      ex.appendChild(el('div', { class: 'ex-key', 'aria-hidden': 'true' }, [el('span', {}, [el('i', { class: 'k-bar' }), 'התוצאה הטובה']), el('span', {}, [el('i', { class: 'k-tick' }), 'מכאן עוברים'])]));
      EXAMS.forEach(function (e) {
        var row = el('a', { class: 'ex-row' + (e.kind !== 'quiz' ? ' big' : ''), href: e.href, 'aria-label': e.title + ': הכי טוב ' + pct(e.best) + ', עוברים מ-' + pct(e.pass) + ', ' + (e.passed ? 'עברת' : 'עוד לא עברת') }, [
          el('span', { class: 'ex-t' }, [el('small', {}, e.where), el('b', {}, e.title)]),
          el('span', { class: 'ex-bar', style: '--pass:' + pct(e.pass) + '%' }, [el('i', { style: 'width:' + pct(e.best) + '%' }), el('em', { 'aria-hidden': 'true' })]),
          el('span', { class: 'ex-v' }, String(pct(e.best))),
          el('span', { class: 'badge ' + (e.passed ? 'pass' : 'fail') }, e.passed ? '✓' : '✗')
        ]);
        tipOn(row, function () {
          var h = e.hist.length ? e.hist : [{ d: null, s: e.best }];
          return [el('b', {}, e.title), el('br'), 'הכי טוב ' + pct(e.best) + ' · עוברים מ-' + pct(e.pass) + ' · ' + (e.n === 1 ? 'ניסיון אחד' : e.n + ' ניסיונות')].concat(e.hist.length > 1 ? [el('br'), 'הניסיונות לפי הסדר: ' + h.map(function (a) { return pct(a.s); }).join(' ← ')] : []);
        });
        ex.appendChild(row);
      });
    }
    ex.appendChild(el('p', { class: 'practice-note' }, 'לתרגול בלבד. התוצאות אינן ציון רשמי בקורס.'));
    two.appendChild(section('exams', 'מבחני תרגול', EXAMS.length ? el('span', { class: 'sec-side' }, 'עברת ' + examPassed + ' מתוך ' + EXAMS.length) : null, [ex]));
    root.appendChild(two);
  }

  /* ---------- memory + this week ---------- */
  function drawMemoryAndWeek() {
    var two = el('div', { class: 'me-two' });
    var mem = el('div', { class: 'memb' }), buckets = [0, 0, 0, 0, 0];
    ON.forEach(function (z) { buckets[Math.min(4, z.st.lvl)]++; });
    if (!ON.length) mem.appendChild(el('p', { class: 'empty' }, 'כל רעיון נכנס לחזרות ביום שעוברים את מבחן התרגול של הנושא שלו, וחוזר אחרי 3, 7, 14 ו-30 ימים. ' + ATOMS.length + ' רעיונות מחכים בנושאים שעלו.'));
    else {
      var seg = el('div', { class: 'seg', role: 'img', 'aria-label': 'הרעיונות לפי תחנה: ' + buckets.map(function (b, k) { return STATION[k] + ' ' + b; }).join(', ') });
      buckets.forEach(function (b, k) {
        if (!b) return;
        var part = el('span', { class: 'lv' + (k + 1), style: 'flex:' + b + ' 1 0', tabindex: '0', 'aria-label': STATION[k] + ': ' + b }, b / ON.length >= 0.09 ? String(b) : '');
        tipOn(part, function () { return [el('b', {}, String(b)), ' ' + (b === 1 ? 'רעיון' : 'רעיונות') + ' · ' + STATION[k] + ' · ' + pct(b / ON.length) + '%']; });
        seg.appendChild(part);
      });
      mem.appendChild(seg);
      mem.appendChild(el('div', { class: 'seg-key' }, buckets.map(function (b, k) { return el('span', { class: b ? '' : 'zero' }, [el('i', { class: 'lv' + (k + 1) }), STATION[k] + ' ', el('b', {}, String(b))]); })));
      var due = ON.filter(function (z) { return z.st.due <= T; }).length, week = ON.filter(function (z) { return z.st.due > T && z.st.due <= T + 7; }).length;
      var sessions = Object.keys(SRS.days || {}).length, logN = sum((SRS.log || []).map(function (l) { return l.n || 0; }));
      mem.appendChild(el('div', { class: 'mem-stats' }, [
        el('div', {}, [el('b', {}, String(sessions)), el('small', {}, 'מפגשי חזרות שהושלמו')]),
        el('div', {}, [el('b', {}, logN ? pct(reviewOk / logN) + '%' : '–'), el('small', {}, 'נשלפו נכון בפעם הראשונה')]),
        el('div', {}, [el('b', {}, String(due)), el('small', {}, 'מחכים לחזרה היום')]),
        el('div', {}, [el('b', {}, String(week)), el('small', {}, 'יחזרו בשבוע הקרוב')])
      ]));
      if (ATOMS.length > ON.length) mem.appendChild(el('p', { class: 'mem-note' }, 'עוד ' + (ATOMS.length - ON.length) + ' רעיונות ייכנסו לחזרות אחרי מבחני התרגול של הנושאים שלהם.'));
    }
    two.appendChild(section('memory', 'הזיכרון שלי', strength != null ? el('span', { class: 'sec-side' }, 'חוזק ממוצע ' + pct(strength) + '%') : null, [mem]));

    var days = [], k;
    for (k = 6; k >= 0; k--) { var d = T - k; days.push({ d: d, m: Math.round((TIME.days[d] || 0) / 60), rest: wd(d) >= 5 }); }
    var peak = Math.max.apply(null, days.map(function (x) { return x.m; })), max = Math.max(20, peak);
    var wk = el('div', { class: 'wk' });
    days.forEach(function (x) {
      var label = x.d === T ? 'היום' : DAYS[wd(x.d)], show = x.m > 0 && (x.d === T || x.m === peak);
      var col = el('div', { class: 'wk-col' + (x.d === T ? ' now' : '') + (x.rest ? ' rest' : ''), tabindex: '0', 'aria-label': 'יום ' + DAYN[wd(x.d)] + (x.d === T ? ', היום' : '') + ': ' + x.m + ' דקות' }, [
        el('span', { class: 'wk-bar' }, [show ? el('b', { class: 'wk-v' }, String(x.m)) : null, x.m ? el('i', { style: 'height:' + Math.max(3, x.m / max * 84) + '%' }) : null]),
        el('em', {}, label)]);
      tipOn(col, function () { return [el('b', {}, x.m + ' דקות'), ' · יום ' + DAYN[wd(x.d)] + (x.d === T ? ' (היום)' : '')]; });
      wk.appendChild(col);
    });
    var chartBox = el('div', { class: 'wk-box' }, [wk, el('p', { class: 'wk-note' }, weekSec ? 'דקות של למידה פעילה ביום: קריאה בפרקים, מבחני תרגול ומפגשי חזרות.' : 'עוד אין דקות השבוע. כל דקה של קריאה, מבחן תרגול או חזרה נספרת כאן.')]);
    two.appendChild(section('week', 'השבוע שלי', el('span', { class: 'sec-side' }, dur(weekSec) + ' השבוע'), [chartBox]));
    root.appendChild(two);
  }

  /* ---------- achievements + part patches ---------- */
  function patch(p, i, got) {
    var L = ['א', 'ב', 'ג', 'ד', 'ה', 'ו'][i] || String(i + 1);
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" class="p-out"/><circle cx="50" cy="50" r="39" class="p-in"/>' +
      '<ellipse class="p-orbit" cx="50" cy="56" rx="33" ry="10" transform="rotate(-16 50 56)"/><circle class="p-sat" cx="80" cy="45.5" r="3.6"/>' +
      '<text x="50" y="68" text-anchor="middle" class="p-l">' + L + '</text>' +
      '<path class="p-star" d="M50 15l1.6 3.4 3.7.4-2.8 2.5.8 3.6L50 23.1l-3.3 1.8.8-3.6-2.8-2.5 3.7-.4z"/></svg>';
  }
  function drawBadges() {
    var got = BADGES.filter(function (b) { return b.got; }).length;
    var grid = el('div', { class: 'badges' }, BADGES.map(function (b) {
      return el('div', { class: 'bdg' + (b.got ? ' got' : ''), role: 'img', 'aria-label': b.n + ': ' + (b.got ? 'הושג' : 'עוד לא. ' + b.how) }, [
        svg(b.ic, 'bdg-ic'), el('b', {}, b.n), el('small', {}, b.got ? 'הושג' : b.how + (b.prog && b.prog[0] ? ' · ' + Math.min(b.prog[0], b.prog[1]) + '/' + b.prog[1] : ''))]);
    }));
    var parts = (M.parts || []).map(function (p, i) {
      var list = CH.filter(function (s) { return p.chapters.indexOf(s.c.slug) >= 0; }), passed = list.filter(function (s) { return s.passed; }).length;
      var px = PX.filter(function (e) { return e.p.id === p.id; })[0], exOk = !px || (px.res && px.res.passed);
      var ok = list.length && passed === list.length && exOk;
      return el('div', { class: 'patch' + (ok ? ' got' : ''), role: 'img', 'aria-label': 'טלאי ' + p.title + ': ' + (ok ? 'הושג' : passed + ' מתוך ' + list.length + ' פרקים עברו') }, [
        el('span', { class: 'patch-svg', html: patch(p, i, ok) }), el('b', {}, short(p.title.replace(/^חלק\s+\S+\s*·\s*/, ''))), el('small', {}, ok ? 'הושג' : passed + '/' + list.length + ' פרקים' + (px && !(px.res && px.res.passed) ? ' + מבחן התרגול' : ''))]);
    });
    root.appendChild(section('badges', 'הישגים', el('span', { class: 'sec-side' }, got + ' מתוך ' + BADGES.length), [
      grid,
      el('div', { class: 'sec-h sub' }, [el('h3', {}, 'טלאי משימה'), el('span', { class: 'sec-side' }, 'טלאי לכל חלק בקורס: כל הפרקים שלו ומבחן התרגול של החלק')]),
      el('div', { class: 'patches' }, parts)
    ]));
  }

  /* ---------- how it is measured + export ---------- */
  function drawFoot() {
    var how = el('details', { class: 'me-how card' }, [
      el('summary', {}, 'איך זה נמדד?'),
      el('ul', {}, [
        el('li', {}, [el('b', {}, 'קריאה. '), 'תת-נושא נחשב "נקרא" אחרי שהוא היה באמצע המסך מספיק זמן ביחס לאורך שלו (בערך חצי מזמן קריאה רגיל). גלילה מהירה לא נספרת. המדידה התחילה בדצמבר 2026, ומה שנקרא לפני כן לא נספר.']),
        el('li', {}, [el('b', {}, 'זמן למידה. '), 'נספר רק כשהדף פתוח מולך ועשית משהו בשתי הדקות האחרונות, או כשסרטון מתנגן: בפרקים, במבחני התרגול ובמפגשי החזרות.']),
        el('li', {}, [el('b', {}, 'רמת הבנה. '), LEVELS.slice(1).map(function (L) { return L.t + ': ' + L.d; }).join(' ')]),
        el('li', {}, [el('b', {}, 'מדד הבנה. '), 'ממוצע של התשובה הראשונה לשאלות בתוך הטקסט, התוצאה הטובה במבחן התרגול של הנושא, חלק הנושא במבחן התרגול המסכם האחרון, והתוצאה כשלימדת את ריקי את הנושא. מבחני התרגול וריקי שווים פי 2 (תרגול עצמי עם ריקי, בלי בדיקת AI, שווה כמו השאלות בטקסט).']),
        el('li', {}, [el('b', {}, 'מבחני תרגול. '), 'כל המבחנים באתר הם לתרגול: מבחן התרגול בסוף כל נושא, המסכם בסוף כל פרק, וזה של כל חלק בקורס. התוצאה מחושבת במכשיר שלך, אפשר לנסות כמה פעמים, והיא אינה ציון רשמי בקורס.']),
        el('li', {}, [el('b', {}, 'חוזק זיכרון. '), 'הערכה של הסיכוי לשלוף רעיון היום. הוא יורד עם הזמן ועולה בכל חזרה מוצלחת, ולכן כל תחנה (3, 7, 14, 30 ימים) מחזיקה זמן רב יותר.'])
      ])
    ]);
    var exp = el('button', { class: 'btn ghost sm', type: 'button' }, [svg(IC.file), 'לשמור עותק של ההתקדמות']);
    exp.addEventListener('click', function () {
      var data = {}, k;
      try { for (var i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (k && k.indexOf('campus:') === 0) data[k] = JSON.parse(localStorage.getItem(k)); } } catch (e) { console.error(e); }
      var a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify({ course: M.id, saved: new Date().toISOString(), data: data }, null, 2)], { type: 'application/json' })), download: 'אפולו-ההתקדמות-שלי.json' });
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });
    root.appendChild(how);
    root.appendChild(el('div', { class: 'me-foot' }, [VIEW || !signedIn() ? null
      : el('p', {}, 'ההתקדמות נשמרת בחשבון שלך בקמפוס ועוברת איתך בין מכשירים. מפקדי הקורס שלך רואים את תוצאות התרגול ואת ההתקדמות.'), VIEW ? null : exp]));
  }

  /* Is this browser signed in to the campus? (campus/auth.js loads after this script, so read what it keeps here) */
  function signedIn() {
    try { for (var i = 0; i < localStorage.length; i++) if (/^sb-[a-z0-9]+-auth-token$/.test(localStorage.key(i) || '')) return true; } catch (e) { /* private mode */ }
    return false;
  }

  draw();
})();
