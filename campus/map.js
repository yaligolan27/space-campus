/* Course map: every part, chapter, topic and sub-topic on one page, with instant search (titles, summaries, glossary terms)
   and a direct link into the chapter at the right anchor. Progress and "where I stopped" come from the keys the chapter engine writes. */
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
    c.done = {}; c.nDone = 0; c.pos = null; c.passed = false;
    if (!c.built) return;
    c.done = ch(c.id, 'done', {}) || {};
    c.nDone = (c.topics || []).filter(function (t) { return c.done[t.id]; }).length;
    c.pos = ch(c.id, 'pos', null);
    var ex = ch(c.id, 'exam', null);
    c.passed = !!ch(c.id, 'rv', null) || !!(ex && ex.passed);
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
  var nBuilt = M.chapters.filter(function (c) { return c.built; }).length;
  var nTopics = M.chapters.reduce(function (a, c) { return a + (c.topics || []).length; }, 0);
  var nSubs = M.chapters.reduce(function (a, c) { return a + (c.topics || []).reduce(function (b, t) { return b + (t.subs || []).length; }, 0); }, 0);
  var nTerms = M.chapters.reduce(function (a, c) { return a + (c.gloss || []).length; }, 0);

  var head = el('section', { class: 'mp-head' }, [
    el('h1', {}, 'מפת הקורס'),
    el('p', { class: 'mp-lead' }, 'כל הקורס במבט אחד. רוצים להיזכר במשהו? מחפשים, או לוחצים על פרק ונושא ומגיעים ישר למקום בפרק.'),
    el('p', { class: 'mp-count' }, [el('b', {}, String(M.chapters.length)), ' פרקים · ', el('b', {}, String(nTopics)), ' נושאים · ', el('b', {}, String(nSubs)), ' תתי-נושאים · ', el('b', {}, String(nTerms)), ' מונחים במילון'])
  ]);
  var input = el('input', { type: 'search', id: 'mp-q', placeholder: 'מה רוצים להיזכר? מונח, נושא, גודל…', autocomplete: 'off', enterkeyhint: 'search', 'aria-label': 'חיפוש בקורס', 'aria-controls': 'mp-res', 'aria-expanded': 'false' });
  var res = el('div', { class: 'mp-res', id: 'mp-res', role: 'listbox', hidden: '' });
  var sbox = el('div', { class: 'mp-search' }, [el('span', { class: 'mp-glass', 'aria-hidden': 'true' }), input, el('kbd', { class: 'mp-kbd', title: 'לחיצה על / קופצת לחיפוש' }, '/'), res]);
  head.appendChild(sbox);
  root.appendChild(head);

  /* constellation overview: one card per part, one planet per chapter */
  var sky = el('section', { class: 'mp-sky', 'aria-label': 'מבט על: חלקי הקורס והפרקים' });
  (M.parts || []).forEach(function (p, pi) {
    var list = M.chapters.filter(function (c) { return p.chapters.indexOf(c.slug) >= 0; });
    var orbit = el('div', { class: 'mp-orbit' });
    list.forEach(function (c) {
      var nT = (c.topics || []).length, pct = nT ? Math.round(100 * c.nDone / nT) : 0;
      var cls = 'mp-planet' + (c.built ? '' : ' soon') + (c.passed ? ' passed' : '') + (lastCh && lastCh.id === c.id ? ' here' : '');
      orbit.appendChild(el('a', { class: cls, href: '#ch-' + c.n, title: c.title + (c.built ? '' : ' · בקרוב') }, [
        el('span', { class: 'pl-ball', style: '--p:' + pct + '%;--s:' + (40 + Math.min(nT, 6) * 4) + 'px' }, el('span', {}, c.passed ? '✓' : String(c.n))),
        el('span', { class: 'pl-name' }, short(c)),
        el('span', { class: 'pl-meta' }, c.built ? (nT + ' נושאים' + (c.nDone ? ' · ' + c.nDone + ' הושלמו' : '')) : 'בקרוב')
      ]));
    });
    var parts = String(p.title).split('·');
    sky.appendChild(el('div', { class: 'mp-part p' + (pi + 1) }, [
      el('div', { class: 'mp-part-h' }, [el('b', {}, (parts[1] || parts[0]).trim()), el('span', {}, (parts[1] ? parts[0].trim() + ' · ' : '') + (p.sub || ''))]),
      orbit
    ]));
  });
  root.appendChild(sky);

  /* sticky jump bar + summaries toggle */
  var showSum = !!Campus.cstore.get('mapSummaries', false);
  var jump = el('nav', { class: 'mp-jump', 'aria-label': 'קפיצה לפרק' });
  var jumpRow = el('div', { class: 'mp-jump-row' });
  M.chapters.forEach(function (c) { jumpRow.appendChild(el('a', { href: '#ch-' + c.n, class: c.built ? '' : 'soon', 'data-n': c.n, title: c.title }, String(c.n))); });
  var tgl = el('button', { type: 'button', class: 'mp-tgl', 'aria-pressed': String(showSum) }, 'תקצירים');
  tgl.addEventListener('click', function () { showSum = !showSum; Campus.cstore.set('mapSummaries', showSum); tgl.setAttribute('aria-pressed', String(showSum)); document.body.classList.toggle('mp-sum', showSum); });
  document.body.classList.toggle('mp-sum', showSum);
  jump.appendChild(el('span', { class: 'mp-jump-l' }, 'פרק'));
  jump.appendChild(jumpRow); jump.appendChild(tgl);
  root.appendChild(jump);
  function stick() { var tb = document.querySelector('.topbar'); if (tb) { jump.style.top = tb.offsetHeight + 'px'; document.documentElement.style.scrollPaddingTop = (tb.offsetHeight + jump.offsetHeight + 16) + 'px'; } }
  stick(); window.addEventListener('resize', stick);

  /* atlas: every chapter with its topics and sub-topics */
  var atlas = el('div', { class: 'mp-atlas' }), curPart = -1;
  M.chapters.forEach(function (c) {
    var pi = byPart[c.slug];
    if (pi != null && pi !== curPart) {
      curPart = pi; var p = M.parts[pi];
      atlas.appendChild(el('div', { class: 'mp-part-sep' }, [el('h2', {}, p.title), el('span', {}, p.sub || '')]));
    }
    var nT = (c.topics || []).length;
    var sec = el('section', { class: 'mp-ch' + (c.built ? '' : ' soon') + (c.passed ? ' passed' : ''), id: 'ch-' + c.n, 'data-n': c.n });
    var side = el('span', { class: 'mp-ch-side' });
    if (c.built) {
      side.appendChild(el('span', { class: 'mp-prog', html: '<b>' + c.nDone + '/' + nT + '</b> נושאים' }));
      side.appendChild(el('a', { class: 'btn sm', href: href(c) }, 'לפרק'));
    } else side.appendChild(el('span', { class: 'tag mute' }, 'בקרוב'));
    sec.appendChild(el('header', { class: 'mp-ch-h' }, [
      el('span', { class: 'mp-ch-n' }, c.passed ? '✓' : String(c.n)),
      el('span', { class: 'mp-ch-t' }, [el(c.built ? 'a' : 'span', { href: c.built ? href(c) : null, class: 'mp-ch-title' }, c.title), el('span', { class: 'mp-ch-q' }, c.guiding_question || '')]),
      side
    ]));
    if (c.built) {
      var grid = el('div', { class: 'mp-topics' });
      (c.topics || []).forEach(function (t, i) {
        var done = !!c.done[t.id], hereT = c.pos && c.pos.anchor && (c.pos.anchor === t.anchor || (t.subs || []).some(function (s) { return s.anchor === c.pos.anchor; }));
        var ul = el('ol', { class: 'mp-subs' });
        (t.subs || []).forEach(function (s, j) {
          var here = lastCh && lastCh.id === c.id && c.pos && c.pos.anchor === s.anchor;
          ul.appendChild(el('li', { class: here ? 'here' : '' }, el('a', { href: href(c, s.anchor || s.id) }, [
            el('span', { class: 'mp-sn' }, (i + 1) + '.' + (j + 1)),
            el('span', { class: 'mp-st' }, [el('span', {}, s.title), here ? el('em', { class: 'pin' }, 'כאן עצרת') : null, s.summary ? el('small', {}, s.summary) : null])
          ])));
        });
        grid.appendChild(el('article', { class: 'mp-topic' + (done ? ' done' : '') + (hereT ? ' cur' : '') }, [
          el('a', { class: 'mp-topic-h', href: href(c, t.anchor || t.id) }, [el('span', { class: 'tn' }, done ? '✓' : String(i + 1)), el('b', {}, t.title)]),
          t.summary ? el('p', { class: 'mp-topic-s' }, t.summary) : null,
          ul
        ]));
      });
      sec.appendChild(grid);
    } else {
      sec.appendChild(el('p', { class: 'mp-soon' }, [el('b', {}, 'מה ייכנס: '), c.book || 'הפרק בכתיבה.']));
    }
    atlas.appendChild(sec);
  });
  root.appendChild(atlas);
  root.appendChild(el('p', { class: 'mp-foot' }, 'פרקים חדשים נכנסים למפה מעצמם כשהם עולים. ' + nBuilt + ' מתוך ' + M.chapters.length + ' פרקים פתוחים כרגע.'));

  /* ---------- search behaviour ---------- */
  var sel = -1, results = [];
  function render() {
    var q = input.value; results = search(q); sel = results.length ? 0 : -1; res.innerHTML = '';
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
    sel = (sel + d + hits.length) % hits.length;
    hits.forEach(function (h, i) { h.classList.toggle('sel', i === sel); });
    hits[sel].scrollIntoView({ block: 'nearest' });
  }
  input.addEventListener('input', render);
  input.addEventListener('focus', function () { if (input.value.trim()) render(); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter' && sel >= 0 && results[sel]) { e.preventDefault(); location.href = results[sel].href; }
    else if (e.key === 'Escape') { input.value = ''; render(); }
  });
  document.addEventListener('click', function (e) { if (!sbox.contains(e.target)) { res.hidden = true; input.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== input && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); input.focus(); input.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  });

  /* ---------- jump bar: highlight the chapter on screen ---------- */
  var secs = [].slice.call(document.querySelectorAll('.mp-ch')), links = [].slice.call(jumpRow.querySelectorAll('a'));
  function spy() {
    var cur = null;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top < 170) cur = s.getAttribute('data-n'); });
    links.forEach(function (a) {
      var on = a.getAttribute('data-n') === cur;
      if (on && !a.classList.contains('on')) { var r = jumpRow; r.scrollTo({ left: a.offsetLeft - r.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' }); }
      a.classList.toggle('on', on);
    });
  }
  window.addEventListener('scroll', spy, { passive: true }); spy();
})();
