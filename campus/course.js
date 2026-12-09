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
    var info = R.chapterInfo(c, SRS), tot = info.total;
    s.info = info;
    if (info.open) {
      s.due = info.due || null;
      s.stages = [1, 2, 3, 4].map(function (n, i) { var k = info.perStation[i]; return { n: n, d: R.STATIONS[i], st: info.open === tot && k === tot ? 'done' : k ? 'part' : 'locked', k: k, of: tot }; });
      s.mastery = info.minLvl >= 4;
      s.medal = s.passed ? (info.minLvl >= 4 ? 'gold' : info.minLvl >= 2 ? 'silver' : 'bronze') : null;
      s.strength = info.strength;
    }
    return s;
  }

  /* ---------- streak: a day counts only after its full review session (campus/review.js) ---------- */
  var R = window.CampusReview, SRS = R.sync(R.load());
  function streak() {
    var r = R.streak(SRS), a = Campus.cstore.get('act', { days: {}, xp: 0 });
    r.xp = a.xp || 0;
    Campus.cstore.set('streak', { n: r.n, best: r.best, day: r.today ? r.t : r.t - 1 });   /* the home page reads this */
    return r;
  }

  modal.addEventListener('click', function (e) { if (e.target === modal && !modal.classList.contains('sess-open')) { modal.classList.remove('open'); draw(); } });
  function redraw() { SRS = R.sync(R.load()); draw(); }

  /* ---------- drawing ---------- */
  function draw() {
    SRS = R.sync(R.load());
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
    today.appendChild(el('div', { class: 'today-h' }, [el('h3', {}, 'המשימה של היום'), el('a', { class: 'today-more', href: 'practice/index.html' }, 'לדף התרגול היומי ←')]));
    var week = el('div', { class: 'week', 'aria-label': 'ימי הלמידה השבוע' }), sun = st.t - wd(st.t), i;
    for (i = 0; i < 7; i++) { var d = sun + i, on = !!st.days[d]; week.appendChild(el('span', { class: (on ? 'on ' : '') + (d === st.t ? 'now ' : '') + (i >= 5 ? 'rest' : ''), title: i >= 5 ? 'יום שלא שובר רצף' : '' }, DAYS[i])); }
    today.appendChild(el('div', { class: 'streak-row' }, [el('div', { class: 'flame' }, [String(st.n), el('small', {}, 'ימי רצף · שיא ' + st.best + (st.freezes ? ' · ' + (st.freezes === 1 ? 'הקפאה אחת' : st.freezes + ' הקפאות') : ''))]), week]));
    var mission = el('div', { class: 'mission' }), sess = R.build(SRS);
    if (sess && !st.today) {
      var mins = Math.max(3, Math.round(sess.entries.length * 0.45));
      mission.appendChild(el('p', { html: (sess.due ? sess.due + (sess.due === 1 ? ' רעיון מחכה' : ' רעיונות מחכים') + ' לחזרה היום.' : 'אין רעיון שהגיע זמנו, אז היום זה מפגש חיזוק.') + '<small>' + sess.entries.length + ' שאלות, כ-' + mins + ' דקות. רק מפגש שלם נספר ברצף.</small>' }));
      mission.appendChild(el('button', { class: 'btn', type: 'button', onclick: function () { R.run(sess, modal, redraw); } }, 'להתחיל את המפגש'));
    } else if (sess && st.today) {
      mission.appendChild(el('p', { html: 'המפגש של היום הושלם והיום נספר ברצף.<small>נתראה מחר. אפשר להמשיך ללמוד את הפרק הבא בינתיים.</small>' }));
      mission.appendChild(el('button', { class: 'btn ghost', type: 'button', onclick: function () { var x = R.build(SRS); if (x) R.run(x, modal, redraw); } }, 'עוד סבב, בשביל הכיף'));
    } else {
      mission.appendChild(el('p', { html: 'החזרות מתחילות אחרי שמסיימים את המבחן של הנושא הראשון.<small>מאז, כל רעיון חוזר אחרי 3, 7, 14 ו-30 ימים, והשאלה מעמיקה בכל פעם. ימי שישי ושבת לא שוברים רצף.</small>' }));
      if (resume) mission.appendChild(el('a', { class: 'btn', href: resume.c.href }, 'ללמוד עכשיו'));
    }
    today.appendChild(mission); two.appendChild(today);
    var v = C.video || {}, vs = v.versions || (v.src ? [{ src: v.src, poster: v.poster, captions: v.captions }] : []);
    var cv = el('section', { class: 'card cv', id: 'video' }, el('h3', {}, (v.title || 'סרטון פתיחה לקורס') + (v.minutes ? ' · ' + v.minutes + ' דק׳' : '')));
    if (vs.length) {
      /* one or more language versions; the learner's choice is remembered */
      var VKEY = 'campus:course:' + C.id + ':videoLang', want = raw.get(VKEY, null), vcur = vs[0];
      vs.forEach(function (x) { if (x.lang && x.lang === want) vcur = x; });
      var vid = el('video', { controls: '', preload: 'metadata', poster: vcur.poster || null, playsinline: '', 'webkit-playsinline': '' });
      var vsrc = el('source', { src: vcur.src, type: 'video/mp4' }); vid.appendChild(vsrc);
      function setTrack(x) {
        Array.prototype.slice.call(vid.querySelectorAll('track')).forEach(function (tr) { vid.removeChild(tr); });
        if (x.captions) vid.appendChild(el('track', { kind: 'captions', srclang: 'he', label: 'עברית', src: x.captions, default: '' }));
      }
      setTrack(vcur);
      var big = el('button', { class: 'vplay', type: 'button', 'aria-label': 'לנגן את סרטון הפתיחה' }, el('span', {}, ''));
      var vw = el('div', { class: 'vwrap' }, [vid, big]);
      var direct = el('a', { href: vcur.src, target: '_blank', rel: 'noopener' }, 'לפתוח אותו ישירות');
      var fail = el('p', { class: 'vfail', hidden: '' }, ['הסרטון לא נטען בדפדפן הזה. ', direct]);
      var vlink = el('a', { class: 'vlink', href: vcur.src, target: '_blank', rel: 'noopener' }, 'לפתוח את הסרטון בחלון נפרד');
      function showFail() { fail.hidden = false; big.hidden = true; }
      big.addEventListener('click', function () { big.hidden = true; var pr = vid.play(); if (pr && pr.catch) pr.catch(function () { big.hidden = false; }); });
      vid.addEventListener('play', function () { big.hidden = true; });
      vid.addEventListener('error', showFail);
      vsrc.addEventListener('error', showFail);
      if (vs.length > 1) {
        var vseg = el('div', { class: 'vlang', role: 'group', 'aria-label': 'שפת הסרטון' }), vnote = el('small', { class: 'vnote' }, vcur.note || '');
        vs.forEach(function (x) {
          var b = el('button', { type: 'button', lang: x.lang || null, 'aria-pressed': x === vcur ? 'true' : 'false' }, x.label || x.lang);
          b.addEventListener('click', function () {
            if (x === vcur) return;
            vcur = x; raw.set(VKEY, x.lang);
            Array.prototype.forEach.call(vseg.children, function (bb, i) { bb.setAttribute('aria-pressed', vs[i] === vcur ? 'true' : 'false'); });
            vid.pause(); if (x.poster) vid.setAttribute('poster', x.poster); else vid.removeAttribute('poster');
            vsrc.setAttribute('src', x.src); setTrack(x); vid.load();
            direct.href = x.src; vlink.href = x.src; fail.hidden = true; big.hidden = false; vnote.textContent = x.note || '';
          });
          vseg.appendChild(b);
        });
        cv.appendChild(el('div', { class: 'vbar' }, [vseg, vnote]));
      }
      cv.appendChild(vw); cv.appendChild(fail); cv.appendChild(vlink);
    }
    else cv.appendChild(el('div', { class: 'ph' }, 'סרטון הפתיחה בהפקה.'));
    two.appendChild(cv); root.appendChild(two);
    if (location.hash === '#video' && !draw.jumped) { draw.jumped = 1; setTimeout(function () { cv.scrollIntoView({ block: 'center' }); }, 60); }

    /* course map entry */
    root.appendChild(el('a', { class: 'card map-entry', href: 'map/index.html' }, [
      el('span', { class: 'me-dots', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i'), el('i'), el('i')]),
      el('span', { class: 'me-t' }, [el('b', {}, 'מפת הקורס'), el('span', {}, 'כל הפרקים, הנושאים ותתי-הנושאים במבט אחד, עם חיפוש. הדרך המהירה להיזכר במשהו.')]),
      el('span', { class: 'rc-go', 'aria-hidden': 'true' }, '▶')]));
    var tAll = built.reduce(function (n, x) { return n + x.c.topics.length; }, 0), tDone = built.reduce(function (n, x) { return n + x.topicsDone; }, 0);
    root.appendChild(el('a', { class: 'card map-entry pg-entry', href: 'me/index.html' }, [        /* the learner's progress page (campus/me.js) */
      el('span', { class: 'pg-ring', style: '--p:' + (tAll ? Math.round(100 * tDone / tAll) : 0), 'aria-hidden': 'true' }, el('b', {}, tDone + '/' + tAll)),
      el('span', { class: 'me-t' }, [el('b', {}, 'ההתקדמות שלי'), el('span', {}, 'מה כבר קראת, אילו נושאים סיימת, ציונים במבחנים ורמת ההבנה בכל נושא.')]),
      el('span', { class: 'rc-go', 'aria-hidden': 'true' }, '▶')]));

    /* teach Riki entry (campus/riki.js): learning by teaching a virtual student */
    if (C.riki) {
      var rk = (raw.get('campus:course:' + C.id + ':riki', null) || {}).topics || {}, rkN = Object.keys(rk).filter(function (k) { return rk[k].proven; }).length;
      root.appendChild(el('a', { class: 'card map-entry riki-entry', href: C.riki }, [
        el('span', { class: 'riki-face', 'aria-hidden': 'true', html: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#0b1226" stroke="rgba(244,199,103,.55)"/><path d="M14 41Q12 14 32 13Q52 14 50 41L51 53H13Z" fill="#1d2a52"/><ellipse cx="32" cy="35" rx="14" ry="16" fill="#f3d2b5"/><path d="M17 31Q18 15 32 15Q46 16 47 31Q42 22 33 21Q24 21 17 31Z" fill="#1d2a52"/><circle cx="26.5" cy="35" r="2.4" fill="#3a2a1a"/><circle cx="37.5" cy="35" r="2.4" fill="#3a2a1a"/><path d="M27 43Q32 46 37 43" stroke="#b5654d" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>' }),
        el('span', { class: 'me-t' }, [el('b', {}, 'מלמדים את ריקי'), el('span', {}, 'מסבירים לסטודנטית וירטואלית נושא שלמדתם, ורואים איפה עוד יש פערים.' + (rkN ? ' הוכחתם עד עכשיו ' + rkN + ' נושאים.' : ''))]),
        el('span', { class: 'rc-go', 'aria-hidden': 'true' }, '▶')]));
    }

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
          (s.stages.length ? s.stages : R.STATIONS.slice(0, 4).map(function (d, k) { return { n: k + 1, d: d, st: 'locked' }; })).forEach(function (g) {
            mini.appendChild(el('i', { class: g.st === 'done' ? 'done' : g.st === 'part' ? 'due' : '', title: 'תחנה ' + g.n + ': ' + g.d + ' ימים אחרי מבחן הנושא' }, 'יום ' + g.d + (g.st === 'done' ? ' ✓' : g.k ? ' · ' + g.k + '/' + g.of : '')));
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
    demo.appendChild(el('button', { class: 'sim-btn', type: 'button', onclick: function () { Campus.cstore.set('dayOffset', Campus.cstore.get('dayOffset', 0) + 1); redraw(); } }, 'קפוץ יום קדימה'));
    demo.appendChild(el('button', { class: 'sim-btn', type: 'button', onclick: function () { if (cur) { var dn = ch(cur.c.id, 'done', {}); cur.c.topics.forEach(function (x) { dn[x.id] = 1; }); chSet(cur.c.id, 'done', dn); chSet(cur.c.id, 'exam', { score: 1, best: 1, day: Campus.today(), passed: true }); Campus.bump(3, 100); redraw(); } } }, 'סמן שעברתי את הפרק הנוכחי'));
    demo.appendChild(el('span', {}, 'היום בהדגמה: +' + Campus.cstore.get('dayOffset', 0) + ' ימים'));
    root.appendChild(demo);
  }
  draw();
})();
