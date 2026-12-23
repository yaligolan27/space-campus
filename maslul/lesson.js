/* The screen of a lesson: a picture that fills the screen, and beside it a few words at a time that move it (the user,
   2026-12-23: one design for the whole campus, the content of the courses included, beautiful, tidy, fun, with no
   cognitive load).

   A chapter is read in parts of about three minutes, one part on a screen: #/lesson/<chapter>/<L1>/s<part>; its opening
   (/open) and its summary (/sum) are the same screen. A part is a line of moments (lessons/<course>/<chapter>.json, written
   by tools/build_lessons.py): a few lines, and the picture that belongs to them, which is a simulation in the state that the
   lines speak about, or the photograph of the chapter.
     On a computer the picture stands still and the words pass beside it, one moment lit at a time.
     On a phone the picture stands under the bar and the words pass below it. What is taller than the room below (a question,
     a table) passes over the picture.
   Reading moves the picture. So does a hand on it, and what the hand did stays until the text speaks about another state.

   All the simulations of the chapter live in one frame, the stage (?stage, engine/campus.js), which is loaded once and stays
   while the reader goes from part to part. So a move inside the chapter never draws this screen again: go() changes the
   words only.

   This file draws and listens. What a learner did is written by app.js, through the kit (K) that chapterScreen() hands over. */
(function () {
  'use strict';
  var STACK = '(max-width:620px), (max-aspect-ratio:1/1)';      /* the picture above the words; the same line in lesson.css */
  var BAR = 52;                                                 /* the height of the bar there */
  var HINT = 'maslul:les-hint';                                 /* the reader has already scrolled a lesson, on this browser */

  function open(app, K) {
    var esc = K.esc, ic = K.ic, pk = K.pk, ch = K.ch, D = K.data;
    var mq = matchMedia(STACK), calm = matchMedia('(prefers-reduced-motion: reduce)');
    var at = null, ps = [], els = [], cur = -1, t0 = Date.now(), raf = 0, ro = null, gone = false, wait = 0;
    var checks = {}, vids = {};
    (pk.sections || []).forEach(function (x) { if (x.check) checks[x.id] = x.check; });
    (pk.videos || []).forEach(function (v) { vids[v.id] = v; });

    app.innerHTML = '<div class="les"><div class="player les-page">' +
      '<div class="les-scene"><div class="les-bg"><img src="' + esc(K.photo) + '" alt="" decoding="async"></div>' +
        '<iframe class="les-stage" title="ההדגמה שמלווה את הקריאה" src="' + esc(K.stage) + '"></iframe>' +
        '<div class="les-film" hidden></div><div class="les-say" role="status"></div>' +
        '<button type="button" class="les-shut" data-full="0">' + ic('x') + '<span>לחזור לקריאה</span></button></div>' +
      '<header class="les-top"><a class="les-back backbtn" href="' + esc(K.close) + '" title="ההתקדמות נשמרת">' + ic('chev', 'flip') + '<span>' + esc(K.backTo) + '</span></a>' +
        '<button type="button" class="les-at" data-toc aria-expanded="false" aria-controls="toc" title="תוכן הפרק"></button>' +
        '<button type="button" class="les-w" data-gl-toggle aria-pressed="false" aria-controls="gl">מונחים</button></header>' +
      '<main class="les-col" id="main"></main></div>' +
      '<div class="toc-scrim" data-toc hidden></div><aside class="toc" id="toc" aria-label="תוכן הפרק" hidden></aside>' + K.glossary() + '</div>';
    var root = app.querySelector('.les'), page = root.querySelector('.les-page'), scene = root.querySelector('.les-scene'), frame = root.querySelector('.les-stage');
    var film = root.querySelector('.les-film'), sayEl = root.querySelector('.les-say'), col = root.querySelector('.les-col'), toc = root.querySelector('.toc'), atBtn = root.querySelector('.les-at');

    /* ---------- the stage: which simulation is seen, and in what state ---------- */
    var S = { on: false, now: '', left: {}, want: {}, next: null };      /* left: simulation -> the state the text left it in, as a string */
    function post(m) { m.campusStage = 1; try { frame.contentWindow.postMessage(m, '*'); } catch (e) { /* not loaded yet */ } }
    function show(v, s) {
      if (!S.on) { S.next = [v, s]; return; }
      var k = s ? JSON.stringify(s) : '', was = S.left[v];
      if (S.now === v && was === k) return;                      /* nothing new is said about it: it stays as the learner left it */
      post({ show: v, state: was === k ? null : s, ms: S.now === v ? 900 : 0, fresh: !s && !!was });
      S.now = v; S.left[v] = k;
    }
    function onMsg(e) {
      var d = e.data || {}; if (d.campusStage !== 1 || e.source !== frame.contentWindow) return;
      if (d.ready) { S.on = true; page.classList.add('staged'); if (mine().length) post({ ready: mine() }); if (S.next) { var n = S.next; S.next = null; show(n[0], n[1]); } }
      if (d.want && d.want !== S.want[d.sim]) { S.want[d.sim] = d.want; size(); }
      if (d.touch) { sayEl.innerHTML = d.say || ''; page.classList.toggle('saying', !!d.say); }
      if (d.open) full(true);
      if (d.key) key(d.key, d.shift);
    }
    window.addEventListener('message', onMsg);
    function mine() { var seen = {}; ps.forEach(function (p) { if (p.pic && p.pic.v) seen[p.pic.v] = 1; }); return Object.keys(seen); }      /* the simulations of this part */
    function full(on) {                                          /* a phone: the simulation on the whole screen, with everything it has */
      page.classList.toggle('full', on); post({ full: !!on });
      document.documentElement.style.overflow = on ? 'hidden' : '';
      var b = on ? scene.querySelector('.les-shut') : null; if (b) b.focus({ preventScroll: true });
    }

    /* ---------- the passages of a screen ----------
       A passage: {h: html, pic: null (the photograph) or {v, s}, q: a question, guess, film: a video, cls, wire(el)} */
    function picOf(m) { var v = m.on || m.v; return v ? { v: v, s: m.s || null } : null; }
    /* a remark that waits closed, as one line under the words it belongs to */
    function closed(m) {
      var n = m.k === 'more' ? m.n : m.k === 'note' ? (/^\s*<div class="xaside[^"]*"><p><b class="xa-l">([^<]*)<\/b>/.exec(m.h) || [])[1] : '';
      if (!n || (m.k === 'note' && !/^(פישטנו|הבדל מספר הקורס)$/.test(n))) return '';
      return fold(n === 'פישטנו' ? 'מה פישטנו כאן' : n === 'הבדל מספר הקורס' ? 'מה שונה בספר הקורס' : n, m.h);
    }
    function fold(n, h) { return '<details class="les-more"><summary>' + ic('chev') + '<span>' + esc(n) + '</span></summary><div class="les-in-more">' + h + '</div></details>'; }
    function read(ms) {
      var out = [];
      (ms || []).forEach(function (m) {
        if (/^\s*<div class="xstop"/.test(m.h || '')) return;      /* "a good place to stop": every part ends with one */
        var c = closed(m), last = out[out.length - 1], q;
        if (c && last && !last.q) { last.h += c; return; }
        if (m.k === 'ask' || m.k === 'guess') {
          q = m.k === 'ask' ? checks[m.q.slice(6)] : guesses(m.q);
          if (q) out.push({ q: q, guess: m.k === 'guess', pic: m.k === 'guess' ? null : picOf(m) });
          return;
        }
        out.push({ h: c || m.h, k: c ? 'more' : m.k, pic: picOf(m) });
      });
      return out;
    }
    function guesses(id) {                                       /* "guess:<n>": the n-th guess of the topic that is open */
      var L = lesson(at.key), n = +id.slice(6), i = 0, got = null;
      ((L && L.deep && L.deep.blocks) || []).forEach(function (b) { if (b.t === 'guess') { if (i === n) got = b.q; i++; } });
      return got;
    }
    function lesson(key) { return (pk.lessons || []).filter(function (l) { return l.id === key; })[0]; }
    function mins(n) { return K.minText(Math.max(1, Math.round(n))); }
    function hours(m) { return m < 75 ? K.minText(m) : m < 105 ? 'כשעה וחצי' : 'כ-' + Math.round(m / 30) / 2 + ' שעות'; }
    function len(v) { var m = /^(\d+):(\d\d)$/.exec(v.length || ''); return m ? mins(+m[1] + m[2] / 60) : ''; }
    function title(t, sub, big) { return (sub ? '<p class="les-of">' + esc(sub) + '</p>' : '') + '<h1' + (big ? ' class="big"' : '') + '>' + esc(t) + '</h1>'; }
    function filmPass(head, v, line, skip) {
      return { h: head + '<p>' + line + '</p><div class="les-two"><button type="button" class="go" data-play>' + ic('play') + '<span>לצפות</span></button><button type="button" class="lnk" data-down>' + esc(skip) + '</button></div>', film: v, pic: null };
    }
    /* the head of a screen: its title, with its film when it has one, else with the first words themselves */
    function headed(head, list, v, line, skip, name) {
      if (v && v.file) {
        list.unshift(filmPass(head, v, line, skip));
        if (name && list[1] && !list[1].q) list[1].h = '<h2>' + esc(name) + '</h2>' + list[1].h;
      } else if (list[0] && list[0].h && !/^<(div class="x|details)/.test(list[0].h)) list[0].h = head + (name ? '<h2>' + esc(name) + '</h2>' : '') + list[0].h;
      else list.unshift({ h: head, pic: null });
      return list;
    }
    function screenOf(key, n) {
      var i = ch.lessons.map(function (l) { return l.id; }).indexOf(key), T = D.topics[key], L = ch.lessons[i], list;
      if (key === 'open') {
        list = headed(title(D.open.q || ch.n, K.chapterName, true), read(D.open.m), (pk.stageVideos || {}).open, 'הפתיחה של הפרק בסרטון' + ofLen((pk.stageVideos || {}).open) + '.', 'לקרוא במקום');
        if ((pk.cans || []).length) list.push({ h: '<h2>בסוף הפרק תדעו</h2><ul class="les-can">' + pk.cans.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>', pic: null });
        list.push({ h: '<h2>' + esc(ch.lessons.length + ' נושאים, ' + hours(ch.lessons.reduce(function (a, L) { return a + L.min; }, 0))) + '</h2><p>אפשר לעצור אחרי כל חלק, והמקום נשמר.</p>' + two(K.href(ch.lessons[0].id), 'לנושא הראשון', K.close, 'לעצור כאן'), pic: null, cls: 'les-end' });
        return { list: list, name: 'פתיחת הפרק', n: 0, of: 0 };
      }
      if (key === 'sum') {
        list = [];
        D.sum.forEach(function (x) { var r = read(x.m); if (x.n && r[0] && r[0].h) r[0].h = '<h2>' + esc(x.n) + '</h2>' + r[0].h; list = list.concat(r); });
        list = headed(title('סיכום הפרק', K.chapterName, true), list, (pk.stageVideos || {}).sum, 'כל הפרק בסרטון' + ofLen((pk.stageVideos || {}).sum) + '.', 'לקרוא במקום');
        if (D.src) { var e = list[list.length - 1]; if (e.q) list.push(e = { h: '', pic: null }); e.h += fold('מקורות להעמקה', D.src); }
        list.push({ h: exam(K.exam()), pic: null, cls: 'les-end' });
        return { list: list, name: 'סיכום הפרק', n: 0, of: 0 };
      }
      var P = T.parts, of = P.length + 1;
      n = Math.max(1, Math.min(of, n || 1));
      if (n === of) return { list: topicEnd(key, T, i), name: 'סיכום הנושא', n: n, of: of };
      var p = P[n - 1]; list = read(p.m);
      if (n === 1) {
        var v = (lesson(key) || {}).video; v = v && vids[v.id];
        list = headed(title(T.q || L.n, 'נושא ' + (i + 1) + ': ' + L.n, true), list, v, 'כל הנושא בסרטון' + ofLen(v) + '. מי שמכיר את החומר יכול לצפות, ולעבור ישר <a class="les-a" href="' + K.href(key, of) + '">לבוחן</a>.', 'לשיעור עצמו', p.n);
      } else list = headed(title(p.n), list);
      var nx = P[n];
      list.push({ h: nx ? '<h2>' + esc(nx.n) + '</h2><p>החלק הבא, ' + esc(mins(nx.min)) + '. אפשר גם לעצור כאן, והמקום נשמר.</p>' + two(K.href(key, n + 1), 'להמשיך', K.close, 'לעצור כאן')
                        : '<h2>זה היה החלק האחרון</h2><p>נשארו מה שלוקחים מהנושא ובוחן קצר.</p>' + two(K.href(key, of), 'להמשיך', K.close, 'לעצור כאן'), pic: 'stay', cls: 'les-end' });
      return { list: list, name: p.n, n: n, of: of };
    }
    function ofLen(v) { var l = v && len(v); return l ? ' של ' + l : ''; }
    function two(href, a, href2, b) { return '<div class="les-two"><a class="go" href="' + esc(href) + '">' + esc(a) + '</a>' + (href2 ? '<a class="lnk" href="' + esc(href2) + '">' + esc(b) + '</a>' : '') + '</div>'; }
    function exam(x) {                                           /* the practice exam: open, or the topics that are still missing before it */
      var nx = x.next, on = nx ? '<a class="lnk" href="' + esc(x.nextHref(nx)) + '">' + esc('לפרק הבא: ' + nx.short) + '</a>' : '';
      if (x.missing.length) return '<h2>מבחן התרגול של הפרק</h2><p>' + esc('הוא נפתח אחרי הבוחן של כל נושא. ' + (x.missing.length === 1 ? 'נשאר נושא אחד:' : 'נשארו ' + x.missing.length + ' נושאים:')) + '</p><ul class="les-can">' +
        x.missing.map(function (L) { return '<li><a class="les-a" href="' + esc(K.href(L.id)) + '">' + esc(L.n) + '</a></li>'; }).join('') + '</ul>';
      return '<h2>מבחן התרגול של הפרק</h2><p>' + esc(x.passed ? 'עברת' + (x.was ? ': ' + x.was : '') + '. אפשר לנסות שוב, עם שאלות אחרות.' : (x.was ? 'התוצאה האחרונה: ' + x.was + '. ' : x.n + ' שאלות על כל הפרק. ') + 'עוברים מ-70.') + '</p>' +
        '<div class="les-two">' + (x.passed && nx ? '<a class="go" href="' + esc(x.nextHref(nx)) + '">' + esc('לפרק הבא: ' + nx.short) + '</a><a class="lnk" href="' + esc(x.href) + '">למבחן שוב</a>' : '<a class="go" href="' + esc(x.href) + '">למבחן</a>' + on) + '</div>';
    }
    /* what closes a topic: what to take, what to recall, the short quiz, and the way to the next topic */
    function topicEnd(key, T, i) {
      var out = [];
      T.end.forEach(function (m) {
        if (m.k === 'take') out.push({ h: '<h1>מה לקחת מהנושא</h1>' + m.h, k: 'take', pic: null });
        else if (m.k === 'recall') out.push({ h: '<h2>לנסות מהזיכרון</h2>' + m.h, k: 'recall', pic: null });
      });
      out.push({ h: '<div class="les-quiz"></div>', cls: 'les-end', pic: null, wire: function (el) { quiz(el.querySelector('.les-quiz'), key, i, (T.end.filter(function (m) { return m.k === 'next'; })[0] || {}).h || ''); } });
      if (!/^<h1/.test(out[0].h)) out[0].h = '<h1>סוף הנושא</h1>' + out[0].h;
      return out;
    }

    /* ---------- the short quiz of a topic ----------
       One question at a time, with a way back to change an answer; nothing is marked and no result is shown until the last
       one is sent (the user, 2026-12-20). Then the result, and every question with its answer. */
    function quiz(box, key, i, bridge) {
      var L = lesson(key), T = L.test || {}, forms = T.forms || [], r = K.rec(key), form = forms.length ? forms[(r.mtries || 0) % forms.length] : null, nx = ch.lessons[i + 1];
      var onward = two(nx ? K.href(nx.id) : K.href('sum'), nx ? 'לנושא הבא' : 'לסיכום הפרק', K.close, 'לעצור כאן');
      if (!form) {
        box.innerHTML = '<h2>' + (r.done ? 'הנושא הושלם' : 'סיימת לקרוא?') + '</h2><p>' + bridge + '</p>' + (r.done ? onward : '<div class="les-two"><button type="button" class="go" data-fin>סיימתי את הנושא</button></div>');
        var fb = box.querySelector('[data-fin]'); if (fb) fb.addEventListener('click', function () { K.finish(i, 0, 0, true); quiz(box, key, i, bridge); drawToc(); });
        return;
      }
      var prev = r.test && r.test.of ? 'בפעם הקודמת: ' + r.test.score + ' מתוך ' + r.test.of + (r.test.pass ? ', עברת. ' : '. ') : '';
      var Qs = form.map(function (q) { return K.Question(q); }), k = 0, card;
      box.innerHTML = '<h2>בוחן קצר</h2><p>' + esc(prev + form.length + ' שאלות, אחת בכל פעם. אפשר לחזור ולשנות תשובה, והתוצאה בסוף. עוברים מ-' + T.pass + ' נכונות.') + '</p><div class="les-two"><button type="button" class="go" data-start>להתחיל</button>' + (r.done ? '<a class="lnk" href="' + esc(nx ? K.href(nx.id) : K.href('sum')) + '">' + (nx ? 'לנושא הבא' : 'לסיכום הפרק') + '</a>' : '') + '</div>';
      box.querySelector('[data-start]').addEventListener('click', function () { box.innerHTML = '<div class="ck bq-q" id="bqQ"></div>'; card = box.firstChild; draw(); });
      function put(Q, el) {                                      /* the answer chosen before, back on the screen */
        if (Q.picked == null) return;
        if (Q.q.type === 'mcq') [].forEach.call(el.querySelectorAll('[data-opt]'), function (x) { var on = +x.getAttribute('data-opt') === Q.picked; x.classList.toggle('sel', on); x.setAttribute('aria-checked', String(on)); });
        else { var inp = el.querySelector('.numin input'); if (inp) inp.value = Q.picked; }
      }
      function draw() {
        var Q = Qs[k], last = k === form.length - 1, qh, nb, inp;
        card.setAttribute('data-bq', k);
        card.innerHTML = '<p class="les-of">' + esc('שאלה ' + (k + 1) + ' מתוך ' + form.length) + '</p><div class="q">' + Q.html() + '</div>' +
          '<div class="les-two"><button type="button" class="go" data-bqa="next"' + (Q.picked == null ? ' disabled' : '') + '>' + (last ? 'סיום הבוחן' : 'לשאלה הבאה') + '</button>' + (k ? '<button type="button" class="lnk" data-bqa="back">לשאלה הקודמת</button>' : '') + '</div>';
        qh = card.querySelector('.q'); nb = card.querySelector('[data-bqa="next"]');
        Q.wire(qh, function () { nb.disabled = Q.picked == null; }); put(Q, qh);
        nb.addEventListener('click', function () { turn(1); });
        if (k) card.querySelector('[data-bqa="back"]').addEventListener('click', function () { turn(-1); });
        inp = qh.querySelector('.numin input'); if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && Q.picked != null) { e.preventDefault(); turn(1); } });
        focusOn(card.querySelector('.q-t')); center(els.length - 1);
      }
      function turn(d) { if (d > 0 && Qs[k].picked == null) return; if (d > 0 && k === form.length - 1) { end(); return; } k = Math.max(0, k + d); draw(); }
      function end() {
        var right, pass, on = nx ? 'לנושא הבא' : 'לסיכום הפרק', to = esc(nx ? K.href(nx.id) : K.href('sum'));
        Qs.forEach(function (Q) { Q.check(false); });
        right = Qs.filter(function (Q) { return Q.ok; }).length; pass = right >= T.pass;
        K.finish(i, right, form.length, pass);
        box.innerHTML = '<h1 class="big num les-score ' + (pass ? 'ok' : 'no') + '">' + right + ' מתוך ' + form.length + '</h1><p>' + esc(pass ? 'הנושא הושלם. ' + K.passed : 'עוברים מ-' + T.pass + '. כדאי לעבור על התשובות ולנסות שאלות אחרות.') + '</p>' + (pass && bridge ? '<p>' + bridge + '</p>' : '') +
          '<div class="les-two">' + (pass ? '<a class="go" href="' + to + '">' + on + '</a><button type="button" class="lnk" data-again>לנסות שוב</button>' : '<button type="button" class="go" data-again>לנסות שוב</button><a class="lnk" href="' + to + '">' + on + '</a>') +
          (K.riki ? '<a class="lnk" href="' + esc(K.riki(i)) + '">ללמד את ריקי את הנושא</a>' : '') + '</div>' +
          fold('השאלות והתשובות', Qs.map(function (Q, j) { return '<div class="ck bq-q" data-bq="' + j + '"><p class="les-of">' + esc('שאלה ' + (j + 1) + ' מתוך ' + form.length) + '</p><div class="q">' + Q.html() + '</div><div class="ck-f"></div></div>'; }).join(''));
        Qs.forEach(function (Q, j) {
          var el = box.querySelector('[data-bq="' + j + '"]'), qh = el.querySelector('.q');
          Q.wire(qh); put(Q, qh); Q.check(false); el.querySelector('.ck-f').innerHTML = K.feedback(Q.ok, Q.why(), false); el.classList.add(Q.ok ? 'ok' : 'no');
        });
        drawToc(); bar();
        box.querySelector('[data-again]').addEventListener('click', function () { quiz(box, key, i, bridge); box.querySelector('[data-start]').click(); });
        focusOn(box.querySelector('h1')); center(els.length - 1);
      }
    }

    /* ---------- the bar and the contents ---------- */
    function bar() {
      var s = at.scr, h = '';
      atBtn.innerHTML = '<span class="les-n">' + (s.of ? s.n === s.of ? 'סיכום הנושא' : 'חלק ' + s.n + ' מתוך ' + (s.of - 1) : esc(s.name)) + ic('chev') + '</span>';
      if (s.of) { for (var i = 1; i <= s.of; i++) h += '<i class="' + (i < s.n ? 'd' : i === s.n ? 'c' : '') + '"></i>'; atBtn.innerHTML += '<span class="les-seg" aria-hidden="true">' + h + '</span>'; }
      fill();
    }
    function fill() { var c = atBtn.querySelector('.les-seg .c'); if (c) c.style.setProperty('--f', ((cur + 1) / Math.max(1, ps.length)).toFixed(3)); }
    function drawToc() {
      function row(key, name, sub, done, inner) {
        var on = at.key === key;
        return '<li class="' + (on ? 'on' : '') + (done ? ' done' : '') + '"><a href="' + esc(K.href(key)) + '"' + (on && !inner ? ' aria-current="step"' : '') + '><i>' + (done ? ic('check') : '') + '</i><span>' + esc(name) + '</span>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</a>' + (inner || '') + '</li>';
      }
      toc.innerHTML = '<button type="button" class="lnk" data-toc>' + ic('x') + '<span>לסגור</span></button><h2>' + esc(K.chapterName) + '</h2><ol>' +
        row('open', 'פתיחת הפרק', '', K.opened()) +
        ch.lessons.map(function (L) {
          var P = (D.topics[L.id] || {}).parts || [], here = at.key === L.id;
          return row(L.id, L.n, mins(L.min), !!K.rec(L.id).done, here ? '<ol>' + P.map(function (p, j) { return part(L.id, j + 1, p.n); }).join('') + part(L.id, P.length + 1, 'סיכום הנושא ובוחן') + '</ol>' : '');
        }).join('') + row('sum', 'סיכום הפרק ומבחן תרגול', '', K.closed()) + '</ol>' + K.media() + '<div class="toc-foot"><a class="lnk" href="' + esc(K.close) + '">לכל הפרקים</a>' + K.sound() + '</div>';
      function part(key, n, name) { return '<li><a href="' + esc(K.href(key, n)) + '"' + (at.scr.n === n ? ' aria-current="step"' : '') + '>' + esc(name) + '</a></li>'; }
    }
    function tocOpen(on) {
      if (on === !toc.hidden) return;
      toc.hidden = !on; root.querySelector('.toc-scrim').hidden = !on; atBtn.setAttribute('aria-expanded', String(on));
      if (on) { K.closeWords(); var c = toc.querySelector('[aria-current]') || toc.querySelector('a'); c.focus({ preventScroll: true }); c.scrollIntoView({ block: 'nearest' }); }
      else if (toc.contains(document.activeElement)) atBtn.focus({ preventScroll: true });
    }

    /* ---------- the place of the reader ---------- */
    function stacked() { return mq.matches; }
    function size() {                                            /* the picture above the words is one height for the whole part, so nothing jumps between moments */
      var w = mine().map(function (v) { return S.want[v] || 0; }), known = !w.length || Math.min.apply(null, w) > 0;
      if (w.length && known) page.style.setProperty('--want', Math.max.apply(null, w) + 'px');
      if (known) { clearTimeout(wait); page.classList.remove('sizing'); }
      tall();
    }
    function room() { var h = innerHeight - BAR; return stacked() && !page.classList.contains('plain') ? h - scene.offsetHeight : h - 24; }
    function tall() { var r = room() - 20, s = stacked() && !page.classList.contains('plain'); els.forEach(function (e) { e.classList.toggle('over', s && e.firstChild.offsetHeight > r); }); }
    function line() { return stacked() && !page.classList.contains('plain') ? innerHeight - room() * 0.56 : innerHeight * (stacked() ? 0.58 : 0.5); }      /* where the eye is */
    function spot() {
      raf = 0; if (gone || !els.length) return;
      var y = line(), best = 0, bd = 1e9;
      if (window.scrollY >= 8) els.forEach(function (e, k) { var r = e.getBoundingClientRect(), d = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0; if (d < bd) { bd = d; best = k; } });
      here(best);
    }
    function onScroll() {
      if (page.classList.contains('saying')) page.classList.remove('saying');
      if (!raf) raf = requestAnimationFrame(spot);
    }
    function here(i) {
      if (i === cur) return;
      if (cur >= 0 && i > cur) hinted();
      cur = i; els.forEach(function (e, k) { e.classList.toggle('on', k === i); e.classList.toggle('was', k < i); });
      var p = ps[i], x = p.pic === 'stay' ? stay(i) : p.pic;
      page.classList.toggle('photo', !x); page.classList.toggle('filmed', !!p.film);
      if (!p.film && film.querySelector('video')) stopFilm();
      if (x) show(x.v, p.st || null);
      fill();
    }
    function stay(i) { while (i-- > 0) if (ps[i].pic && ps[i].pic !== 'stay') return ps[i].pic; return null; }
    function center(i, how) {
      var r = els[i].firstChild.getBoundingClientRect(), rm = room(), top = innerHeight - rm;
      var by = r.height > rm - 30 ? r.top - (stacked() ? BAR : top) - 20 : r.top + r.height / 2 - line();
      window.scrollBy({ top: by, behavior: how || (calm.matches ? 'auto' : 'smooth') });
    }
    function step(d) { center(Math.max(0, Math.min(ps.length - 1, cur + d))); }
    function focusOn(el) { if (el) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); } }
    var hint = null;
    try { hint = !localStorage.getItem(HINT); } catch (e) { hint = false; }
    function hinted() { if (!hint) return; hint = false; page.classList.remove('hinting'); try { localStorage.setItem(HINT, '1'); } catch (e) { /* private window */ } }

    /* ---------- the film of a topic or a chapter ---------- */
    function filmBox(v) {
      film.hidden = !v; if (!v) { film.innerHTML = ''; return; }
      film.innerHTML = '<button type="button" data-play aria-label="' + esc('לצפות בסרטון: ' + v.n) + '">' + (v.poster ? '<img src="' + esc(v.poster) + '" alt="">' : '') + '<span class="les-play">' + ic('play') + '</span></button>';
      film._v = v;
    }
    function play() {
      var v = film._v; if (!v) return;
      if (!film.querySelector('video')) film.innerHTML = '<video controls playsinline' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + ' src="' + esc(v.file) + '"></video>';
      var el = film.querySelector('video'), pr = el.play(); if (pr && pr.catch) pr.catch(function () { /* the controls are there */ });
      if (stacked()) window.scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
    }
    /* a video that is only hidden keeps its connection to the server; six of them and the next chapter waits */
    function stopFilm() { var v = film.querySelector('video'); if (!v) return; try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { /* already gone */ } filmBox(film._v); }

    /* ---------- a word that is pressed opens its meaning in place, under the words it stands in ---------- */
    function word(x) {
      if (!col.contains(x)) return false;
      var d = K.tipOf(x), into = x.closest('p, li, td, .les-in'), was = root.querySelector('.les-def'), same = was && was._x === x, b; if (!d || !into) return true;
      if (/^(LI|TD)$/.test(into.tagName)) into = into.closest('ol, ul, table');
      if (was) { was._x.setAttribute('aria-expanded', 'false'); was._x.classList.remove('on'); was.remove(); }
      if (same) return true;
      b = document.createElement('div'); b.className = 'les-def'; b._x = x;
      b.innerHTML = '<p><b>' + esc(d.t) + '</b>' + (d.en ? ' <bdi dir="ltr">' + esc(d.en) + '</bdi>' : '') + '</p><p>' + esc(d.d) + '</p>' +
        (d.own ? '<button type="button" class="lnk" data-gl="' + esc(d.own.id) + '">' + (d.own.v ? 'למילון, עם ציור' : 'למילון') + '</button>' : d.href ? '<a class="lnk" href="' + esc(d.href) + '">' + esc('מוסבר בפרק ' + d.from.num + ': ' + d.from.short) + '</a>' : '');
      into.insertAdjacentElement('afterend', b); x.classList.add('on'); x.setAttribute('aria-expanded', 'true');
      var low = b.getBoundingClientRect().bottom - innerHeight + 24; if (low > 0) window.scrollBy({ top: low, behavior: calm.matches ? 'auto' : 'smooth' });      /* all of it is seen */
      return true;
    }

    /* ---------- a screen of the chapter ---------- */
    function go(key, n) {
      stopFilm(); tocOpen(false); K.closeWords(); if (page.classList.contains('full')) full(false);
      at = { key: key, n: n || 0 }; at.scr = screenOf(key, n); at.n = at.scr.n; ps = at.scr.list; cur = -1;
      var left = {}, before = '';
      col.innerHTML = ps.map(function (p, i) {
        var x = p.pic && p.pic !== 'stay' ? p.pic : null, k;
        if (x) { if (x.s) left[x.v] = x.s; p.st = left[x.v] || null; }
        else if (p.pic === 'stay' && stay(i)) p.st = left[stay(i).v] || null;
        k = p.pic === 'stay' ? before : x ? x.v + JSON.stringify(p.st) : '';
        var c = 'les-p' + (i && k === before ? ' near' : '') + (p.q ? ' les-ask' : '') + (p.film ? ' film' : '') + (p.k ? ' k-' + p.k : '') + (p.cls ? ' ' + p.cls : ''); before = k;
        return '<section class="' + c + '"><div class="les-in">' + (p.q ? '<div class="ck' + (p.guess ? ' guess' : '') + '"></div>' : p.h) + '</div></section>';
      }).join('');
      els = [].slice.call(col.children);
      page.classList.toggle('plain', !mine().length); page.classList.remove('saying', 'filmed'); page.classList.toggle('hinting', !!hint && ps.length > 1);
      clearTimeout(wait); page.classList.toggle('sizing', stacked()); wait = setTimeout(function () { page.classList.remove('sizing'); }, 900);   /* size() ends it */
      filmBox((ps.filter(function (p) { return p.film; })[0] || {}).film || null);
      K.mark(col);
      ps.forEach(function (p, i) {
        if (p.q) K.ask(els[i].querySelector('.ck'), p.q, !!at.scr.of && !p.guess);
        if (p.wire) p.wire(els[i]);
      });
      [].forEach.call(col.querySelectorAll('.xeq'), fit);
      if (S.on && mine().length) post({ ready: mine() });
      if (ro) ro.disconnect();
      if (window.ResizeObserver) { ro = new ResizeObserver(function () { tall(); if (!raf) raf = requestAnimationFrame(spot); }); els.forEach(function (e) { ro.observe(e.firstChild); }); }
      bar(); drawToc(); size();
      window.scrollTo(0, 0); spot();
      focusOn(col.querySelector('h1, h2'));
      K.arrived(key, at.n, at.scr.of);
    }
    function fit(e) {                                            /* a formula is large, and as wide as the column at most */
      var m = e.querySelector('math'); if (!m) return; m.style.fontSize = '';
      var k = (e.clientWidth - 4) / m.getBoundingClientRect().width; if (k < 1) m.style.fontSize = Math.max(0.5, k * 0.98) + 'em';
    }

    function onClick(e) {
      var t = e.target.closest && e.target; if (!t) return;
      var a = t.closest('a.apx-set'), b;
      if (a && col.contains(a)) {
        e.preventDefault(); var st = null; try { st = JSON.parse(a.getAttribute('data-state')); } catch (er) { return; }
        page.classList.remove('photo'); var v = a.getAttribute('data-sim');
        post({ show: v, state: st, ms: 900 }); S.now = v; if (!(v in S.left)) S.left[v] = '';
        return;
      }
      if (t.closest('[data-toc]')) { tocOpen(toc.hidden); return; }
      if (t.closest('.toc a[href]')) { tocOpen(false); return; }
      if (t.closest('[data-play]')) { play(); return; }
      if (t.closest('[data-down]')) { step(1); return; }
      if ((b = t.closest('[data-full]'))) full(b.getAttribute('data-full') === '1');
    }
    function onKey(e) {
      if (e.key !== 'Escape' && (e.altKey || e.ctrlKey || e.metaKey || (e.target.closest && e.target.closest('input,textarea,button,a,summary,select,video,[role="button"],[role="radio"],.gl')))) return;
      if (key(e.key, e.shiftKey)) e.preventDefault();
    }
    /* the arrows, the space bar and the page keys go from one passage to the next; also when the hand is on the simulation (the stage sends them) */
    function key(k, shift) {
      if (k === 'Escape') { if (page.classList.contains('full')) full(false); else tocOpen(false); return false; }
      var d = k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !shift) ? 1 : k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && shift) ? -1 : 0, r;
      if (!d || cur < 0 || !toc.hidden || page.classList.contains('full')) return false;
      r = els[cur].firstChild.getBoundingClientRect();
      if (d > 0 ? r.bottom > innerHeight - 10 || cur === ps.length - 1 : r.top < BAR || cur === 0) return false;      /* there is more of this one to read: the page rolls as it always does */
      step(d); return true;
    }
    function onSize() { size(); [].forEach.call(col.querySelectorAll('.xeq'), fit); onScroll(); }
    root.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onSize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!gone) onSize(); });
    K.words();

    return {
      go: go, word: word,
      time: function () { var m = Math.min((Date.now() - t0) / 60000, 60); if (m >= 0.5) t0 = Date.now(); return m; },      /* minutes since it was last asked, once there is something to write */
      end: function () {
        gone = true; stopFilm(); clearTimeout(wait); if (ro) ro.disconnect(); if (raf) cancelAnimationFrame(raf);
        document.documentElement.style.overflow = '';
        document.removeEventListener('keydown', onKey, true); window.removeEventListener('message', onMsg); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onSize);
      }
    };
  }
  window.CampusLesson = { open: open };
})();
