/* The screen of a lesson: one thing at a time, on a picture that fills the screen, with one button that is always in the same
   place (the user, 2026-12-23: one design that takes the best of the three proposals; a deep lesson with no cognitive load).

   A chapter is read in steps of about three minutes, one step on a screen: #/lesson/<chapter>/<L1>/s<step>; its opening
   (/open) and its summary (/sum) are the same screen. Every step has the same four beats, and the bar shows them:
     מנחשים    a question about a real case, on a photograph. Nobody is measured by it.
     מנסים     what really happens: the simulation, in the state that shows the answer, and one thing to try by hand
     מבינים    a few short sentences, and the simulation follows them
     מיישמים   one question on a new case, with the explanation at once
   A step is a line of passages (lessons/<course>/<chapter>.json, written by tools/build_lessons.py). One passage is on the
   screen, with the picture that belongs to it: a photograph, or a simulation in the state that the words speak about.
     On a computer the words stand beside the picture. On a phone they stand under it, at the foot, and what is taller than
     the room there grows up over the picture.
   The button, the arrow keys, the wheel and a swipe all turn to the next passage. A hand on the simulation moves it too, and
   what the hand did stays until the words speak about another state.

   All the simulations of the chapter live in one frame, the stage (?stage, engine/campus.js), which is loaded once and stays
   while the reader goes from step to step. So a move inside the chapter never draws this screen again: go() changes the
   words only.

   This file draws and listens. What a learner did is written by app.js, through the kit (K) that chapterScreen() hands over. */
(function () {
  'use strict';
  var STACK = '(max-width:620px), (max-aspect-ratio:1/1)';      /* the words at the foot of the picture; the same line in lesson.css */
  var BEATS = ['מנחשים', 'מנסים', 'מבינים', 'מיישמים'];

  function open(app, K) {
    var esc = K.esc, ic = K.ic, pk = K.pk, ch = K.ch, D = K.data;
    var mq = matchMedia(STACK), at = null, ps = [], els = [], cur = -1, t0 = Date.now(), gone = false, wait = 0, toQuiz = false;
    var checks = {}, vids = {};
    (pk.sections || []).forEach(function (x) { if (x.check) checks[x.id] = x.check; });
    (pk.videos || []).forEach(function (v) { vids[v.id] = v; });

    app.innerHTML = '<div class="les"><div class="les-page photo">' +
      '<div class="les-scene"><div class="les-bg"></div>' +
        '<iframe class="les-stage" title="ההדגמה שמלווה את הקריאה" src="' + esc(K.stage) + '"></iframe>' +
        '<div class="les-say" role="status"></div>' +
        '<button type="button" class="les-shut" data-full="0">' + ic('x') + '<span>לחזור לקריאה</span></button></div>' +
      '<header class="les-top"><a class="les-back backbtn" href="' + esc(K.close) + '" title="ההתקדמות נשמרת">' + ic('chev', 'flip') + '<span>' + esc(K.backTo) + '</span></a>' +
        '<button type="button" class="les-at" data-toc aria-expanded="false" aria-controls="toc" title="תוכן הפרק"></button>' +
        '<button type="button" class="les-w" data-gl-toggle aria-pressed="false" aria-controls="gl">' + ic('book') + '<span>מונחים</span></button></header>' +
      '<div class="les-side"><main class="les-col" id="main"></main><div class="les-foot"></div></div></div>' +
      '<div class="les-film" role="dialog" aria-modal="true" hidden></div>' +
      '<div class="toc-scrim" data-toc hidden></div><aside class="toc" id="toc" aria-label="תוכן הפרק" hidden></aside>' + K.glossary() + '</div>';
    var root = app.querySelector('.les'), page = root.querySelector('.les-page'), scene = root.querySelector('.les-scene'), side = root.querySelector('.les-side'), frame = root.querySelector('.les-stage'), bg = root.querySelector('.les-bg');
    var film = root.querySelector('.les-film'), sayEl = root.querySelector('.les-say'), col = root.querySelector('.les-col'), footEl = root.querySelector('.les-foot'), toc = root.querySelector('.toc'), atBtn = root.querySelector('.les-at');
    function stacked() { return mq.matches; }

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
      if (d.wheel) wheel(d.wheel);
    }
    window.addEventListener('message', onMsg);
    function mine() { var seen = {}; ps.forEach(function (p) { if (p.pic) seen[p.pic.v] = 1; }); return Object.keys(seen); }      /* the simulations of this step */
    function full(on) {                                          /* a phone: the simulation on the whole screen, with everything it has */
      page.classList.toggle('full', on); post({ full: !!on });
      var b = on ? scene.querySelector('.les-shut') : null; if (b) b.focus({ preventScroll: true });
    }
    /* the picture above the words is one height for the whole step, so nothing jumps from passage to passage */
    function size() {
      var w = mine().map(function (v) { return S.want[v] || 0; }), known = !w.length || Math.min.apply(null, w) > 0;
      if (w.length && known) page.style.setProperty('--want', Math.max.apply(null, w) + 'px');
      if (known) { clearTimeout(wait); page.classList.remove('sizing'); }
      if (cur >= 0) give();
    }
    /* the photograph: the one of the question that is asked, else the one of the topic, else the one of the chapter. One turns
       into the next, and the one before leaves only when the new one is there */
    function photo(src) {
      var last = bg.lastElementChild, was = [].slice.call(bg.children), im;
      if (last && last.getAttribute('src') === src) return;
      function there() { im.className = 'on'; setTimeout(function () { was.forEach(function (o) { o.remove(); }); }, 700); }
      im = new Image(); im.alt = ''; im.src = src; bg.appendChild(im);
      if (!last) im.className = 'on'; else if (im.decode) im.decode().then(there, there); else im.onload = im.onerror = there;
    }

    /* ---------- the passages of a screen ----------
       A passage: {h: html, k: its kind, pic: null (a photograph, img) or {v, s}, b: its beat, q: a question, more: folds under
       it, wire(el), acts(): its buttons when they are not the usual ones, back(): what the way back does inside it} */
    function lesson(key) { return (pk.lessons || []).filter(function (l) { return l.id === key; })[0]; }
    function mins(n) { return K.minText(Math.max(1, Math.round(n))); }
    function hours(m) { var h = Math.round(m / 30) / 2; return m < 75 ? K.minText(m) : h === 1.5 ? 'כשעה וחצי' : h === 2 ? 'כשעתיים' : 'כ-' + h + ' שעות'; }
    function len(v) { var m = v && /^(\d+):(\d\d)$/.exec(v.length || ''); return m ? ', ' + mins(+m[1] + m[2] / 60) : ''; }
    function guessOf(id) {                                       /* "guess:<n>": the n-th guess of the topic that is open */
      var L = lesson(at.key), n = +id.slice(6), i = 0, got = null;
      ((L && L.deep && L.deep.blocks) || []).forEach(function (b) { if (b.t === 'guess') { if (i === n) got = b.q; i++; } });
      return got;
    }
    function fold(n, h) { return '<details class="les-more"><summary>' + ic('chev') + '<span>' + esc(n) + '</span></summary><div class="les-in-more">' + h + '</div></details>'; }
    /* a remark that waits closed, as one line under the words it belongs to */
    function closed(m) {
      var n = m.k === 'more' ? m.n : m.k === 'note' ? (/^\s*<div class="xaside[^"]*"><p><b class="xa-l">([^<]*)<\/b>/.exec(m.h) || [])[1] : '';
      if (!n || (m.k === 'note' && !/^(פישטנו|הבדל מספר הקורס)$/.test(n))) return '';
      return fold(n === 'פישטנו' ? 'מה פישטנו כאן' : n === 'הבדל מספר הקורס' ? 'מה שונה בספר הקורס' : n, m.h);
    }
    function picOf(m) { var v = m.on || m.v; return v ? { v: v, s: m.s || null } : null; }
    /* two short moments about the same picture are one passage */
    function joins(a, b, lim) {
      if (!a || a.k !== 'say' || a.more || a.w + b.w + (stacked() ? 0 : 5) > lim || !a.pic !== !b.pic) return false;      /* 5: a new paragraph opens a line */
      return !a.pic || (a.pic.v === b.pic.v && (!a.pic.s || !b.pic.s || JSON.stringify(a.pic.s) === JSON.stringify(b.pic.s)));
    }
    /* a worked example, or a long list: a few lines at a time, evenly. The name of an example stands over each page, and "now you",
       the same calculation on another case, is a page of its own and the learner's part of the step */
    function dealt(m, lim) {
      var box = document.createElement('div'), out = [], parts = [{ n: '', li: [], sum: 0 }], list = m.k === 'list', tag = 'ol';
      function weigh(el) { return el.textContent.trim().split(/\s+/).length; }
      box.innerHTML = m.h;
      [].forEach.call(list ? box.children : box.firstElementChild.children, function (el) {
        var many = /^[OU]L$/.test(el.tagName), P = parts[parts.length - 1];
        if (el.className === 'xb-h') { parts.push({ n: el.textContent, you: /^עכשיו אתם/.test(el.textContent), li: [], sum: 0 }); return; }
        if (many) tag = el.tagName.toLowerCase();
        [].forEach.call(many ? el.children : [el], function (x, i) {
          var w = weigh(x.querySelector('summary') || x) + (many ? 5 : 0);      /* a line of a list never fills its row */
          P.li.push({ h: x.outerHTML, i: many ? i + 1 : 0, w: w }); P.sum += w;
        });
      });
      parts.forEach(function (P) {
        var room = lim * (list ? 1 : 0.8), n = P.you ? 1 : Math.ceil(P.sum / room), fit = P.sum / n, pages;      /* a fifth is for the name */
        function deal(max) {
          var r = [[]], w = 0;
          P.li.forEach(function (x) { if (w && w + x.w > max) { r.push([]); w = 0; } r[r.length - 1].push(x); w += x.w; });
          return r;
        }
        if (!P.li.length) return;
        for (pages = deal(fit); pages.length > n && fit < room; pages = deal(fit)) fit += 2;
        pages.forEach(function (g, i) {
          var h = P.n ? '<p class="xb-h' + (i ? ' on' : '') + '"><b>' + esc(P.n) + '</b></p>' : '', open = false;
          g.forEach(function (x) {
            if (x.i && !open) h += '<' + tag + (tag === 'ol' ? ' start="' + x.i + '"' : ' class="xlist"') + '>'; else if (!x.i && open) h += '</' + tag + '>';
            open = !!x.i; h += x.h;
          });
          out.push({ k: m.k, you: P.you, h: '<div class="xworked">' + h + (open ? '</' + tag + '>' : '') + '</div>', w: P.sum, pic: picOf(m) });
        });
      });
      return out;
    }
    /* Nothing of the text is left out or shortened: it is only divided. A passage holds as many words as fit beside the picture
       with no rolling, and on a phone as many as leave the picture its room */
    function holds() { return stacked() ? 46 : innerHeight < 700 ? 70 : innerHeight < 800 ? 90 : 115; }
    function read(ms) {
      var out = [], lim = holds(), why = null;                   /* why: the explanation of a guess, when it waits for the line to try */
      function end() { if (why) { out.push(why); why = null; } return out[out.length - 1]; }
      (ms || []).forEach(function (m) {
        if (/^\s*<div class="xstop"/.test(m.h || '')) return;      /* "a good place to stop": every step ends with one */
        var c = closed(m), last = out[out.length - 1], q, p;
        if (c && last) { last = end(); last.more = (last.more || '') + c; return; }
        if (m.k === 'try' && last && last.k === 'see') { last.h += m.h; return; }
        last = end();
        if (m.k === 'guess') {
          if (!(q = guessOf(m.q))) return;
          p = { k: 'guess', q: q, src: m.pic || '', pic: null }; out.push(p, { k: 'see', of: p, h: '', pic: picOf(m) });
          if (m.v && stacked()) { out[out.length - 1].apart = 1; why = { k: 'why', of: p, h: '', pic: picOf(m) }; }
          return;
        }
        if (m.k === 'ask') { if ((q = checks[m.q.slice(6)])) out.push({ k: 'ask', q: q, pic: picOf(m) }); return; }
        if (m.k === 'work' || (m.k === 'list' && out.length && m.w > lim * 0.8)) { out.push.apply(out, dealt(m, lim)); return; }
        p = { k: c ? 'more' : m.k, h: c || m.h, w: (m.w || 0) + (/class="xeq/.test(m.h || '') ? 14 : 0) + (out.length ? 0 : lim * 0.25), pic: picOf(m) };      /* the name of the step stands over its first passage */
        if (m.k === 'say' && joins(last, p, lim)) { last.h += p.h; last.w += p.w + (stacked() ? 0 : 5); if (p.pic && p.pic.s) last.pic = p.pic; return; }
        out.push(p);
      });
      end();
      return out;
    }
    /* the beat of every passage: up to the guess, the simulation that answers it, the words, and from the last question on */
    function beats(list) {
      var g = -1, a = -1, b = 0;
      list.forEach(function (p, i) { if (p.k === 'guess' && g < 0) g = i; if (p.k === 'ask') a = i; });
      list.forEach(function (p, i) { b = p.b = Math.max(b, p.you || (a >= 0 && i >= a) ? 3 : i <= g ? 0 : (p.k === 'see' || p.k === 'try') && p.pic ? 1 : 2); });
      return list;
    }
    function head(small, big, cls) { return (small ? '<p class="les-of">' + esc(small) + '</p>' : '') + '<h1' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(big) + '</h1>'; }
    function stop() { return { t: 'לעצור כאן', href: K.close }; }
    /* the page that a chapter, a topic or a summary opens with: its question on its photograph, one button, and its film.
       first: the film is the main way in; ways: where the film leads */
    function cover(small, big, line, v, first, ways) {
      var f = v && v.file ? { t: (first ? 'לצפות בפתיחה' : 'לצפות בסרטון') + len(v), ic: 'play', on: function () { play(v, ways); } } : null;
      return { k: 'cover', h: head(small, big, 'big') + (line ? '<p class="les-sub">' + esc(line) + '</p>' : ''), pic: null,
        acts: function () { return !f ? [{ t: 'להתחיל', next: 1 }] : first ? [f, { t: 'לקרוא במקום', next: 1 }] : [{ t: 'להתחיל', next: 1 }, f]; } };
    }
    /* the two ways into a topic, chosen anew in each one (the user, 2026-12-23): the whole of it, step by step, or its summary
       film and then the questions. The contents lead from the one to the other at any moment */
    function filmOf(key) { var v = (lesson(key) || {}).video; v = v && vids[v.id]; return v && v.file ? v : null; }
    function sumFilm(key, of) { play(filmOf(key), [{ t: 'לשאלות של הנושא', href: K.href(key, of), quiz: 1 }, { t: 'להעמיק', on: past }]); }
    function ways(p, key, of, min) {
      var v = filmOf(key), quiz = ((lesson(key).test || {}).forms || []).length;
      if (v) p.acts = function () {
        return [{ t: 'להעמיק', sub: (of - 1) + ' צעדים, ' + mins(min), next: 1 },
          { t: 'סרטון סיכום', sub: len(v).slice(2) + (quiz ? ', ואז שאלות' : ''), ic: 'play', two: 1, on: function () { sumFilm(key, of); } }];
      };
      return p;
    }
    function past() { unplay(); if (cur === 0 && ps[0].k === 'cover') here(1, 1); }      /* from the film to the words after the cover, or back to the step it was opened from */
    function screenOf(key, n) {
      var i = ch.lessons.map(function (l) { return l.id; }).indexOf(key), T = D.topics[key], L = ch.lessons[i], list, v, cans = pk.cans || [];
      if (key === 'open') {
        v = { t: 'לנושא הראשון', href: K.href(ch.lessons[0].id) }; list = read(D.open.m);
        list.unshift(cover(K.chapterName, D.open.q || ch.n, ch.lessons.length + ' נושאים, ' + hours(ch.lessons.reduce(function (a, L) { return a + L.min; }, 0)), (pk.stageVideos || {}).open, true, [v, { t: 'לקרוא את הפתיחה', on: past }]));
        list.push({ k: 'can', h: '<h2>' + (cans.length ? 'בסוף הפרק תדעו' : 'מתחילים') + '</h2>' + (cans.length ? '<ul class="les-can">' + cans.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '') + '<p class="les-sub">אפשר לעצור אחרי כל צעד, והמקום נשמר.</p>', pic: null, acts: function () { return [v, stop()]; } });
        return { list: list, name: 'פתיחת הפרק', n: 0, of: 0 };
      }
      if (key === 'sum') {
        list = [];
        D.sum.forEach(function (x) { var r = read(x.m); if (x.n && r[0] && r[0].h) r[0].h = '<h2>' + esc(x.n) + '</h2>' + r[0].h; list = list.concat(r); });
        list.unshift(cover(K.chapterName, 'סיכום הפרק', '', (pk.stageVideos || {}).sum, false, [{ t: 'לסיכום הכתוב', on: past }]));
        if (D.src) { var e = list[list.length - 1]; e.more = (e.more || '') + fold('מקורות להעמקה', D.src); }
        list.push(exam(K.exam()));
        return { list: list, name: 'סיכום הפרק', n: 0, of: 0 };
      }
      var P = T.parts, of = P.length + 1, p, img = '';
      n = Math.max(1, Math.min(of, n || 1));
      P.some(function (x) { return x.m.some(function (m) { return (img = m.pic || ''); }); });      /* the first photograph of the topic is the one of its cover and of its end */
      if (n === of) return { list: topicEnd(key, T, i), name: 'סיכום הנושא', n: n, of: of, img: img };
      p = P[n - 1]; list = beats(read(p.m));
      if (list[0].q) list[0].top = '<h1 class="les-of">' + esc('צעד ' + n + ' מתוך ' + (of - 1) + ': ' + p.n) + '</h1>';
      else list[0].h = head('צעד ' + n + ' מתוך ' + (of - 1), p.n) + list[0].h;
      list[list.length - 1].end = [{ t: n < of - 1 ? 'לצעד הבא' : 'לסיום הנושא', href: K.href(key, n + 1) }, stop()];
      if (n === 1) list.unshift(ways(cover('נושא ' + (i + 1) + ' מתוך ' + ch.lessons.length + ': ' + L.n, T.q || L.n, filmOf(key) ? '' : (of - 1) + ' צעדים, ' + mins(L.min)), key, of, L.min));
      return { list: list, name: p.n, n: n, of: of, img: img };
    }
    function exam(x) {                                           /* the practice exam: open, or the topics that are still missing before it */
      var nx = x.next, on = nx ? { t: 'לפרק הבא: ' + nx.short, href: x.nextHref(nx) } : null, go = { t: x.passed ? 'למבחן שוב' : 'למבחן', href: x.href }, h = '<h2>מבחן התרגול של הפרק</h2>';
      if (x.missing.length) h += '<p>' + esc('הוא נפתח אחרי הבוחן של כל נושא. ' + (x.missing.length === 1 ? 'נשאר נושא אחד:' : 'נשארו ' + x.missing.length + ' נושאים:')) + '</p><ul class="les-can">' +
        x.missing.map(function (L) { return '<li><a class="les-a" href="' + esc(K.href(L.id)) + '">' + esc(L.n) + '</a></li>'; }).join('') + '</ul>';
      else h += '<p>' + esc(x.passed ? 'עברת' + (x.was ? ': ' + x.was : '') + '. אפשר לנסות שוב, עם שאלות אחרות.' : (x.was ? 'התוצאה האחרונה: ' + x.was + '. ' : x.n + ' שאלות על כל הפרק. ') + 'עוברים מ-70.') + '</p>';
      return { k: 'exam', h: h, pic: null, acts: function () { return x.missing.length ? [{ t: 'לנושא שנשאר', href: K.href(x.missing[0].id) }, stop()] : x.passed && on ? [on, go] : [go, on || stop()]; } };
    }
    /* what closes a topic: what to take, what to recall, the short quiz, and the way to the next topic */
    function topicEnd(key, T, i) {
      var out = [], bridge = (T.end.filter(function (m) { return m.k === 'next'; })[0] || {}).h || '';
      T.end.forEach(function (m) {
        if (m.k === 'take') out.push({ h: head('', 'מה לקחת מהנושא') + m.h, k: 'take', pic: null });
        else if (m.k === 'recall') out.push({ h: head('', 'לנסות מהזיכרון') + m.h, k: 'recall', pic: null });
      });
      out.push({ k: 'quiz', h: '', pic: null, wire: function (el) { quiz(this, el.firstChild, key, i, bridge); } });
      return out;
    }

    /* ---------- the short quiz of a topic ----------
       One question at a time, with a way back to change an answer; nothing is marked and no result is shown until the last
       one is sent (the user, 2026-12-20). Then the result, and every question with its answer. */
    function quiz(p, box, key, i, bridge) {
      var L = lesson(key), T = L.test || {}, forms = T.forms || [], r = K.rec(key), form = forms.length ? forms[(r.mtries || 0) % forms.length] : null, nx = ch.lessons[i + 1];
      var on = { t: nx ? 'לנושא הבא' : 'לסיכום הפרק', href: nx ? K.href(nx.id) : K.href('sum') }, v = L.video && vids[L.video.id], Qs, k = 0;
      function put(h, buttons, back) { box.innerHTML = h; p.acts = buttons; p.back = back || null; if (ps[cur] === p) { col.scrollTop = 0; foot(); more(); lift(1); focusOn(box.querySelector('h1, .q-t')); } }
      if (!form) {
        put(head('', r.done ? 'הנושא הושלם' : 'סיימת לקרוא?') + '<p>' + bridge + '</p>', function () {
          return r.done ? [on, stop()] : [{ t: 'סיימתי את הנושא', on: function () { K.finish(i, 0, 0, true); quiz(p, box, key, i, bridge); drawToc(); } }];
        });
        return;
      }
      function start() { Qs = form.map(function (q) { return K.Question(q); }); k = 0; draw(); }
      put(head('', 'בוחן קצר') + '<p>' + esc((r.test && r.test.of ? 'בפעם הקודמת: ' + r.test.score + ' מתוך ' + r.test.of + '. ' : '') + form.length + ' שאלות. אפשר לחזור ולשנות תשובה, והתוצאה בסוף. עוברים מ-' + T.pass + ' נכונות.') + '</p>', function () {
        return [{ t: 'להתחיל', on: start }].concat(r.done ? on : [], v && v.file ? { t: 'שוב הסרטון' + len(v), ic: 'play', on: function () { play(v, [{ t: 'לבוחן', on: function () { unplay(); start(); } }]); } } : []);
      });
      function again(Q, el) {                                    /* the answer chosen before, back on the screen */
        if (Q.picked == null) return;
        if (Q.q.type === 'mcq') [].forEach.call(el.querySelectorAll('[data-opt]'), function (x) { var on = +x.getAttribute('data-opt') === Q.picked; x.classList.toggle('sel', on); x.setAttribute('aria-checked', String(on)); });
        else { var inp = el.querySelector('.numin input'); if (inp) inp.value = Q.picked; }
      }
      function draw() {
        var Q = Qs[k], last = k === form.length - 1, el, inp;
        put('<div class="ck bq-q" id="bqQ" data-bq="' + k + '"><p class="les-of">' + esc('שאלה ' + (k + 1) + ' מתוך ' + form.length) + '</p><div class="q">' + Q.html() + '</div></div>', function () {
          return [{ t: last ? 'סיום הבוחן' : 'לשאלה הבאה', off: Q.picked == null, on: function () { turn(1); } }];
        }, k ? function () { turn(-1); } : null);
        el = box.querySelector('.q'); Q.wire(el, foot); again(Q, el);
        inp = el.querySelector('.numin input'); if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && Q.picked != null) { e.preventDefault(); turn(1); } });
      }
      function turn(d) { if (d > 0 && Qs[k].picked == null) return; if (d > 0 && k === form.length - 1) { end(); return; } k = Math.max(0, k + d); draw(); }
      function stepOf(q) {                                       /* the step of the topic that explains a question */
        var m = /-s(\d+)$/.exec(q.sec || ''), P = D.topics[key].parts, n = -1;
        if (m) P.forEach(function (x, j) { if (x.sec === +m[1]) n = j; });
        return n < 0 ? null : { n: n + 1, t: 'צעד ' + (n + 1) + ': ' + P[n].n };
      }
      function end() {
        var right, pass, go = {}, weak = [];
        Qs.forEach(function (Q) { Q.check(false); });
        right = Qs.filter(function (Q) { return Q.ok; }).length; pass = right >= T.pass;
        Qs.forEach(function (Q) { var s = Q.ok ? null : stepOf(Q.q); if (s && !go[s.n]) { go[s.n] = 1; weak.push(s); } });
        weak.sort(function (a, b) { return a.n - b.n; });
        K.finish(i, right, form.length, pass);
        put('<h1 class="big num les-score ' + (pass ? 'ok' : 'no') + '">' + right + ' מתוך ' + form.length + '</h1><p>' + esc(pass ? 'הנושא הושלם. ' + K.passed : 'עוברים מ-' + T.pass + '. כדאי לעבור על התשובות ולנסות שאלות אחרות.') + '</p>' + (pass && bridge && !weak.length ? '<p>' + bridge + '</p>' : '') +
          (weak.length ? '<p class="les-weak">מה שהתפספס מוסבר כאן:</p><ul class="les-can">' + weak.map(function (s) { return '<li><a class="les-a" href="' + esc(K.href(key, s.n)) + '">' + esc(s.t) + '</a></li>'; }).join('') + '</ul>' : '') +
          fold('השאלות והתשובות', Qs.map(function (Q, j) { return '<div class="ck bq-q" data-bq="' + j + '"><p class="les-of">' + esc('שאלה ' + (j + 1) + ' מתוך ' + form.length) + '</p><div class="q">' + Q.html() + '</div><div class="ck-f"></div></div>'; }).join('')), function () {
          var retry = { t: 'לנסות שוב', on: function () { quiz(p, box, key, i, bridge); p.acts()[0].on(); } };
          return (pass ? [on, retry] : [retry, on]).concat(K.riki ? { t: 'ללמד את ריקי', href: K.riki(i) } : []);
        });
        Qs.forEach(function (Q, j) {
          var el = box.querySelector('[data-bq="' + j + '"]'), qh = el.querySelector('.q');
          Q.wire(qh); again(Q, qh); Q.check(false); el.querySelector('.ck-f').innerHTML = K.feedback(Q.ok, Q.why(), false); el.classList.add(Q.ok ? 'ok' : 'no');
        });
        drawToc(); bar();
      }
    }

    /* ---------- a question of the text ----------
       A guess is no test: it is asked on the photograph, the pick itself turns to the simulation, and nothing is written. The
       question that closes a step is checked the moment an answer is chosen (a number: with the button), and explained at once. */
    function ask(p, el) {
      var Q = p.Q = K.Question(p.q), inp; p.el = el;
      el.innerHTML = (p.top || '') + '<div class="ck' + (p.k === 'guess' ? ' guess' : '') + '"><div class="q">' + Q.html() + '</div><div class="ck-f"></div></div>';
      Q.wire(el.querySelector('.q'), function () { if (p.q.type === 'mcq') answer(p, false); else foot(); });
      inp = el.querySelector('.numin input'); if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && Q.picked != null) { e.preventDefault(); answer(p, false); } });
    }
    function answer(p, reveal) {
      var Q = p.Q, ck = p.el.querySelector('.ck'), f; if (Q.checked) return;
      Q.check(reveal); p.shown = reveal;
      if (p.k === 'guess') { ck.classList.add('done'); here(cur + 1, 1); return; }
      f = ck.querySelector('.ck-f'); f.innerHTML = K.feedback(Q.ok, Q.why(), reveal) + (p.more || '');
      ck.classList.add(Q.ok ? 'ok' : 'no'); if (Q.ok && at.scr.of) K.knew(p.q);
      foot(); give(); focusOn(f.firstChild); reach(f.firstChild);
    }
    function seen(p) {                                           /* after a guess: what was guessed, what it really is, and why (on a phone the why has a passage of its own) */
      var g = p.of, Q = g.Q, w = Q.why(), text = w.text ? '<p>' + K.prose(w.text) + '</p>' : '', mine = g.shown || Q.ok || Q.picked == null ? '' : g.q.type === 'mcq' ? g.q.options[Q.picked] : Q.picked + (g.q.unit ? ' ' + g.q.unit : '');
      if (p.k === 'why') return text + (p.more || '');
      return '<p class="les-of">' + (Q.ok ? 'ניחוש נכון' : mine ? K.prose('ניחשתם: ' + mine) : 'התשובה') + '</p><h2 class="les-ans' + (w.right.length > 22 ? ' long' : '') + '">' + K.prose(w.right) + '</h2>' + (p.apart ? '' : text) + p.h + (p.more || '');
    }

    /* ---------- the button, and beside it the way back ---------- */
    function acts(p) {
      if (p.acts) return p.acts();
      if (p.q && !p.Q.checked) {
        var num = p.q.type !== 'mcq', me = { t: num ? 'להראות לי' : K.showMe, ghost: 1, show: 1, on: function () { answer(p, true); } };
        return num ? [{ t: 'לבדוק', off: p.Q.picked == null, on: function () { answer(p, false); } }, me] : [me];
      }
      return p.end || [{ t: 'להמשיך', next: 1 }];
    }
    function foot() {
      var p = ps[cur], a = acts(p), had = footEl.contains(document.activeElement) ? document.activeElement.getAttribute('data-act') : null;
      function one(x, i) {
        var cls = i && !x.two ? 'lnk' : 'btn' + (x.ghost || x.two ? ' ghost' : ''), t = (x.ic ? ic(x.ic) : '') + '<span>' + esc(x.t) + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</span>';
        return x.href ? '<a class="' + cls + '" href="' + esc(x.href) + '" data-act="' + i + '">' + t + '</a>' : '<button type="button" class="' + cls + '" data-act="' + i + '"' + (x.show ? ' data-show' : '') + (x.off ? ' disabled' : '') + '>' + t + '</button>';
      }
      footEl._a = a;
      var two = a[1] && a[1].two, quiet = a.length > (two ? 2 : 1) ? '<div class="les-2">' + a.map(function (x, i) { return i > (two ? 1 : 0) ? one(x, i) : ''; }).join('') + '</div>' : '',
        main = '<div class="les-1' + (two ? ' two' : '') + '">' + one(a[0], 0) + (two ? one(a[1], 1) : '') + (p.back || cur > 0 ? '<button type="button" class="les-prev" data-prev aria-label="חזרה" title="חזרה">' + ic('chev') + '</button>' : '') + '</div>';
      footEl.innerHTML = stacked() ? quiet + main : main + quiet;      /* the button stays where it was: on a phone the quiet links stand over it, on a computer under it */
      had = had && footEl.querySelector('[data-act="' + had + '"]'); if (had) had.focus({ preventScroll: true });
    }
    function press(i, click) {                                   /* click: the browser itself follows the link */
      var a = footEl._a[i]; if (!a || a.off) return;
      if (a.href) { if (!click) location.hash = a.href; }
      else if (a.on) a.on(); else here(cur + 1, 1);
    }

    /* ---------- the bar: the four beats of a step, and what is behind; and the contents, which it opens ---------- */
    function bar() {
      var s = at.scr, p = ps[cur], step = s.of && s.n < s.of ? 'צעד ' + s.n + ' מתוך ' + (s.of - 1) : '', all = [0, 1, 2, 3].filter(function (b) { return ps.some(function (x) { return x.b === b; }); });
      var name = p.k === 'cover' ? K.chapterName : step || s.name;
      function piece(f, cls, word) { return '<span class="' + cls + '"><i style="--f:' + f.toFixed(3) + '"></i>' + (word ? '<b>' + word + '</b>' : '') + '</span>'; }
      atBtn.innerHTML = p.b >= 0 && all.length > 1 ? '<span class="les-beats" aria-hidden="true">' + all.map(function (b) {
        var of = ps.filter(function (x) { return x.b === b; });
        return piece(b < p.b ? 1 : b > p.b ? 0 : (of.indexOf(p) + 1) / of.length, b < p.b ? 'd' : b === p.b ? 'c' : '', BEATS[b]);
      }).join('') + '</span>' : '<span class="les-n" aria-hidden="true"><b>' + esc(name) + '</b>' + ic('chev') + '</span>' + (p.k === 'cover' ? '' : '<span class="les-beats one" aria-hidden="true">' + piece((cur + 1) / ps.length, 'c') + '</span>');
      atBtn.setAttribute('aria-label', name + (p.b >= 0 ? ', ' + BEATS[p.b] : '') + '. תוכן הפרק');
    }
    function drawToc() {
      function row(key, name, sub, done, inner) {
        var on = at.key === key;
        return '<li class="' + (on ? 'on' : '') + (done ? ' done' : '') + '"><a href="' + esc(K.href(key)) + '"' + (on && !inner ? ' aria-current="step"' : '') + '><i>' + (done ? ic('check') : '') + '</i><span>' + esc(name) + '</span>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</a>' + (inner || '') + '</li>';
      }
      function part(key, n, name) { return '<li><a href="' + esc(K.href(key, n)) + '"' + (at.scr.n === n ? ' aria-current="step"' : '') + '>' + esc(name) + '</a></li>'; }
      toc.innerHTML = '<button type="button" class="lnk" data-toc>' + ic('x') + '<span>לסגור</span></button><h2>' + esc(K.chapterName) + '</h2><ol>' +
        row('open', 'פתיחת הפרק', '', K.opened()) +
        ch.lessons.map(function (L) {
          var P = (D.topics[L.id] || {}).parts || [], here = at.key === L.id;
          return row(L.id, L.n, mins(L.min), !!K.rec(L.id).done, here ? '<ol>' + (filmOf(L.id) ? '<li><button type="button" class="toc-film" data-sumfilm>' + ic('play') + '<span>סרטון סיכום' + esc(len(filmOf(L.id))) + '</span></button></li>' : '') + P.map(function (p, j) { return part(L.id, j + 1, p.n); }).join('') + part(L.id, P.length + 1, 'סיכום הנושא ובוחן') + '</ol>' : '');
        }).join('') + row('sum', 'סיכום הפרק ומבחן תרגול', '', K.closed()) + '</ol>' + K.media() + '<div class="toc-foot"><a class="lnk" href="' + esc(K.close) + '">לכל הפרקים</a>' + K.sound() + '</div>';
    }
    function tocOpen(on) {
      if (on === !toc.hidden) return;
      toc.hidden = !on; root.querySelector('.toc-scrim').hidden = !on; atBtn.setAttribute('aria-expanded', String(on));
      if (on) { K.closeWords(); var c = toc.querySelector('[aria-current]') || toc.querySelector('a'); c.focus({ preventScroll: true }); c.scrollIntoView({ block: 'nearest' }); }
      else if (toc.contains(document.activeElement)) atBtn.focus({ preventScroll: true });
    }

    /* ---------- from one passage to the next ---------- */
    function here(i, how) {                                      /* how: 1 on, -1 back, 0 the first one of a screen */
      var p = ps[i], el = els[i]; if (!p) return;
      if (cur >= 0 && cur !== i) els[cur].hidden = true;
      cur = i; el.hidden = false; col.scrollTop = 0;
      if (p.of) el.firstChild.innerHTML = seen(p);
      page.classList.remove('saying'); page.classList.toggle('photo', !p.pic); page.setAttribute('data-k', p.k || '');
      photo(p.img); if (p.pic) show(p.pic.v, p.st || null);
      [].forEach.call(el.querySelectorAll('.xeq'), fit);
      bar(); foot(); give(); more(); lift(how); focusOn(el);
    }
    /* on a phone the simulation gives way to the words: it is seen whole and a little smaller, never cut. Words that need more
       room than that stand under the photograph, until one of them calls the simulation (held) */
    function give() {
      var p = ps[cur], tall = frame.offsetHeight, left; if (!p) return;
      page.classList.toggle('tight', !!p.tight);
      if (p.pic && !stacked()) { page.style.removeProperty('--zoom'); page.classList.remove('photo'); }
      else if (p.pic) {
        left = (side.clientHeight - footEl.offsetHeight - els[cur].offsetHeight - 16) / tall;
        page.style.setProperty('--zoom', Math.max(0.6, Math.min(1, left)).toFixed(3));
        page.classList.toggle('photo', left < 0.5 && p.held !== true);
      }
      if (!p.tight && rolls(1)) { p.tight = true; page.classList.add('tight'); }      /* longer than its room: less air above it, the answers of a question stand closer, and once it is answered only those that matter stay */
    }
    function lift(how) {                                         /* the words come from where the reading goes; fx.css moves them, and never after a key */
      var el = els[cur]; el.classList.remove('les-on', 'les-bk'); if (!how) return;
      void el.offsetWidth; el.classList.add('les-on'); if (how < 0) el.classList.add('les-bk');
    }
    function step(d) {                                           /* a key, the wheel, a swipe: on when the button only goes on, and back. Never out of this step */
      var p = ps[cur];
      if (d < 0) { if (p.back) p.back(); else if (cur) here(cur - 1, -1); }
      else if (footEl._a.some(function (a) { return a.next; })) here(cur + 1, 1);
    }
    function focusOn(el) { if (el) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); } }
    /* a passage that is taller than its room rolls inside it, and a soft edge says that there is more */
    function rolls(d) { return d > 0 ? col.scrollTop + col.clientHeight < col.scrollHeight - 3 : col.scrollTop > 3; }
    function more() { col.classList.toggle('more', rolls(1)); col.classList.toggle('past', rolls(-1)); }
    function reach(el) {
      var low = el.getBoundingClientRect().bottom - col.getBoundingClientRect().bottom + 16;
      if (low > 0) col.scrollBy({ top: low, behavior: document.documentElement.classList.contains('fx-on') ? 'smooth' : 'auto' });
      more();
    }
    /* one turn for one gesture of the wheel, with the tail that a touchpad adds to it */
    var W = { t: 0, sum: 0, used: false };
    function wheel(d) {
      var now = Date.now(); if (now - W.t > 180) { W.sum = 0; W.used = false; }
      W.t = now; if (W.used || busy()) return;
      W.sum += d; if (Math.abs(W.sum) >= 40) { W.used = true; step(W.sum > 0 ? 1 : -1); }
    }
    function busy() { return !film.hidden || !toc.hidden || page.classList.contains('full') || document.body.classList.contains('gl-open'); }
    function onWheel(e) {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      if (col.contains(e.target) && rolls(e.deltaY)) { W.t = Date.now(); W.used = true; return; }
      e.preventDefault(); wheel(e.deltaMode ? e.deltaY * 30 : e.deltaY);
    }
    /* a finger on the words: they come along a little, and when it went far enough the passage turns */
    var F = null;
    function onTouch(e) {
      var t = e.touches[0]; F = null;
      if (e.touches.length > 1 || busy() || e.target.closest('input, .les-top')) return;
      F = { x: t.clientX, y: t.clientY, on: false, d: 0, up: !rolls(1), down: !rolls(-1) };
    }
    function onDrag(e) {
      if (!F) return;
      var t = e.touches[0], d = F.y - t.clientY, x = Math.abs(t.clientX - F.x);
      if (!F.on) {
        if (Math.max(x, Math.abs(d)) < 10) return;
        if (x > Math.abs(d) || !(d > 0 ? F.up : F.down)) { F = null; return; }
        F.on = true;
      }
      F.d = d; els[cur].style.transition = 'none'; els[cur].style.transform = 'translateY(' + (-d * 0.35).toFixed(1) + 'px)';
    }
    function onDrop() {
      var f = F; F = null; if (!f || !f.on) return;
      els[cur].style.transition = ''; els[cur].style.transform = '';
      if (Math.abs(f.d) > 54) step(f.d);
    }

    /* ---------- the film of a topic or a chapter: on the whole screen, with its ways on under it ---------- */
    function play(v, ways) {
      film._a = ways; film._from = document.activeElement; film.setAttribute('aria-label', v.n || 'סרטון');
      film.innerHTML = '<button type="button" class="lnk les-x" data-unplay>' + ic('x') + '<span>לסגור</span></button><div class="les-v"><video controls playsinline' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + ' src="' + esc(v.file) + '"></video></div>' +
        '<div class="les-foot"><div class="les-1">' + ways.map(function (a, i) { return (a.href ? '<a href="' + esc(a.href) + '"' : '<button type="button"') + ' class="' + (i ? 'lnk' : 'btn') + '" data-film="' + i + '">' + esc(a.t) + (a.href ? '</a>' : '</button>'); }).join('') + '</div></div>';
      film.hidden = false; page.inert = true;
      var el = film.querySelector('video'), pr = el.play(); if (pr && pr.catch) pr.catch(function () { /* the controls are there */ });
      el.focus({ preventScroll: true });
    }
    /* a video that is only hidden keeps its connection to the server; six of them and the next chapter waits */
    function unplay() {
      var v = film.querySelector('video'), f = film._from; if (film.hidden) return;
      try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { /* already gone */ }
      film.hidden = true; film.innerHTML = ''; page.inert = false; if (f && f.isConnected) f.focus({ preventScroll: true });
    }

    /* ---------- a word that is pressed opens its meaning in place, under the words it stands in ---------- */
    function word(x) {
      if (!col.contains(x)) return false;
      var d = K.tipOf(x), into = x.closest('p, li, td, .les-in'), was = root.querySelector('.les-def'), same = was && was._x === x, b; if (!d || !into) return true;
      if (/^(LI|TD)$/.test(into.tagName)) into = into.closest('ol, ul, table');
      if (was) { was._x.setAttribute('aria-expanded', 'false'); was._x.classList.remove('on'); was.remove(); }
      if (same) { more(); return true; }
      b = document.createElement('div'); b.className = 'les-def'; b._x = x;
      b.innerHTML = '<p><b>' + esc(d.t) + '</b>' + (d.en ? ' <bdi dir="ltr">' + esc(d.en) + '</bdi>' : '') + '</p><p>' + K.prose(d.d) + '</p>' +
        (d.own ? '<button type="button" class="lnk" data-gl="' + esc(d.own.id) + '">' + (d.own.v ? 'למילון, עם ציור' : 'למילון') + '</button>' : d.href ? '<a class="lnk" href="' + esc(d.href) + '">' + esc('מוסבר בפרק ' + d.from.num + ': ' + d.from.short) + '</a>' : '');
      into.insertAdjacentElement('afterend', b); x.classList.add('on'); x.setAttribute('aria-expanded', 'true');
      reach(b);
      return true;
    }

    /* ---------- a screen of the chapter ---------- */
    function go(key, n) {
      var left = {}, quizNow = toQuiz, img; toQuiz = false;
      unplay(); tocOpen(false); K.closeWords(); if (page.classList.contains('full')) full(false);
      at = { key: key, n: n || 0 }; at.scr = screenOf(key, n); at.n = at.scr.n; ps = at.scr.list; cur = -1;
      img = at.scr.img || K.photo;
      ps.forEach(function (p) {                                  /* what stands behind each passage: the state the text left its simulation in, or the photograph of the last question */
        if (p.src) img = p.src; p.img = img;
        if (p.pic) { if (p.k === 'work') delete left[p.pic.v]; if (p.pic.s) left[p.pic.v] = p.pic.s; p.st = left[p.pic.v] || null; }
      });
      col.innerHTML = ps.map(function (p) { return '<section class="les-p k-' + p.k + '" hidden><div class="les-in">' + (p.q || p.of ? '' : p.h + (p.more || '')) + '</div></section>'; }).join('');
      els = [].slice.call(col.children);
      clearTimeout(wait); page.classList.toggle('sizing', stacked() && !!ps[0].pic); wait = setTimeout(function () { page.classList.remove('sizing'); }, 900);   /* size() ends it */
      K.mark(col);
      ps.forEach(function (p, i) { if (p.q) ask(p, els[i].firstChild); if (p.wire) p.wire(els[i]); });
      if (S.on && mine().length) post({ ready: mine() });
      size(); here(quizNow ? ps.length - 1 : 0, 0); drawToc();
      K.arrived(key, at.n, at.scr.of);
    }
    function fit(e) {                                            /* a formula is large, and as wide as the column at most */
      var m = e.querySelector('math'); if (!m) return; m.style.fontSize = '';
      var k = (e.clientWidth - 4) / (m.firstElementChild || m).getBoundingClientRect().width; if (k < 1) m.style.fontSize = Math.max(0.5, k * 0.98) + 'em';
    }

    function onClick(e) {
      var t = e.target.closest && e.target, a, b; if (!t) return;
      a = t.closest('a.apx-set');
      if (a && col.contains(a)) {
        e.preventDefault(); var st = null; try { st = JSON.parse(a.getAttribute('data-state')); } catch (er) { return; }
        var v = a.getAttribute('data-sim'), p = ps[cur]; page.classList.remove('photo'); if (p.pic) { p.held = true; give(); more(); }
        post({ show: v, state: st, ms: 900 }); S.now = v; if (!(v in S.left)) S.left[v] = '';
        return;
      }
      if (t.closest('[data-unplay]')) { unplay(); return; }
      if ((b = t.closest('[data-film]'))) { a = film._a[+b.getAttribute('data-film')]; toQuiz = !!a.quiz; if (a.on) a.on(); return; }
      if ((b = t.closest('.les-foot [data-act]'))) { press(+b.getAttribute('data-act'), true); return; }
      if (t.closest('[data-prev]')) { step(-1); return; }
      if (t.closest('[data-toc]')) { tocOpen(toc.hidden); return; }
      if (t.closest('.toc a[href]')) { tocOpen(false); return; }
      if (t.closest('[data-sumfilm]')) { tocOpen(false); sumFilm(at.key, at.scr.of); return; }
      if ((b = t.closest('[data-full]'))) full(b.getAttribute('data-full') === '1');
    }
    function onKey(e) {
      if (e.key !== 'Escape' && (e.altKey || e.ctrlKey || e.metaKey || (e.target.closest && e.target.closest('input,textarea,button,a,summary,select,video,[role="button"],[role="radio"],.gl')))) return;
      if (key(e.key, e.shiftKey)) e.preventDefault();
    }
    /* the arrows, the space bar and the page keys turn the passages, and Enter presses the button; also when the hand is on the
       simulation (the stage sends them) */
    function key(k, shift) {
      if (k === 'Escape') { if (!film.hidden) unplay(); else if (page.classList.contains('full')) full(false); else tocOpen(false); return false; }
      if (cur < 0 || busy()) return false;
      if (k === 'Enter') { if (footEl._a[0].ghost) return false; press(0); return true; }      /* an answer is never shown by mistake */
      var d = k === 'ArrowDown' || k === 'ArrowLeft' || k === 'PageDown' || (k === ' ' && !shift) ? 1 : k === 'ArrowUp' || k === 'ArrowRight' || k === 'PageUp' || (k === ' ' && shift) ? -1 : 0;
      if (!d) return false;
      if (!/Left|Right/.test(k) && rolls(d)) { col.scrollBy({ top: d * (/^Arrow/.test(k) ? 60 : col.clientHeight * 0.8) }); return true; }      /* there is more of this one to read */
      step(d); return true;
    }
    function onSize() { size(); if (cur < 0) return; [].forEach.call(els[cur].querySelectorAll('.xeq'), fit); give(); more(); }
    root.addEventListener('click', onClick);
    page.addEventListener('wheel', onWheel, { passive: false });
    page.addEventListener('touchstart', onTouch, { passive: true });
    page.addEventListener('touchmove', onDrag, { passive: true });
    page.addEventListener('touchend', onDrop); page.addEventListener('touchcancel', onDrop);
    col.addEventListener('scroll', more, { passive: true });
    col.addEventListener('toggle', function (e) { [].forEach.call(e.target.querySelectorAll('.xeq'), fit); more(); }, true);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', onSize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!gone) onSize(); });
    K.words();

    return {
      go: go, word: word,
      time: function () { var m = Math.min((Date.now() - t0) / 60000, 60); if (m >= 0.5) t0 = Date.now(); return m; },      /* minutes since it was last asked, once there is something to write */
      end: function () {
        gone = true; unplay(); clearTimeout(wait);
        document.removeEventListener('keydown', onKey, true); window.removeEventListener('message', onMsg); window.removeEventListener('resize', onSize);
      }
    };
  }
  window.CampusLesson = { open: open };
})();
