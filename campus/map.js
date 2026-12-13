/* Course map, "mission line" layout: the course as one line of stations (one per chapter, coloured by part). Picking a station
   opens that chapter's topics right under the line (on phones the line runs down the page and the chapter opens in place), so the
   whole course fits on one screen. Instant search (titles, summaries, glossary terms) and a "continue where you stopped" card sit
   on top. Progress and "where I stopped" come from the keys the chapter engine writes. */
(function () {
  'use strict';
  var M = window.MAP, raw = Campus.raw;
  function el(t, a, k) { return Campus.el(t, a, k == null ? k : [].concat(k).filter(function (x) { return x != null; })); }
  Campus.boot({ meta: { id: 'map-' + M.id, course_id: M.id }, questions: {} });
  var root = document.getElementById('map');
  function ch(id, k, d) { return raw.get('campus:' + id + ':' + k, d); }
  function href(c, anchor) { return '../' + c.slug + '/index.html' + (anchor ? '#' + anchor : ''); }
  function short(c) { return c.short || String(c.title).split(':')[0]; }
  var last = Campus.cstore.get('last', null);
  var byPart = {};
  (M.parts || []).forEach(function (p, i) { p.chapters.forEach(function (s) { byPart[s] = i; }); });

  /* ---------- progress ---------- */
  M.chapters.forEach(function (c) {
    c.done = {}; c.nDone = 0; c.pos = null; c.passed = false; c.curTopic = -1; c.state = 'soon';
    c.part = byPart[c.slug] != null ? byPart[c.slug] : 0;
    if (!c.built) return;
    c.done = ch(c.id, 'done', {}) || {};
    c.nDone = (c.topics || []).filter(function (t) { return c.done[t.id]; }).length;
    c.pos = ch(c.id, 'pos', null);
    var ex = ch(c.id, 'exam', null);
    c.passed = !!ch(c.id, 'rv', null) || !!(ex && ex.passed);
    var nT = (c.topics || []).length;
    c.state = c.passed || (nT && c.nDone === nT) ? 'done' : 'open';
    if (c.pos && c.pos.anchor) (c.topics || []).forEach(function (t, i) {
      if (t.anchor === c.pos.anchor || (t.subs || []).some(function (s) { return s.anchor === c.pos.anchor; })) c.curTopic = i;
    });
  });
  var lastCh = last && M.chapters.filter(function (c) { return c.id === last.chapter && c.built; })[0];

  /* ---------- search index ---------- */
  function norm(s) {
    return String(s || '').replace(/<[^>]+>/g, ' ').replace(/[֑-ׇ]/g, '').replace(/["'״׳`’‘”“\-–—_.,:;()?!]/g, ' ')
      .toLowerCase().replace(/\s+/g, ' ').trim();
  }
  var index = [];
  M.chapters.forEach(function (c) {
    index.push({ kind: 'פרק', c: c, title: 'פרק ' + c.n + ' · ' + c.title, sub: c.guiding_question || '', href: c.built ? href(c) : null, w: 4 });
    (c.topics || []).forEach(function (t, i) {
      index.push({ kind: 'נושא', c: c, title: t.title, sub: t.summary || '', where: 'פרק ' + c.n + ' · נושא ' + (i + 1), href: href(c, t.anchor || t.id), w: 3 });
      (t.subs || []).forEach(function (s, j) {
        index.push({ kind: 'תת-נושא', c: c, title: s.title, sub: s.summary || '', where: 'פרק ' + c.n + ' · ' + (i + 1) + '.' + (j + 1) + ' · ' + t.title, href: href(c, s.anchor || s.id), w: 2 });
      });
    });
    (c.gloss || []).forEach(function (g) {
      index.push({ kind: 'מונח', c: c, title: g.he + (g.en ? ' · ' + g.en : ''), sub: g.short || '', where: 'פרק ' + c.n + ' · מילון', href: href(c, g.anchor), w: 3 });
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

  /* ---------- page ---------- */
  var PC = ['var(--a)', 'var(--c)', 'var(--b)', 'var(--e)'];          /* one colour per part: blue, green, orange, violet */
  function pc(c) { return PC[c.part % PC.length]; }
  var nBuilt = M.chapters.filter(function (c) { return c.built; }).length;
  var nTopics = M.chapters.reduce(function (a, c) { return a + (c.topics || []).length; }, 0);
  var nTerms = M.chapters.reduce(function (a, c) { return a + (c.gloss || []).length; }, 0);
  var narrow = window.matchMedia('(max-width: 760px)');

  /* top: title, search, and the "continue" card */
  var top = el('section', { class: 'mp-top' });
  var intro = el('div', { class: 'mp-intro' }, [
    el('h1', {}, 'מפת הקורס'),
    el('p', { class: 'mp-lead' }, [String(M.chapters.length) + ' פרקים בארבעה חלקים, ' + nTopics + ' נושאים ו-' + nTerms + ' מונחים. לוחצים על תחנה בקו ורואים את הנושאים שלה כאן, או מחפשים.'])
  ]);
  var input = el('input', { type: 'search', id: 'mp-q', placeholder: 'מה רוצים להיזכר? מונח, נושא, גודל…', autocomplete: 'off', enterkeyhint: 'search', 'aria-label': 'חיפוש בקורס', 'aria-controls': 'mp-res', 'aria-expanded': 'false' });
  var res = el('div', { class: 'mp-res', id: 'mp-res', role: 'listbox', hidden: '' });
  var sbox = el('div', { class: 'mp-search' }, [el('span', { class: 'mp-glass', 'aria-hidden': 'true' }), input, el('kbd', { class: 'mp-kbd', title: 'לחיצה על / קופצת לחיפוש' }, '/'), res]);
  intro.appendChild(sbox);
  top.appendChild(intro);
  var firstBuilt = M.chapters.filter(function (c) { return c.built; })[0];
  var resume = lastCh && lastCh.pos && lastCh.pos.anchor ? lastCh : null;
  var contC = resume || (lastCh && lastCh.built ? lastCh : null) || M.chapters.filter(function (c) { return c.state === 'open'; })[0] || firstBuilt;
  if (contC) {
    var nTc = (contC.topics || []).length, pct = nTc ? Math.round(100 * contC.nDone / nTc) : 0;
    var title = resume ? resume.pos.title : contC.title;
    var sub = 'פרק ' + contC.n + ' · ' + short(contC) + (resume && contC.curTopic >= 0 ? ' · נושא ' + (contC.curTopic + 1) : '');
    top.appendChild(el('a', { class: 'mp-cont', href: resume ? href(contC, resume.pos.anchor) : href(contC) }, [
      el('small', {}, resume ? 'ממשיכים מאיפה שעצרת' : (lastCh ? 'ממשיכים' : 'מתחילים מכאן')),
      el('span', { class: 'c-t' }, [el('b', {}, title), el('span', {}, sub)]),
      el('span', { class: 'c-row' }, [
        el('span', { class: 'c-bar', 'aria-label': contC.nDone + ' מתוך ' + nTc + ' נושאים' }, el('i', { style: 'width:' + pct + '%' })),
        el('span', { class: 'c-go' }, resume ? 'להמשיך ←' : 'לפרק ←')
      ])
    ]));
  }
  root.appendChild(top);

  /* the mission line: part labels, then one station per chapter */
  var route = el('section', { class: 'mp-route', 'aria-label': 'קו המשימה: כל הפרקים לפי הסדר', style: '--n:' + M.chapters.length });
  route.appendChild(el('div', { class: 'mp-route-h' }, [
    el('b', {}, 'קו המשימה'),
    el('span', { class: 'mp-legend', 'aria-hidden': 'true' }, [
      el('span', {}, [el('i', { class: 'lg-done' }), 'הושלם']), el('span', {}, [el('i', { class: 'lg-here' }), 'אתה כאן']),
      el('span', {}, [el('i', { class: 'lg-open' }), 'פתוח']), M.chapters.some(function (c) { return !c.built; }) ? el('span', {}, [el('i', { class: 'lg-soon' }), 'בקרוב']) : null
    ])
  ]));
  var partRow = el('div', { class: 'mp-parts', 'aria-hidden': 'true' });
  (M.parts || []).forEach(function (p, pi) {
    var bits = String(p.title).split('·');
    partRow.appendChild(el('div', { class: 'mp-pt', style: 'grid-column:span ' + p.chapters.length + ';--pc:' + PC[pi % PC.length] }, [
      el('i'), el('span', {}, [el('b', {}, bits[0].trim()), bits[1] ? ' · ' + bits[1].trim() : ''])
    ]));
  });
  route.appendChild(partRow);
  var line = el('div', { class: 'mp-line', role: 'list' });
  var stations = [], groups = [], run = [];
  function closeRun() {
    if (run.length > 1) {
      var members = run.slice(), names = members.map(function (c) { return c.n; });
      var g = el('button', { type: 'button', class: 'mp-grp', 'aria-expanded': 'false' }, [
        el('span', { class: 'grp-dots', 'aria-hidden': 'true' }, members.filter(function (c, i, a) { return i === 0 || a[i - 1].part !== c.part; }).map(function (c) { return el('i', { style: 'background:' + pc(c) }); })),
        el('span', { class: 'grp-t' }, 'פרקים ' + names[0] + ' עד ' + names[names.length - 1] + ' · ' + members.length + ' פרקים בקרוב'),
        el('span', { class: 'st-chev', 'aria-hidden': 'true' }, '▾')
      ]);
      g.addEventListener('click', function () {
        var on = g.getAttribute('aria-expanded') !== 'true'; g.setAttribute('aria-expanded', String(on));
        members.forEach(function (c) { c.node.classList.toggle('grp-open', on); });
      });
      line.insertBefore(g, members[0].node);
      members.forEach(function (c) { c.node.classList.add('in-grp'); });
      groups.push(g);
    }
    run = [];
  }
  M.chapters.forEach(function (c, i) {
    var nT = (c.topics || []).length, here = !!(lastCh && lastCh.id === c.id);
    var meta = !c.built ? 'בקרוב' : c.state === 'done' ? nT + '/' + nT + ' ✓' : c.nDone + '/' + nT + ' נושאים';
    var b = el('button', { type: 'button', class: 'mp-st ' + c.state + (here ? ' here' : ''), id: 'st-' + c.n, 'data-n': c.n, role: 'listitem', 'aria-expanded': 'false', 'aria-controls': 'mp-detail', style: '--pc:' + pc(c), title: c.title }, [
      here ? el('span', { class: 'st-here' }, 'אתה כאן') : null,
      el('span', { class: 'st-track' }, el('span', { class: 'st-dot' }, c.state === 'done' ? '✓' : String(c.n))),
      el('span', { class: 'st-txt' }, [el('span', { class: 'st-name' }, short(c)), el('span', { class: 'st-meta' }, meta)]),
      el('span', { class: 'st-chev', 'aria-hidden': 'true' }, c.built ? '▾' : '')
    ]);
    b.addEventListener('click', function () { pick(c, true); });
    c.node = b; stations.push(b); line.appendChild(b);
    if (!c.built) run.push(c); else closeRun();
  });
  closeRun();
  line.addEventListener('keydown', function (e) {                    /* arrows walk the line (RTL: left = next) */
    var i = stations.indexOf(document.activeElement); if (i < 0) return;
    var d = { ArrowLeft: 1, ArrowRight: -1, ArrowDown: 1, ArrowUp: -1 }[e.key], j = null;
    if (d != null && !(narrow.matches && (e.key === 'ArrowLeft' || e.key === 'ArrowRight'))) j = i + d;
    else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = stations.length - 1;
    if (j == null) return;
    e.preventDefault(); j = Math.max(0, Math.min(stations.length - 1, j));
    if (stations[j].offsetParent === null) return;                   /* hidden inside a closed group on phones */
    stations[j].focus();
  });
  route.appendChild(line);
  root.appendChild(route);

  /* the open chapter */
  var detail = el('section', { class: 'mp-detail', id: 'mp-detail', 'aria-live': 'polite' });
  var sel = null;
  function topicCard(c, t, i) {
    var done = !!c.done[t.id], cur = i === c.curTopic && !done, subsN = (t.subs || []).length;
    var card = el('article', { class: 'md-tp' + (done ? ' done' : '') + (cur ? ' cur' : '') });
    card.appendChild(el('a', { class: 'md-tp-h', href: href(c, t.anchor || t.id) }, [el('span', { class: 'tp-n' }, done ? '✓' : String(i + 1)), el('b', {}, t.title)]));
    if (t.summary) card.appendChild(el('p', { class: 'md-tp-s' }, t.summary));
    card.appendChild(el('span', { class: 'md-tp-st' }, done ? 'הושלם' : cur ? 'כאן עצרת' : 'עוד לא התחלת'));
    if (subsN) {
      var ol = el('ol', { class: 'md-subs', id: 'subs-' + c.n + '-' + (i + 1) });
      (t.subs || []).forEach(function (s, j) {
        var here = c.pos && c.pos.anchor === s.anchor;
        ol.appendChild(el('li', { class: here ? 'here' : '' }, el('a', { href: href(c, s.anchor || s.id), title: s.summary || null }, [
          el('span', { class: 'sn' }, (i + 1) + '.' + (j + 1)),
          el('span', {}, [s.title, here ? el('em', {}, 'כאן עצרת') : null])
        ])));
      });
      var open = cur;
      var more = el('button', { type: 'button', class: 'md-more', 'aria-expanded': String(open), 'aria-controls': ol.id });
      function sync() { more.textContent = open ? 'להסתיר תתי-נושאים ▴' : subsN + ' תתי-נושאים ▾'; more.setAttribute('aria-expanded', String(open)); ol.hidden = !open; }
      more.addEventListener('click', function () { open = !open; sync(); });
      sync();
      card.appendChild(more); card.appendChild(ol);
    }
    return card;
  }
  function renderDetail(c) {
    detail.innerHTML = ''; detail.style.setProperty('--pc', pc(c));
    detail.setAttribute('aria-label', 'פרק ' + c.n + ': ' + c.title);
    var p = M.parts[c.part], nT = (c.topics || []).length;
    var side = el('div', { class: 'md-side' });
    if (c.built) {
      side.appendChild(el('span', { class: 'md-prog' }, [el('b', {}, c.nDone + '/' + nT), ' נושאים']));
      var cur = c.curTopic >= 0 && c.pos ? c.topics[c.curTopic] : null;
      var goOn = cur && !c.done[cur.id];
      if (goOn) side.appendChild(el('a', { class: 'btn sm', href: href(c, c.pos.anchor) }, 'להמשיך ←'));
      side.appendChild(el('a', { class: 'btn sm' + (goOn ? ' ghost' : ''), href: href(c) }, goOn ? 'לתחילת הפרק' : 'לפרק ←'));
    } else side.appendChild(el('span', { class: 'tag mute' }, 'בקרוב'));
    detail.appendChild(el('header', { class: 'md-h' }, [
      el('div', { class: 'md-t' }, [
        el('div', { class: 'md-k' }, 'פרק ' + c.n + (p ? ' · ' + String(p.title).split('·')[0].trim() : '')),
        el('h2', {}, c.built ? el('a', { href: href(c) }, c.title) : c.title),
        c.guiding_question ? el('div', { class: 'md-q' }, c.guiding_question) : null
      ]),
      side
    ]));
    if (!c.built) { detail.appendChild(el('p', { class: 'md-soon' }, [el('b', {}, 'מה ייכנס: '), c.book || 'הפרק בכתיבה.'])); return; }
    var grid = el('div', { class: 'md-topics', style: '--cols:' + Math.min(6, Math.max(3, nT)) });
    (c.topics || []).forEach(function (t, i) { grid.appendChild(topicCard(c, t, i)); });
    detail.appendChild(grid);
    var g = c.gloss || [];
    if (g.length) {
      var SHOW = narrow.matches ? 6 : 10, terms = el('div', { class: 'md-terms' }, el('span', {}, g.length + ' מונחים בפרק:'));
      g.forEach(function (x, i) { terms.appendChild(el('a', { href: href(c, x.anchor), title: x.short || null, class: i >= SHOW ? 'x' : null, hidden: i >= SHOW ? '' : null }, x.he)); });
      if (g.length > SHOW) {
        var all = el('button', { type: 'button' }, 'ועוד ' + (g.length - SHOW) + ' ▾');
        all.addEventListener('click', function () { terms.querySelectorAll('a.x').forEach(function (a) { a.hidden = false; }); all.remove(); });
        terms.appendChild(all);
      }
      detail.appendChild(terms);
    }
  }
  function place() {                                                  /* under the line on wide screens, in place on phones */
    if (!sel) { detail.remove(); return; }
    if (narrow.matches) sel.node.after(detail); else route.after(detail);
  }
  function pick(c, user) {
    if (narrow.matches && user && sel === c && detail.isConnected) {  /* phones: tapping the open station folds it */
      c.node.setAttribute('aria-expanded', 'false'); c.node.classList.remove('sel'); detail.remove(); sel = null;
      history.replaceState(null, '', location.pathname + location.search); return;
    }
    stations.forEach(function (b) { b.classList.remove('sel'); b.setAttribute('aria-expanded', 'false'); });
    sel = c; c.node.classList.add('sel'); c.node.setAttribute('aria-expanded', 'true');
    if (c.node.classList.contains('in-grp') && !c.node.classList.contains('grp-open')) {
      var g = c.node.previousElementSibling;                           /* open the group that holds it */
      while (g && !g.classList.contains('mp-grp')) g = g.previousElementSibling;
      if (g && g.getAttribute('aria-expanded') !== 'true') g.click();
    }
    renderDetail(c); place();
    if (user) {
      history.replaceState(null, '', '#ch-' + c.n);
      if (narrow.matches) { var r = c.node.getBoundingClientRect(); if (r.top < 70 || r.top > window.innerHeight * .5) c.node.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    }
  }
  var fromHash = /^#ch-(\d+)$/.exec(location.hash), start = null;
  if (fromHash) start = M.chapters.filter(function (c) { return String(c.n) === fromHash[1]; })[0];
  if (!start && !narrow.matches) start = (lastCh && lastCh.built ? lastCh : null) || contC || M.chapters[0];
  if (start) pick(start, false);
  (narrow.addEventListener ? narrow.addEventListener.bind(narrow, 'change') : narrow.addListener.bind(narrow))(function () {
    if (!sel && !narrow.matches) pick((lastCh && lastCh.built ? lastCh : null) || contC || M.chapters[0], false); else place();
  });
  root.appendChild(el('p', { class: 'mp-foot' }, 'פרקים חדשים נכנסים לקו מעצמם כשהם עולים. ' + nBuilt + ' מתוך ' + M.chapters.length + ' פרקים פתוחים כרגע.'));

  /* ---------- search behaviour ---------- */
  var hit = -1, results = [];
  function render() {
    var q = input.value; results = search(q); hit = results.length ? 0 : -1; res.innerHTML = '';
    if (!q.trim()) { res.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
    res.hidden = false; input.setAttribute('aria-expanded', 'true');
    if (!results.length) { res.appendChild(el('div', { class: 'mp-none' }, 'לא נמצא. אפשר לנסות מילה אחרת, או מונח באנגלית.')); return; }
    results.forEach(function (it, i) {
      res.appendChild(el('a', { class: 'mp-hit' + (i === 0 ? ' sel' : ''), href: it.href, role: 'option', 'data-i': i }, [
        el('span', { class: 'k k-' + ({ 'פרק': 'c', 'נושא': 't', 'תת-נושא': 's', 'מונח': 'g' }[it.kind]) }, it.kind),
        el('span', { class: 'h-b' }, [el('b', { html: mark(it.title, q) }), it.sub ? el('span', { html: mark(it.sub, q) }) : null, it.where ? el('small', {}, it.where) : null])
      ]));
    });
  }
  function move(d) {
    var hits = res.querySelectorAll('.mp-hit'); if (!hits.length) return;
    hit = (hit + d + hits.length) % hits.length;
    hits.forEach(function (h, i) { h.classList.toggle('sel', i === hit); });
    hits[hit].scrollIntoView({ block: 'nearest' });
  }
  input.addEventListener('input', render);
  input.addEventListener('focus', function () { if (input.value.trim()) render(); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter' && hit >= 0 && results[hit]) { e.preventDefault(); location.href = results[hit].href; }
    else if (e.key === 'Escape') { input.value = ''; render(); }
  });
  document.addEventListener('click', function (e) { if (!sbox.contains(e.target)) { res.hidden = true; input.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== input && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); input.focus(); input.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  });

})();
