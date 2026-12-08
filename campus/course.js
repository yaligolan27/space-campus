/* Course page: hero, resume, daily streak and review sessions across chapters, opening video, and the stage map of all chapters.
   State lives in the browser (same keys the chapter engine writes). This is the reference implementation of the retention design;
   the full platform will own the real scheduler, notifications and commander views. */
(function () {
  'use strict';
  var C = window.COURSE, el = Campus.el, raw = Campus.raw, shuffle = Campus.shuffle;
  Campus.boot({ meta: { id: 'course-' + C.id, course_id: C.id }, questions: {} });
  var ROOT = '../', root = document.getElementById('course'), modal = document.getElementById('modal'), card = modal.querySelector('.modal-card');
  var DAYS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];
  function ch(id, k, d) { return raw.get('campus:' + id + ':' + k, d); }
  function chSet(id, k, v) { raw.set('campus:' + id + ':' + k, v); }
  function wd(d) { return ((d + 4) % 7 + 7) % 7; }               /* 0 = Sunday. Day 0 (1 Jan 1970) was a Thursday. */

  /* ---------- per-chapter state ---------- */
  function state(c) {
    var s = { c: c, built: !!c.built, topicsDone: 0, passed: false, stages: [], due: null, late: false, mastery: false, medal: null, strength: null, started: false };
    if (!c.built) return s;
    var done = ch(c.id, 'done', {}), exam = ch(c.id, 'exam', null), rv = ch(c.id, 'rv', null), t = Campus.today(), sched = c.review.schedule;
    s.pos = ch(c.id, 'pos', null); s.rv = rv; s.exam = exam;
    s.topicsDone = (c.topics || []).filter(function (x) { return done[x.id]; }).length;
    s.started = s.topicsDone > 0 || !!s.pos || Object.keys(ch(c.id, 'checks', {})).length > 0;
    s.passed = !!rv || !!(exam && exam.passed);
    if (rv) {
      var lastDay = rv.start, nDone = 0, firstSum = 0;
      sched.forEach(function (d, i) {
        var n = i + 1, st = 'locked', opens = rv.start + d;
        if (rv.done[n]) { st = 'done'; nDone++; lastDay = Math.max(lastDay, rv.done[n]); firstSum += (rv.first && rv.first[n] != null ? rv.first[n] : 1); }
        else if (t >= opens && (n === 1 || rv.done[n - 1])) { st = t - opens >= Math.max(3, d) ? 'late' : 'due'; if (!s.due) { s.due = n; s.late = st === 'late'; s.dueSince = opens; } }
        s.stages.push({ n: n, d: d, st: st, inDays: Math.max(1, opens - t) });
      });
      s.mastery = nDone === sched.length;
      s.medal = s.mastery && firstSum / sched.length >= 0.8 ? 'gold' : nDone >= 2 ? 'silver' : 'bronze';
      var half = [5, 10, 20, 45, 120][nDone];                       /* memory fades slower after every spaced retrieval */
      s.strength = Math.pow(0.5, Math.max(0, t - lastDay) / half);
    }
    return s;
  }

  /* ---------- streak ---------- */
  function streak() {
    var a = Campus.cstore.get('act', { days: {}, xp: 0 }), t = Campus.today(), n = 0, d = t, total = 0, best = 0, run = 0, k;
    function on(x) { return (a.days[x] || 0) >= 3; }
    var keys = Object.keys(a.days).map(Number).sort(function (x, y) { return x - y; });
    keys.forEach(function (x) { if (on(x)) total++; });
    if (keys.length) for (k = keys[0]; k <= t; k++) { if (on(k)) { run++; best = Math.max(best, run); } else if (wd(k) !== 5 && wd(k) !== 6) run = 0; }
    if (!on(d)) d--;
    for (; d > t - 3700; d--) { if (on(d)) n++; else if (wd(d) !== 5 && wd(d) !== 6) break; }
    return { n: n, best: Math.max(best, n), total: total, today: on(t), pts: a.days[t] || 0, xp: a.xp || 0, days: a.days, t: t };
  }

  /* ---------- review sessions ---------- */
  function stageItems(c, stage) { return c.review.items.filter(function (id) { var q = c.questions[id]; return q && q.review && q.review.stage === stage; }); }
  function buildSession(states) {
    var due = states.filter(function (s) { return s.due; }).sort(function (a, b) { return a.dueSince - b.dueSince; }).slice(0, 2), items = [];
    due.forEach(function (s) { shuffle(stageItems(s.c, s.due)).slice(0, due.length > 1 ? 6 : (s.c.review.sessionSize || 12)).forEach(function (id) { items.push({ q: s.c.questions[id], c: s.c, stage: s.due }); }); });
    return { kind: 'review', parts: due.map(function (s) { return { c: s.c, stage: s.due }; }), items: order(items) };
  }
  function buildMini(states) {
    var pool = [];
    states.filter(function (s) { return s.passed; }).forEach(function (s) { var top = s.rv ? Object.keys(s.rv.done).length : 0; s.c.review.items.forEach(function (id) { var q = s.c.questions[id]; if (q && q.review.stage <= Math.max(1, top)) pool.push({ q: q, c: s.c, stage: q.review.stage }); }); });
    return { kind: 'mini', parts: [], items: shuffle(pool).slice(0, 3) };
  }
  function order(items) {                                            /* two easy items first; an integrative item last */
    items = shuffle(items);
    items.sort(function (a, b) { return (a.q.level || 2) - (b.q.level || 2); });
    var head = items.slice(0, 2), rest = shuffle(items.slice(2)), i;
    for (i = 0; i < rest.length; i++) if ((rest[i].q.atoms || []).length > 1) { rest.push(rest.splice(i, 1)[0]); break; }
    return head.concat(rest);
  }
  function runSession(sess) {
    var queue = sess.items.slice(), total = queue.length, first = {}, seen = {}, n = 0;
    function step() {
      if (!queue.length) return end();
      var it = queue.shift(), key = it.c.id + ':' + (it.q.prompt || '').slice(0, 40); card.innerHTML = '';
      card.appendChild(el('div', { class: 'sess-top' }, [el('span', {}, (sess.kind === 'mini' ? 'מפגש מיני' : 'חזרה') + ' · נשארו ' + (queue.length + 1)), el('span', {}, 'פרק ' + it.c.n + ' · ' + it.c.title)]));
      var next = el('button', { class: 'btn', type: 'button', disabled: '' }, 'הבא');
      card.appendChild(Campus.renderQuestion(it.q, 'instant', function (ok) {
        if (!seen[key]) { n++; first[it.c.id] = first[it.c.id] || [0, 0]; first[it.c.id][1]++; if (ok) first[it.c.id][0]++; }
        seen[key] = 1;
        if (!ok) queue.splice(Math.min(queue.length, 3), 0, it);   /* successive relearning: a missed item returns until it is retrieved */
        next.disabled = false;
      }, 'שליפה מהזיכרון'));
      next.addEventListener('click', step); card.appendChild(next);
    }
    function end() {
      var t = Campus.today(), right = 0;
      Object.keys(first).forEach(function (id) { right += first[id][0]; });
      sess.parts.forEach(function (p) {
        var rv = ch(p.c.id, 'rv', null); if (!rv) return;
        rv.done[p.stage] = t; rv.first = rv.first || {}; rv.first[p.stage] = first[p.c.id] ? first[p.c.id][0] / first[p.c.id][1] : 1; rv.last = t; chSet(p.c.id, 'rv', rv);
      });
      Campus.bump(3, right * 10 + (sess.kind === 'review' ? 20 : 0));
      card.innerHTML = ''; card.appendChild(el('h3', {}, sess.kind === 'mini' ? 'המפגש הושלם' : 'החזרה הושלמה'));
      card.appendChild(el('p', {}, right + ' מתוך ' + total + ' נשלפו נכון בניסיון הראשון. פריטים שפספסת חזרו עד שנענו נכון.'));
      var st = streak(); card.appendChild(el('div', { class: 'streak' }, 'רצף: ' + st.n + (st.n === 1 ? ' יום' : ' ימים')));
      card.appendChild(el('button', { class: 'btn', type: 'button', style: 'margin-top:12px', onclick: function () { modal.classList.remove('open'); draw(); } }, 'חזרה למסלול'));
    }
    modal.classList.add('open'); step();
  }
  modal.addEventListener('click', function (e) { if (e.target === modal) { modal.classList.remove('open'); draw(); } });

  /* ---------- drawing ---------- */
  function draw() {
    var states = C.chapters.map(state), built = states.filter(function (s) { return s.built; });
    var nPassed = states.filter(function (s) { return s.passed; }).length, st = streak();
    var cur = built.filter(function (s) { return !s.passed; })[0] || null;
    var last = Campus.cstore.get('last', null), resume = cur;
    if (last) { var ls = built.filter(function (s) { return s.c.id === last.chapter; })[0]; if (ls && !ls.passed) resume = ls; }
    root.innerHTML = '';

    /* hero */
    var minutes = C.chapters.reduce(function (a, c) { return a + (c.minutes || 0); }, 0);
    var hero = el('section', { class: 'hero' }, [
      el('div', { class: 'hero-photo', style: 'background-image:url(' + ROOT + C.hero + ')' }),
      el('span', { class: 'hero-add' }, C.add || ''), el('h1', {}, C.name), el('p', { class: 'hero-goal' }, C.goal || ''),
      el('div', { class: 'hero-prog' }, [el('span', { class: 'bar' }, el('i', { style: 'width:' + (100 * nPassed / C.chapters.length) + '%' })), el('span', { html: '<b>' + nPassed + '/' + C.chapters.length + '</b> פרקים' })]),
      el('div', { class: 'hero-stats' }, [
        el('div', {}, [el('b', {}, String(st.n)), el('span', {}, 'ימי רצף')]),
        el('div', {}, [el('b', {}, String(st.xp)), el('span', {}, 'נקודות')]),
        el('div', {}, [el('b', {}, String(Math.round(minutes / 60))), el('span', {}, 'שעות למידה בקורס')])
      ]),
      el('span', { class: 'hero-cr' }, C.heroCredit || '')
    ]);
    root.appendChild(hero);

    /* resume */
    if (resume) {
      var pos = resume.pos, href = resume.c.href + (pos && pos.anchor ? '#' + pos.anchor : '');
      root.appendChild(el('a', { class: 'card resume-c', href: href }, [
        el('span', { class: 'rc-t' }, [el('small', {}, resume.started ? 'להמשיך מאיפה שעצרתי' : 'להתחיל ללמוד'),
          el('span', { class: 'rc-l', html: '<b>פרק ' + resume.c.n + ' · ' + resume.c.title + '</b>' + (pos && pos.title ? ' <span>· ' + pos.title + '</span>' : ' <span>· ' + (resume.c.guiding_question || '') + '</span>') })]),
        el('span', { class: 'rc-go', 'aria-hidden': 'true' }, '▶')]));
    }

    /* today + opening video */
    var two = el('div', { class: 'two' }), today = el('section', { class: 'card today' });
    today.appendChild(el('h3', {}, 'המשימה של היום'));
    var week = el('div', { class: 'week', 'aria-label': 'ימי הלמידה השבוע' }), sun = st.t - wd(st.t), i;
    for (i = 0; i < 7; i++) { var d = sun + i, on = (st.days[d] || 0) >= 3; week.appendChild(el('span', { class: (on ? 'on ' : '') + (d === st.t ? 'now ' : '') + (i >= 5 ? 'rest' : ''), title: i >= 5 ? 'יום שלא שובר רצף' : '' }, DAYS[i])); }
    today.appendChild(el('div', { class: 'streak-row' }, [el('div', { class: 'flame' }, [String(st.n), el('small', {}, 'ימי רצף · שיא ' + st.best)]), week]));
    var mission = el('div', { class: 'mission' }), dueStates = states.filter(function (s) { return s.due; });
    if (dueStates.length) {
      var sess = buildSession(states);
      mission.appendChild(el('p', { html: 'יש חזרה פתוחה: ' + sess.parts.map(function (p) { return 'פרק ' + p.c.n + ' (חזרה ' + p.stage + ')'; }).join(', ') + (dueStates.length > 2 ? ', ועוד ' + (dueStates.length - 2) : '') + '<small>' + sess.items.length + ' שאלות, 3 עד 5 דקות. זה מה ששומר את החומר בזיכרון.</small>' }));
      mission.appendChild(el('button', { class: 'btn', type: 'button', onclick: function () { runSession(sess); } }, 'להתחיל חזרה'));
    } else if (st.today) {
      mission.appendChild(el('p', { html: 'היום כבר נספר ברצף.<small>אפשר להמשיך ללמוד, או לחזור מחר.</small>' }));
    } else if (nPassed) {
      var mini = buildMini(states);
      mission.appendChild(el('p', { html: 'אין חזרה פתוחה היום.<small>מפגש מיני של 3 שאלות שומר על הרצף, וגם התקדמות בפרק הבא נספרת.</small>' }));
      if (mini.items.length) mission.appendChild(el('button', { class: 'btn ghost', type: 'button', onclick: function () { runSession(mini); } }, 'מפגש מיני'));
    } else {
      mission.appendChild(el('p', { html: 'כדי שהיום ייספר ברצף: לענות על 3 שאלות הבנה בפרק, או לסיים מבחן נושא.<small>ימי שישי ושבת לא שוברים רצף. צפייה בלבד לא נספרת, רק שליפה מהזיכרון.</small>' }));
      if (resume) mission.appendChild(el('a', { class: 'btn', href: resume.c.href }, 'ללמוד עכשיו'));
    }
    today.appendChild(mission); two.appendChild(today);
    var v = C.video || {}, cv = el('section', { class: 'card cv', id: 'video' }, el('h3', {}, (v.title || 'סרטון פתיחה לקורס') + (v.minutes ? ' · ' + v.minutes + ' דק׳' : '')));
    if (v.src) {
      var vid = el('video', { controls: '', preload: 'metadata', poster: v.poster || null, playsinline: '', 'webkit-playsinline': '' });
      vid.appendChild(el('source', { src: v.src, type: 'video/mp4' }));
      if (v.captions) vid.appendChild(el('track', { kind: 'captions', srclang: 'he', label: 'עברית', src: v.captions, default: '' }));
      var big = el('button', { class: 'vplay', type: 'button', 'aria-label': 'לנגן את סרטון הפתיחה' }, el('span', {}, ''));
      var vw = el('div', { class: 'vwrap' }, [vid, big]);
      var fail = el('p', { class: 'vfail', hidden: '' }, ['הסרטון לא נטען בדפדפן הזה. ', el('a', { href: v.src, target: '_blank', rel: 'noopener' }, 'לפתוח אותו ישירות')]);
      function showFail() { fail.hidden = false; big.hidden = true; }
      big.addEventListener('click', function () { big.hidden = true; var pr = vid.play(); if (pr && pr.catch) pr.catch(function () { big.hidden = false; }); });
      vid.addEventListener('play', function () { big.hidden = true; });
      vid.addEventListener('error', showFail);
      vid.querySelector('source').addEventListener('error', showFail);
      cv.appendChild(vw); cv.appendChild(fail);
      cv.appendChild(el('a', { class: 'vlink', href: v.src, target: '_blank', rel: 'noopener' }, 'לפתוח את הסרטון בחלון נפרד'));
    }
    else cv.appendChild(el('div', { class: 'ph' }, 'סרטון הפתיחה בהפקה.'));
    two.appendChild(cv); root.appendChild(two);
    if (location.hash === '#video' && !draw.jumped) { draw.jumped = 1; setTimeout(function () { cv.scrollIntoView({ block: 'center' }); }, 60); }

    /* path */
    (C.parts || [{ title: '', chapters: C.chapters.map(function (c) { return c.slug; }) }]).forEach(function (part) {
      var list = states.filter(function (s) { return part.chapters.indexOf(s.c.slug) >= 0; }); if (!list.length) return;
      root.appendChild(el('div', { class: 'part-h' }, [el('h2', {}, part.title), el('span', {}, part.sub || '')]));
      var box = el('div', { class: 'stations' });
      list.forEach(function (s) {
        var c = s.c, isCur = cur && cur.c.id === c.id, cls = 'st' + (s.passed ? ' done' : '') + (isCur ? ' cur' : '') + (s.built ? '' : ' soon');
        var side = el('span', { class: 'st-side' });
        if (!s.built) side.appendChild(el('span', { class: 'tag', style: 'background:var(--panel-3);color:var(--muted)' }, 'בקרוב'));
        else if (s.medal) side.appendChild(el('span', { class: 'medal ' + s.medal }, { bronze: 'ארד', silver: 'כסף', gold: 'זהב' }[s.medal]));
        else if (isCur) side.appendChild(el('span', { class: 'tag' }, 'עכשיו'));
        var meta = s.built ? (c.topics.length + ' נושאים · ' + c.sims + ' סימולציות · כ-' + (c.minutes || 90) + ' דק׳') : ('כ-' + (c.minutes || 90) + ' דק׳');
        var kids = [el('span', { class: 'st-n' }, s.passed ? '✓' : String(c.n)), el('span', { class: 'st-t' }, [el('b', {}, c.title), el('span', {}, c.guiding_question || ''), el('small', {}, meta)]), side];
        if (s.built && (s.started || s.passed)) {
          var mini = el('span', { class: 'mini' });
          mini.appendChild(el('i', { class: s.topicsDone === c.topics.length ? 'done' : '' }, 'נושאים ' + s.topicsDone + '/' + c.topics.length));
          mini.appendChild(el('i', { class: s.passed ? 'done' : '' }, 'מבחן מסכם' + (s.exam && s.exam.best != null ? ' ' + Math.round(s.exam.best * 100) : '')));
          (s.stages.length ? s.stages : c.review.schedule.map(function (d, k) { return { n: k + 1, d: d, st: 'locked', inDays: null }; })).forEach(function (g) {
            mini.appendChild(el('i', { class: g.st === 'locked' ? '' : g.st, title: g.st === 'late' ? 'המועד עבר מזמן, הזיכרון נחלש' : '' }, 'חזרה ' + g.n + (g.st === 'done' ? ' ✓' : g.st === 'locked' && s.rv && g.inDays ? ' · בעוד ' + g.inDays + ' ימים' : g.st === 'locked' ? ' · ' + g.d + ' ימים' : ' · פתוחה')));
          });
          mini.appendChild(el('i', { class: s.mastery ? 'done' : '' }, 'שליטה ★'));
          if (s.strength != null) mini.appendChild(el('span', { class: 'mem', title: 'חוזק הזיכרון יורד עם הזמן ועולה אחרי חזרה' }, ['חוזק זיכרון', el('span', { class: 'bar' }, el('i', { style: 'width:' + Math.round(s.strength * 100) + '%' }))]));
          kids.push(mini);
        }
        box.appendChild(el(s.built ? 'a' : 'div', { class: cls, href: s.built ? c.href : null }, kids));
      });
      if (part.exam) {                                               /* the graded exam that closes the part */
        var x = part.exam, res = raw.get('campus:' + x.id + ':exam', null), open = x.ready > 0, xs = el('span', { class: 'st-side' });
        if (res) xs.appendChild(el('span', { class: 'medal ' + (res.passed ? 'gold' : 'bronze') }, 'ציון ' + Math.round((res.best != null ? res.best : res.score) * 100)));
        else if (!open) xs.appendChild(el('span', { class: 'tag', style: 'background:var(--panel-3);color:var(--muted)' }, 'בקרוב'));
        else if (x.ready < x.of) xs.appendChild(el('span', { class: 'tag', style: 'background:var(--panel-3);color:var(--muted)' }, 'גרסה חלקית'));
        var note = !open ? 'ייפתח כשהפרקים של החלק יעלו' : x.ready < x.of ? 'בינתיים על ' + x.ready + ' מתוך ' + x.of + ' הפרקים של החלק. השאר ייכנסו כשיעלו.' : 'שאלות מכל הפרקים של החלק, מתחלפות בכל ניסיון';
        box.appendChild(el(open ? 'a' : 'div', { class: 'st exam-st' + (res && res.passed ? ' done' : '') + (open ? '' : ' soon'), href: open ? x.href : null }, [
          el('span', { class: 'st-n' }, res && res.passed ? '✓' : '★'),
          el('span', { class: 'st-t' }, [el('b', {}, x.title), el('span', {}, Math.min(x.count, x.pool || x.count) + ' שאלות · ' + x.minutes + ' דקות · ציון עובר ' + Math.round((x.pass || 0.7) * 100)), el('small', {}, note)]), xs]));
      }
      root.appendChild(box);
    });
    root.appendChild(el('div', { class: 'soon-row' }, [el('span', { class: 'av' }, 'ר'), el('span', {}, [el('small', {}, 'ריקי · בקרוב'), el('b', {}, 'מסבירים לריקי את הקורס'), 'היא שואלת איפה לא הבינה, ואתם רואים מה עוד לא ברור לכם. גם פודקאסט ומצגת לכל נושא יגיעו בהמשך.'])]));

    /* demo controls */
    var demo = el('div', { class: 'demo-row' }, 'בקרת הדגמה (לא חלק מהמוצר): ');
    demo.appendChild(el('button', { class: 'sim-btn', type: 'button', onclick: function () { Campus.cstore.set('dayOffset', Campus.cstore.get('dayOffset', 0) + 1); draw(); } }, 'קפוץ יום קדימה'));
    demo.appendChild(el('button', { class: 'sim-btn', type: 'button', onclick: function () { if (cur) { chSet(cur.c.id, 'rv', { start: Campus.today(), done: {}, first: {}, streak: 0, last: null }); chSet(cur.c.id, 'exam', { score: 1, best: 1, day: Campus.today(), passed: true }); Campus.bump(3, 100); draw(); } } }, 'סמן שעברתי את הפרק הנוכחי'));
    demo.appendChild(el('span', {}, 'היום בהדגמה: +' + Campus.cstore.get('dayOffset', 0) + ' ימים'));
    root.appendChild(demo);
  }
  draw();
})();
