/* The course page = the course map. One page that answers, in this order: what do I do now, how far am I, what is in the course.
   (Until 2026-12-13 these were two pages, "the path" and "the course map", that showed the same chapters twice.)

   Top to bottom:
     hero      the course, progress toward the end of it, and ONE next step (continue where you stopped; for a newcomer:
               the opening video)
     today     the daily review mission and the streak (campus/review.js), and the opening video as a small card
     the map   the course as one line of stations: a station per chapter (a ring that fills up with its topics) and one per
               part exam. Picking a station opens it right under the line (on narrow screens the line runs down the page and
               the station opens in place): topics, sub-topics, terms, the chapter exam and the state of the memory.
               Instant search over titles, summaries and glossary terms.
   The order follows what research on learner dashboards keeps finding: a clear next step first, progress against the
   learner's own goal (never against other people), detail only on demand, and review woven into the path.
   State lives in the browser (the keys the chapter engine and the review engine write). Deep links: #ch-N, #exam-pN, #video. */
(function () {
  'use strict';
  var C = window.COURSE, M = window.MAP || { chapters: [] }, raw = Campus.raw, R = window.CampusReview, Feel = window.Feel || null;
  function el(t, a, k) { return Campus.el(t, a, k == null ? k : [].concat(k).filter(function (x) { return x != null; })); }
  Campus.boot({ meta: { id: 'course-' + C.id, course_id: C.id }, questions: {} });
  var ROOT = '../', root = document.getElementById('course'), modal = document.getElementById('modal');
  var DAYS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];
  var PC = ['var(--a)', 'var(--c)', 'var(--b)', 'var(--e)'];          /* one colour per part: blue, green, orange, violet */
  var FLAME = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';
  var RIKI = '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#0b1226" stroke="rgba(244,199,103,.55)"/><path d="M14 41Q12 14 32 13Q52 14 50 41L51 53H13Z" fill="#1d2a52"/><ellipse cx="32" cy="35" rx="14" ry="16" fill="#f3d2b5"/><path d="M17 31Q18 15 32 15Q46 16 47 31Q42 22 33 21Q24 21 17 31Z" fill="#1d2a52"/><circle cx="26.5" cy="35" r="2.4" fill="#3a2a1a"/><circle cx="37.5" cy="35" r="2.4" fill="#3a2a1a"/><path d="M27 43Q32 46 37 43" stroke="#b5654d" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>';
  function ch(id, k, d) { return raw.get('campus:' + id + ':' + k, d); }
  function chSet(id, k, v) { raw.set('campus:' + id + ':' + k, v); }
  function wd(d) { return ((d + 4) % 7 + 7) % 7; }                 /* 0 = Sunday. Day 0 (1 Jan 1970) was a Thursday. */
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  var narrow = window.matchMedia('(max-width: 1000px)');             /* below this the line of stations runs down the page */
  var mapOf = {}, partOf = {};
  (M.chapters || []).forEach(function (m) { mapOf[m.id] = m; });
  (C.parts || []).forEach(function (p, i) { p.chapters.forEach(function (s) { partOf[s] = i; }); });
  function part(i) { return (C.parts || [])[i] || null; }
  function partName(p) { return String(p.title).split('·')[0].trim(); }
  function hrefOf(c, anchor) { return c.href + (anchor ? '#' + anchor : ''); }
  function shortOf(c) { var m = mapOf[c.id]; return (m && m.short) || String(c.title).split(':')[0]; }

  /* ---------- per-chapter state ---------- */
  var SRS = R.sync(R.load()), states = [], byN = {}, here = null;
  function state(c) {
    var m = mapOf[c.id] || {}, nT = (c.topics || []).length;
    var s = { c: c, n: c.n, built: !!c.built, part: partOf[c.slug] || 0, topics: m.topics || [], gloss: m.gloss || [], nT: nT, done: {}, nDone: 0,
      pos: null, exam: null, passed: false, started: false, curTopic: -1, stages: [], medal: null, mastery: false, strength: null, info: null, kind: 'soon' };
    if (!c.built) return s;
    s.done = ch(c.id, 'done', {}) || {};
    s.nDone = (c.topics || []).filter(function (x) { return s.done[x.id]; }).length;
    s.pos = ch(c.id, 'pos', null); s.exam = ch(c.id, 'exam', null);
    s.started = s.nDone > 0 || !!s.pos || Object.keys(ch(c.id, 'checks', {}) || {}).length > 0;
    s.passed = !!ch(c.id, 'rv', null) || !!(s.exam && s.exam.passed);
    if (s.pos && s.pos.anchor) s.topics.forEach(function (t, i) {
      if (t.anchor === s.pos.anchor || (t.subs || []).some(function (u) { return u.anchor === s.pos.anchor; })) s.curTopic = i;
    });
    var info = R.chapterInfo(c, SRS), tot = info.total; s.info = info;
    if (info.open) {
      s.stages = [1, 2, 3, 4].map(function (n, i) { var k = info.perStation[i]; return { n: n, d: R.STATIONS[i], st: info.open === tot && k === tot ? 'done' : k ? 'part' : 'locked', k: k, of: tot }; });
      s.mastery = info.minLvl >= 4;
      s.medal = s.passed ? (info.minLvl >= 4 ? 'gold' : info.minLvl >= 2 ? 'silver' : 'bronze') : null;
      s.strength = info.strength;
    }
    /* done: the chapter exam is passed. ready: every topic is done and only the exam is left. prog: on the way. open: not started. */
    s.kind = s.passed ? 'done' : nT && s.nDone === nT ? 'ready' : s.started ? 'prog' : 'open';
    return s;
  }
  function examState(p, i) {
    var x = p.exam, res = raw.get('campus:' + x.id + ':exam', null), mine = states.filter(function (s) { return s.part === i; });
    var best = res ? (res.best != null ? res.best : res.score) : null;
    return { p: p, i: i, x: x, res: res, best: best, passed: !!(res && res.passed), open: x.ready > 0, chapters: mine,
      due: x.ready > 0 && !(res && res.passed) && mine.length > 0 && mine.every(function (s) { return s.passed; }) };
  }

  /* ---------- streak: a day counts only after its full review session (campus/review.js) ---------- */
  function streak() {
    var r = R.streak(SRS), a = Campus.cstore.get('act', { days: {}, xp: 0 });
    r.xp = a.xp || 0;
    Campus.cstore.set('streak', { n: r.n, best: r.best, day: r.today ? r.t : r.t - 1 });   /* the system's home page reads this */
    return r;
  }
  modal.addEventListener('click', function (e) { if (e.target === modal && !modal.classList.contains('sess-open')) { modal.classList.remove('open'); draw(); } });
  function runSession(sess) { if (sess) R.run(sess, modal, draw, { back: 'חזרה למפת הקורס' }); }

  /* ---------- the opening video: one player in a lightbox. It opens from the hero (a newcomer) or from its small card,
     grows out of the picture that was pressed and returns into it (engine/feel.js springs; a cross-fade for reduced motion) ---------- */
  var V = C.video || {}, VS = V.versions || (V.src ? [{ src: V.src, poster: V.poster, captions: V.captions }] : []);
  var VKEY = 'campus:course:' + C.id + ':videoLang', vcur = VS[0] || null, vbox = null, vApi = null;
  VS.forEach(function (x) { if (x.lang && x.lang === raw.get(VKEY, null)) vcur = x; });
  var VTITLE = (V.title || 'סרטון פתיחה לקורס'), VMIN = V.minutes ? V.minutes + ' דק׳' : '';
  function introSeen() { var v = Campus.cstore.get('intro', null); return !!(v && v.seen); }
  function still() { return !Feel || Feel.still(); }
  function buildVideo() {
    if (vbox || !vcur) return;
    var vid = el('video', { controls: '', preload: vcur.poster ? 'none' : 'metadata', poster: vcur.poster || null, playsinline: '', 'webkit-playsinline': '' });
    var vsrc = el('source', { src: vcur.src, type: 'video/mp4' }); vid.appendChild(vsrc);
    function setTrack(x) {
      Array.prototype.slice.call(vid.querySelectorAll('track')).forEach(function (tr) { vid.removeChild(tr); });
      if (x.captions) vid.appendChild(el('track', { kind: 'captions', srclang: 'he', label: 'עברית', src: x.captions, default: '' }));
    }
    setTrack(vcur);
    var big = el('button', { class: 'vplay', type: 'button', 'aria-label': 'לנגן את סרטון הפתיחה' }, el('span', {}, ''));
    var direct = el('a', { href: vcur.src, target: '_blank', rel: 'noopener' }, 'לפתוח אותו ישירות');
    var fail = el('p', { class: 'vfail', hidden: '' }, ['הסרטון לא נטען בדפדפן הזה. ', direct]);
    var note = el('small', { class: 'vnote' }, vcur.note || '');
    function showFail() { fail.hidden = false; big.hidden = true; }
    function play() { big.hidden = true; var pr = vid.play(); if (pr && pr.catch) pr.catch(function () { big.hidden = false; }); }
    big.addEventListener('click', play);
    vid.addEventListener('play', function () { big.hidden = true; if (Campus.study) Campus.study('video'); });
    vid.addEventListener('pause', function () { if (Campus.study) Campus.study(null); });
    vid.addEventListener('error', showFail); vsrc.addEventListener('error', showFail);
    function seen() { if (!introSeen()) { Campus.cstore.set('intro', { seen: 1, d: Campus.today() }); vApi.dirty = true; } }
    vid.addEventListener('ended', seen);
    vid.addEventListener('timeupdate', function () { if (vid.duration && vid.currentTime > vid.duration * 0.6) seen(); });
    var seg = null;
    if (VS.length > 1) {
      seg = el('div', { class: 'vlang', role: 'group', 'aria-label': 'שפת הסרטון' });
      VS.forEach(function (x) {
        var b = el('button', { type: 'button', lang: x.lang || null, 'aria-pressed': x === vcur ? 'true' : 'false' }, x.label || x.lang);
        b.addEventListener('click', function () {
          if (x === vcur) return;
          vcur = x; raw.set(VKEY, x.lang);
          Array.prototype.forEach.call(seg.children, function (bb, i) { bb.setAttribute('aria-pressed', VS[i] === vcur ? 'true' : 'false'); });
          vid.pause(); if (x.poster) vid.setAttribute('poster', x.poster); else vid.removeAttribute('poster');
          vsrc.setAttribute('src', x.src); setTrack(x); vid.load();
          direct.href = x.src; fail.hidden = true; big.hidden = false; note.textContent = x.note || '';
          Array.prototype.forEach.call(document.querySelectorAll('.cv-thumb img'), function (im) { if (x.poster) im.src = x.poster; });
        });
        seg.appendChild(b);
      });
    }
    var x = el('button', { class: 'vb-x', type: 'button', 'aria-label': 'סגירת הסרטון', title: 'סגירה' }, '✕');
    var scrim = el('div', { class: 'vb-scrim' }), stage = el('div', { class: 'vb-stage' }, [vid, big]);
    var top = el('div', { class: 'vb-top' }, [el('b', {}, VTITLE + (VMIN ? ' · ' + VMIN : '')), seg, x]);
    var foot = el('div', { class: 'vb-foot' }, [note, fail]);
    vbox = el('div', { id: 'vbox', class: 'theme-dark', role: 'dialog', 'aria-modal': 'true', 'aria-label': VTITLE }, [scrim, el('div', { class: 'vb-frame' }, [top, stage, foot])]);
    document.body.appendChild(vbox);

    /* p: 0 = the player sits on the picture that opened it, 1 = it is in its place in the lightbox */
    var p = 0, anim = null, from = null, opener = null, isOpen = false;
    function rectOf(node) { var t = node && node.querySelector ? (node.querySelector('.cv-thumb') || node) : null; return t && t.getBoundingClientRect ? t.getBoundingClientRect() : null; }
    function paint() {
      var q = Math.max(0, Math.min(1, p));
      scrim.style.opacity = q.toFixed(3); top.style.opacity = foot.style.opacity = Math.max(0, (q - 0.5) * 2).toFixed(3);
      if (!from) { stage.style.transform = ''; stage.style.opacity = q.toFixed(3); return; }
      stage.style.opacity = '';
      var to = stage.getBoundingClientRect(), cur = stage.style.transform; stage.style.transform = '';
      to = stage.getBoundingClientRect(); stage.style.transform = cur;
      var s = from.width / to.width, k = 1 - p;
      stage.style.transform = 'translate3d(' + ((from.left - to.left) * k).toFixed(1) + 'px,' + ((from.top - to.top) * k).toFixed(1) + 'px,0) scale(' + (1 + (s - 1) * k).toFixed(4) + ')';
    }
    function go(target, done) {                                      /* the spring works in thousandths, and a new one starts from where the last one was, at its speed */
      var vel = 0;
      if (anim) { var live = anim.stop(); anim = null; p = live.value / 1000; vel = live.velocity; }
      if (still()) { p = target; paint(); if (done) done(); return; }
      anim = Feel.spring({ from: p * 1000, to: target * 1000, velocity: vel, damping: 1, response: target ? 0.42 : 0.36,
        update: function (v) { p = v / 1000; paint(); }, done: function () { anim = null; p = target; paint(); if (done) done(); } });
    }
    function open(trigger, autoplay) {
      if (isOpen) return; isOpen = true;
      opener = trigger || null;
      vbox.classList.add('open'); document.documentElement.classList.add('vb-lock');
      from = still() ? null : rectOf(opener);
      p = 0; paint(); go(1);
      if (autoplay) play();
      x.focus({ preventScroll: true });
    }
    function close() {
      if (!isOpen) return; isOpen = false;
      vid.pause();
      if (vApi.dirty) { vApi.dirty = false; draw(); opener = document.querySelector('.cm-video') || null; }   /* the page now shows the video as a small card: return into it */
      from = still() ? null : rectOf(opener && opener.isConnected ? opener : document.querySelector('.cm-video, .cm-intro'));
      go(0, function () {
        vbox.classList.remove('open'); document.documentElement.classList.remove('vb-lock'); stage.style.transform = '';
        if (location.hash === '#video') history.replaceState(null, '', location.pathname + location.search);
        var back = opener && opener.isConnected ? opener : document.querySelector('.cm-video, .cm-intro .cv-thumb');
        if (back && back.focus) back.focus({ preventScroll: true });
      });
    }
    x.addEventListener('click', close); scrim.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen) { e.preventDefault(); close(); } });
    window.addEventListener('resize', function () { if (isOpen && !anim) { from = null; paint(); } });
    vApi = { open: open, close: close, dirty: false };
  }
  function openVideo(trigger, autoplay) { buildVideo(); if (vApi) vApi.open(trigger, autoplay); }
  function thumb(cls) {
    return el('span', { class: 'cv-thumb' + (cls ? ' ' + cls : '') }, [vcur && vcur.poster ? el('img', { src: vcur.poster, alt: '', loading: 'lazy', decoding: 'async' }) : null, el('i', { class: 'cv-play', 'aria-hidden': 'true' })]);
  }

  /* ---------- search index: chapters, topics, sub-topics, glossary terms ---------- */
  function norm(s) {
    return String(s || '').replace(/<[^>]+>/g, ' ').replace(/[֑-ׇ]/g, '').replace(/["'״׳`’‘”“\-–—_.,:;()?!]/g, ' ')
      .toLowerCase().replace(/\s+/g, ' ').trim();
  }
  var index = [];
  C.chapters.forEach(function (c) {
    var m = mapOf[c.id] || {};
    index.push({ kind: 'פרק', title: 'פרק ' + c.n + ' · ' + c.title, sub: c.guiding_question || '', href: c.built ? hrefOf(c) : null, w: 4 });
    if (!c.built) return;
    (m.topics || []).forEach(function (t, i) {
      index.push({ kind: 'נושא', title: t.title, sub: t.summary || '', where: 'פרק ' + c.n + ' · נושא ' + (i + 1), href: hrefOf(c, t.anchor || t.id), w: 3 });
      (t.subs || []).forEach(function (s, j) {
        index.push({ kind: 'תת-נושא', title: s.title, sub: s.summary || '', where: 'פרק ' + c.n + ' · ' + (i + 1) + '.' + (j + 1) + ' · ' + t.title, href: hrefOf(c, s.anchor || s.id), w: 2 });
      });
    });
    (m.gloss || []).forEach(function (g) {
      index.push({ kind: 'מונח', title: g.he + (g.en ? ' · ' + g.en : ''), sub: g.short || '', where: 'פרק ' + c.n + ' · מילון', href: hrefOf(c, g.anchor), w: 3 });
    });
  });
  index.forEach(function (it) { it.nt = norm(it.title); it.ns = norm(it.sub); });
  function search(q) {
    var words = norm(q).split(' ').filter(Boolean); if (!words.length) return [];
    var out = [];
    index.forEach(function (it) {
      if (!it.href) return;
      var score = 0, ok = words.every(function (w) {
        var a = it.nt.indexOf(w), b = it.ns.indexOf(w);
        if (a < 0 && b < 0) return false;
        score += a === 0 ? 6 : a > 0 ? (it.nt.charAt(a - 1) === ' ' ? 5 : 3) : 1;
        return true;
      });
      if (ok) out.push({ it: it, s: score * 10 + it.w });
    });
    out.sort(function (x, y) { return y.s - x.s; });
    return out.slice(0, 40).map(function (o) { return o.it; });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }
  function mark(text, q) {                                          /* highlight query words, ignoring niqqud and punctuation differences */
    var plain = String(text || '').replace(/<[^>]+>/g, ''), words = norm(q).split(' ').filter(Boolean);
    if (!words.length) return esc(plain);
    var re = new RegExp('(' + words.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'gi');
    return esc(plain).replace(re, '<mark>$1</mark>');
  }
  /* the search box is built once and moved into the map's header on every draw, so typing survives a redraw */
  var nTopics = (M.chapters || []).reduce(function (a, c) { return a + (c.topics || []).length; }, 0);
  var nTerms = (M.chapters || []).reduce(function (a, c) { return a + (c.gloss || []).length; }, 0);
  var input = el('input', { type: 'search', id: 'mp-q', placeholder: 'חיפוש בקורס: מונח, נושא, גודל…', autocomplete: 'off', enterkeyhint: 'search', 'aria-label': 'חיפוש בקורס', role: 'combobox', 'aria-autocomplete': 'list', 'aria-haspopup': 'listbox', 'aria-controls': 'mp-res', 'aria-expanded': 'false' });
  var res = el('div', { class: 'mp-res', id: 'mp-res', role: 'listbox', 'aria-label': 'תוצאות החיפוש', hidden: '' });
  var sbox = el('div', { class: 'mp-search' }, [el('span', { class: 'mp-glass', 'aria-hidden': 'true' }), input, el('kbd', { class: 'mp-kbd', title: 'לחיצה על / קופצת לחיפוש' }, '/'), res]);
  var hit = -1, results = [];
  function renderHits() {
    var q = input.value; results = search(q); hit = results.length ? 0 : -1; res.innerHTML = '';
    input.removeAttribute('aria-activedescendant');
    if (!q.trim()) { res.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
    res.hidden = false; input.setAttribute('aria-expanded', 'true');
    if (!results.length) { res.appendChild(el('div', { class: 'mp-none', role: 'option', 'aria-disabled': 'true', 'aria-selected': 'false' }, 'לא נמצא. אפשר לנסות מילה אחרת, או מונח באנגלית.')); return; }
    input.setAttribute('aria-activedescendant', 'mp-hit-0');
    results.forEach(function (it, i) {
      res.appendChild(el('a', { class: 'mp-hit' + (i === 0 ? ' sel' : ''), id: 'mp-hit-' + i, href: it.href, role: 'option', 'aria-selected': i === 0 ? 'true' : 'false', 'data-i': i }, [
        el('span', { class: 'k k-' + ({ 'פרק': 'c', 'נושא': 't', 'תת-נושא': 's', 'מונח': 'g' }[it.kind]) }, it.kind),
        el('span', { class: 'h-b' }, [el('b', { html: mark(it.title, q) }), it.sub ? el('span', { html: mark(it.sub, q) }) : null, it.where ? el('small', {}, it.where) : null])
      ]));
    });
  }
  function moveHit(d) {
    var hits = res.querySelectorAll('.mp-hit'); if (!hits.length) return;
    hit = (hit + d + hits.length) % hits.length;
    hits.forEach(function (h, i) { h.classList.toggle('sel', i === hit); h.setAttribute('aria-selected', i === hit ? 'true' : 'false'); });
    input.setAttribute('aria-activedescendant', hits[hit].id);
    hits[hit].scrollIntoView({ block: 'nearest' });
  }
  input.addEventListener('input', renderHits);
  input.addEventListener('focus', function () { if (input.value.trim()) renderHits(); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveHit(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveHit(-1); }
    else if (e.key === 'Enter' && hit >= 0 && results[hit]) { e.preventDefault(); location.href = results[hit].href; }
    else if (e.key === 'Escape') { input.value = ''; renderHits(); }
  });
  document.addEventListener('click', function (e) { if (!sbox.contains(e.target)) { res.hidden = true; input.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== input && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '') && !modal.classList.contains('open')) { e.preventDefault(); input.focus(); input.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  });

  /* ---------- the hero: the course, how far, and the one next step ---------- */
  function nextStep(resume, exams, anyStarted) {
    var o;
    if (resume) {
      var c = resume.c, pos = resume.pos, kicker, title, sub, href, go;
      if (resume.kind === 'ready') {
        kicker = 'נשאר רק מבחן התרגול המסכם'; title = 'מבחן תרגול מסכם · פרק ' + c.n; sub = shortOf(c) + ' · כל ' + resume.nT + ' הנושאים הושלמו'; href = hrefOf(c, 'exam'); go = 'למבחן התרגול ←';
      } else if (pos && pos.anchor && resume.started) {
        kicker = 'ממשיכים מאיפה שעצרת'; title = pos.title || c.title; href = hrefOf(c, pos.anchor); go = 'להמשיך ←';
        sub = 'פרק ' + c.n + ' · ' + shortOf(c) + (resume.curTopic >= 0 ? ' · נושא ' + (resume.curTopic + 1) + ' מתוך ' + resume.nT : '');
      } else {
        kicker = resume.started ? 'ממשיכים' : anyStarted ? 'הפרק הבא' : 'מתחילים ללמוד'; title = 'פרק ' + c.n + ' · ' + shortOf(c); sub = c.guiding_question || ''; href = hrefOf(c); go = resume.started ? 'לפרק ←' : 'להתחיל ←';
      }
      o = { kicker: kicker, title: title, sub: sub, href: href, go: go, pct: pct(resume.nDone, resume.nT), label: resume.nDone + ' מתוך ' + resume.nT + ' נושאים' };
      /* a part exam that is waiting (every chapter of its part is passed) is offered beside the next chapter, never instead of it */
      var due = exams.filter(function (e) { return e.due; })[0];
      if (due) o.pre = { text: due.x.title + ' מחכה לך ←', href: due.x.href };
      return o;
    }
    var open = exams.filter(function (e) { return e.open && !e.passed; })[0];
    if (open) return { kicker: 'כל הפרקים הושלמו', title: open.x.title, sub: Math.min(open.x.count, open.x.pool || open.x.count) + ' שאלות · ' + open.x.minutes + ' דקות', href: open.x.href, go: 'למבחן התרגול ←' };
    return { kicker: 'סיימת את הקורס', title: 'שומרים על מה שלמדת', sub: 'כמה דקות של תרגול ביום משאירות את החומר זמין.', href: 'practice/index.html', go: 'לתרגול ←' };
  }
  function nextCard(o) {
    return el('div', { class: 'cm-next' }, [
      el('small', {}, o.kicker),
      el('a', { class: 'cn-t', href: o.href }, [el('b', {}, o.title), o.sub ? el('span', {}, o.sub) : null]),
      el('span', { class: 'cn-row', 'aria-hidden': 'true' }, [
        o.pct != null ? el('span', { class: 'c-bar', title: o.label }, el('i', { style: 'width:' + o.pct + '%' })) : el('span', { class: 'cn-gap' }),
        el('span', { class: 'c-go' }, o.go)
      ]),
      o.pre ? el('a', { class: 'cn-pre', href: o.pre.href }, o.pre.text) : null
    ]);
  }
  function introCard(first) {                                         /* a newcomer: the opening video is the first step */
    var b = el('button', { class: 'ci-play', type: 'button', 'aria-label': 'לנגן את ' + VTITLE }, thumb('big'));
    b.addEventListener('click', function () { openVideo(b, true); });
    return el('div', { class: 'cm-next cm-intro' }, [
      el('small', {}, 'מתחילים כאן'), b,
      el('span', { class: 'cn-t ci-t' }, [el('b', {}, VTITLE), el('span', {}, [VMIN, VS.length > 1 ? 'בעברית או באנגלית' : null].filter(Boolean).join(' · '))]),
      first ? el('a', { class: 'cn-pre', href: hrefOf(first.c) }, 'או ישר לפרק ' + first.c.n + ' ←') : null
    ]);
  }
  function hero(resume, exams, anyStarted, nPassed) {
    var tAll = states.reduce(function (n, s) { return n + s.nT; }, 0), tDone = states.reduce(function (n, s) { return n + s.nDone; }, 0);
    var left = states.reduce(function (a, s) { return a + (s.passed ? 0 : (s.c.minutes || 90) * Math.max(s.kind === 'ready' ? 0.1 : 0, 1 - (s.nT ? s.nDone / s.nT : 0))); }, 0);
    var total = states.reduce(function (a, s) { return a + (s.c.minutes || 90); }, 0), hours = Math.round(left / 60);
    var time = !anyStarted ? 'כ-' + Math.round(total / 60) + ' שעות למידה' : left <= 0 ? 'כל הפרקים הושלמו' : hours <= 1 ? 'נשארה כשעה של למידה' : 'נשארו כ-' + hours + ' שעות למידה';
    var xp = (Campus.cstore.get('act', { xp: 0 }) || {}).xp || 0;
    var newcomer = !anyStarted && !introSeen() && !!vcur;
    return el('section', { class: 'hero cm-hero' + (newcomer ? ' is-new' : '') }, [
      el('div', { class: 'hero-photo', style: 'background-image:url(' + ROOT + C.hero + ')' }),
      el('div', { class: 'cm-id' }, [
        el('span', { class: 'hero-add' }, C.add || ''), el('h1', {}, C.name),
        !anyStarted ? el('p', { class: 'hero-goal' }, C.goal || '') : null,
        el('div', { class: 'cm-prog', role: 'img', 'aria-label': 'התקדמות בקורס: ' + nPassed + ' מתוך ' + C.chapters.length + ' פרקים, ' + tDone + ' מתוך ' + tAll + ' נושאים' }, [
          el('span', { class: 'bar' }, el('i', { style: 'width:' + (tAll ? 100 * tDone / tAll : 0) + '%' })),
          el('span', { html: '<b>' + nPassed + '/' + C.chapters.length + '</b> פרקים' })
        ]),
        el('div', { class: 'cm-facts' }, [
          el('span', { html: '<b>' + tDone + '/' + tAll + '</b> נושאים' }), el('span', {}, time),
          xp ? el('span', { html: '<b>' + xp.toLocaleString('en-US') + '</b> נקודות' }) : null
        ])
      ]),
      newcomer ? introCard(resume) : nextCard(nextStep(resume, exams, anyStarted)),
      el('span', { class: 'hero-cr' }, C.heroCredit || '')
    ]);
  }

  /* ---------- today: the streak and the daily review mission; beside it the opening video as a small card ---------- */
  function todayCard(st, resume) {
    var sun = st.t - wd(st.t), i, week = el('div', { class: 'week', role: 'img', 'aria-label': 'ימי הלמידה השבוע' });
    for (i = 0; i < 7; i++) { var d = sun + i, on = !!st.days[d]; week.appendChild(el('span', { class: (on ? 'on ' : '') + (d === st.t ? 'now ' : '') + (i >= 5 ? 'rest' : ''), title: i >= 5 ? 'יום שלא שובר רצף' : null }, DAYS[i])); }
    var sess = R.build(SRS), text, small, btn;
    if (sess && sess.resume && !st.today) {
      var leftQ = sess.entries.length + sess.resume.again.length;
      text = 'מפגש באמצע: ' + (leftQ === 1 ? 'נשארה שאלה אחת' : 'נשארו ' + leftQ + ' שאלות') + '.'; small = 'התשובות נשמרו. רק מפגש שלם נספר ברצף.';
      btn = el('button', { class: 'btn', type: 'button', onclick: function () { runSession(R.build(SRS)); } }, 'להמשיך את המפגש');
    } else if (sess && !st.today) {
      var mins = Math.max(3, Math.round(sess.entries.length * 0.45));
      text = sess.due ? sess.due + (sess.due === 1 ? ' רעיון מחכה' : ' רעיונות מחכים') + ' לחזרה היום.' : 'אין רעיון שהגיע זמנו, אז היום זה מפגש חיזוק.';
      small = sess.entries.length + ' שאלות, כ-' + mins + ' דקות. רק מפגש שלם נספר ברצף.';
      btn = el('button', { class: 'btn', type: 'button', onclick: function () { runSession(R.build(SRS)); } }, 'להתחיל את המפגש');
    } else if (sess && st.today) {
      text = 'המפגש של היום הושלם, והיום נספר ברצף.'; small = 'נתראה מחר. בינתיים אפשר להמשיך ללמוד.';
      btn = el('button', { class: 'btn ghost', type: 'button', onclick: function () { runSession(R.build(SRS)); } }, 'עוד סבב');
    } else {
      text = 'החזרות מתחילות אחרי מבחן התרגול הראשון.'; small = 'מאז כל רעיון חוזר אחרי 3, 7, 14 ו-30 ימים. שישי ושבת לא שוברים רצף.';
      btn = null;
    }
    return el('section', { class: 'card cm-today', 'aria-label': 'המשימה של היום' }, [
      el('a', { class: 'ct-streak', href: 'practice/index.html', title: 'לדף התרגול היומי' }, [
        el('span', { class: 'flame' }, [el('i', { html: FLAME }), String(st.n)]),
        el('span', { class: 'ct-s' }, [el('b', {}, st.n === 1 ? 'יום ברצף' : 'ימי רצף'), el('small', {}, 'שיא ' + st.best + (st.freezes ? ' · ' + (st.freezes === 1 ? 'הקפאה אחת' : st.freezes + ' הקפאות') : ''))])
      ]),
      week,
      el('div', { class: 'ct-m' }, [el('small', { class: 'ct-k' }, 'המשימה של היום'), el('p', {}, [text, el('small', {}, small)])]),
      btn
    ]);
  }
  function videoCard() {
    if (!vcur) return null;
    var seen = introSeen();
    var b = el('button', { class: 'card cm-video', type: 'button', 'aria-label': 'לנגן את ' + VTITLE }, [
      thumb(), el('span', { class: 'cv-t' }, [el('b', {}, 'סרטון הפתיחה'), el('small', {}, [VMIN, seen ? 'צפית ✓' : 'מה לומדים בקורס, ולמה'].filter(Boolean).join(' · '))])
    ]);
    b.addEventListener('click', function () { openVideo(b, true); });
    return b;
  }

  /* ---------- the map: a line of stations ---------- */
  var nodes = [], selKey = null, detail = null, route = null, line = null, userPicked = false;
  function stationMeta(s) {
    return s.kind === 'soon' ? 'בקרוב' : s.kind === 'done' ? (s.exam && s.exam.best != null ? 'תרגול ' + Math.round(s.exam.best * 100) + ' ✓' : 'הושלם ✓')
      : s.kind === 'ready' ? 'נשאר מבחן תרגול' : s.kind === 'prog' ? s.nDone + '/' + s.nT + ' נושאים' : s.nT + ' נושאים';
  }
  function buildRoute(exams) {
    nodes = [];
    var cols = [], parts = (C.parts && C.parts.length) ? C.parts : [{ title: '', chapters: C.chapters.map(function (c) { return c.slug; }) }];
    route = el('section', { class: 'mp-route', 'aria-label': 'מפת הקורס: כל הפרקים לפי הסדר' });
    var some = function (k) { return states.some(function (s) { return s.kind === k; }); };
    route.appendChild(el('div', { class: 'mp-route-h' }, [
      el('div', { class: 'mp-route-t' }, [el('h2', {}, 'מפת הקורס'), el('span', {}, C.chapters.length + ' פרקים · ' + nTopics + ' נושאים · ' + nTerms + ' מונחים')]),
      sbox
    ]));
    var legend = el('div', { class: 'mp-legend', 'aria-hidden': 'true' }, [
      el('span', {}, [el('i', { class: 'lg-done' }), 'פרק שהושלם']), el('span', {}, [el('i', { class: 'lg-prog' }), 'הטבעת מתמלאת עם הנושאים']),
      here ? el('span', {}, [el('i', { class: 'lg-here' }), 'אתה כאן']) : null,
      exams.length ? el('span', {}, [el('i', { class: 'lg-exam' }), 'מבחן תרגול לחלק']) : null,
      some('soon') ? el('span', {}, [el('i', { class: 'lg-soon' }), 'בקרוב']) : null
    ]);
    var partRow = el('div', { class: 'mp-parts', 'aria-hidden': 'true' });
    line = el('div', { class: 'mp-line', role: 'list' });
    parts.forEach(function (p, pi) {
      var mine = states.filter(function (s) { return p.chapters.indexOf(s.c.slug) >= 0; }); if (!mine.length) return;
      var ex = exams.filter(function (e) { return e.i === pi; })[0] || null, color = PC[pi % PC.length], bits = String(p.title).split('·');
      var pDone = mine.filter(function (s) { return s.passed; }).length;
      partRow.appendChild(el('div', { class: 'mp-pt', style: 'grid-column:span ' + (mine.length + (ex ? 1 : 0)) + ';--pc:' + color }, [
        el('i'), el('span', {}, [el('b', {}, bits[0].trim()), bits[1] ? ' · ' + bits[1].trim() : ''])
      ]));
      /* narrow screens: each part is a short list with its own heading, so the long course reads as four small goals */
      line.appendChild(el('div', { class: 'mp-ph', style: '--pc:' + color, 'aria-hidden': 'true' }, [el('b', {}, bits[0].trim()), bits[1] ? el('span', {}, bits[1].trim()) : null, el('small', {}, pDone + '/' + mine.length + ' פרקים')]));
      mine.forEach(function (s) {
        var c = s.c, isHere = here === s, ring = s.kind === 'done' ? 100 : pct(s.nDone, s.nT);
        var b = el('button', { type: 'button', class: 'mp-st ' + s.kind + (isHere ? ' here' : ''), id: 'st-' + c.n, role: 'listitem', 'aria-expanded': 'false', 'aria-controls': 'mp-detail', style: '--pc:' + color + ';--p:' + ring, title: c.title,
          'aria-label': 'פרק ' + c.n + ': ' + c.title + '. ' + stationMeta(s).replace(' ✓', '') + (isHere ? '. אתה כאן' : '') }, [
          isHere ? el('span', { class: 'st-here' }, 'אתה כאן') : null,
          el('span', { class: 'st-track' }, el('span', { class: 'st-dot' }, el('b', {}, s.kind === 'done' ? '✓' : String(c.n)))),
          el('span', { class: 'st-txt' }, [el('span', { class: 'st-name' }, shortOf(c)), el('span', { class: 'st-meta' }, stationMeta(s))]),
          el('span', { class: 'st-chev', 'aria-hidden': 'true' }, s.built ? '▾' : '')
        ]);
        var node = { key: 'ch-' + c.n, kind: 'ch', s: s, node: b };
        b.addEventListener('click', function () { pick(node, true); });
        nodes.push(node); line.appendChild(b); cols.push('minmax(0,1fr)');
      });
      if (ex) {
        var meta = ex.best != null ? 'תרגול ' + Math.round(ex.best * 100) + (ex.passed ? ' ✓' : '') : !ex.open ? 'בקרוב' : ex.due ? 'מחכה לך' : partName(p);
        var xb = el('button', { type: 'button', class: 'mp-st xm ' + (ex.passed ? 'done' : !ex.open ? 'soon' : ex.due ? 'due' : 'open'), id: 'st-' + p.id, role: 'listitem', 'aria-expanded': 'false', 'aria-controls': 'mp-detail', style: '--pc:' + color, title: ex.x.title,
          'aria-label': ex.x.title + '. ' + meta.replace(' ✓', '') }, [
          el('span', { class: 'st-track' }, el('span', { class: 'st-dot' }, el('b', {}, ex.passed ? '✓' : '★'))),
          el('span', { class: 'st-txt' }, [el('span', { class: 'st-name' }, [el('span', { class: 'st-short' }, 'מבחן'), el('span', { class: 'st-full' }, ex.x.title)]), el('span', { class: 'st-meta' }, meta)]),
          el('span', { class: 'st-chev', 'aria-hidden': 'true' }, '▾')
        ]);
        var xnode = { key: 'exam-' + p.id, kind: 'exam', e: ex, node: xb };
        xb.addEventListener('click', function () { pick(xnode, true); });
        nodes.push(xnode); line.appendChild(xb); cols.push('minmax(0,.62fr)');
      }
    });
    route.style.setProperty('--cols', cols.join(' '));
    line.addEventListener('keydown', function (e) {                  /* arrows walk the line (right to left: left = next) */
      var list = nodes.map(function (n) { return n.node; }), i = list.indexOf(document.activeElement); if (i < 0) return;
      var d = { ArrowLeft: 1, ArrowRight: -1, ArrowDown: 1, ArrowUp: -1 }[e.key], j = null;
      if (d != null && !(narrow.matches && (e.key === 'ArrowLeft' || e.key === 'ArrowRight'))) j = i + d;
      else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = list.length - 1;
      if (j == null) return;
      e.preventDefault(); list[Math.max(0, Math.min(list.length - 1, j))].focus();
    });
    route.appendChild(partRow); route.appendChild(line); route.appendChild(legend);
    return route;
  }

  /* ---------- the open station ---------- */
  function topicCard(s, t, i) {
    var c = s.c, done = !!s.done[t.id], cur = i === s.curTopic && !done, subsN = (t.subs || []).length;
    var card = el('article', { class: 'md-tp' + (done ? ' done' : '') + (cur ? ' cur' : '') });
    card.appendChild(el('a', { class: 'md-tp-h', href: hrefOf(c, t.anchor || t.id) }, [el('span', { class: 'tp-n' }, done ? '✓' : String(i + 1)), el('b', {}, t.title)]));
    if (t.summary) card.appendChild(el('p', { class: 'md-tp-s' }, t.summary));
    card.appendChild(el('span', { class: 'md-tp-st' }, done ? 'הושלם' : cur ? 'כאן עצרת' : 'עוד לא התחלת'));
    if (subsN) {
      var ol = el('ol', { class: 'md-subs', id: 'subs-' + c.n + '-' + (i + 1) });
      (t.subs || []).forEach(function (u, j) {
        var at = s.pos && s.pos.anchor === u.anchor;
        ol.appendChild(el('li', { class: at ? 'here' : '' }, el('a', { href: hrefOf(c, u.anchor || u.id), title: u.summary || null }, [
          el('span', { class: 'sn' }, (i + 1) + '.' + (j + 1)),
          el('span', {}, [u.title, at ? el('em', {}, 'כאן עצרת') : null])
        ])));
      });
      var open = cur;
      var more = el('button', { type: 'button', class: 'md-more', 'aria-expanded': String(open), 'aria-controls': ol.id });
      var sync = function () { more.textContent = open ? 'להסתיר תתי-נושאים ▴' : subsN + ' תתי-נושאים ▾'; more.setAttribute('aria-expanded', String(open)); ol.hidden = !open; };
      more.addEventListener('click', function () { open = !open; sync(); });
      sync();
      card.appendChild(more); card.appendChild(ol);
    }
    return card;
  }
  function chapterDetail(s) {
    var c = s.c, p = part(s.part), nT = s.nT;
    detail.style.setProperty('--pc', PC[s.part % PC.length]);
    detail.setAttribute('aria-label', 'פרק ' + c.n + ': ' + c.title);
    var side = el('div', { class: 'md-side' });
    if (s.built) {
      side.appendChild(el('span', { class: 'md-prog' }, [el('b', {}, s.nDone + '/' + nT), ' נושאים']));
      var cur = s.curTopic >= 0 && s.pos ? s.topics[s.curTopic] : null, goOn = cur && !s.done[cur.id];
      if (s.kind === 'ready') side.appendChild(el('a', { class: 'btn sm', href: hrefOf(c, 'exam') }, 'למבחן התרגול ←'));
      else if (goOn) side.appendChild(el('a', { class: 'btn sm', href: hrefOf(c, s.pos.anchor) }, 'להמשיך ←'));
      side.appendChild(el('a', { class: 'btn sm' + (goOn || s.kind === 'ready' ? ' ghost' : ''), href: hrefOf(c) }, goOn || s.kind === 'ready' ? 'לתחילת הפרק' : 'לפרק ←'));
    } else side.appendChild(el('span', { class: 'tag mute' }, 'בקרוב'));
    detail.appendChild(el('header', { class: 'md-h' }, [
      el('div', { class: 'md-t' }, [
        el('div', { class: 'md-k' }, 'פרק ' + c.n + (p ? ' · ' + partName(p) : '')),
        el('h2', {}, s.built ? el('a', { href: hrefOf(c) }, c.title) : c.title),
        c.guiding_question ? el('div', { class: 'md-q' }, c.guiding_question) : null
      ]),
      side
    ]));
    if (!s.built) { detail.appendChild(el('p', { class: 'md-soon' }, [el('b', {}, 'מה ייכנס: '), c.book || 'הפרק בכתיבה.'])); return; }
    /* where the chapter stands: topics, the chapter exam, the four review stations, mastery, and how strong the memory is */
    var st = el('div', { class: 'md-state mini' });
    st.appendChild(el('span', { class: 'md-facts' }, nT + ' נושאים · ' + c.sims + ' סימולציות · כ-' + (c.minutes || 90) + ' דק׳'));
    if (s.started || s.passed) {
      st.appendChild(el('i', { class: s.nDone === nT ? 'done' : '' }, 'נושאים ' + s.nDone + '/' + nT));
      st.appendChild(el('i', { class: s.passed ? 'done' : '' }, 'מבחן תרגול מסכם' + (s.exam && s.exam.best != null ? ' ' + Math.round(s.exam.best * 100) : '')));
      st.appendChild(el('span', { class: 'md-lbl' }, 'חזרות:'));
      (s.stages.length ? s.stages : R.STATIONS.slice(0, 4).map(function (d, k) { return { n: k + 1, d: d, st: 'locked' }; })).forEach(function (g) {
        st.appendChild(el('i', { class: g.st === 'done' ? 'done' : g.st === 'part' ? 'due' : '', title: 'חזרה ' + g.n + ': ' + g.d + ' ימים אחרי מבחן התרגול של הנושא' }, 'יום ' + g.d + (g.st === 'done' ? ' ✓' : g.k ? ' · ' + g.k + '/' + g.of : '')));
      });
      st.appendChild(el('i', { class: s.mastery ? 'done' : '' }, 'שליטה ★'));
      if (s.medal) st.appendChild(el('span', { class: 'medal ' + s.medal, title: 'עומק הזיכרון של הפרק' }, { bronze: 'ארד', silver: 'כסף', gold: 'זהב' }[s.medal]));
      if (s.strength != null) st.appendChild(el('span', { class: 'mem', title: 'חוזק הזיכרון יורד עם הזמן ועולה אחרי חזרה' }, ['חוזק זיכרון', el('span', { class: 'bar' }, el('i', { style: 'width:' + Math.round(s.strength * 100) + '%' }))]));
    }
    detail.appendChild(st);
    var grid = el('div', { class: 'md-topics', style: '--cols:' + Math.min(6, Math.max(3, nT)) });
    s.topics.forEach(function (t, i) { grid.appendChild(topicCard(s, t, i)); });
    detail.appendChild(grid);
    var g = s.gloss;
    if (g.length) {
      var SHOW = window.innerWidth <= 760 ? 6 : 10, terms = el('div', { class: 'md-terms' }, el('span', {}, g.length + ' מונחים בפרק:'));
      g.forEach(function (x, i) { terms.appendChild(el('a', { href: hrefOf(c, x.anchor), title: x.short || null, class: i >= SHOW ? 'x' : null, hidden: i >= SHOW ? '' : null }, x.he)); });
      if (g.length > SHOW) {
        var all = el('button', { type: 'button' }, 'ועוד ' + (g.length - SHOW) + ' ▾');
        all.addEventListener('click', function () { terms.querySelectorAll('a.x').forEach(function (a) { a.hidden = false; }); all.remove(); });
        terms.appendChild(all);
      }
      detail.appendChild(terms);
    }
  }
  function examDetail(e) {
    var x = e.x, p = e.p;
    detail.style.setProperty('--pc', PC[e.i % PC.length]);
    detail.setAttribute('aria-label', x.title);
    var side = el('div', { class: 'md-side' });
    if (e.best != null) side.appendChild(el('span', { class: 'md-prog' }, [el('b', {}, String(Math.round(e.best * 100))), e.passed ? ' התוצאה הטובה שלך ✓' : ' התוצאה הטובה שלך']));
    if (e.open) side.appendChild(el('a', { class: 'btn sm', href: x.href }, e.best != null ? 'לנסות שוב ←' : 'למבחן התרגול ←'));
    else side.appendChild(el('span', { class: 'tag mute' }, 'בקרוב'));
    var nPass = e.chapters.filter(function (s) { return s.passed; }).length;
    var note = !e.open ? 'ייפתח כשהפרקים של החלק יעלו.' : x.ready < x.of ? 'בינתיים על ' + x.ready + ' מתוך ' + x.of + ' הפרקים של החלק. השאר ייכנסו כשיעלו.'
      : e.passed ? 'עברת את מבחן התרגול. השאלות מתחלפות בכל ניסיון, אז אפשר לחזור אליו לפני מבחן בכיתה.'
        : e.due ? 'סיימת את כל הפרקים של החלק: זה הזמן לגשת.' : 'כדאי לגשת אחרי שמסיימים את הפרקים של החלק. עד עכשיו ' + nPass + ' מתוך ' + e.chapters.length + '.';
    detail.appendChild(el('header', { class: 'md-h' }, [
      el('div', { class: 'md-t' }, [
        el('div', { class: 'md-k' }, partName(p) + (p.sub ? ' · ' + p.sub : '')),
        el('h2', {}, e.open ? el('a', { href: x.href }, x.title) : x.title),
        el('div', { class: 'md-q' }, Math.min(x.count, x.pool || x.count) + ' שאלות · ' + x.minutes + ' דקות · עוברים מ-' + Math.round((x.pass || 0.7) * 100) + ' · לתרגול בלבד, לא ציון רשמי')
      ]),
      side
    ]));
    detail.appendChild(el('p', { class: 'md-soon' }, note));
    var list = el('div', { class: 'md-xch' });
    e.chapters.forEach(function (s) {
      var jump = el('button', { type: 'button', class: 'md-xc ' + s.kind }, [el('span', { class: 'tp-n' }, s.passed ? '✓' : String(s.n)), el('b', {}, shortOf(s.c)), el('small', {}, stationMeta(s).replace(' ✓', ''))]);
      jump.addEventListener('click', function () { var n = nodes.filter(function (k) { return k.kind === 'ch' && k.s === s; })[0]; if (n) pick(n, true); });
      list.appendChild(jump);
    });
    detail.appendChild(list);
  }
  function place(n) {                                                /* under the line on wide screens, in place on narrow ones */
    if (!n) { detail.remove(); return; }
    if (narrow.matches) { n.node.after(detail); detail.classList.remove('notch'); return; }
    route.after(detail); notch(n);
  }
  function notch(n) {                                                /* wide screens: the open card points at its station */
    var dot = n.node.querySelector('.st-dot'), a = dot.getBoundingClientRect(), b = detail.getBoundingClientRect();
    if (!b.width) return;
    detail.style.setProperty('--nx', (a.left + a.width / 2 - b.left).toFixed(1) + 'px'); detail.classList.add('notch');
  }
  function unpick() {
    nodes.forEach(function (k) { k.node.classList.remove('sel'); k.node.setAttribute('aria-expanded', 'false'); });
    detail.remove(); selKey = null;
  }
  function pick(n, user) {
    if (narrow.matches && user && selKey === n.key && detail.isConnected) {  /* narrow: pressing the open station folds it */
      unpick(); history.replaceState(null, '', location.pathname + location.search); return;
    }
    nodes.forEach(function (k) { k.node.classList.remove('sel'); k.node.setAttribute('aria-expanded', 'false'); });
    selKey = n.key; n.node.classList.add('sel'); n.node.setAttribute('aria-expanded', 'true');
    detail.innerHTML = ''; detail.className = 'mp-detail' + (n.kind === 'exam' ? ' is-exam' : '');
    if (n.kind === 'exam') examDetail(n.e); else chapterDetail(n.s);
    place(n);
    if (user) {
      userPicked = true;
      history.replaceState(null, '', '#' + n.key);
      if (Feel) Feel.haptic('select');
      if (!still()) { detail.classList.remove('md-in'); void detail.offsetWidth; detail.classList.add('md-in'); }
      if (narrow.matches) { var r = n.node.getBoundingClientRect(); if (r.top < 70 || r.top > window.innerHeight * .5) n.node.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    }
  }

  /* ---------- more of the course: the progress page and Riki ---------- */
  function more(tDone, tAll) {
    var box = el('div', { class: 'cm-more' });
    box.appendChild(el('a', { class: 'card map-entry pg-entry', href: 'me/index.html' }, [
      el('span', { class: 'pg-ring', style: '--p:' + pct(tDone, tAll), 'aria-hidden': 'true' }, el('b', {}, tDone + '/' + tAll)),
      el('span', { class: 'me-t' }, [el('b', {}, 'האזור האישי'), el('span', {}, 'ההתקדמות שלך לעומק: קריאה, תוצאות התרגול ורמת ההבנה בכל נושא, וגם הפרטים שלך בקמפוס.')]),
      el('span', { class: 'rc-go', 'aria-hidden': 'true' }, '▶')]));
    if (C.riki) {
      var rk = (raw.get('campus:course:' + C.id + ':riki', null) || {}).topics || {}, rkN = Object.keys(rk).filter(function (k) { return rk[k].proven; }).length;
      box.appendChild(el('a', { class: 'card map-entry riki-entry', href: C.riki }, [
        el('span', { class: 'riki-face', 'aria-hidden': 'true', html: RIKI }),
        el('span', { class: 'me-t' }, [el('b', {}, 'מלמדים את ריקי'), el('span', {}, 'מסבירים לסטודנטית וירטואלית נושא שלמדתם, ורואים איפה עוד יש פערים.' + (rkN ? ' הוכחתם עד עכשיו ' + rkN + ' נושאים.' : ''))]),
        el('span', { class: 'rc-go', 'aria-hidden': 'true' }, '▶')]));
    }
    return box;
  }

  /* ---------- drawing ---------- */
  var first = true;
  function draw() {
    var y = window.scrollY;
    SRS = R.sync(R.load());
    states = C.chapters.map(state); byN = {}; states.forEach(function (s) { byN[s.n] = s; });
    var built = states.filter(function (s) { return s.built; }), nPassed = states.filter(function (s) { return s.passed; }).length, st = streak();
    var cur = built.filter(function (s) { return !s.passed; })[0] || null, last = Campus.cstore.get('last', null), resume = cur;
    if (last) { var ls = built.filter(function (s) { return s.c.id === last.chapter; })[0]; if (ls && !ls.passed) resume = ls; }
    var anyStarted = built.some(function (s) { return s.started || s.passed; });
    here = anyStarted ? resume : null;
    var exams = (C.parts || []).map(function (p, i) { return p.exam ? examState(p, i) : null; }).filter(Boolean);
    var tAll = states.reduce(function (n, s) { return n + s.nT; }, 0), tDone = states.reduce(function (n, s) { return n + s.nDone; }, 0);

    root.innerHTML = '';
    var newcomer = !anyStarted && !introSeen() && !!vcur;
    root.appendChild(hero(resume, exams, anyStarted, nPassed));
    root.appendChild(el('div', { class: 'cm-strip' + (newcomer ? ' solo' : '') }, [todayCard(st, resume), newcomer ? null : videoCard()]));
    detail = el('section', { class: 'mp-detail', id: 'mp-detail', 'aria-live': 'polite' });
    root.appendChild(buildRoute(exams));
    root.appendChild(more(tDone, tAll));
    if (states.some(function (s) { return !s.built; })) root.appendChild(el('p', { class: 'mp-foot' }, 'פרקים חדשים נכנסים למפה מעצמם כשהם עולים. ' + built.length + ' מתוך ' + C.chapters.length + ' פרקים פתוחים כרגע.'));

    /* which station is open: the one in the address, the one that was open before a redraw, or (wide screens) where you are */
    var want = null, m = /^#((?:ch|exam)-[\w-]+)$/.exec(location.hash), fromHash = first && !!m;
    if (first && m) want = m[1]; else if (selKey) want = selKey;
    var n = want ? nodes.filter(function (k) { return k.key === want; })[0] : null, keep = selKey;
    selKey = null;
    if (!n && !narrow.matches && !(keep === null && !first && userPicked)) n = nodes.filter(function (k) { return k.kind === 'ch' && k.s === (resume || built[0]); })[0] || nodes[0];
    if (n) pick(n, false);
    if (fromHash && n) setTimeout(function () { (narrow.matches ? n.node : route).scrollIntoView({ block: 'start' }); }, 60);
    else if (!first) window.scrollTo(0, y);

    if (first && location.hash === '#video' && vcur) setTimeout(function () { openVideo(null, false); }, 80);
    first = false;
    if (/[?&]demo\b/.test(location.search)) demoRow(cur);
  }
  function demoRow(cur) {                                             /* testing controls: only with ?demo in the address */
    var demo = el('div', { class: 'demo-row' }, 'בקרת בדיקה: ');
    demo.appendChild(el('button', { class: 'sim-btn', type: 'button', onclick: function () { Campus.cstore.set('dayOffset', Campus.cstore.get('dayOffset', 0) + 1); draw(); } }, 'קפוץ יום קדימה'));
    demo.appendChild(el('button', { class: 'sim-btn', type: 'button', onclick: function () { if (cur) { var dn = ch(cur.c.id, 'done', {}); cur.c.topics.forEach(function (x) { dn[x.id] = 1; }); chSet(cur.c.id, 'done', dn); chSet(cur.c.id, 'exam', { score: 1, best: 1, day: Campus.today(), passed: true }); Campus.bump(3, 100); draw(); } } }, 'סמן שעברתי את הפרק הנוכחי'));
    demo.appendChild(el('span', {}, 'היום בבדיקה: +' + Campus.cstore.get('dayOffset', 0) + ' ימים'));
    root.appendChild(demo);
  }
  window.addEventListener('hashchange', function () {               /* a link to #ch-N, #exam-pN or #video while the page is already open */
    if (location.hash === '#video') { if (vcur) openVideo(null, false); return; }
    var m = /^#((?:ch|exam)-[\w-]+)$/.exec(location.hash), n = m ? nodes.filter(function (k) { return k.key === m[1]; })[0] : null;
    if (!n) return;
    if (n.key !== selKey || !detail.isConnected) pick(n, false);
    (narrow.matches ? n.node : route).scrollIntoView({ block: 'start' });
  });
  window.addEventListener('resize', function () {
    var n = selKey && !narrow.matches ? nodes.filter(function (k) { return k.key === selKey; })[0] : null;
    if (n && detail.isConnected) notch(n);
  });
  (narrow.addEventListener ? narrow.addEventListener.bind(narrow, 'change') : narrow.addListener.bind(narrow))(function () {
    var n = selKey ? nodes.filter(function (k) { return k.key === selKey; })[0] : null;
    if (!n && !narrow.matches) { n = nodes.filter(function (k) { return k.kind === 'ch' && k.s === here; })[0] || nodes[0]; if (n) pick(n, false); }
    else place(n);
  });
  draw();
})();
