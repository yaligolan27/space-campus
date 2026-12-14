/* Part exam page: a timed practice exam for one part of a course (practice: the result is not an official course grade). The questions are sampled from the exam pools of the part's
   chapters, the same number from every chapter and spread over its topics, so every attempt is a different exam.
   The result is stored under campus:<exam id>:exam as { score, best, passed, day } with score and best between 0 and 1:
   the same shape the chapter exam writes, so the course page and the commander dashboard read both the same way. */
(function () {
  'use strict';
  var D = JSON.parse(document.getElementById('exam-data').textContent), X = D.exam;
  var el = Campus.el, shuffle = Campus.shuffle, raw = Campus.raw;
  Campus.boot({ meta: { id: X.id, course_id: D.course.id }, questions: D.questions });
  var root = document.getElementById('exam'), KEY = 'campus:' + X.id + ':exam', pass = X.pass || 0.7;
  var ready = D.chapters.filter(function (c) { return c.built && c.pool.length; });
  var poolSize = ready.reduce(function (a, c) { return a + c.pool.length; }, 0), count = Math.min(X.count, poolSize);
  var NOTE = 'לתרגול בלבד. התוצאה אינה ציון רשמי בקורס.';         /* the same line the chapter engine shows under every quiz and exam */
  function pct(x) { return Math.round(x * 100); }
  function chLabel(c) { return 'פרק ' + c.n + ' · ' + c.title; }

  /* the same number of questions from every chapter; inside a chapter, one topic after another */
  function sample() {
    var order = shuffle(ready.slice()), quota = {}, left = count, i = 0, out = [], guard = 0;
    order.forEach(function (c) { quota[c.id] = 0; });
    while (left > 0 && guard++ < 10000) { var c = order[i++ % order.length]; if (quota[c.id] < c.pool.length) { quota[c.id]++; left--; } }
    ready.forEach(function (c) {
      var by = {}, keys, got = [];
      shuffle(c.pool).forEach(function (id) { var t = (D.questions[id] || {}).topic || '_'; (by[t] = by[t] || []).push(id); });
      keys = shuffle(Object.keys(by));
      while (got.length < quota[c.id] && keys.some(function (k) { return by[k].length; })) keys.forEach(function (k) { if (got.length < quota[c.id] && by[k].length) got.push(by[k].pop()); });
      out.push({ c: c, ids: shuffle(got) });
    });
    return out;                                                    /* in chapter order: the exam follows the course */
  }

  function head(sub) {
    root.innerHTML = '';
    root.appendChild(el('div', { class: 'chapter-kicker' }, D.course.name + ' · ' + D.part.title));
    root.appendChild(el('h1', { class: 'exam-title' }, X.title));
    if (sub) root.appendChild(el('p', { class: 'exam-sub' }, sub));
  }

  function home() {
    var last = raw.get(KEY, null);
    head('מבחן תרגול בזמן מוגבל, על כל הפרקים של החלק.');
    var box = el('section', { class: 'exam part-exam' });
    if (!ready.length) {
      box.appendChild(el('p', {}, 'מבחן התרגול ייפתח כשהפרקים של החלק יעלו.'));
      box.appendChild(el('a', { class: 'btn ghost', href: '../index.html#exam-' + D.part.id }, 'חזרה למפת הקורס'));
      root.appendChild(box); return;
    }
    box.appendChild(el('div', { class: 'exam-facts' }, [
      el('div', {}, [el('b', {}, String(count)), el('span', {}, 'שאלות')]),
      el('div', {}, [el('b', {}, String(X.minutes)), el('span', {}, 'דקות')]),
      el('div', {}, [el('b', {}, String(pct(pass))), el('span', {}, 'כדי לעבור')])
    ]));
    box.appendChild(el('p', {}, 'השאלות נדגמות מכל פרקי החלק, אותו מספר מכל פרק, ומתחלפות בכל ניסיון. המשוב מוצג רק בסוף: תוצאה, פירוט לפי פרק, והפניה להסבר של כל שאלה שלא נענתה נכון.'));
    var ul = el('ul', { class: 'exam-chapters' });
    D.chapters.forEach(function (c) {
      if (c.built && c.pool.length) ul.appendChild(el('li', {}, el('a', { href: c.href }, chLabel(c))));
      else ul.appendChild(el('li', { class: 'soon' }, chLabel(c) + ' · ייכנס למבחן התרגול כשהפרק יעלה'));
    });
    box.appendChild(ul);
    if (last) box.appendChild(el('p', { class: 'exam-last', html: 'התוצאה האחרונה שלך: <b>' + pct(last.score) + '</b> · התוצאה הטובה ביותר: <b>' + pct(last.best != null ? last.best : last.score) + '</b>' + (last.passed ? ' <span class="badge pass">עברת</span>' : '') }));
    box.appendChild(el('button', { class: 'btn', type: 'button', onclick: run }, last ? 'מבחן תרגול נוסף (שאלות אחרות)' : 'התחל מבחן תרגול'));
    box.appendChild(el('p', { class: 'practice-note' }, NOTE));
    root.appendChild(box);
    window.scrollTo(0, 0);
  }

  function run() {
    if (Campus.graded && Campus.graded('part_exam', { part_exam: X.grading })) return runServer();
    var groups = sample(), cards = [], left = X.minutes * 60, total = left, over = false, armed = false, n = 0;
    if (Campus.study) Campus.study(X.id);                           /* active exam time counts as study time (progress page) */
    head(null);
    var bar = el('div', { class: 'exam-bar' }), timer = el('span', { class: 'timer', 'aria-live': 'off' }), prog = el('span', { class: 'exam-prog' });
    bar.appendChild(timer); bar.appendChild(prog); root.appendChild(bar);
    var box = el('section', { class: 'exam part-exam' });
    groups.forEach(function (g) {
      g.ids.forEach(function (id) { n++; var c = Campus.renderQuestion(D.questions[id], 'exam', null, 'שאלה ' + n + ' · פרק ' + g.c.n); c._c = g.c; cards.push(c); box.appendChild(c); });
    });
    var warn = el('p', { class: 'exam-warn', 'aria-live': 'polite' });
    var send = el('button', { class: 'btn', type: 'button' }, 'הגש');
    box.appendChild(warn); box.appendChild(send); root.appendChild(box);
    function answered() { return cards.filter(function (c) { return c._value !== undefined; }).length; }
    function sync() { prog.textContent = 'נענו ' + answered() + ' מתוך ' + cards.length; }
    box.addEventListener('click', function () { setTimeout(sync, 0); }); box.addEventListener('input', sync); sync();
    send.addEventListener('click', function () {
      var miss = cards.length - answered();
      if (miss && !armed) { armed = true; warn.textContent = (miss === 1 ? 'נשארה שאלה אחת' : 'נשארו ' + miss + ' שאלות') + ' בלי תשובה. לחיצה נוספת תגיש את מבחן התרגול כמו שהוא.'; send.textContent = 'הגש בכל זאת'; return; }
      finish();
    });
    function tick() {
      if (over) return;
      timer.textContent = 'זמן שנותר: ' + Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2);
      timer.classList.toggle('low', left <= 120);
      if (left-- <= 0) finish(); else setTimeout(tick, 1000);
    }
    tick(); window.scrollTo(0, 0);

    function finish() {
      if (over) return; over = true;
      var right = 0, by = {}, wrong = [], used = Math.min(total, total - left);
      cards.forEach(function (c) { var k = c._c.id; by[k] = by[k] || { c: c._c, r: 0, n: 0 }; by[k].n++; if (c._value) { right++; by[k].r++; } else wrong.push(c); });
      var s = right / cards.length, ok = s >= pass, prev = raw.get(KEY, null);
      raw.set(KEY, { score: s, day: Campus.today(), best: Math.max(s, (prev && prev.best) || 0), passed: ok || !!(prev && prev.passed) });
      Campus.bump(3, right * 10 + (ok ? 150 : 0));
      if (Campus.study) Campus.study(null);
      var hk = 'campus:' + X.id + ':hist', h = raw.get(hk, {}) || {}, hl = (h.exam || []).concat([{ d: Campus.today(), s: s, c: Object.keys(by).reduce(function (o, k) { o[k] = [by[k].r, by[k].n]; return o; }, {}) }]);
      h.exam = hl.slice(-12); raw.set(hk, h);                      /* attempt history for the progress page */
      head(null);
      var res = el('section', { class: 'exam part-exam' });
      res.appendChild(el('div', { class: 'score' }, ['תוצאה: ' + pct(s) + ' ', el('span', { class: 'badge ' + (ok ? 'pass' : 'fail') }, ok ? 'עברת' : 'עוד לא')]));
      res.appendChild(el('p', {}, right + ' תשובות נכונות מתוך ' + cards.length + ' · ' + Math.max(1, Math.round(used / 60)) + ' דקות מתוך ' + X.minutes + ' · עוברים מ-' + pct(pass)));
      res.appendChild(el('p', { class: 'practice-note' }, NOTE));
      var tb = el('table', { class: 'breakdown' }); tb.appendChild(el('tr', {}, [el('th', {}, 'פרק'), el('th', {}, 'נכון')]));
      var weak = [];
      ready.forEach(function (c) { var g = by[c.id]; if (!g) return; if (g.r / g.n < 0.6) weak.push(c); tb.appendChild(el('tr', {}, [el('td', {}, el('a', { href: c.href }, chLabel(c))), el('td', {}, g.r + ' מתוך ' + g.n)])); });
      res.appendChild(tb);
      if (weak.length) res.appendChild(el('p', { class: 'exam-weak' }, 'כדאי לחזור קודם אל: ' + weak.map(function (c) { return 'פרק ' + c.n; }).join(', ') + '.'));
      if (wrong.length) {
        res.appendChild(el('h4', { style: 'margin-top:18px' }, 'שאלות לחזרה'));
        wrong.forEach(function (c) {
          var q = c._q, d = el('div', { class: 'q' }), ans = '';
          if (q.type === 'numeric') ans = 'התשובה: ' + q.answer + ' ' + (q.unit || '') + '. ';
          else (q.options || []).forEach(function (o) { if (o.correct) ans = 'התשובה: ' + o.text + '. '; });
          d.appendChild(el('div', { class: 'q-kicker' }, 'פרק ' + c._c.n + (c._value === undefined ? ' · לא נענתה' : '')));
          d.appendChild(el('div', { class: 'q-prompt', html: q.prompt }));
          d.appendChild(el('div', { class: 'q-fb', html: ans + (q.explanation || '') + (q.anchor ? ' <a href="' + c._c.href + '#' + q.anchor + '">להסבר בפרק ←</a>' : '') }));
          res.appendChild(d);
        });
      }
      res.appendChild(el('div', { class: 'q-row', style: 'margin-top:14px' }, [
        el('button', { class: 'btn', type: 'button', onclick: run }, 'מבחן תרגול נוסף (שאלות אחרות)'),
        el('a', { class: 'btn ghost', href: '../index.html#exam-' + D.part.id }, 'חזרה למפת הקורס')
      ]));
      root.appendChild(res); window.scrollTo(0, 0);
    }
  }
  /* The same exam, checked by the server (docs/practice-exams.md): the server picks the questions (the same number from
     every chapter), keeps the clock, so a reload continues the same attempt, saves the answers as they are given, and
     computes the result. The page has no answer keys; feedback comes back from the server only after submitting. */
  function runServer() {
    var byId = {}; ready.forEach(function (c) { byId[c.id] = c; }); D.chapters.forEach(function (c) { byId[c.id] = byId[c.id] || c; });
    head(null);
    root.appendChild(el('p', { class: 'q-wait' }, 'מכין את המבחן…'));
    Campus.serverCall('attempt_start', { p_assessment: X.id }).then(function (A) {
      var cards = [], left = A.seconds_left != null ? A.seconds_left : X.minutes * 60, over = false, sending = false, armed = false, dirty = false, saving = null;
      if (Campus.study) Campus.study(X.id);
      head(null);
      if (A.resumed) root.appendChild(el('p', { class: 'srv-note' }, 'ממשיכים את המבחן שהתחלת: אותן שאלות, והתשובות שכבר נשמרו.'));
      var bar = el('div', { class: 'exam-bar' }), timer = el('span', { class: 'timer', 'aria-live': 'off' }), prog = el('span', { class: 'exam-prog' });
      bar.appendChild(timer); bar.appendChild(prog); root.appendChild(bar);
      var box = el('section', { class: 'exam part-exam' });
      (A.items || []).forEach(function (it, i) {
        var c = byId[it.unit] || { id: it.unit, n: '?', href: '#' };
        var card = Campus.renderQuestion(D.questions[it.unit + ':' + it.q], 'exam', null, 'שאלה ' + (i + 1) + ' · פרק ' + c.n, { v: it.v });
        card._c = c; card._it = it; cards.push(card); box.appendChild(card);
        if (A.answers && A.answers[it.id] && card._restore) card._restore(A.answers[it.id]);
      });
      var warn = el('p', { class: 'exam-warn', 'aria-live': 'polite' }), send = el('button', { class: 'btn', type: 'button' }, 'הגש');
      box.appendChild(warn); box.appendChild(send); root.appendChild(box);
      dirty = false;
      function answered() { return cards.filter(function (c) { return !!c._answer; }).length; }
      function answers() { var o = {}; cards.forEach(function (c) { if (c._answer) o[c._it.id] = c._answer; }); return o; }
      function sync() { prog.textContent = 'נענו ' + answered() + ' מתוך ' + cards.length; }
      box.addEventListener('click', function () { dirty = true; setTimeout(sync, 0); }); box.addEventListener('input', function () { dirty = true; sync(); }); sync();
      function save() { if (over || !dirty || saving) return; dirty = false; saving = Campus.serverCall('attempt_save', { p_attempt: A.attempt, p_answers: answers() }).then(function () { saving = null; }, function () { saving = null; dirty = true; }); }
      var saver = setInterval(save, 15000);
      send.addEventListener('click', function () {
        var miss = cards.length - answered();
        if (miss && !armed) { armed = true; warn.textContent = (miss === 1 ? 'נשארה שאלה אחת' : 'נשארו ' + miss + ' שאלות') + ' בלי תשובה. לחיצה נוספת תגיש את מבחן התרגול כמו שהוא.'; send.textContent = 'הגש בכל זאת'; return; }
        finish();
      });
      function tick() {
        if (over) return;
        var l = Math.max(left, 0);
        timer.textContent = 'זמן שנותר: ' + Math.floor(l / 60) + ':' + ('0' + (l % 60)).slice(-2);
        timer.classList.toggle('low', l <= 120);
        if (left-- <= 0) finish(); else setTimeout(tick, 1000);
      }
      tick(); window.scrollTo(0, 0);
      function finish() {
        if (over || sending) return; sending = true; send.disabled = true; warn.textContent = 'מגיש ובודק…';
        Campus.serverCall('attempt_submit', { p_attempt: A.attempt, p_answers: answers() }).then(function (R) { over = true; clearInterval(saver); show(R); }, function () {
          sending = false; send.disabled = false;
          warn.textContent = 'לא הצלחנו להגיש. התשובות שנשמרו לא אבדו: כדאי לבדוק את החיבור וללחוץ שוב על "הגש".';
        });
      }
      function show(R) {
        var s = +R.score || 0, ok = !!R.passed, prev = raw.get(KEY, null), by = {}, used = A.started_at ? Math.round((Date.now() - Date.parse(A.started_at)) / 1000) : 0;
        Object.keys(R.breakdown || {}).forEach(function (k) { by[k] = R.breakdown[k]; });
        raw.set(KEY, { score: s, day: Campus.today(), best: Math.max(s, (prev && prev.best) || 0), passed: ok || !!(prev && prev.passed) });
        Campus.bump(3, (R.right || 0) * 10 + (ok ? 150 : 0));
        if (Campus.study) Campus.study(null);
        var hk = 'campus:' + X.id + ':hist', h = raw.get(hk, {}) || {}, hl = (h.exam || []).concat([{ d: Campus.today(), s: s, c: by }]);
        h.exam = hl.slice(-12); raw.set(hk, h);                    /* attempt history for the progress page */
        head(null);
        var res = el('section', { class: 'exam part-exam' });
        res.appendChild(el('div', { class: 'score' }, ['תוצאה: ' + pct(s) + ' ', el('span', { class: 'badge ' + (ok ? 'pass' : 'fail') }, ok ? 'עברת' : 'עוד לא')]));
        res.appendChild(el('p', {}, (R.right || 0) + ' תשובות נכונות מתוך ' + (R.total || 0) + ' · ' + Math.max(1, Math.min(X.minutes, Math.round(used / 60))) + ' דקות מתוך ' + X.minutes + ' · עוברים מ-' + pct(pass)));
        res.appendChild(el('p', { class: 'srv-note' }, 'התשובות נבדקו בשרת' + (R.late ? ', ונספרו רק אלה שנשמרו עד סוף הזמן.' : '.')));
        res.appendChild(el('p', { class: 'practice-note' }, NOTE));
        var tb = el('table', { class: 'breakdown' }); tb.appendChild(el('tr', {}, [el('th', {}, 'פרק'), el('th', {}, 'נכון')]));
        var weak = [];
        ready.forEach(function (c) { var g = by[c.id]; if (!g) return; if (g[0] / g[1] < 0.6) weak.push(c); tb.appendChild(el('tr', {}, [el('td', {}, el('a', { href: c.href }, chLabel(c))), el('td', {}, g[0] + ' מתוך ' + g[1])])); });
        res.appendChild(tb);
        if (weak.length) res.appendChild(el('p', { class: 'exam-weak' }, 'כדאי לחזור קודם אל: ' + weak.map(function (c) { return 'פרק ' + c.n; }).join(', ') + '.'));
        var wrong = (R.items || []).filter(function (x) { return !x.correct; });
        if (wrong.length) {
          res.appendChild(el('h4', { style: 'margin-top:18px' }, 'שאלות לחזרה'));
          wrong.forEach(function (x) {
            var c = byId[x.unit] || { n: '?', href: '#' }, q = Campus.formOf(D.questions[x.unit + ':' + x.q] || {}, x.v), d = el('div', { class: 'q' });
            d.appendChild(el('div', { class: 'q-kicker' }, 'פרק ' + c.n + (x.answered ? '' : ' · לא נענתה')));
            d.appendChild(el('div', { class: 'q-prompt', html: q.prompt || '' }));
            d.appendChild(el('div', { class: 'q-fb', html: Campus.keyText(q, x.key) + (x.exp || '') + (q.anchor ? ' <a href="' + c.href + '#' + q.anchor + '">להסבר בפרק ←</a>' : '') }));
            res.appendChild(d);
          });
        }
        res.appendChild(el('div', { class: 'q-row', style: 'margin-top:14px' }, [
          el('button', { class: 'btn', type: 'button', onclick: run }, 'מבחן תרגול נוסף (שאלות אחרות)'),
          el('a', { class: 'btn ghost', href: '../index.html#exam-' + D.part.id }, 'חזרה למפת הקורס')
        ]));
        root.appendChild(res); window.scrollTo(0, 0);
      }
    }, function (e) {
      head(null);
      var box = el('section', { class: 'exam part-exam' }); root.appendChild(box);
      Campus.serverTrouble(box, e, runServer);
    });
  }
  home();
})();
