/* The screen of a lesson: one long scroll for a topic, over a picture that stays (the user, 2026-12-23: no button to press at
   every moment, the words come in and go out gradually while you scroll, and the film of the topic opens at once).

   A chapter is its opening (#/lesson/<chapter>/open), its topics (/L1, a step of a topic /L1/s<n>) and its end (/sum). Each is
   a line of passages (lessons/<course>/<chapter>.json, written by tools/build_lessons.py), all of them on the screen from the
   start, one under the other:
     a topic       its film; its steps, each opened by a question about a real case, with two to four questions to answer on the
                   way; then a challenge to solve by hand, what to take, a quiz of five questions, and the way to the next topic
     the opening   its film, and the map of its topics
     the end       the answer to the question of the chapter, the concept map, the task, and the practice exam
     fast          (#/lesson/<chapter>/fast) the whole chapter in its summaries only: the film of every topic and what to take from
                   it, one topic under the other, then the answer to the question of the chapter, and the practice exam
   The method and the research behind it: docs/lesson.md.

   One passage is read at a time: the one on the reading line (R.line) is bright, those before it are gone and the one after it
   is faint. Behind the words, or above them on a phone, stands the picture of the passage that is read: a photograph that has
   to do with what is said, or a simulation in the state that the words speak about. A simulation comes only where it explains
   something (the user, 2026-12-23); a photograph stands still.
   The scroll is the browser's own. Only a press that leads somewhere (an answer, the bar, the contents) glides there.

   All the simulations of the chapter live in one frame, the stage (?stage, engine/campus.js), which is loaded once and stays
   while the reader goes from topic to topic. A hand on the simulation moves it, and what the hand did stays until the words
   speak about another state.

   This file draws and listens. What a learner did is written by app.js, through the kit (K) that chapterScreen() hands over. */
(function () {
  'use strict';
  var STACK = '(max-width:620px), (max-aspect-ratio:1/1)';      /* the picture above the words; the same line in lesson.css */

  function face(D, key) {                                        /* the photograph of a topic: the one of its first question */
    var img = '';
    ((D.topics[key] || {}).parts || []).some(function (x) { return x.m.some(function (m) { return (img = m.pic || ''); }); });
    return img;
  }
  function open(app, K) {
    var esc = K.esc, ic = K.ic, pk = K.pk, ch = K.ch, D = K.data;
    var mq = matchMedia(STACK), at = null, ps = [], els = [], marked = {}, cur = -1, gone = false, later = [];
    var checks = {}, vids = {}, asked = {};
    (pk.sections || []).forEach(function (x) { if (x.check) checks[x.id] = x.check; });
    (pk.videos || []).forEach(function (v) { vids[v.id] = v; });
    (pk.lessons || []).forEach(function (L, i) { ((L.test || {}).forms || []).forEach(function (f) { f.forEach(function (q) { asked[q.id] = { q: q, i: i, key: L.id }; }); }); });

    app.innerHTML = '<div class="les over' + (K.slow ? ' slow' : '') + '"><div class="les-page photo' + (K.paper ? K.paper === 'article' ? ' doc art' : ' doc' : '') + '">' +      /* over: it comes in over the photograph of the screen before (lesWay() in app.js), until its own first one is there */
      '<div class="les-scene" role="region" aria-label="הצילום"><div class="beyond"></div><div class="les-bg"></div><button type="button" class="les-open" data-zoom="" aria-label="לפתוח את הצילום על כל המסך">' + ic('grow') + '</button><p class="les-cap"></p><i class="les-edge"></i></div>' +
      '<header class="les-top"><a class="les-back backbtn" href="' + esc(K.close) + '" title="ההתקדמות נשמרת">' + ic('chev', 'flip') + '<span>' + esc(K.backTo) + '</span></a>' +
        '<nav class="les-prog" aria-label="החלקים של הנושא"></nav>' +
        '<div class="les-tools"><button type="button" class="les-chat" data-friends-talk aria-controls="lvTalk" aria-expanded="false" aria-label="לשאול את ריקי או את גבאי">' + ic('chat') + '<span>לשאול</span></button>' +
        (K.views ? '<button type="button" class="les-view" data-view aria-expanded="false" aria-controls="lesViews">' + ic('view') + '<span>תצוגה</span></button>' : '') +
        '<button type="button" class="les-list" data-toc aria-expanded="false" aria-controls="toc">' + ic('list') + '<span>תוכן</span></button>' +
        '<button type="button" class="les-w" data-gl-toggle aria-pressed="false" aria-controls="gl">' + ic('book') + '<span>מילון</span></button></div></header>' +
      '<div class="les-roll" tabindex="-1"><main class="les-col" id="main"></main>' +
        '<div class="les-front"><button type="button" class="les-shut" data-full="0">' + ic('x') + '<span>לחזור לקריאה</span></button>' +      /* the first there, and Tab goes from it into the simulation */
          '<iframe class="les-stage" title="ההדגמה שמלווה את הקריאה"></iframe>' +
          '<ul class="les-mini" aria-hidden="true"></ul><div class="les-say" role="status"></div></div>' +
        '<nav class="rim" aria-label="הנושאים של הפרק"></nav><nav class="les-rail" aria-label="החלקים של הנושא"></nav></div>' +
      '<button type="button" class="les-down" data-down><span>לגלול</span>' + ic('chev') + '</button></div>' +
      '<div class="les-zoom" role="dialog" aria-modal="true" aria-label="הצילום על כל המסך" hidden><div class="zm-w"><div class="zm-i"></div></div><p class="zm-c"></p><button type="button" class="zm-x">' + ic('x') + '<span>לחזור לקריאה</span></button></div>' +
      '<div class="toc-scrim" data-toc hidden></div><aside class="toc" id="toc" aria-label="תוכן הפרק" hidden></aside>' + (K.views ? '<div class="menu les-vs" id="lesViews" role="region" aria-label="תצוגה" hidden>' + K.views + '</div>' : '') + K.glossary() + '</div>';
    function $(q) { return root.querySelector(q); }
    var root = app.querySelector('.les'), page = $('.les-page'), roll = $('.les-roll'), col = $('.les-col'), front = $('.les-front'), frame = $('.les-stage'), bg = $('.les-bg'), pics = $('.les-scene');
    var topEl = $('.les-top'), prog = $('.les-prog'), rail = $('.les-rail'), sayEl = $('.les-say'), mini = $('.les-mini'), toc = $('.toc'), listBtn = $('.les-list'), vs = $('.les-vs');
    function stacked() { return mq.matches; }
    /* the way to read, which every learner picks (READS in app.js): "page" is a study page, a text that stays where it is, with the
       list of its parts on one side and one small picture on the other (reading.css); "article" is that text in one column, with every
       picture in its own place in it (figures()); "full" has the picture over the whole screen. The opening of a chapter has nothing to
       read, and is the same in all of them. calm: a study page or an article is open; above: the picture stands above the words */
    function calm() { return page.classList.contains('doc'); }
    function art() { return page.classList.contains('art'); }
    function above() { return stacked() && !art(); }
    function ways() {
      var r = document.documentElement.getAttribute('data-read'), doc = !!at && at.key !== 'open' && r !== 'full', own = doc && r !== 'article' ? front : page;
      page.classList.toggle('doc', doc); page.classList.toggle('art', doc && r === 'article');
      if (pics.parentNode !== own) own.prepend(pics);            /* on a study page a photograph stands where the simulation does, and rolls and stays with it */
    }
    function broad(p) { return !!p.wide && !(p.k === 'film' && calm() && !stacked()); }      /* over the whole width: the film of a study page stands in its column */
    function spans() { ps.forEach(function (p, i) { els[i].classList.toggle('wide', broad(p)); }); }
    function moves() { var c = document.documentElement.classList; return c.contains('fx-on') && !c.contains('fx-key') && !c.contains('fx-had'); }      /* nothing glides after a key, after a swipe back, or when less motion was asked for */

    /* the simulations of a page that is read stand on its own ground: on light paper in the light mode (html.day: EMBED_CSS in
       tools/build_hub_apollo.py). On the full screen, and in the opening of a chapter, they stay in the night */
    function onPaper() { return document.documentElement.getAttribute('data-theme') === 'light' && calm(); }
    /* how a simulation stands (place() of the stage, engine/campus.js). cap: on a page that is read, so its caption is under it and its pictures do not melt
       into the night. free: its place has a margin on both its sides, so every picture in it has round corners. Above the words of a phone, or opened there,
       it goes from side to side of the screen, and what ends there is square */
    function where(fr) { return { day: onPaper(), cap: calm(), free: (fr || frame).offsetWidth < innerWidth - 8 }; }
    function tint() { post(where()); F.forEach(function (f) { post(where(f.fr), f.fr); }); }

    /* ---------- the stage: which simulation is seen, and in what state ---------- */
    var S = { on: false, now: '', left: {}, next: null, last: null };      /* left: simulation -> the state the text left it in, as a string. last: what the text showed last */
    function post(m, to) { m.campusStage = 1; try { (to || frame).contentWindow.postMessage(m, '*'); } catch (e) { /* not loaded yet */ } }
    /* The page of the simulations is the heaviest thing here. A topic that opens on a simulation asks for it at once; else it comes
       after what is seen first, the photograph and the still of the film, and not later than it takes to begin to read */
    function board() {
      if (!frame.getAttribute('src')) bring(frame, front, function () { return S.on; }, function () { S.on = false; S.now = ''; S.left = {}; S.next = S.last; page.classList.remove('staged'); });
    }
    function bring(fr, host, on, lost) { K.bring(fr, K.stage, function () { return gone || on(); }, function () { amiss(host, fr); }, lost); }      /* lost: its pictures are gone, and it comes anew (K.bring) */
    function amiss(host, fr) {                                   /* the simulations did not come into this frame, and their place says so; without fr: they are there now */
      var x = host.querySelector(':scope>.les-vx'); if (x && !fr) x.remove(); if (x || !fr) return;
      host.insertAdjacentHTML('beforeend', '<div class="les-vx les-sx" role="status"><div><p>ההדגמה לא נטענה</p><button type="button" class="btn sm">לנסות שוב</button></div></div>');
      host.lastChild.querySelector('button').addEventListener('click', function () { host.lastChild.remove(); K.tryNow(fr); });
    }
    function early() {
      if (art() || frame.getAttribute('src')) return;            /* in an article every simulation has a frame of its own */
      var l = [ps[cur].img, (els[cur].querySelector('video') || {}).poster].filter(Boolean), n = l.length;
      l.forEach(function (u) { var im = new Image(); im.onload = im.onerror = function () { if (!--n) board(); }; im.src = u; });
      setTimeout(board, n ? 3000 : 0);
    }
    /* asks: the screen waits to hear what it says there (a challenge). led: the words ask the reader to move something in it. p: the passage
       that is reached. A reader may press a word of it before the page has come to it (S.by). Then its words have been heard, and what was
       pressed stays: the first of its words does not take the simulation back */
    function show(v, s, asks, led, p) {
      var k = s ? JSON.stringify(s) : '', was = S.left[v];
      if (p && S.by === p && !asks) { S.by = null; if (S.now === v) S.left[v] = k; return; }
      S.last = [v, s, asks, led]; if (!S.on) { S.next = S.last; board(); return; }
      if (S.now === v && was === k) return;                      /* nothing new is said about it: it stays as the learner left it */
      S.by = null; letGo();
      post({ show: v, state: was === k ? null : s, ms: S.now === v ? 900 : 0, fresh: !s && !!was, ask: !!asks, led: !!led });
      S.now = v; S.left[v] = k;
    }
    function onMsg(e) {
      var d = e.data || {}, f = F.filter(function (x) { return x.fr.contentWindow === e.source; })[0], p = f ? f.p : ps[cur]; if (d.campusStage !== 1 || !(f || e.source === frame.contentWindow)) return;
      if (d.ready) ['wheel', 'touchmove'].forEach(function (n) { e.source.addEventListener(n, loose, { passive: true }); });      /* a hand that rolls the page over a simulation is heard only in its frame */
      if (d.ready && f) e.source.document.addEventListener('focusin', function (x) { if (!OPEN && x.target.matches(':focus-visible')) setTimeout(inSight, 0, f.el.firstChild); });      /* a key that walked into a simulation of an article: the browser brings only the control */
      if (d.ready) { K.gotIt(f ? f.fr : frame); amiss(f ? f.el.firstChild : front); post(Object.assign(where(f && f.fr), { full: !!OPEN && OPEN.fr === (f ? f.fr : frame) }), f && f.fr); }
      if (d.ready && f) { f.on = true; f.t = performance.now(); f.left = f.s ? JSON.stringify(f.s) : ''; post({ show: f.v, state: f.s, ms: 0, ask: !!p.task, led: !!(f.p.led || f.p.first) }, f.fr); f.el.classList.add('on'); setTimeout(live, 1300); }
      else if (d.ready) { S.on = true; page.classList.add('staged'); ahead(); if (S.next) { var n = S.next; S.next = null; show(n[0], n[1], n[2], n[3]); } if (S.take) post({ take: true }); come(); }
      if (d.touch) {
        if (LET && LET.moved && LET.f === (f || null)) letGo();
        if (p && p.task && p.task.sim === d.sim) judge(p, d);
        else if (f) told(f, tells(d, f.fr));
        else { sayEl.innerHTML = tells(d, frame); page.classList.toggle('saying', !!sayEl.innerHTML); }
      }
      if ((d.open || d.key) && window.CampusFx) window.CampusFx.hand(!!(d.key || d.typed));      /* what is pressed in the frame is not heard here */
      if (d.open) full(true, f);
      if (d.key) { HELD = null; key(d.key, d.shift); }
    }
    function tight(el) { return el.clientHeight < (el.clientWidth > 480 ? 381 : 400); }      /* a simulation in this place has no room for words under its controls (EMBED_CSS in tools/build_hub_apollo.py): what it says after a touch, and in an article its caption too, stand under it here */
    function tells(d, fr) { return tight(fr) ? d.say || '' : ''; }
    function told(f, h) { f.cap.lastChild.innerHTML = h; f.cap.classList.toggle('said', !!h); if (h) f.cap.style.minHeight = f.cap.offsetHeight + 'px'; }      /* it may grow under the finger, and never jumps back */
    window.addEventListener('message', onMsg);
    function ahead() {                                           /* the simulations of this step and of the next are built before they are needed */
      var seen = {}, n = ps[cur] ? ps[cur].n : 0; if (art()) return;
      ps.forEach(function (p) { if (p.pic && (p.n === n || p.n === n + 1)) seen[p.pic.v] = 1; });
      if (S.on && Object.keys(seen).length) post({ ready: Object.keys(seen) });
    }
    /* What stands over the words on the whole screen (a simulation, a photograph) has a place of its own in the history of the browser,
       so the way back, the one of a phone too, closes it and the topic stays open. Closed by hand, its place goes with it. Until
       then the address is not written (rest()). veil: how it closes; lag: its place is on the way out */
    var veil = null, lag = false;
    function laid() { return !!(history.state && history.state.veil); }
    function mark() { try { history.pushState({ veil: 1 }, ''); } catch (e) { /* a frame without an address */ } }
    function raise(close) { veil = close; if (!lag && !laid()) mark(); }
    function lift() { if (!veil) return; veil = null; if (laid()) { lag = true; history.back(); } }
    function onPop(e) {
      var f = veil;
      if (lag) { lag = false; if (f) mark(); }                   /* it was opened again meanwhile */
      else if (f && !laid()) { veil = null; f(e.hasUAVisualTransition); }      /* true: the browser itself has just shown it going */
    }
    window.addEventListener('popstate', onPop);
    if (laid()) { lag = true; history.back(); }                  /* the page was loaded again while it was open */
    /* the simulation on the whole screen, with everything it has. It is the same one, in the same frame, and it opens as the hand left it. The
       place that gets the screen (.big) is the one beside the words (front), or in an article the place of the figure among them (f), and
       the way back and the list of what is asked for go in there with it. What lies around it stays as it is until it closes, and is not
       reached: not by a finger, not with Tab, not by a screen reader. OPEN: what is open. late: what waits for it to close, because
       the phone was turned meanwhile, or the challenge was solved */
    var OPEN = null, late = null, shutEl = $('.les-shut');
    function under() { return !!OPEN && (late = late || true); }
    function around(e) { for (var l = []; e !== page; e = e.parentNode) l = l.concat([].filter.call(e.parentNode.children, function (x) { return x !== e; })); return l; }
    /* On a wide screen the drawing itself grows from its place to the large one, and goes back there, as a photograph does (seat(), below):
       one drawing all the way. On a phone that stands its place is as wide as the screen, and the whole view opens out of that place. The
       motion is in fx.css, and its classes stay only for as long as it takes (ends()).
       spot(): where the drawing lies on the screen, also when it is still on its way, with a small copy of its picture. grow(): the frame
       takes its new form now, and the drawing in it sets out from where it was (a). What stands beside it comes after it (html.grows in
       tools/build_hub_apollo.py). cuts(): the words are not masked under the bar any more (.full .les-roll), and until the ground covers
       them they end there */
    function sheet(w, h) { var m = document.createElement('canvas'); m.width = w; m.height = Math.max(1, Math.round(h)); return m; }
    function spot(fr) {
      try {
        var o = fr.getBoundingClientRect(), k = o.width / fr.offsetWidth, c = fr.contentDocument.querySelector('figure.on .sim-stage canvas'), r = c.getBoundingClientRect(), m, g; if (!r.width) return null;
        m = sheet(160, 160 * r.height / r.width); g = m.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, 160, m.height);      /* a thin line is not lost */
        return { x: o.left + k * (r.left + r.width / 2), y: o.top + k * (r.top + r.height / 2), w: k * r.width, h: k * r.height, pic: m };
      } catch (e) { return null; }                               /* it is not loaded yet, or nothing is on it */
    }
    /* The two places of a drawing have not one shape, and it fills each in its own way: a globe is as large as its place is high, a chart as
       wide as its place is, and what is left over stands at one side of it. So it is looked for where the new picture (b) lies best on the one
       that was there (a): at nine sizes, from as wide as it was to as high as it was, moved up to an eighth of the width to every side. Only
       how much is painted on a dot counts. around(): the best place at one size, up to far dots from o, on maps of n dots to the width: first
       on coarse ones, then on finer ones near what was found. k: the size. x, y: how far from the middle of the old place */
    function lies(a, b) {
      var kw = a.w / b.w, z = Math.pow(a.h / b.h / kw, 1 / 16), none = { n: 0, k: kw, x: 0, y: 0 }, best = none, was = {}, i, o;
      function map(p, k, n) {
        var c = sheet(1.25 * n + 10, n * a.h / a.w + n / 4 + 10), x = c.getContext('2d', { willReadFrequently: true }), f = n * k / a.w;
        x.drawImage(p.pic, (c.width - f * p.w) / 2, (c.height - f * p.h) / 2, f * p.w, f * p.h); return x.getImageData(0, 0, c.width, c.height);
      }
      function around(o, k, n, far) {
        var p = was[n] = was[n] || map(a, 1, n), W = p.width, m = n / 8 + 5, P = p.data, Q = map(b, k, n).data, l = { n: 0, k: k, x: o.x, y: o.y }, i, j, g, h, r, x, y, u, v, w, e;
        for (i = 0; i <= 2 * far; i++) for (j = 0; j <= 2 * far; j++) {      /* from the middle outwards: what lies as well there stays there */
          x = Math.round(n * o.x) + (i % 2 ? (i + 1) / 2 : -i / 2); y = Math.round(n * o.y) + (j % 2 ? (j + 1) / 2 : -j / 2); u = v = w = 0;
          for (r = m; r < p.height - m; r++) for (g = 4 * (r * W + m) + 3, e = g + 4 * n, h = g - 4 * (y * W + x); g < e; g += 4, h += 4) { u += P[g] * Q[h]; v += P[g] * P[g]; w += Q[h] * Q[h]; }
          u /= Math.sqrt(v * w || 1); if (u > l.n) l = { n: u, k: k, x: x / n, y: y / n };
        }
        return l;
      }
      function better(o) { if (o.n > best.n) best = o; }
      try {
        for (i = 0; i < 9; i++) { o = kw * Math.pow(z, 2 * i); better(around(around(none, o, 32, 4), o, 64, 2)); }
        o = best; best = none; if (o.n) [1, z, 1 / z].forEach(function (f) { better(around(o, o.k * f, 128, 1)); });
      } catch (e) { best = none; }                               /* its dots cannot be read: as wide as it was, and in the middle */
      return { k: best.k, x: best.x * a.w, y: best.y * a.w };
    }
    function grow(on, a, fr) {
      var w = fr.contentWindow, h = w.document.documentElement, o, b, k; h.classList.toggle('full', on); o = fr.getBoundingClientRect(); w.dispatchEvent(new Event('resize')); b = spot(fr); if (!b) return;
      k = lies(a, b); [['--x', (a.x + k.x - o.left - k.k * (b.x - o.left)).toFixed(1) + 'px'], ['--y', (a.y + k.y - o.top - k.k * (b.y - o.top)).toFixed(1) + 'px'], ['--s', k.k.toFixed(4)]].forEach(function (v) { fr.style.setProperty(v[0], v[1]); });
      page.classList.add('grows'); fr.classList.add('flies'); h.classList.add('grows');
    }
    function cuts(f) {
      var y = topEl.getBoundingClientRect().bottom, l = [].slice.call(col.querySelectorAll('.les-in:not(.holds)')), e = f && f.el;
      for (; e && !e.matches('.les-in'); e = e.parentNode) l = l.concat([].filter.call(e.parentNode.children, function (x) { return x !== e; }));      /* what stands around the figure in its own passage */
      l.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.top < y && r.bottom > 0) { e.style.setProperty('--cut', Math.round(y - r.top) + 'px'); e.classList.add('cuts'); } });
    }
    function ends() {
      clearTimeout(T.full); page.classList.remove('unfolds', 'shrunk', 'grows');
      [].forEach.call(root.querySelectorAll('.flies'), function (e) { e.classList.remove('flies'); try { e.contentDocument.documentElement.classList.remove('grows'); } catch (x) { /* it is gone */ } });
      [].forEach.call(col.querySelectorAll(OPEN ? '.cuts' : '.cuts,.holds'), function (e) { e.classList.remove('cuts', 'holds'); });
    }
    function full(on, f, now) {                                  /* f: the figure of an article that asked for it. now: with no motion */
      var o = on ? { box: f ? f.el.firstChild : front, fr: f ? f.fr : frame, f: f } : OPEN, go = !now && moves(), was = late, r, a; if (!o || !o.fr || on && OPEN) return;
      r = o.fr.getBoundingClientRect(); a = go && !stacked() ? spot(o.fr) : null; ends(); if (on && f && f.back) landed(f); if (on) raise(function (now) { full(false, null, now); }); else lift();
      if (on) { o.out = around(o.box); o.box.style.setProperty('--from', 'inset(' + [r.top, innerWidth - r.right, innerHeight - r.bottom, r.left].map(function (x) { return Math.max(0, Math.round(x)) + 'px'; }).join(' ') + ')'); }
      if (f && on) { if (!CAME || CAME.f !== f) f.el.style.paddingTop = o.box.offsetHeight + 'px'; f.p.el.classList.add('holds'); o.box.prepend(shutEl); o.box.append(mini); mini.innerHTML = ''; if (f.p.task) asks(f.p); }      /* the words under it stay where they are */
      if (!on && o.f) { if (!CAME || CAME.f !== o.f) o.f.el.style.paddingTop = ''; front.prepend(shutEl); frame.after(mini); }
      if (on && go) cuts(f);
      OPEN = on ? o : null; o.box.classList.toggle('big', on); page.classList.toggle('full', on); if (a) grow(on, a, o.fr); if (go) { page.classList.add(on ? 'unfolds' : 'shrunk'); T.full = setTimeout(ends, 700); } else ends();
      o.out.forEach(function (e) { e.inert = on; }); mini.setAttribute('aria-hidden', String(!on)); post(Object.assign(where(o.fr), { full: on }), o.fr);
      [['role', 'dialog'], ['aria-modal', 'true'], ['aria-label', 'ההדגמה על כל המסך']].forEach(function (x) { if (on) o.box.setAttribute(x[0], x[1]); else o.box.removeAttribute(x[0]); });
      if (on) { shutEl.focus({ preventScroll: true }); return; }
      late = null; if (was) onSize(); if (was && was !== true) reach(was);
      if (!leave() && document.documentElement.classList.contains('fx-key')) { o.fr.focus({ preventScroll: true }); post({ take: 'open' }, o.fr); }
    }
    function hush() { S.next = S.last = null; S.now = ''; letGo(); post({ show: '' }); }      /* nothing is on the stage */
    /* the topic takes the place of the screen before it (.over) when its first picture is there. When that is a simulation it waits
       for it, and no photograph is seen for a moment only; but not for long */
    function come() { if (!gone && root.matches('.over')) { root.classList.remove('over'); K.here(); } }
    setTimeout(come, 900);
    /* what is seen in a photograph, and who took it (D.photos: img/credits.json of the chapter; ch.cap: the photograph of the chapter
       itself). Beside a text that is read it stands under the photograph, and it changes with it. all: the whole credit, for the
       list at the end of the chapter */
    function tale(src, all) {                                    /* a name in English is a piece of its own, or the number after it would come before it ("Rosetta. 20 בנובמבר"); a year stays with its month */
      var c = src === ch.pic ? ch.cap : (D.photos || {})[src]; if (!c) return '';
      return K.held(esc(c[0].replace(/\d*[A-Za-z][\w\u00C0-\u024F-]*(?: [\w\u00C0-\u024F-]+)*/g, '\u2068$&\u2069').replace(/ (?=\d{4}\.)/g, '\u00a0'))) + ' <small>צילום:&nbsp;<bdi>' + esc(all ? c[1] : c[1].split(',')[0]).replace(/\//g, '/<wbr>') + '</bdi></small>';      /* a long name breaks after a slash */
    }
    function plate(src, tag, all) { var h = tale(src, all); return '<button type="button" class="les-open" data-zoom="' + esc(src) + '" aria-label="לפתוח את הצילום על כל המסך"><img alt="" decoding="async" loading="lazy" src="' + esc(src) + '">' + ic('grow') + '</button>' + (h && '<' + tag + '>' + h + '</' + tag + '>'); }
    function credit(src) { var h = tale(src), e = $('.les-cap'); if (e.getAttribute('data-of') !== src) { e.setAttribute('data-of', src); e.innerHTML = h && '<span>' + h + '</span>'; } }
    /* the photograph: the one of the question that is asked, else the one of the topic, else the one of the chapter. One turns
       into the next, and the one before leaves only when the new one is there. One that did not come leaves the one before
       where it is, and where there is none, the photograph of the chapter comes instead */
    var wish = '';                                               /* the photograph that this place asks for. One that did not come is asked for again (K.tryAgain), as long as it is wished for */
    function photo(src, instead) {
      var last = [].slice.call(bg.querySelectorAll('img')).pop(), was = [].slice.call(bg.children), im; if (src && !instead) wish = src;
      if (!src || (last && last.getAttribute('src') === src)) return;
      function there() {
        if (!im.naturalWidth && (last || src !== ch.pic)) {
          im.remove(); if (!instead) K.tryAgain('scene ' + src, function () { if (!gone && wish === src) photo(src); else K.gotIt('scene ' + src); });
          if (!last) photo(ch.pic, true); return;
        }
        K.gotIt('scene ' + src);
        im.className = 'on'; credit(src); if (!at || !ps[cur] || !ps[cur].as || S.on) come(); setTimeout(function () { was.forEach(function (o) { o.remove(); }); if (window.CampusDepth && im === bg.lastElementChild && !calm()) CampusDepth.show(bg, im); }, 700);
      }
      im = new Image(); im.alt = ''; im.src = src; bg.appendChild(im);
      if (!last) { im.className = 'on'; setTimeout(function () { if (!im.complete) im.className = ''; }, 120); }      /* one that is still on its way comes in whole and softly, not strip after strip */
      if (im.decode) im.decode().then(there, there); else im.onload = im.onerror = there;
    }

    /* ---------- a photograph on the whole screen ----------
       Beside a text that is read a photograph is small. A press on it, and it grows out of its place over the whole screen: there it has
       its depth (depth.js), and its whole credit stands under what is seen. Another press, Escape or the way back of the browser, and it
       returns to its place. It is as high as the screen and as wide, so on a phone the finger goes along it.
       zoomed: the small one that was pressed */
    var zm = $('.les-zoom'), zw = zm.querySelector('.zm-w'), zi = zm.querySelector('.zm-i'), zoomed = null;
    function seat(el) {                                          /* how the big one looks when it lies exactly on the small one (fx.css goes from there and back) */
      var r = el.getBoundingClientRect(), im = zi.firstChild, k = Math.max(r.width / im.naturalWidth, r.height / im.naturalHeight), w = zi.offsetWidth;
      zm.style.setProperty('--zc', 'inset(' + [r.top, innerWidth - r.right, innerHeight - r.bottom, r.left].map(function (x) { return x.toFixed(1) + 'px'; }).join(' ') + ' round ' + getComputedStyle(el).borderTopLeftRadius + ')');
      zi.style.setProperty('--zt', 'translate(' + (r.left + r.width / 2 - zi.offsetLeft + zw.scrollLeft - w / 2).toFixed(1) + 'px,' + (r.top + r.height / 2 - zi.offsetTop + zw.scrollTop - zi.offsetHeight / 2).toFixed(1) + 'px) scale(' + (im.naturalWidth * k / w).toFixed(4) + ')');
    }
    function zoom(el) {
      var on = [].slice.call(bg.querySelectorAll('img.on')).pop(), src = el.getAttribute('data-zoom') || on && on.getAttribute('src'), im = new Image(), ar; if (!src) return;
      clearTimeout(T.zoom); im.alt = ''; im.decoding = 'sync'; im.src = src; zoomed = el;
      function go() {
        if (gone || zoomed !== el || !im.naturalWidth) return; ar = im.naturalWidth / im.naturalHeight;
        zi.textContent = ''; zi.appendChild(im); zi.style.setProperty('--ar', ar); zm.classList.toggle('whole', ar < 1.3); zm.querySelector('.zm-c').innerHTML = '<span>' + tale(src, true) + '</span>'; zm.classList.remove('on', 'go'); zm.hidden = false;
        zw.scrollLeft = (zw.scrollWidth - zw.clientWidth) / 2; zw.scrollTop = (zw.scrollHeight - zw.clientHeight) / 2;
        seat(el); void zm.offsetWidth; zm.classList.add('go', 'on'); page.inert = true; raise(unzoom); zm.querySelector('.zm-x').focus({ preventScroll: true });
        if (window.CampusDepth && matchMedia('(hover:hover)').matches) T.zoom = setTimeout(function () { CampusDepth.show(zi, im); }, moves() ? 520 : 0);
      }
      if (im.complete) go(); else { im.onload = go; im.onerror = function () { if (zoomed === el) zoomed = null; }; }
    }
    function unzoom(now) {
      var el = zoomed, back; if (!el) return; zoomed = null; lift(); clearTimeout(T.zoom); page.inert = false;
      back = moves() && !now && zi.firstChild && el.getBoundingClientRect().width > 0; if (back) seat(el);      /* no place to go back to: the phone was turned meanwhile, and there the words are alone */
      zm.classList.remove('on'); (moves() ? roll : el).focus({ preventScroll: true });      /* after a press by hand the keys go on from passage to passage */
      function done() { zm.hidden = true; if (window.CampusDepth) CampusDepth.leave(zi); zi.textContent = ''; }
      if (back) T.zoom = setTimeout(done, 340); else done();
    }

    /* ---------- the end of a topic: its photograph goes back into its window ----------
       When the quiz was passed the photograph closes into the round window of the topic, among the windows of the others, and the
       ring round it closes. Rolling on, the next topic opens out of its own window, and rolling back returns it there. In a chapter
       whose topics have no photographs of their own it is the window of the chapter, and its ring goes on (rim() and lid(): app.js).
       W: {here, next: the two windows, src: the photograph that opens out of the second}. */
    var lid = K.lid(bg), rimEl = $('.rim'), beyond = $('.beyond'), W = null, door = null;      /* door: the window that was pressed just now, where it stood */
    function windows(own, was) {
      var far = K.far(), rows = own ? ch.lessons.map(function (L) { return { pic: faceOf(L.id), f: K.rec(L.id).done && !K.missed(L.id) ? 1 : 0, u: K.href(L.id), n: L.n, next: 'הנושא הבא' }; }).concat({ pic: ch.pic, f: K.closed() ? 1 : 0, u: K.href('sum'), n: 'סיכום ומבחן תרגול', next: 'סיום הפרק' }) : [{ pic: ch.pic, f: far.f, p: far.p }], i = own ? Z.i : 0;
      rimEl.innerHTML = K.rim(rows, i, was); beyond.innerHTML = '<img src="' + esc(own ? ch.pic : K.wall) + '" alt="">';
      W = { here: rimEl.querySelector('.now') }; W.next = own ? W.here.nextElementSibling : W.here; W.src = own ? rows[i + 1].pic : ch.pic;
    }
    function near() {                                            /* on the way to the quiz the photographs of the windows are fetched, so that they are there when it ends */
      if (Z.near || !ch.lessons.every(function (L) { return faceOf(L.id); })) return; Z.near = [];
      ch.lessons.slice(Math.max(0, Z.i - 2), Z.i + 3).forEach(function (L) { var im = new Image(); im.src = faceOf(L.id); Z.near.push(im); });
    }
    function hold(li) { [].forEach.call(rimEl.querySelectorAll('li'), function (x) { x.classList.toggle('held', x === li); }); }
    function deep() { var im = bg.querySelector('img:last-of-type'); if (im && window.CampusDepth && !calm()) CampusDepth.show(bg, im); }      /* a small picture beside a text stands still */
    function swap(src) {                                         /* at once: inside a window, where the two are one picture */
      var im = new Image(); im.alt = ''; im.decoding = 'sync'; im.className = 'on'; im.src = src;
      if (window.CampusDepth) CampusDepth.hide(); bg.textContent = ''; bg.appendChild(im); credit(src);
    }
    function home(p) { return !!W && p.k === 'score' && Z.sent && Z.ok; }
    function stand(p) {                                          /* the photograph behind a passage: over the whole screen, or in its window */
      var last = [].slice.call(bg.querySelectorAll('img')).pop(), src = last && last.getAttribute('src'), now = !moves() || art() || (calm() && stacked()), from = door, shut = home(p); door = null;      /* in an article, and on a phone, there is no photograph beside the last words that could close: it stands in its window at once */
      if (page.classList.contains('shut') !== shut) { page.classList.toggle('shut', shut); paint(true); }
      if (shut) {
        if (src === W.src && src !== p.img) {                    /* back from the next topic: first into its window, and there the photograph is again the one of this topic */
          hold(W.next); lid.into(W.next.querySelector('.pw'), now, function () { swap(p.img); hold(W.here); lid.into(W.here.querySelector('.pw'), true, deep); });
        } else { photo(p.img); hold(W.here); lid.into(W.here.querySelector('.pw'), now); }
      } else if (from && !now && src !== p.img) { swap(p.img); lid.into(from, true); lid.out(false, deep); }
      else if (lid.at() && src !== p.img && p.k === 'next') { swap(p.img); hold(W.next); lid.into(W.next.querySelector('.pw'), true); lid.out(now, deep); }
      else { photo(p.img); lid.out(now); }
    }

    /* ---------- the passages ----------
       A passage: {k: its kind, n: the part it belongs to (the segment of the bar, and /s<n> in the address), h: html, pic: null (a
       photograph, src) or {v, s}, q: a question, of: the question it answers, wide: over the whole screen, wire(el)} */
    function lesson(key) { return (pk.lessons || []).filter(function (l) { return l.id === key; })[0]; }
    function place(key) { return ch.lessons.map(function (l) { return l.id; }).indexOf(key); }
    function mins(n) { return K.minText(Math.max(1, Math.round(n))); }
    function guessOf(key, id) {                                  /* "guess:<n>": the n-th guess of a topic */
      var L = lesson(key), n = +id.slice(6), i = 0, got = null;
      ((L && L.deep && L.deep.blocks) || []).forEach(function (b) { if (b.t === 'guess') { if (i === n) got = b.q; i++; } });
      return got;
    }
    function filmOf(key) { var v = (lesson(key) || {}).video; v = v && vids[v.id]; return v && v.file ? v : null; }
    function faceOf(key) { return face(D, key); }
    function fold(n, h) { return '<details class="les-more"><summary>' + ic('chev') + '<span>' + esc(n) + '</span></summary><div class="les-in-more">' + h + '</div></details>'; }
    /* a remark that waits closed, as one line under the words it belongs to */
    function closed(m) {
      var n = m.k === 'more' ? m.n : m.k === 'note' ? (/^\s*<div class="xaside[^"]*"><p><b class="xa-l">([^<]*)<\/b>/.exec(m.h) || [])[1] : '';
      if (!n || (m.k === 'note' && !/^(פישטנו|הבדל מספר הקורס)$/.test(n))) return '';
      return fold(n === 'פישטנו' ? 'מה פישטנו כאן' : n === 'הבדל מספר הקורס' ? 'מה שונה בספר הקורס' : n, m.h);
    }
    function picOf(m) { var v = m.on || m.v; return v ? { v: v, s: m.s || null } : null; }
    /* a passage is one idea: two short moments about the same picture stand together */
    function holds() { return stacked() ? 42 : 58; }
    function joins(a, b, lim) {
      if (!a || a.k !== 'say' || a.more || a.tried || a.w + b.w > lim || !a.pic !== !b.pic) return false;
      return !a.pic || (a.pic.v === b.pic.v && (!a.pic.s || !b.pic.s || JSON.stringify(a.pic.s) === JSON.stringify(b.pic.s)));
    }
    function leads(a, b) { return a && a.k === 'say' && !a.more && (b.k === 'list' || b.k === 'table') && a.w <= 14 && /:\s*(<\/b>)?\s*<\/p>\s*$/.test(a.h) && !a.pic === !b.pic && (!a.pic || a.pic.v === b.pic.v); }
    /* a worked example, or a long list: in pieces of its own, and "now you", the same calculation on another case, by itself */
    function dealt(m, lim) {
      var box = document.createElement('div'), out = [], parts = [{ n: '', li: [], sum: 0 }], list = m.k === 'list', tag = 'ol';
      function weigh(el) { return el.textContent.trim().split(/\s+/).length; }
      box.innerHTML = m.h;
      [].forEach.call(list ? box.children : box.firstElementChild.children, function (el) {
        var many = /^[OU]L$/.test(el.tagName), P = parts[parts.length - 1];
        if (el.className === 'xb-h') { parts.push({ n: el.textContent, li: [], sum: 0 }); return; }
        if (many) tag = el.tagName.toLowerCase();
        [].forEach.call(many ? el.children : [el], function (x, i) {
          var w = weigh(x.querySelector('summary') || x) + (many ? 5 : 0);      /* a line of a list never fills its row */
          P.li.push({ h: x.outerHTML, i: many ? i + 1 : 0, w: w }); P.sum += w;
        });
      });
      parts.forEach(function (P) {
        var n = Math.ceil(P.sum / lim), fit = P.sum / n, pages;
        function deal(max) {
          var r = [[]], w = 0;
          P.li.forEach(function (x) { if (w && w + x.w > max) { r.push([]); w = 0; } r[r.length - 1].push(x); w += x.w; });
          return r;
        }
        if (!P.li.length) return;
        for (pages = deal(fit); pages.length > n && fit < lim; pages = deal(fit)) fit += 2;
        pages.forEach(function (g, i) {
          var t = P.n && !i ? P.n : '', h = t ? '<h3 class="xb-h"><b>' + esc(t) + '</b></h3>' : '', opened = false, w = t ? t.trim().split(/\s+/).length : 0, up = 0;
          g.forEach(function (x, j) {
            if (x.i && !opened) h += '<' + tag + (tag === 'ol' ? ' start="' + x.i + '"' : ' class="xlist"') + '>'; else if (!x.i && opened) h += '</' + tag + '>';
            opened = !!x.i; h += x.h; w += x.w; if (!j && !x.i && m.k === 'work') up = w;      /* up: the words down to its figure in an article, which stands after what is given (dress) */
          });
          out.push({ k: m.k, same: !!i, own: !!m.on, h: '<div class="xworked">' + h + (opened ? '</' + tag + '>' : '') + '</div>', w: w, up: up, pic: picOf(m) });
        });
      });
      return out;
    }
    /* Nothing of the text is left out or shortened: it is only divided into passages */
    function read(ms, key) {
      var out = [], lim = holds();
      (ms || []).forEach(function (m) {
        if (/^\s*<div class="xstop"/.test(m.h || '')) return;      /* "a good place to stop": every step ends with one */
        var c = closed(m), last = out[out.length - 1], q, p;
        if (c && last) { last.more = (last.more || '') + c; return; }
        if (m.k === 'try' && last && last.k === 'see') { last.h += m.h; last.tried = true; return; }
        if (m.k === 'guess') {
          if (!(q = guessOf(key, m.q))) return;
          p = m.x ? { k: 'hook', q: null, was: q, h: '<h3 class="q-t">' + K.prose(q.q) + '</h3>', src: m.pic || '', pic: null } : { k: 'guess', q: q, src: m.pic || '', pic: null };
          out.push(p, { k: 'see', of: p, h: '', pic: picOf(m) });
          return;
        }
        if (m.k === 'ask') {
          if (!(q = checks[m.q.slice(6)])) return;
          if (m.x) later.push(q); else out.push({ k: 'ask', q: q, pic: picOf(m) });
          return;
        }
        if (m.k === 'work' || (m.k === 'list' && out.length && m.w > lim * 1.6)) { out.push.apply(out, dealt(m, lim * 1.9)); return; }
        p = { k: c ? 'more' : m.k, h: c || m.h, w: (m.w || 0) + (/class="xeq/.test(m.h || '') ? 14 : 0), pic: picOf(m), tried: m.k === 'try' };
        if (leads(last, p)) { last.k = p.k; last.h += p.h; last.w += p.w; last.pic = p.pic || last.pic; return; }
        if (m.k === 'say' && joins(last, p, lim)) { last.h += p.h; last.w += p.w; if (p.pic && p.pic.s) last.pic = p.pic; return; }
        if (m.k === 'try' && !/ data-f=/.test(last && last.h) && joins(last, p, lim + 10)) { last.h += p.h; last.w += p.w; last.tried = true; return; }      /* what to try stands under the words that lead to it; after a formula whose letters are pressed it is a passage of its own, and begins again from the state that the text knows (starts) */
        out.push(p);
      });
      return out;
    }
    function small(t) { return '<p class="les-of">' + esc(t) + '</p>'; }
    function link(t, href, cls) { return '<a class="' + (cls || 'btn') + '" href="' + esc(href) + '">' + esc(t) + '</a>'; }
    function press(t, act, cls) { return '<button type="button" class="' + (cls || 'btn') + '" data-do="' + act + '">' + esc(t) + '</button>'; }
    function row(h) { return '<div class="les-1">' + h + '</div>'; }

    /* the first thing on the screen of a topic or a chapter: its film, or, where there is none, its question on its photograph */
    function first(v, line, big, sub, auto, late) {             /* late: one of several on a page, under others: it is fetched and played only when the reader comes to it */
      var words = small(line) + (late ? '<h2>' + esc(big) + '</h2>' : '<h1>' + esc(big) + '</h1>');
      if (!v || !v.file) return { k: 'cover', n: 0, pic: null, h: words + (sub ? '<p class="les-sub">' + esc(sub) + '</p>' : '') };
      return { k: 'film', n: 0, wide: true, pic: null, auto: auto && K.plays, late: late, words: v.words, from: +v.from || 0, h: '<div class="les-v' + (v.words ? ' spoken' : '') + '"' + (v.foot ? ' style="--till:' + +v.foot + '"' : '') + '><video controls playsinline preload="' + (late ? 'none' : 'metadata') + '"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + ' src="' + esc(v.file) + '" aria-label="' + esc(v.n || 'סרטון') + '"></video>' +
        '<button type="button" class="btn sm les-un" data-do="sound" hidden>' + ic('headphones') + '<span>להפעיל קול</span></button>' + (v.words ? K.strip : '') + '</div><div class="les-vw">' + words + (sub ? '<p class="les-sub">' + esc(sub) + '</p>' : '') + '</div>', wire: film };
    }

    /* what is on the screen of one address: {ps, segs: the parts in the bar, img: the photograph that opens it} */
    function build(key) {
      later = [];
      return key === 'open' ? opening() : key === 'sum' ? closing() : key === 'fast' ? shortWay() : topic(key);
    }
    function topic(key) {
      var i = place(key), T = D.topics[key], L = ch.lessons[i], v = filmOf(key), P = T.parts, out, segs;
      out = [first(v, 'נושא ' + (i + 1) + ' מתוך ' + ch.lessons.length + ': ' + L.n, T.q || L.n, P.length + ' צעדים, ' + mins(L.min), !K.rec(key).done)];
      segs = v ? [{ n: 0, t: 'הסרטון' }] : [];
      P.forEach(function (x, j) {
        var list = read(x.m, key);
        list[0].top = '<h2 class="les-of les-st" data-n="' + (j + 1) + '"><span>' + esc('צעד ' + (j + 1) + ' מתוך ' + P.length + ': ') + '</span>' + esc(x.n) + '</h2>';
        list.forEach(function (p) { p.n = j + 1; out.push(p); });
        segs.push({ n: j + 1, t: x.n });
      });
      ending(key, T, i).forEach(function (p) { p.n = P.length + 1; out.push(p); });
      segs.push({ n: P.length + 1, t: T.task ? 'אתגר, סיכום ובוחן' : 'סיכום ובוחן' });
      return { ps: out, segs: segs, img: faceOf(key), of: P.length + 1 };
    }
    /* the opening of a chapter: its film, and the whole of it in one look. What the film tells is written too, for whoever would
       rather read, and it is not told twice */
    function opening() {
      var v = (pk.stageVideos || {}).open, has = v && v.file, cans = pk.cans || [], Ls = ch.lessons, story = read(D.open.m, 'open'), out, faces = Ls.map(function (L) { return faceOf(L.id); }), round = faces.every(Boolean);
      out = [first(v, K.chapterName, D.open.q || ch.n, K.size(), !K.opened())];
      if (!has) story.forEach(function (p) { p.n = 0; out.push(p); });
      out.push({ k: 'plan', n: 1, wide: true, pic: null, h: '<h2>' + esc(Ls.length === 1 ? 'הנושא של הפרק' : 'הדרך של הפרק') + '</h2><ol class="les-way' + (round ? ' round' : '') + '" style="--n:' + (Ls.length > 6 ? Math.ceil(Ls.length / 2) : Ls.length) + '">' +
        Ls.map(function (L, i) { var done = !!K.rec(L.id).done; return '<li><a href="' + esc(K.href(L.id)) + '">' + (round ? K.window(faces[i], done ? 1 : 0, { off: false }) : '<i>' + (done ? ic('check') : i + 1) + '</i>') + '<b>' + esc(L.n) + '</b></a></li>'; }).join('') + '</ol>' +
        '<div class="les-goal">' + (cans.length ? '<div><h3>בסוף הפרק תדעו</h3><ul class="les-can">' + cans.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' : '') +
        '<div>' + row(link('לנושא הראשון', K.href(Ls[0].id)) + (K.fast ? link('למסלול המואץ, ' + K.fast.time, K.href('fast'), 'lnk') : '')) + (has && story.length ? fold('לקרוא את הפתיחה', story.map(function (p) { return p.h; }).join('')) : '') + '</div></div>' });
      return { ps: out, segs: [], img: ch.pic, of: 0 };
    }

    /* ---------- the fast track: a chapter in its summaries only (the user, 2026-12-27) ----------
       The same materials and nothing that was written for it: the film of a topic, which sums it up, and what to take from it, one
       topic after the other. Then the answer to the question of the chapter, and the practice exam, which is open from here without the
       quizzes of the topics: who passes it has closed the chapter. Nothing here marks a topic of the full course as learnt; what was
       gone through is kept apart (K.fast). A topic whose film is not here yet opens with its question, and its steps are told in a line each */
    function shortWay() {
      var out = [], segs = [], Ls = ch.lessons, v = (pk.stageVideos || {}).sum, n = Ls.length + 1, x = K.exam(true), end = [];
      Ls.forEach(function (L, i) {
        var T = D.topics[L.id], f = filmOf(L.id), a = first(f, 'נושא ' + (i + 1) + ' מתוך ' + Ls.length + ': ' + L.n, T.q || L.n, i ? '' : 'כל הפרק ב' + (/^\d/.test(K.fast.time) ? 'כ-' : '') + K.fast.time + (Ls.some(function (y) { return filmOf(y.id); }) ? ': הסרטון של כל נושא, מה לקחת ממנו ומבחן תרגול.' : ': כל נושא בקצרה, מה לקחת ממנו ומבחן תרגול.'), !K.fast.on(L.id), i > 0), take = T.end.filter(function (m) { return m.k === 'take'; })[0], all = steps(L.id, T), list, z;
        a.src = faceOf(L.id); list = [a];
        if (!f) list.push({ k: 'list', pic: null, h: '<h3>הנושא בקצרה</h3>' + all });
        if (take) list = list.concat(takes(take));
        z = list[list.length - 1]; z.more = (z.more || '') + (f ? fold('כל הצעדים, במשפט אחד', all) : '') + row(link('לנושא המלא, ' + mins(L.min), K.href(L.id), 'lnk'));
        (take ? list.filter(function (p) { return p.k === 'take'; }) : [z]).concat(f ? a : []).forEach(function (p) { p.ends = L.id; });      /* who stays at what to take from it, or saw its film to the end, has gone through it */
        list.forEach(function (p) { p.n = i + 1; out.push(p); }); segs.push({ n: i + 1, t: L.n });
      });
      D.sum.forEach(function (y) { if (!y.n) end = end.concat(read(y.m, 'sum')); });
      if (v && v.file) { end.unshift(first(v, K.chapterName, D.open.q || ch.n, '', !x.passed, true)); end[0].src = ch.pic; }
      else if (end.length) end[0].top = '<h2 class="les-of">' + esc(K.chapterName) + '</h2><p class="les-ask">' + esc(D.open.q || ch.n) + '</p>';
      if (end.length) { end[0].src = ch.pic; end.forEach(function (p) { p.n = n; out.push(p); }); segs.push({ n: n++, t: 'סיכום הפרק' }); }
      end = exam(x); end.n = n; end.src = ch.pic; out.push(end); segs.push({ n: n, t: 'מבחן תרגול' });
      return { ps: out, segs: segs, img: faceOf(Ls[0].id) || ch.pic, of: 0 };
    }
    function steps(key, T) {                                     /* the steps of a topic in a line each, and from each the way to the place that explains it */
      var by = {}, own = (lesson(key) || {}).sections || []; (pk.sections || []).forEach(function (x) { by[x.id] = x; });
      return '<ul class="les-can les-short">' + T.parts.map(function (x, j) {
        var s = by[own.filter(function (id) { return +(/-s(\d+)$/.exec(id) || [])[1] === x.sec; })[0]] || {};
        return '<li><a class="les-a" href="' + esc(K.href(key, j + 1)) + '">' + esc(x.n) + '</a>' + (s.short ? '<span>' + K.prose(s.short) + '</span>' : '') + '</li>';
      }).join('') + '</ul>';
    }

    /* ---------- the end of a topic: a challenge, what to take, the quiz, the way on ---------- */
    function ending(key, T, i) {
      var out = [], take = T.end.filter(function (m) { return m.k === 'take'; })[0], rec = T.end.filter(function (m) { return m.k === 'recall'; })[0], next = (T.end.filter(function (m) { return m.k === 'next'; })[0] || {}).h || '';
      if (T.task) out.push(challenge(T.task, 'אתגר'));
      if (take) out = out.concat(takes(take, rec));
      return out.concat(quiz(key, T, i), bridge(i, next));
    }
    /* what to take, seen: every line in large words, with the picture that shows it */
    function takes(m, rec) {
      var box = document.createElement('div'), lis, terms, out, end;
      box.innerHTML = m.h; lis = [].slice.call(box.querySelectorAll('li')); terms = [].filter.call(box.querySelectorAll('p'), function (p) { return !p.classList.contains('xb-h'); });
      out = lis.map(function (li, j) {
        var x = (m.see || [])[j] || {};
        return { k: 'take', h: (j ? '' : '<h2 class="les-of">מה לקחת מהנושא</h2>') + '<p class="les-big">' + li.innerHTML + '</p>', pic: x.v ? { v: x.v, s: x.s || null } : null, src: x.pic || '' };
      });
      if (!out.length) out = [{ k: 'take', h: m.h, pic: null }];
      end = out[out.length - 1]; end.more = terms.map(function (p) { return '<p class="les-terms">' + p.innerHTML + '</p>'; }).join('');
      if (rec) end.more += fold('לנסות מהזיכרון', rec.h);
      if (later.length) {
        end.also = later; end.more += fold('עוד ' + (later.length === 1 ? 'שאלה' : later.length + ' שאלות') + ' על הנושא', later.map(function () { return '<div class="also"></div>'; }).join(''));
        end.wire = function (el, p) { [].forEach.call(el.querySelectorAll('.also'), function (b, j) { ask({ k: 'ask', q: p.also[j] }, b); }); };
      }
      return out;
    }
    function bridge(i, h) {
      var nx = ch.lessons[i + 1], T = nx && D.topics[nx.id];
      return [{ k: 'next', pic: null, src: nx ? faceOf(nx.id) : ch.pic, h: '<h2 class="les-of">' + esc(nx ? ['הנושא הבא', K.after(ch.lessons[i].id)].filter(Boolean).join('. ') : 'נשאר לסגור את הפרק') + '</h2><p class="les-ask">' + esc(nx ? (T && T.q) || nx.n : D.open.q || ch.n) + '</p>' + (h ? '<p>' + h + '</p>' : '') +
        row(link(nx ? 'לנושא הבא' : 'לסיום הפרק', nx ? K.href(nx.id) : K.href('sum')) + link('לעצור כאן', K.close, 'lnk')) }];
    }

    /* ---------- a challenge: a goal, the simulation, and a list that says at every moment what is already so ----------
       The way to it is the learner's own. Two hints wait, one by one, and after them the answer (guided inquiry teaches more than
       a free one: docs/lesson.md). ok: [{t: the words, set: a control and is | min | max, say: a pattern in what the simulation says,
       with min | max for the number in it, u: the unit of that number, with: another line that has to be so as well}] */
    function challenge(t, name, h) {
      return { k: 'task', task: t, pic: { v: t.sim, s: t.state }, tip: 0, h: '<h2 class="les-of">' + esc(name) + '</h2><p class="les-ask">' + esc(t.n) + '</p>' + (t.goal ? '<p>' + esc(t.goal) + '</p>' : '') + (h || '') +
        '<ul class="les-goals">' + t.ok.map(function (o) { return '<li><i>' + ic('check') + '</i><span>' + esc(o.t) + '</span><b></b></li>'; }).join('') + '</ul><div class="les-won" role="status"></div><div class="les-tips"></div>' +
        '<div class="les-1"><button type="button" class="btn les-whole" data-do="whole">לפתור על כל המסך</button>' + (t.hints ? press('רמז', 'tip', 'lnk') : '') + '</div>' };      /* on a phone the simulation has all its controls only on the whole screen */
    }
    function judge(p, d) {
      var t = p.task, text = String(d.raw || d.say || '').replace(/<[^>]*>/g, ' ').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' '), set = d.set || {}, got, won;
      got = t.ok.map(function (o) {
        var v = o.set ? set[o.set] : null, m = o.say ? new RegExp(o.say).exec(text) : null;
        if (o.say) v = m ? (m[1] != null ? parseFloat(m[1].replace(/,/g, '')) : true) : null;
        return { v: v, ok: v != null && (o.is === undefined || v === o.is) && (o.min == null || v >= o.min) && (o.max == null || v <= o.max) };
      });
      t.ok.forEach(function (o, j) { if (o.with != null && !got[o.with].ok) got[j].ok = false; });
      won = got.every(function (g) { return g.ok; });
      [].forEach.call(p.el.querySelectorAll('.les-goals li'), function (li, j) {
        li.classList.toggle('ok', got[j].ok); li.lastChild.textContent = t.ok[j].u && typeof got[j].v === 'number' ? K.amount(got[j].v.toLocaleString('en-US'), t.ok[j].u) : '';
      });
      if (won && !p.won) { p.won = true; p.el.querySelector('.les-won').innerHTML = '<p><b>' + (p.shown ? 'כך זה עובד.' : 'פתרתם.') + '</b> ' + esc(t.done || '') + '</p>'; tips(p); if (!p.shown && window.CampusFx) window.CampusFx.play('done'); settle(); reach(p.el.querySelector('.les-won')); }
      if (OPEN && OPEN.f ? OPEN.f.p === p : ps[cur] === p) asks(p);
    }
    function asks(p) {                                           /* under the simulation on the whole screen: what is asked for, and in its place, once all of it is so, why */
      var g = p.el.querySelector('.les-goals'), won = p.won && !g.querySelector('li:not(.ok)');
      if (won && mini.querySelector('.won')) return;
      mini.style.setProperty('--n', g.children.length); mini.innerHTML = won ? '<li class="ok won"><i>' + ic('check') + '</i>' + p.el.querySelector('.les-won').innerHTML + '</li>' : g.innerHTML;
    }
    /* a button of a challenge may be in sight while what is read is the passage above it or under it. First the challenge is what is
       read, so that its simulation is on the stage, and what the stage says is said about it */
    function to(p, now) {
      var i = ps.indexOf(p);
      if (i !== cur && !now) glide(i);
      else if (i !== cur) { G = null; measure(); roll.scrollTop = target(i); arrive(i, false); paint(true); }
      else if (T.scene) { clearTimeout(T.scene); scene(); }      /* pressed while the page was still rolling fast: its picture was waiting for that to end */
    }
    function whole(p) { to(p, true); if (p.fig) live(); full(true, p.fig); }
    function tips(p) {
      var t = p.task, b = p.el.querySelector('[data-do="tip"],[data-do="solve"]'); if (!b) return;
      if (p.won) { b.remove(); p.el.querySelector('.les-tips').innerHTML = ''; return; }
      b.textContent = p.tip === 0 ? 'רמז' : p.tip < t.hints.length ? 'עוד רמז' : 'להראות פתרון'; b.setAttribute('data-do', p.tip < t.hints.length ? 'tip' : 'solve');
    }
    function tip(p) {
      var t = p.task, b = p.el.querySelector('.les-tips'); if (p.tip >= t.hints.length) return;
      b.insertAdjacentHTML('beforeend', '<p>' + esc(t.hints[p.tip]) + '</p>'); p.tip++; tips(p); settle(); reach(b.lastChild);
    }
    function solve(p) {
      to(p); p.shown = true; p.st = p.task.show;
      if (p.fig) { p.fig.s = p.st; set(p.fig, p.st, true); reach(p.fig.el); } else { S.last = [p.task.sim, p.st, true]; if (!S.on) S.next = S.last; post({ show: p.task.sim, state: p.st, ms: 900, ask: true }); S.left[p.task.sim] = JSON.stringify(p.st); }
    }

    /* ---------- the short quiz of a topic ----------
       Five questions one under the other. A pick is marked and leads to the next question; it can be changed until the answers are
       sent. Only then the result, with an explanation under every question (the user, 2026-12-20 and 2026-12-23). One of the
       five comes back from an earlier topic (tools/build_lessons.py, quizzes()). */
    var Z = null;
    function quiz(key, T, i) {
      var forms = (T.quiz || {}).forms || [], r = K.rec(key), out;
      Z = { key: key, T: T, i: i, Qs: [], sent: false };
      if (!forms.length) return [{ k: 'score', pic: null, h: '', wire: function (el) { finishOnly(el); } }];
      Z.pass = T.quiz.pass; Z.Qs = forms[(r.mtries || 0) % forms.length].map(function (id) { return K.Question(asked[id].q); });
      out = Z.Qs.map(function (Q, j) { return { k: 'quiz', Q: Q, j: j, pic: null, h: quizHtml(Q, j), wire: quizWire }; });
      out.push({ k: 'score', pic: null, h: '', wire: function (el) { score(el); } });
      return out;
    }
    function quizHtml(Q, j) {
      var from = asked[Q.q.id], n = Z.Qs.length;
      return '<div class="ck bq-q" data-bq="' + j + '">' + '<h2 class="les-of">' + esc((j ? '' : 'בוחן קצר. ') + 'שאלה ' + (j + 1) + ' מתוך ' + n + (from.i !== Z.i ? ', חזרה על נושא ' + (from.i + 1) : '')) + '</h2><div class="q">' + Q.html() + '</div>' + (Q.q.type === 'mcq' ? '' : row(press('הלאה', 'on', 'btn sm'))) + '<div class="ck-f"></div></div>';
    }
    function quizWire(el, p) {
      var inp;
      p.Q.wire(el.querySelector('.q'), function () { score(); if (p.Q.q.type === 'mcq') setTimeout(function () { if (!gone && ps[cur] === p) onward(p); }, 280); });
      inp = el.querySelector('.numin input'); if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && p.Q.picked != null) { e.preventDefault(); onward(p); } });
    }
    function onward(p) { var n = ps[ps.indexOf(p) + 1]; if (n && !(n.Q && n.Q.picked != null)) glide(ps.indexOf(n)); }      /* an answer that was changed leaves the reader where they are */
    function missing() { return ps.filter(function (p) { return p.k === 'quiz' && p.Q.picked == null; }); }
    function scoreP() { return ps.filter(function (p) { return p.k === 'score'; })[0]; }
    function score(el) {                                         /* before it is sent: what is left, and the button */
      var p = scoreP(), n; el = el || (p && p.el); if (!el || Z.sent) return;
      n = p ? missing().length : Z.Qs.length;
      el.innerHTML = n ? '<p class="les-ask">' + esc(n === Z.Qs.length ? 'חמש שאלות קצרות'.replace('חמש', { 3: 'שלוש', 4: 'ארבע', 5: 'חמש', 6: 'שש' }[n] || n) : n === 1 ? 'נשארה שאלה אחת' : 'נשארו ' + n + ' שאלות') + '</p><p>התוצאה וההסברים מחכים כאן.</p>' + row(press('לשאלה שנשארה', 'left') + press('לתוצאה בכל זאת', 'send', 'lnk'))
        : '<p class="les-ask">כל התשובות כאן</p><p>אפשר עוד לחזור למעלה ולשנות תשובה.</p>' + row(press('לתוצאה', 'send'));
    }
    function stepOf(q) {                                         /* the step that explains a question */
      var x = asked[q.id], m = /-s(\d+)$/.exec(q.sec || ''), P = x ? D.topics[x.key].parts : [], n = -1;
      if (m) P.forEach(function (y, j) { if (y.sec === +m[1]) n = j; });
      return n < 0 ? null : { key: x.key, n: n + 1, t: (x.key === Z.key ? '' : 'נושא ' + (x.i + 1) + ', ') + 'צעד ' + (n + 1) + ': ' + P[n].n };
    }
    function send() {
      var p = scoreP(), of = Z.Qs.length, right, pass, weak = [], seen = {}, own, was;
      if (Z.sent) return;
      Z.Qs.forEach(function (Q) { Q.check(false); if (Q.picked == null) Q.ok = false; });
      right = Z.Qs.filter(function (Q) { return Q.ok; }).length; pass = right >= Z.pass; Z.sent = true; Z.ok = pass;
      own = ch.lessons.every(function (L) { return faceOf(L.id); }); was = own ? (K.rec(Z.key).done && !K.missed(Z.key) ? 1 : 0) : K.far().f;
      Z.Qs.forEach(function (Q) { var s = Q.ok ? null : stepOf(Q.q), id = s && s.key + s.n; if (s && !seen[id]) { seen[id] = 1; weak.push(s); } });
      K.finish(Z.i, right, of, pass);
      p.el.innerHTML = '<h2 class="big num les-score ' + (pass ? 'ok' : 'no') + '">' + right + ' מתוך ' + of + '</h2><p>' + esc(pass ? 'הנושא הושלם. ' + K.passed : 'עוברים מ-' + Z.pass + '. ההסברים מחכים מתחת לכל שאלה, ואפשר לנסות שאלות אחרות.') + '</p>' +
        (weak.length ? '<p class="les-weak">מה שהתפספס מוסבר כאן:</p><ul class="les-can">' + weak.map(function (s) { return '<li><a class="les-a" href="' + esc(K.href(s.key, s.n)) + '">' + esc(s.t) + '</a></li>'; }).join('') + '</ul>' : '') +
        row(press('לנסות שאלות אחרות', 'again', pass ? 'lnk' : 'btn') + (weak.length ? press('לעבור על התשובות', 'over', 'lnk') : ''));
      ps.forEach(function (x) { if (x.k !== 'quiz') return; x.el.querySelector('.ck').classList.add(x.Q.ok ? 'ok' : 'no'); x.el.querySelector('.ck-f').innerHTML = K.feedback(x.Q.ok, x.Q.why(), x.Q.picked == null); var b = x.el.querySelector('[data-do="on"]'); if (b) b.parentNode.remove(); });
      if (pass) windows(own, was);
      drawToc(); settle(); glide(ps.indexOf(p)); if (ps[cur] === p) stand(p);
    }
    function again() {                                           /* other questions, in the same places */
      var fresh = quiz(Z.key, Z.T, Z.i), a = ps.findIndex(function (p) { return p.k === 'quiz'; });
      fresh.forEach(function (p, j) { var was = ps[a + j]; p.n = was.n; p.img = was.img; p.far = was.far; ps[a + j] = p; fill(p, els[a + j]); });
      score(); settle(); glide(a);
    }
    function finishOnly(el) {                                    /* a topic with no quiz is finished by whoever read it */
      var done = !!K.rec(Z.key).done;
      el.innerHTML = '<p class="les-ask">' + (done ? 'הנושא הושלם' : 'סיימת לקרוא?') + '</p>' + (done ? '' : row(press('סיימתי את הנושא', 'finish')));
    }

    /* ---------- the end of a chapter ---------- */
    function closing() {
      var v = (pk.stageVideos || {}).sum, out = [], segs = [], n = 0, own = [], text = [], shots = Object.keys(D.photos || {}), last;
      /* the task of a chapter: what is asked, the simulation that checks the numbers as they are set, and the list to check oneself against */
      function mine(ms) {
        var i = ms.findIndex(function (m) { return m.k === 'list'; }) + 1, a, live;
        if (!D.task || !i) return read(ms, 'sum');
        a = read(ms.slice(0, i), 'sum'); live = ms[i] && ms[i].k === 'say' ? ms[i++].h : '';
        return a.concat(challenge(D.task, 'בדיקה חיה', live), read(ms.slice(i), 'sum'));
      }
      function part(t, list) { if (!list.length) return; n++; segs.push({ n: n, t: t }); list.forEach(function (p) { p.n = n; out.push(p); }); }
      if (ch.cap && !shots.some(function (x) { return D.photos[x][0] === ch.cap[0]; })) shots.unshift(ch.pic);      /* the photograph of the chapter may be one of its own too */
      D.sum.forEach(function (x) {
        var its = /^התוצר של/.test(x.n), r = its ? mine(x.m) : read(x.m, 'sum'); if (!r.length) return;
        if (its) { own = r; own.n = x.n.replace(/^התוצר של[^:]*:\s*/, ''); return; }
        if (x.n) r[0].top = '<h2>' + esc(x.n) + '</h2>';
        text = text.concat(r);
      });
      out.push(first(v, K.chapterName, D.open.q || ch.n, 'התשובה, ומה לוקחים מכאן', !K.closed())); out[0].n = 1;
      if (D.src && text.length) { last = text[text.length - 1]; last.more = (last.more || '') + fold('מקורות להעמקה', D.src); }
      if (shots.length > 1 && text.length) { last = text[text.length - 1]; last.more = (last.more || '') + fold('הצילומים בפרק', '<ul class="les-pics">' + shots.map(function (x) { return '<li>' + plate(x, 'p', true) + '</li>'; }).join('') + '</ul>'); }
      part('סיכום', text);
      if (D.map) part('מפת המושגים', [conceptMap(D.map)]);
      if (own.length) {
        own[0].top = '<h2 class="les-of">המשימה של הפרק</h2><p class="les-ask">' + esc(own.n) + '</p>';
        part('משימה', own);
      }
      part('מבחן תרגול', [exam(K.exam())]);
      return { ps: out, segs: segs, img: ch.pic, of: 0 };
    }
    function exam(x) {                                           /* the practice exam: open, or the topics that are still missing before it */
      var nx = x.next, on = nx ? link('לפרק הבא: ' + nx.short, x.nextHref(nx), x.passed ? 'btn' : 'lnk') : '', h = '<h2 class="les-of">מבחן התרגול של הפרק</h2>';
      if (x.staff) h += x.staff;                                   /* the in-person system: the staff open the exam (exsEnd() in app.js) */
      else if (x.missing.length && !x.fast) h += '<p class="les-ask">' + esc(x.missing.length === 1 ? 'נשאר נושא אחד' : 'נשארו ' + x.missing.length + ' נושאים') + '</p><p>המבחן נפתח אחרי הבוחן של כל נושא.</p><ul class="les-can">' +
        x.missing.map(function (L) { return '<li><a class="les-a" href="' + esc(K.href(L.id)) + '">' + esc(L.n) + '</a></li>'; }).join('') + '</ul>' + row(link('לנושא שנשאר', K.href(x.missing[0].id)) + link('לעצור כאן', K.close, 'lnk'));
      else h += '<p class="les-ask">' + esc(x.passed ? 'עברת' + (x.was ? ': ' + x.was : '') : x.n + ' שאלות על כל הפרק') + '</p><p>' +
        esc(x.gaps ? (x.passed ? '' : 'התוצאה האחרונה: ' + x.was + '. ') + (x.miss === 1 ? 'דבר אחד שהתפספס מחכה להשלמה.' : x.miss + ' דברים שהתפספסו מחכים להשלמה.') : x.passed ? 'אפשר לנסות שוב בכל זמן.' : (x.was ? 'התוצאה האחרונה: ' + x.was + '. ' : '') + 'עוברים מ-70. כדאי לחכות למחר: מה שזוכרים אחרי לילה הוא מה שבאמת נשאר.') + (x.fast && !x.passed && !x.gaps ? ' מי שעובר סוגר את הפרק, גם בלי ללמוד את הנושאים המלאים.' : '') + '</p>' +
        row(x.gaps ? link('להשלים את מה שהתפספס', x.gaps) + (x.passed && nx ? link('לפרק הבא: ' + nx.short, x.nextHref(nx), 'lnk') : link('למבחן שוב', x.href, 'lnk')) : x.passed ? on + link('למבחן שוב', x.href, on ? 'lnk' : 'btn') : link('למבחן', x.href) + (on || link('לעצור כאן', K.close, 'lnk')));
      return { k: 'exam', h: h, pic: null };
    }

    /* ---------- the concept map: the whole chapter in one drawing ----------
       A circle is an idea, and a line says what one does to the other. Some circles are empty: the learner completes them from
       memory, one at a time, and then every circle leads to the step that explains it (to complete a map teaches more than to look at a
       ready one: docs/lesson.md). nodes: {id, n, pic | num and unit, x, y (percent), mx, my (on a phone), hole: the clue of an
       empty circle, say, to: "L4/s2"}, links: {a, b, t} */
    function conceptMap(M) {
      var by = {}, holes = M.nodes.filter(function (n) { return n.hole; }), done = {}, now = null, sheet = false, over = K.closed();
      M.nodes.forEach(function (n) { by[n.id] = n; if (!n.hole || over) done[n.id] = 1; });
      var P = { k: 'map', wide: true, pic: null, h: '<div class="map-t"><p class="les-of">מפת המושגים: הרעיונות של הפרק והקשר ביניהם</p><h2>' + esc(M.q) + '</h2><p class="map-s" role="status"></p></div><div class="map"><svg aria-hidden="true"></svg>' +
        M.links.map(function (l, j) { return '<span class="map-l" data-link="' + j + '">' + esc(l.t) + '</span>'; }).join('') + M.nodes.map(function (n) { return '<button type="button" class="map-n" data-node="' + n.id + '"></button>'; }).join('') + '</div><div class="map-b" role="group" aria-label="המושגים שחסרים"></div>' };
      function left() { return holes.filter(function (n) { return !done[n.id]; }); }
      function nodes(el) {
        M.nodes.forEach(function (n) {
          var b = el.querySelector('[data-node="' + n.id + '"]'), on = !!done[n.id];
          b.className = 'map-n' + (on ? '' : ' hole') + (now === n.id ? ' now' : '') + (on && String(n.num || '').length > 4 ? ' long' : '') + (on && String(n.unit || '').length > 7 ? ' roomy' : '');
          b.innerHTML = K.window(on ? n.pic || '' : '', 0, on ? (n.num ? { n: n.num, u: n.unit } : {}) : { n: '?' }) + '<b>' + (on ? esc(n.n) : '<span class="sr">עיגול ריק</span>') + '</b>';
        });
        place(el);
      }
      function place(el) {                                       /* on a phone and on paper it is higher than wide, and a phone can be turned */
        var small = sheet || stacked();
        M.nodes.forEach(function (n) { var b = el.querySelector('[data-node="' + n.id + '"]'); b.style.left = (small ? n.mx : n.x) + '%'; b.style.top = (small ? n.my : n.y) + '%'; });
        lines(el);
      }
      function lines(el) {                                       /* from edge to edge, with the head of an arrow where it leads */
        var box = el.querySelector('.map'), r = box.getBoundingClientRect(), svg = el.querySelector('svg'), h = '', full = [], q = document.createRange(), ways, side = roll.getBoundingClientRect().left + roll.clientLeft - r.left, free = Math.max(5, parseFloat(getComputedStyle(box).paddingLeft) || 0), sides = sheet ? [0, r.width] : [side + free, side + roll.clientWidth - free];
        if (!r.width) return;
        M.nodes.forEach(function (n) {                            /* a long name under a circle at the side comes in, so that nothing of it stands out there */
          var b = el.querySelector('[data-node="' + n.id + '"]').lastElementChild, q; b.style.transform = ''; q = b.getBoundingClientRect();
          q = Math.max(0, sides[0] - q.left + r.left) - Math.max(0, q.right - r.left - sides[1]); if (q) b.style.transform = 'translateX(' + q + 'px)';
        });
        svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
        M.nodes.forEach(function (n) { var m = mid(el, n.id, r); full.push([m.x - m.r, m.y - m.r, m.x + m.r, m.y + m.r]); if (m.l) full.push([m.l.a, m.l.t, m.l.z, m.l.f]); });
        ways = M.links.map(function (l, j) {
          var a = mid(el, l.a, r), b = mid(el, l.b, r), dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, s = edge(a, ux, uy, 5), e = edge(b, -ux, -uy, 9), x1 = a.x + ux * s, y1 = a.y + uy * s, x2 = b.x - ux * e, y2 = b.y - uy * e, on = done[l.a] && done[l.b], up = Math.abs(dy) > Math.abs(dx) && Math.abs(y2 - y1) < 76, t = el.querySelector('[data-link="' + j + '"]');
          h += '<g class="' + (on ? 'on' : '') + '"><path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"/><path d="M' + (x2 - ux * 8 - uy * 5) + ' ' + (y2 - uy * 8 + ux * 5) + 'L' + x2 + ' ' + y2 + 'L' + (x2 - ux * 8 + uy * 5) + ' ' + (y2 - uy * 8 - ux * 5) + '"/></g>';
          t.classList.toggle('on', !!on);
          return { t: t, x: x1, y: y1, dx: x2 - x1, dy: y2 - y1, up: up, room: [] };
        });
        svg.innerHTML = h;
        [0, 1].forEach(function (i) {                            /* the room a name takes: beside a short way in one line or in two, and elsewhere in as many as it needs */
          ways.forEach(function (w) { w.t.style.width = ''; w.t.classList.toggle('one', w.up && !i); w.t.classList.toggle('two', w.up && !!i); });
          ways.forEach(function (w) { q.selectNodeContents(w.t); w.room.push(w.t.offsetWidth ? [Math.ceil(q.getBoundingClientRect().width + 17) / 2, w.t.offsetHeight / 2] : [0, 0]); });      /* its words and no more: a box whose words broke stays as wide as it may be */
        });
        [false, true].forEach(function (up) { ways.forEach(function (w) { if (w.up === up) word(w, ways, full, sides); }); });
        ways.concat(ways).forEach(function (w) { word(w, ways, full, sides); });      /* once more, now that each knows where the others stand */
      }
      /* The name of a link stands on its line, and a short way up or down has no room on it, so there the name stands beside it.
         Of the places it could take, it takes the one that covers the least of the circles, the names, the other lines and words, and that does not
         pass the sides of the screen. */
      function word(w, ways, full, sides) {
        var best = null, all = full.concat(ways.filter(function (o) { return o !== w && o.b; }).map(function (o) { return o.b; }));
        w.room.forEach(function (s, more) {
          var W = s[0], H = s[1], on, by;
          if (!W) return;
          on = [.5, .42, .58, .34, .66].map(function (k) { return [w.x + w.dx * k, w.y + w.dy * k]; });
          by = [-1, 1, -1, 1, -1, 1].map(function (k, i) { return [w.x + w.dx / 2 + k * (W + (i > 3 ? 20 : 7)), w.y + w.dy / 2 + (i === 2 || i === 3 ? 4 : 0)]; });
          (w.up ? by : on.concat(by)).forEach(function (c, i) {
            var b = [c[0] - W, c[1] - H, c[0] + W, c[1] + H], v = i + 9 * more + 6 * H * (Math.max(0, sides[0] - b[0]) + Math.max(0, b[2] - sides[1])), k;
            all.forEach(function (f) { v += Math.max(0, Math.min(b[2], f[2]) - Math.max(b[0], f[0])) * Math.max(0, Math.min(b[3], f[3]) - Math.max(b[1], f[1])); });
            ways.forEach(function (o) { if (o !== w) for (k = 0; k <= 1; k += .05) if (Math.abs(o.x + o.dx * k - c[0]) < W && Math.abs(o.y + o.dy * k - c[1]) < H) v += 40; });
            if (!best || v < best.v) best = { v: v, b: b, x: c[0], y: c[1], w: 2 * W, one: !more };
          });
        });
        if (!best) return;
        w.b = best.b; w.t.classList.toggle('one', w.up && best.one); w.t.classList.toggle('two', w.up && !best.one); w.t.style.width = best.w + 'px'; w.t.style.left = best.x + 'px'; w.t.style.top = best.y + 'px';
      }
      function mid(el, id, r) {
        var n = el.querySelector('[data-node="' + id + '"]'), e = n.querySelector('.pw').getBoundingClientRect(), b = n.lastElementChild.getBoundingClientRect(), named = !!done[id];
        return { x: e.left + e.width / 2 - r.left, y: e.top + e.height / 2 - r.top, r: e.width / 2, l: named ? { a: b.left - r.left - 3, z: b.right - r.left + 3, t: b.top - r.top - 3, f: b.bottom - r.top + 3 } : null };
      }
      function edge(m, ux, uy, gap) {                            /* how far from its middle a line stands: outside the circle, and outside the name under it */
        var k = m.r + gap, x, y;
        for (; m.l && k < m.r + 60; k += 2) { x = m.x + ux * k; y = m.y + uy * k; if (x < m.l.a || x > m.l.z || y < m.l.t || y > m.l.f) break; }
        return k;
      }
      function say(el, h) { el.querySelector('.map-s').innerHTML = h; }
      function draw(el) {
        var L = left(), bank = el.querySelector('.map-b');
        if (L.length && (!now || done[now])) now = L[0].id;
        if (!L.length) now = null;
        nodes(el);
        bank.hidden = !L.length;
        bank.innerHTML = L.length ? P.order.filter(function (n) { return !done[n.id]; }).map(function (n) { return '<button type="button" class="map-w" data-word="' + n.id + '">' + esc(n.n) + '</button>'; }).join('') : '';
        say(el, L.length ? '<b>מה חסר בעיגול המסומן?</b> ' + esc(by[now].hole) : '<b>המפה שלמה.</b> לחיצה על עיגול אומרת מה חשוב לזכור עליו.');
      }
      P.order = holes.slice().sort(function (a, b) { return a.n < b.n ? -1 : 1; });
      P.draw = function () { if (P.el) place(P.el); };
      P.print = function (on) {                                  /* on paper it stands as on a phone, higher than wide, and the empty circles are filled in by hand */
        if (!P.el) return;
        sheet = on; P.el.querySelector('.map').classList.toggle('sheet', on); draw(P.el);
        if (on) say(P.el, left().length ? '<b>מה חסר בעיגולים הריקים?</b> המושגים כתובים מתחת למפה.' : '');
      };
      P.wire = function (el) {
        draw(el);
        el.addEventListener('click', function (e) {
          var w = e.target.closest('[data-word]'), n = e.target.closest('[data-node]'), id, x;
          if (w) {
            id = w.getAttribute('data-word'); x = by[id];
            if (id === now) { done[id] = 1; if (window.CampusFx) window.CampusFx.play(left().length ? 'right' : 'done'); x = now; now = null; draw(el); el.querySelector('[data-node="' + x + '"]').classList.add('new'); return; }
            if (window.CampusFx) window.CampusFx.play('wrong');
            w.classList.remove('no'); void w.offsetWidth; w.classList.add('no');
            say(el, '<b>' + esc(x.n) + ':</b> ' + esc(x.hole) + ' זה עיגול אחר.'); return;
          }
          if (!n) return;
          id = n.getAttribute('data-node'); x = by[id];
          if (!done[id]) { now = id; draw(el); return; }
          [].forEach.call(el.querySelectorAll('.map-n'), function (b) { b.classList.toggle('on', b === n); });
          say(el, '<b>' + esc(x.n) + '.</b> ' + esc(x.say) + ' ' + (x.to ? link('לצעד שמסביר', K.href(x.to.split('/')[0], +x.to.split('/s')[1]), 'les-a') : ''));
        });
      };
      return P;
    }

    /* ---------- a question of the text ----------
       A guess is no test: it is asked on the photograph, a pick leads to what really happens, and nothing is written. Whoever
       scrolls on without a pick meets the answer all the same. The other questions are checked the moment an answer is chosen (a
       number: with the button), and explained at once, in their place. */
    function ask(p, el) {
      var Q = p.Q = K.Question(p.q), inp, num = p.q.type !== 'mcq'; p.box = el;
      el.innerHTML = K.held(p.top || '') + '<div class="ck' + (p.k === 'guess' ? ' guess' : '') + '"><div class="q">' + Q.html() + '</div>' + (p.k === 'guess' && !num ? '' : '<div class="les-1">' + (num ? '<button type="button" class="btn sm" data-check disabled>לבדוק</button>' : '') + '<button type="button" class="lnk" data-show>' + esc(K.showMe) + '</button></div>') + '<div class="ck-f"></div></div>';
      Q.wire(el.querySelector('.q'), function () { if (num) el.querySelector('[data-check]').disabled = Q.picked == null; else answer(p, false); });
      inp = el.querySelector('.numin input'); if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && Q.picked != null) { e.preventDefault(); answer(p, false); } });
      el.addEventListener('click', function (e) { if (e.target.closest('[data-check]')) answer(p, false); else if (e.target.closest('[data-show]')) answer(p, true); });
    }
    function answer(p, reveal) {
      var Q = p.Q, ck = p.box.querySelector('.ck'), f, i, y; if (Q.checked) return;
      Q.check(reveal); p.shown = reveal; f = ck.querySelector('.les-1'); if (f) f.remove();
      if (p.k === 'guess') {
        ck.classList.add('done'); i = ps.indexOf(p) + 1; seen(ps[i]); settle(); y = roll.scrollTop;
        setTimeout(function () { if (!gone && (ps[cur] === p || !G && Math.abs(roll.scrollTop - y) < 60)) glide(i); }, 260); return;      /* also when the passage above it was still the nearest one as it was pressed. Whoever scrolled away since then stays where they are */
      }
      f = ck.querySelector('.ck-f'); f.innerHTML = K.feedback(Q.ok, Q.why(), reveal) + K.held(p.more || '');
      ck.classList.add(Q.ok ? 'ok' : 'no'); if (Q.ok) K.knew(p.q);
      settle(); reach(f.firstChild);
    }
    function seen(p) {                                           /* after a question that opened a step: what was guessed, what it really is, and why */
      var g = p.of, Q = g.Q || K.Question(g.was), w = Q.why(), mine = Q.ok || Q.picked == null ? '' : g.q.type === 'mcq' ? g.q.options[Q.picked] : K.amount(Q.picked, g.q.unit);
      p.el.innerHTML = '<p class="les-of">' + (Q.ok ? 'ניחוש נכון' : mine ? K.prose('ניחשתם: ' + mine) : 'התשובה') + '</p><h3 class="les-ans' + (w.right.length > 22 ? ' long' : '') + '">' + K.prose(w.right) + '</h3>' + (w.text ? '<p>' + K.prose(w.text) + '</p>' : '') + K.held(p.h + (p.more || ''));
      K.mark(p.el, marked); dress(p); fits(p.el);
    }

    /* ---------- the film: it plays at once, and stops when the reader scrolls on ---------- */
    function film(el, p) {
      var v = el.querySelector('video'), un = el.querySelector('.les-un'), away = 0, soon = 0, ran = false, goes = 0; K.speed(v);      /* ran: it plays, or was just asked to */
      /* A film that is not here yet goes on from its place (goes) once it is here: on a second that is set before that, Safari's engine stands still.
         p.from: a film that was made for another course begins after its title, which names a chapter and a topic of that course */
      function place() { return goes || v.currentTime; }
      function at(t) { if (v.readyState) v.currentTime = t; else goes = t; }
      var say = K.spoken(v, p.words, function () { return Math.max(place(), p.from); });
      p.see = function (on) {
        clearTimeout(away); clearTimeout(soon); say();
        if (!on) { v.pause(); away = setTimeout(function () { if (v.getAttribute('src')) { p.t = place(); p.srcv = v.getAttribute('src'); v.removeAttribute('src'); v.load(); } }, 1500); return; }      /* a video that is only out of sight keeps its connection to the server */
        if (!v.getAttribute('src') && p.srcv) { v.src = p.srcv; at(p.t); return; }
        if (p.auto && p.late) soon = setTimeout(function () { p.auto = false; start(); }, 500);      /* one of several on the page: when the reader stays at it, not when they pass by */
        else if (p.auto) { p.auto = false; start(); }
      };
      function start() {
        var r = v.play(); ran = true; if (!r || !r.catch) return;
        r.catch(function (e) {                                   /* a browser that lets no sound start by itself: without it, and one press brings it */
          if (gone || !e || e.name === 'AbortError' || v.error) return;
          v.muted = true; v.play().then(function () { un.hidden = false; }, function () { v.muted = false; });
        });
      }
      v.addEventListener('play', function () { ran = true; if (place() < p.from) at(p.from); });      /* not before it plays: a film that waits shows its poster */
      v.addEventListener('pause', function () { ran = false; });
      p.sound = function () { v.muted = false; if (place() < p.from + 8) at(p.from); un.hidden = true; v.play().catch(function () { /* the controls are there */ }); };
      v.addEventListener('volumechange', function () { if (!v.muted) un.hidden = true; });
      v.addEventListener('ended', function () { if (p.ends) K.fast.went(p.ends); setTimeout(function () { if (!gone && ps[cur] === p && Math.abs(roll.scrollTop - target(cur)) < 60 && !busy()) glide(cur + 1); }, 1200); });
      function fell() { return el.querySelector('.les-vx'); }
      function load(run) { var t = place(); v.load(); at(t); if (run) start(); }      /* a film that broke in the middle goes on from there */
      v.addEventListener('error', function () {                    /* it did not come: said in its place, and the depth under it goes on without it */
        if (gone || !v.getAttribute('src') || !v.canPlayType('video/mp4; codecs="avc1.42E01E"')) return;
        if (!fell()) el.querySelector('.les-v').insertAdjacentHTML('beforeend', '<div class="les-vx" role="status"><p>הסרטון לא נטען</p><button type="button" class="btn sm" data-do="film">לנסות שוב</button></div>');
        var on = ran; K.tryAgain(v, function () { if (gone || !fell()) K.gotIt(v); else if (ps[cur] === p) load(on); }, !on);      /* one that was running is asked for again and goes on; any other only when the line is back, and it waits for a press as before */
      });
      v.addEventListener('loadedmetadata', function () { if (v.currentTime < goes) v.currentTime = goes; goes = 0; K.gotIt(v); if (fell()) fell().remove(); });
      p.again = function () { if (fell()) fell().remove(); load(true); };
      p.stop = function () { clearTimeout(away); clearTimeout(soon); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { /* already gone */ } };
    }

    /* ---------- the scroll ----------
       R.line: where the words are read, in the middle of their room (on a phone the room begins under the picture). By its distance
       from the line a passage comes in and goes out (R.fade: on a tablet that stands there is much room, and what was read before
       must not stay on the picture); the nearest one is the one that is read, and its picture is the one shown. */
    var R = { h: 0, bar: 0, top: 0, room: 1, fade: 1, line: 0 }, G = null, T = {}, V = { y: 0, t: 0, v: 0 }, ticking = false;
    var BARE = /^(quiz|score|exam|map|plan)$/;      /* on a phone these have the whole height, with no picture above them (.alone in reading.css), and so has a step with no picture of its own: beside() */
    var TEXT = /^(say|list|table|work|note|think|more|try)$/;      /* what is read as one text: these passages follow each other as paragraphs do, and everything else opens something new and has air above it */
    function tall() { var h = roll.clientHeight; if (h !== R.h) { page.style.setProperty('--h', (R.h = h) + 'px'); lay(); } }      /* told before the words are in the page: when it changes after them, all of it is worked out again */
    function lay() { ps.forEach(function (p) { if (p.draw) p.draw(); }); }      /* the lines of the concept map are drawn for the size it has, and its height follows the window: on paper the page is as high as all of its text */
    function measure() {
      var y = roll.scrollTop, base = art() && col.querySelector('.les-fig>div:not(.came)'); tall(); if (base || !CAME) page.classList.toggle('brief', !!base && tight(base));
      R.eye = above() ? parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--lw')) || 0 : 0;
      R.bar = topEl.offsetHeight; R.top = above() ? front.offsetHeight : R.bar;
      R.fo = calm() && above() && ps[0] && ps[0].k === 'film' ? els[0].offsetHeight - R.bar + 14 : 0;      /* a page that is read, on a phone: its picture stands under the film, and rolls up with it */ front.style.setProperty('--fo', R.fo + 'px');
      R.room = R.h - R.top; R.line = R.top + (above() ? R.room * 0.45 : calm() ? Math.min(R.room * 0.42, 330) : R.room / 2); R.win = W && (stacked() || art()) ? W.here.getBoundingClientRect().bottom - roll.getBoundingClientRect().top : 0;
      base = roll.getBoundingClientRect().top - y;
      ps.forEach(function (p, i) {
        var r = (broad(p) ? els[i] : els[i].firstChild).getBoundingClientRect(); p.a = r.top - base; p.z = r.bottom - base;
        p.till = calm() && p.k === 'film' ? els[i].querySelector('.les-v').getBoundingClientRect().bottom - base : 0; p.opens = !!i && !!(p.till || ps[i - 1].till);      /* till: where the film of a page that is read ends */
      });
      R.map = calm() && !above() ? mapAt(base, base + y) : null;
    }
    /* the concept map has the whole width of a page that is read, and nothing behind its words. So as long as they pass the place of the
       picture, or of the list of the parts, that one is gone: words never stand on it (.no-fig, .no-list in reading.css) */
    function mapAt(base, top) {
      var i = ps.map(function (p) { return p.k; }).indexOf('map'), r = i < 0 ? null : els[i].firstChild.getBoundingClientRect(), f = pics.getBoundingClientRect(), a = rail.firstElementChild, z = rail.lastElementChild;
      return r && { a: r.top - base, z: r.bottom - base, fig: art() ? null : [f.top - top, f.bottom - top], list: rail.offsetHeight && a ? [a.getBoundingClientRect().top - top, z.getBoundingClientRect().bottom - top] : null };
    }
    function passes(y) {
      var m = R.map; function on(b) { return !!(m && b) && m.a - y < b[1] && m.z - y > b[0]; }
      page.classList.toggle('no-fig', on(m && m.fig)); page.classList.toggle('no-list', on(m && m.list));
    }
    /* on a phone, in the whole-screen view, the photograph is clear where no words stand, and between two steps that would be a bright strip
       that runs up among the words. So it is half dark as long as the last words of a step pass over it, and it lights up when they have left.
       From question to question of a quiz it stays half dark: a light that goes on and off is in the way of whoever thinks */
    function dusk(y) {
      if (!stacked() || calm() || R.eye) return false;
      return ps.some(function (p, i) {
        var q = ps[i + 1]; if (!q || broad(p) || q.a - p.z < 60) return false;
        return p.z - y < R.h * 0.5 && (p.k === 'quiz' && q.k === 'quiz' ? q.z : p.z) - y > R.bar + 20;
      });
    }
    function ramp(k, a, b, from, to) { return k <= a ? from : k >= b ? to : from + (to - from) * (k - a) / (b - a); }
    function hushed(p) { return p.of && p.of.Q && !p.of.Q.checked && (art() || !p.met); }      /* the answer to a guess that was not made is not seen before it is reached. In an article nothing opens before there is a guess */
    function waits(p, i) { if (p.of) els[i].classList.toggle('wait', !!hushed(p)); }      /* and until then it is one line high, also when the page is measured for the first time: else a place in the page is looked for where it is not */
    function paint(here) {                                       /* here: only how the words look; the reader stays at the passage they are at */
      if (under()) return;
      if (CAME) stays();
      var line = Math.max(reads(roll.scrollTop), CAME ? CAME.z + 12 : 0), best = 0, near = Infinity;      /* under a figure that lies on the page nobody reads */
      var free = R.win && page.classList.contains('shut') ? ramp(ps[cur].a - roll.scrollTop - rests(ps[cur]), 8, R.room * 0.22, 0, 1) : 1;      /* on a phone the windows of the end of a topic stand above its words: what was read before is not seen through them, and comes back as they are rolled away */
      ps.forEach(function (p, i) {
        var d = line < p.a ? p.a - line : line > p.z ? p.z - line : 0, o = Math.round((hushed(p) ? 0 : i < cur ? free : 1) * 50) / 50, e = els[i];
        if (p.o !== o) { p.o = o; e.firstChild.style.opacity = o; e.classList.toggle('off', !o); }
        waits(p, i);
        if (Math.abs(d) < near) { near = Math.abs(d); best = i; }
      });
      page.classList.toggle('begun', roll.scrollTop > 30); page.classList.toggle('stuck', roll.scrollTop >= R.fo); passes(roll.scrollTop); page.classList.toggle('dusk', dusk(roll.scrollTop));
      if (!here && !G && best !== cur) arrive(best, V.v > 1.4);
      if (art() && !T.live) T.live = setTimeout(live, 80);
    }
    function arrive(i, fast) {                                   /* fast: the reader only passes by, and the picture waits until they slow down */
      var was = ps[cur]; if (els[cur]) els[cur].removeAttribute('data-now'); cur = i; ps[i].met = true; els[i].setAttribute('data-now', '');      /* the checks look for it: tools/lesson_steps.mjs */
      if (was && was.see) was.see(false);
      hand();
      bar(); clearTimeout(T.scene); clearTimeout(T.rest);
      if (fast) T.scene = setTimeout(scene, 140); else scene();
      T.rest = setTimeout(rest, 600);
    }
    function hand() {                                            /* a button that was pressed by hand stays behind with its passage: from here the keys go on from passage to passage */
      var f = document.activeElement;
      if (f && f.tagName === 'BUTTON' && col.contains(f) && !els[cur].contains(f) && !document.documentElement.classList.contains('fx-key')) roll.focus({ preventScroll: true });
    }
    function scene() {
      var p = ps[cur], q = p && p.as; T.scene = 0; if (!p) return;
      page.classList.remove('saying'); page.classList.toggle('photo', !q); page.classList.toggle('wide', broad(p)); page.classList.toggle('alone', !!p.bare); page.setAttribute('data-k', p.k); opens(p);
      stand(p); if (p.k === 'try' || p.task) starts(p); if (q) show(q.pic.v, q.st || null, !!p.task, q.led, p); says(p); if (p.k === 'quiz') near();
      if (!OPEN || !OPEN.f) { mini.innerHTML = ''; if (p.task) asks(p); }
      if (p.see) p.see(true);
      if (p.draw) p.draw();
    }
    function rest() {                                            /* the reader stays here: the place is kept, in the address and in the record */
      var p = ps[cur], n; if (!p) return; if (veil || lag) { T.rest = setTimeout(rest, 300); return; } n = p.n; ahead();
      if (p.ends && p.k !== 'film') { K.fast.went(p.ends); p.ends = ''; }
      if (at.n === n && at.told) return;
      at.n = n; at.told = true;
      /* only while the address is still of this topic: a link to another screen changes it a moment before the screen itself, and
         a place that is written just then would bring the reader back here */
      if ((location.hash + '/').indexOf(K.href(at.key) + '/') === 0) try { history.replaceState(history.state, '', K.href(at.key, n)); } catch (e) { /* a frame without an address */ }
      K.arrived(at.key, n, at.of); drawToc();
    }
    /* the light mode on a phone (light.css): no word stands on the photograph, so they begin under the foot of the window (R.eye), and
       a long passage makes the window of its photograph smaller. The first one stands where it stands, over the sign that there is
       more: the window ends above it */
    function foot(p) { return p.as ? R.eye : Math.round(Math.max(R.bar + R.h * 0.16, Math.min(R.eye, R.h - (p.z - p.a) - 34, p === ps[0] ? p.a - 14 : R.eye))); }
    function opens(p) { var e = document.documentElement; if (R.eye && p && !broad(p) && !home(p)) e.style.setProperty('--lb', foot(p) + 'px'); else e.style.removeProperty('--lb'); }
    /* how far under the top of the screen a passage rests: its middle on the line, or its head under the picture when it is long */
    function heads(p) { return p.top || p.opens || home(p) && R.win; }      /* it opens something, and is read from its first words: a step, a film further down the page, the first words after a film, the end of a topic under its windows */
    function rests(p) { return calm() && heads(p) ? roof(p) : Math.max(roof(p), R.line - (p.z - p.a) / 2); }      /* on a study page a step begins at the top, as a chapter of a book does */
    function roof(p) { return R.eye && !home(p) ? foot(p) + 12 : (p.as || above() && calm() && !p.bare ? R.top : home(p) && R.win || R.bar) + (stacked() ? 22 : 30); }
    /* what is on the line when the page is rolled by y. A step of a study page is read from its first words: from the moment its head
       comes to the line until it is in its place at the top. From there the line goes down over the words, FAST times as fast as they
       roll up, until it is where it always is. So a step that was asked for begins with its own picture, however short its first words are */
    var FAST = 2.6, INTO = 40;
    function reads(y) {
      var l = y + R.line, h = null, f = null; if (!calm()) return l;
      ps.forEach(function (p, i) { if (p.a > l && i) return; if (heads(p)) h = p; if (p.till && y < p.till - R.bar - (stacked() ? 40 : 110)) f = p; });
      if (f) return Math.min(l, f.z);                            /* a film is on until it has rolled away: only then the picture of what follows it comes, and the film stops */
      return h ? Math.min(l, h.a + INTO + Math.max(0, y - h.a + rests(h)) * FAST) : l;
    }
    function target(i) {                                         /* where the page rolls to for a passage */
      var p = ps[i], y = broad(p) ? p.a : p.a - rests(p), j = i;
      if (calm() && !heads(p) && !broad(p)) { while (j >= 0 && !heads(ps[j])) j--; if (j >= 0) y = Math.min(p.a - roof(p), Math.max(y, ps[j].a - rests(ps[j]) + ((p.a + p.z) / 2 - ps[j].a - INTO) / FAST)); }
      return Math.max(0, y);
    }
    function glide(i) {
      var p, y, d; i = Math.max(0, Math.min(ps.length - 1, i)); p = ps[i]; if (!p) return;
      goesBack(); measure(); y = roll.scrollTop; d = target(i) - y; G = HELD = null;
      if (cur !== i) arrive(i, false);
      if (!moves()) { roll.scrollTop = y + d; paint(); return; }
      if (Math.abs(d) > R.h * 2.4) {                             /* far away: not past everything that is between, but there */
        page.classList.add('leap'); G = { i: i }; setTimeout(function () { G = null; measure(); roll.scrollTop = target(i); paint(); page.classList.remove('leap'); }, 180); return;
      }
      G = { i: i, t: 0, y: y, d: d, ms: Math.min(900, 420 + Math.abs(d) * 0.5) }; requestAnimationFrame(tick);
    }
    function tick(t) {
      var k; if (!G || !G.ms || gone) return;
      G.t = G.t || t; k = Math.min(1, (t - G.t) / G.ms);
      roll.scrollTop = G.y + G.d * (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
      if (k >= 1) G = null; paint(); if (G) requestAnimationFrame(tick);
    }
    function loose() { HELD = null; if (G && G.ms) { G = null; paint(); } }      /* a hand on the page takes the scroll back at any moment */
    function onScroll() {
      if (under()) return;
      var now = performance.now(), y = roll.scrollTop; V.v = Math.abs(y - V.y) / Math.max(1, now - V.t); V.y = y; V.t = now;
      if (V.v && page.classList.contains('saying')) page.classList.remove('saying');
      if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; if (!gone) paint(); }); }
    }
    /* something on the page became taller or shorter: what is read stays where it is */
    function settle() { if (under()) return; var p = ps[cur], was = p ? p.a - roll.scrollTop : 0; measure(); if (CAME) sit(); if (p && !G) { var y = p.a - was; if (Math.abs(y - roll.scrollTop) > 1) roll.scrollTop = y; } opens(p); paint(); }
    function reach(el) {                                         /* what was opened just now is seen whole, when there is room */
      var r, low; if (!el || G) return; if (under()) { late = el; return; } r = el.getBoundingClientRect(); low = r.bottom - (roll.getBoundingClientRect().bottom - 28);
      if (low > 0) rolls(Math.min(low, r.top - R.top - 20));
    }
    function inSight(el) {                                       /* a figure that a word has just set is seen, above the word or under it */
      var r = el.getBoundingClientRect(), t = roll.getBoundingClientRect().top + R.bar + 12; if (r.top < t) rolls(r.top - t); else reach(el);
    }
    function rolls(d) { roll.scrollBy({ top: d, behavior: moves() ? 'smooth' : 'auto' }); }
    function busy() { return !toc.hidden || !!OPEN || document.body.classList.contains('gl-open'); }

    /* ---------- the bar: a segment for every part of the topic, and the contents ---------- */
    function bar() {
      var n = ps[cur].n, mine = ps.filter(function (p) { return p.n === n; }), f = (mine.indexOf(ps[cur]) + 1) / mine.length;
      [].forEach.call(prog.children, function (b, j) {
        var s = at.segs[j], on = s.n === n; b.className = on ? 'c' : s.n < n ? 'd' : '';
        b.firstChild.style.setProperty('--f', on ? f.toFixed(3) : s.n < n ? 1 : 0);
        if (on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      [].forEach.call(rail.querySelectorAll('li'), function (li, j) {
        var s = at.segs[j], on = s.n === n; li.className = on ? 'c' : s.n < n ? 'd' : ''; li.style.setProperty('--f', on ? f.toFixed(3) : s.n < n ? 1 : 0);
        if (on) li.firstChild.setAttribute('aria-current', 'step'); else li.firstChild.removeAttribute('aria-current');
      });
      if (rail._n !== n) { reel(rail._n ? 'smooth' : 'auto'); rail._n = n; }
      if (prog.matches('.new')) { prog.getBoundingClientRect(); prog.classList.remove('new'); }      /* how far the reader is stands there from the start; only what is read from here on fills (fx.css) */
    }
    function drawBar() { prog.classList.add('new'); prog.innerHTML = at.segs.length > 1 ? at.segs.map(function (s) { return '<button type="button" data-n="' + s.n + '" title="' + esc(s.t) + '" aria-label="' + esc(s.t) + '"><i></i></button>'; }).join('') : ''; drawRail(); }
    function drawRail() {                                        /* the same parts, by name, beside a study page */
      var i = place(at.key), quick = at.key === 'fast';
      rail.innerHTML = at.segs.length < 2 ? '' : '<div class="les-rh"><button type="button" class="les-pm" aria-controls="lesParts"><span></span></button><div><p>' + esc(i < 0 ? K.chapterName : 'נושא ' + (i + 1) + ' מתוך ' + ch.lessons.length) + '</p><h2>' + esc(quick ? 'המסלול המואץ' : i < 0 ? 'סיום הפרק' : ch.lessons[i].n) + '</h2></div></div><ol id="lesParts">' +
        at.segs.map(function (s) { return '<li><button type="button" data-n="' + s.n + '"><i></i><span>' + esc(s.t) + '</span></button></li>'; }).join('') + '</ol>';
      rail._n = 0; railName(K.rail());
    }
    /* in a low window the list may be longer than its room: it rolls by itself to the part that is read, and fades out where it goes on */
    function reel(how) {
      var o = rail.querySelector('ol'), c = rail.querySelector('.c'), more = o ? o.scrollHeight - o.clientHeight : 0; rail.classList.toggle('long', more > 1); if (more < 2) return;
      if (how && c) o.scrollTo({ top: c.offsetTop - (o.clientHeight - c.offsetHeight) / 2, behavior: moves() ? how : 'auto' });
      o.style.setProperty('--r0', Math.min(1, o.scrollTop / 24)); o.style.setProperty('--r1', Math.min(1, (more - o.scrollTop) / 24));
    }
    rail.addEventListener('scroll', function () { reel(); }, true);
    function railName(on) {
      var b = rail.querySelector('.les-pm'), n = on ? 'להסתיר את סרגל ההתקדמות' : 'להציג את סרגל ההתקדמות'; if (!b) return;
      b.setAttribute('aria-expanded', String(on)); b.setAttribute('aria-label', n); b.title = n;
    }
    /* the list closes to its line of dots, and the text takes its room; and back. The choice is kept (campus:look, l). What is read stays where it is */
    function railOpen(on, byHand) {
      K.rail(on); railName(on); if (art()) return;
      page.classList.remove('relaid'); if (byHand && moves()) { void page.offsetWidth; page.classList.add('relaid'); }
      fits(col); settle(); lid.again();
    }
    function drawToc() {
      if (!toc.hidden) { toc._old = true; return; }              /* not under the hand that is choosing in it */
      toc._old = false;
      function line(key, name, sub, done, inner) {
        var on = at.key === key, no = done && inner != null && K.missed(key);      /* read to its end, and its quiz not passed yet */
        if (no) { done = false; sub = no; }
        return '<li class="' + (on ? 'on' : '') + (done ? ' done' : '') + (no ? ' redo' : '') + '"><a href="' + esc(K.href(key)) + '" data-go="' + key + '"' + (on && !inner ? ' aria-current="step"' : '') + '><i>' + (done ? ic('check') : '') + '</i><span>' + esc(name) + '</span>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</a>' + (on && at.segs.length > 1 ? '<ol>' + at.segs.map(function (s) { return '<li><a href="' + esc(K.href(key, s.n)) + '" data-go="' + key + '" data-n="' + s.n + '"' + (at.n === s.n ? ' aria-current="step"' : '') + '>' + esc(s.t) + '</a></li>'; }).join('') + '</ol>' : '') + '</li>';
      }
      toc.innerHTML = '<div class="toc-top"><button type="button" class="lnk" data-toc>' + ic('x') + '<span>לסגור</span></button><h2>' + esc(K.chapterName) + '</h2></div><div class="toc-body"><ol>' + (K.fast ? line('fast', 'המסלול המואץ', K.fast.time, K.fast.done()) : '') + line('open', 'פתיחת הפרק', '', K.opened()) +
        ch.lessons.map(function (L) { return line(L.id, L.n, mins(L.min), !!K.rec(L.id).done, at.key === L.id); }).join('') + line('sum', 'סיום הפרק ומבחן תרגול', '', K.closed()) + '</ol>' +
        '<button type="button" class="lnk toc-gl" data-gl-toggle>' + ic('book') + '<span>המילון של הפרק</span></button>' + K.media() + '<div class="toc-foot"><a class="lnk" href="' + esc(K.close) + '">לכל הפרקים</a>' + K.sound() + '</div></div>';
    }
    /* the list rolls under the button that closes it. It opens on what is read: what comes next under it, and above it, if there is room, the name of its topic and the topic before */
    function tocAt(c) {
      var b = toc.querySelector('.toc-body'), h = c.offsetHeight, y = c.offsetTop, room = b.clientHeight,
        at = Math.max(y + 3.4 * h - room, Math.min(y - (room - h) / 2, (c.closest('.toc-body>ol>li') || c).offsetTop - h));
      b.scrollTop = [].reduce.call(b.querySelectorAll('li>a'), function (m, a) { return a.offsetTop <= at ? a.offsetTop : m; }, 0);      /* a whole line stands at its head, not the foot of one */
    }
    function tocOpen(on) {
      if (on === !toc.hidden) return;
      toc.hidden = !on; $('.toc-scrim').hidden = !on; listBtn.setAttribute('aria-expanded', String(on));
      if (on) { K.closeWords(); var c = toc.querySelector('[aria-current]') || toc.querySelector('a'); c.focus({ preventScroll: true }); tocAt(c); }
      else { if (toc.contains(document.activeElement)) listBtn.focus({ preventScroll: true }); if (toc._old) drawToc(); }
    }

    /* how it is read, and light or dark: a small panel under the bar. What is picked shows at once behind it, so it stays open until the reader goes back to the page */
    function viewOpen(on) {
      if (!vs || on === !vs.hidden) return false;
      if (on) { tocOpen(false); K.closeWords(); unword(); } else if (vs.contains(document.activeElement)) $('.les-view').focus({ preventScroll: true });
      vs.hidden = !on; $('.les-view').setAttribute('aria-expanded', String(on)); return true;
    }
    function elsewhere(e) { if (!(e.target.closest && e.target.closest('.les-vs,[data-view]'))) viewOpen(false); }
    function toStage() { setTimeout(function () { if (document.activeElement === frame) viewOpen(false); }, 0); }      /* a press on the simulation is not heard here */

    /* ---------- a word that is pressed opens a small box with its meaning, and from it the way to its place in the glossary ---------- */
    function word(x) {
      if (!col.contains(x)) return false;
      var d = K.tipOf(x), host = x.closest('.les-in'), was = $('.les-def'), same = was && was._x === x, b, a, r, w; if (!d || !host) return true;
      unword(); if (same) return true;
      b = document.createElement('div'); b.className = 'les-def'; b._x = x;
      b.innerHTML = '<p><b>' + esc(d.t) + '</b>' + (d.en ? ' <bdi dir="ltr">' + esc(d.en) + '</bdi>' : '') + '</p><p>' + K.prose(d.d) + '</p>' +
        (d.own ? '<button type="button" class="les-a" data-gl="' + esc(d.own.id) + '">' + (d.own.v ? 'למקום שלו במילון, עם ציור' : 'למקום שלו במילון') + '</button>' : d.href ? '<a class="les-a" href="' + esc(d.href) + '">' + esc('מוסבר בפרק ' + d.from.num + ': ' + d.from.short) + '</a>' : '');
      host.appendChild(b); a = x.getClientRects(); a = a[a.length - 1]; r = host.getBoundingClientRect(); w = b.offsetWidth;
      w = Math.max(0, Math.min(r.width - w, a.left + a.width / 2 - r.left - w / 2));
      b.style.top = a.bottom - r.top + 10 + 'px'; b.style.left = w + 'px'; b.style.setProperty('--ox', a.left + a.width / 2 - r.left - w + 'px');      /* it opens out of the word */
      x.classList.add('on'); x.setAttribute('aria-expanded', 'true'); reach(b);
      return true;
    }
    function unword() { var b = $('.les-def'); if (!b) return false; b._x.classList.remove('on'); b._x.setAttribute('aria-expanded', 'false'); b.remove(); return true; }

    /* ---------- a formula whose letters are pressed (D.formulas, from the guide of the chapter: docs/lesson.md) ----------
       Under it stands one line. A letter that is pressed says there what it is and what is seen when it changes, and the simulation shows
       it: it goes to the state that the formula sets out from (base), and from there this one letter changes. Pressed again, it goes back
       there. A letter with nothing to change only says what it is, and so do all the letters of a formula that no simulation shows. The
       line speaks about what is seen, so the letter lets go when a hand, or the words, set the simulation otherwise. The letters are in
       MathML, where nothing takes the focus, so for the keys and for a screen reader each of them is a button too, which is not seen (its
       letter is marked while it has the focus).
       LET: the letter that is pressed. {q: its formula, i: its place in the list, f: in an article the figure that it set, moved: it changes something there} */
    var LET = null, NEAR = 24;                                   /* NEAR: a press this far from a letter, in px, is still a press on it: a finger is larger than an index */
    function letters(b) {
      [].forEach.call(b.querySelectorAll('.xeq[data-f]'), function (q) {
        var f = (D.formulas || {})[q.getAttribute('data-f')]; if (!f) return;
        q.insertAdjacentHTML('afterend', '<div class="xls"><div class="sr" role="group" aria-label="האותיות של הנוסחה">' + f.letters.map(function (l, i) {
          [].forEach.call(q.querySelectorAll('[data-l="' + i + '"]'), function (e) { if (l.c) e.classList.add('x-' + l.c); });
          return '<button type="button" aria-pressed="false">' + esc(l.l.replace('_', ' ') + ', ' + l.n) + '</button>';
        }).join('') + '</div><div role="status"><span class="on">לחצו על אות כדי לראות מה היא ' + (f.base ? 'משנה' : 'מסמנת') + '</span>' + f.letters.map(function (l) { return '<span><b' + (l.c ? ' class="x-' + l.c + '"' : '') + '>' + K.held(esc(l.n)) + ':</b> ' + K.prose(l.t) + '</span>'; }).join('') + '</div></div>');
        ['focusin', 'focusout'].forEach(function (n) { q.nextSibling.firstChild.addEventListener(n, function (e) { marks(q, n === 'focusin' ? nth(e.target) : -1, 'at'); }); });
      });
    }
    function nth(b) { return [].indexOf.call(b.parentNode.children, b); }
    function marks(q, i, c) { [].forEach.call(q.querySelectorAll('[data-l]'), function (e) { e.classList.toggle(c, +e.getAttribute('data-l') === i); }); }      /* a letter is marked wherever it stands in its formula */
    function lit(q, i) {                                         /* -1: no letter, and the line says what to do */
      var x = q.nextSibling; marks(q, i, 'on');
      [].forEach.call(x.firstChild.children, function (b, j) { b.setAttribute('aria-pressed', String(j === i)); });
      [].forEach.call(x.lastChild.children, function (t, j) { t.classList.toggle('on', j === i + 1); });
    }
    function letGo() { if (LET) { lit(LET.q, -1); LET = null; } }
    function starts(p) {                                         /* what the text asks to do begins from the state that the text knows, not from the one that a letter has left */
      var f = LET && LET.moved && D.formulas[LET.q.getAttribute('data-f')]; if (!f || !p.pic || p.pic.v !== f.sim) return;
      if (LET.f) set(LET.f, f.base); else { letGo(); post({ show: f.sim, state: f.base, ms: 900 }); }
    }
    function letterAt(q, e) {                                    /* the letter under the finger, or the nearest one */
      var i = -1, d = NEAR;
      [].forEach.call(q.querySelectorAll('[data-l]'), function (m) {
        var r = m.getBoundingClientRect(), k = Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom));
        if (k < d) { d = k; i = +m.getAttribute('data-l'); }
      });
      return i;
    }
    function pick(q, i) {
      var f = D.formulas[q.getAttribute('data-f')], l = f.letters[i], was = LET && LET.q === q ? LET : null, b = was && was.f && was.f.el.firstChild.getBoundingClientRect(),
        again = was && was.i === i && (!b || sees(b.top - roll.getBoundingClientRect().top, b.height)),      /* a figure that has gone home comes once more, and a second press while it is seen lets go */
        to = !again && l.set && Object.assign({}, f.base, l.set), g = null;
      if (to || was && was.moved) g = sets(q.nextSibling, f.sim, to || f.base, to ? f.base : null);
      else if (l.c && !again && art() && (g = figOf(f.sim, els.indexOf(q.closest('.les-p'))))) comes(g, q.nextSibling);      /* it speaks of something in the drawing, which stays as it is */
      letGo(); if (again) return;
      LET = { q: q, i: i, f: g, moved: !!to }; lit(q, i);
    }

    /* ---------- a screen of the chapter ---------- */
    function fill(p, el) {
      var b = el.firstChild; p.el = b; el.className = 'les-p k-' + p.k + (broad(p) ? ' wide' : '') + (p.pic ? '' : ' pho') + (p.far ? ' far' : '') + (p.same ? ' same' : '') + (p.top ? ' step' : ''); b.innerHTML = '';
      if (p.q) { ask(p, b); dress(p); return; }
      if (p.of) { seen(p); return; }
      b.innerHTML = K.held((p.top || '') + p.h + (p.more || '')); K.mark(b, marked); letters(b); dress(p); if (p.wire) p.wire(b, p);
    }
    function draw() {
      var img = at.img || K.photo, left = {}; LET = CAME = null;
      ps.forEach(function (p, i) {                               /* what stands behind each passage: the state the text left its simulation in, or the photograph of the last question. From the quiz on it is again the one of the topic itself: it is the one that goes back into its window */
        if (p.src) img = p.src; else if (p.k === 'quiz' || p.k === 'score') img = faceOf(at.key) || img;
        p.img = img; p.o = -1; p.far = !!i && (!TEXT.test(p.k) || p.n !== ps[i - 1].n);
        if (p.pic) { if (p.k === 'work') delete left[p.pic.v]; if (p.pic.s) left[p.pic.v] = p.pic.s; p.st = left[p.pic.v] || null; }
        p.led = false;
      });
      /* led: these words ask the reader to move something (try), and so do the words before and after them for as long as the simulation stands in the same state */
      ps.forEach(function (p, i) {
        function same(q) { return q && q.n === p.n && (!q.pic || q.pic.v === p.pic.v && JSON.stringify(q.st) === JSON.stringify(p.st)); }
        if (!p.tried || !p.pic) return;
        for (var a = i, b = i + 1; same(ps[a]); a--) ps[a].led = true;
        for (; same(ps[b]); b++) ps[b].led = true;
      });
      beside(); figures();
      col.innerHTML = ps.map(function () { return '<section class="les-p"><div class="les-in"></div></section>'; }).join('');
      els = [].slice.call(col.children); marked = {}; ps.forEach(function (p, i) { fill(p, els[i]); });
      if (scoreP()) { if ((Z.T.quiz || {}).forms) score(); }
      ps.forEach(waits); fits(col);
    }
    /* the picture that is seen beside a passage: its own, or, on a study page, the one that stands there already. There a question or a
       remark with no picture of its own changes nothing beside the text (the user, 2026-12-24: what changes at every moment makes it hard to read).
       A simulation stays as long as its step: one that has nothing to do with the next step leaves with the last words about it, and the
       photograph of the topic stands there until that step has a picture of its own */
    function beside() {
      var last = null, n = null, own = false;
      ps.forEach(function (p) {
        if (p.n !== n) {
          n = p.n; own = false; if (last && !ps.some(function (q) { return q.n === n && q.pic && q.pic.v === last.pic.v; })) last = null;
          ps.forEach(function (q) { if (q.n === n && (q.pic || q.src)) own = true; });
        }
        p.bare = BARE.test(p.k) || n > 1 && !own || !!p.late;
        if (p.pic) last = p; p.as = art() ? null : p.pic ? p : calm() && last && !p.src && (TEXT.test(p.k) || /^(guess|hook|see|ask|take)$/.test(p.k)) ? last : null;
      });
    }
    /* ---------- an article: the pictures in the text ----------
       Every simulation stands where the words speak about it, and a photograph under the heading it belongs to, so nothing changes
       beside the words while they are read. In every step the first passage that speaks about a simulation has it. One that brings it to
       another state has a figure of its own when the last one is already far up (AGAIN words); when it is just above, that one moves to
       the new state as the reader gets here (about). The answer to a guess stays closed until there is a guess, so nothing opens by
       itself while the page rolls; its figure stands after the first words that follow it, and what to try stands with the figure (gave, lead),
       which begins where that asks to begin, also when the words after it already speak about what comes of it (first).
       A figure is a frame of its own: made a little before it is reached, resting while it is out of sight, and gone when the reader is
       far from it. What a hand did to it stays until the words speak about another state.
       F: the figures that are there. fig: {v, s: the simulation and its state, p, el, fr: its frame, on: it answered, left, rest, far} */
    var F = [], ALIVE = 5, AGAIN = 60;
    function figures() {
      var f = null, step = null, was = '', w = 0, low = 0; F = [];      /* w: the words from the last figure down to where one would stand here */
      ps.forEach(function (p, i) {
        var q = p.pic, s = q && q.s ? JSON.stringify(q.s) : '', z = ps[i + 1], b = ps[i - 1]; p.fig = p.about = p.first = null; p.face = p.lead = ''; p.gave = false; if (!art()) return;
        if (p.n !== step) { step = p.n; f = null; }
        p.face = p.k === 'cover' ? p.img : /^(guess|hook|next)$/.test(p.k) && p.src || ''; w += low + (p.up || p.w || 40); low = p.up ? p.w - p.up : 0;
        if (!q || p.k === 'take' || (f && f.own && f.v !== q.v && !s && !p.task && !/x-try/.test(p.h))) return;      /* own: an example beside a simulation of its own. That of the step comes back after it only for words that speak about it, or ask to try something in it */
        if (p.of && p.of.q && z && z.n === p.n && z.pic && z.pic.v === q.v && TEXT.test(z.k) && z.k !== 'work') { p.gave = true; return; }
        if (b && b.gave) { p.lead = b.h; f = null; if (b.tried) p.first = b.st; }
        if (p.task || !f || f.v !== q.v || (s && s !== was && w >= AGAIN && (p.k === 'see' || TEXT.test(p.k) && !(p.k === 'work' && p.same)))) { f = p.fig = { v: q.v, s: p.first || p.st || null, p: p, own: p.own }; w = 0; was = ''; }
        p.about = f; was = s || was || (p.st ? JSON.stringify(p.st) : '');
      });
    }
    function says(p) {                                           /* the words that are read now are about this state of their figure. While nothing new is said, it stays as the learner left it. A worked example that names no state computes with the numbers that its simulation begins with, so what the words before it have set is taken back */
      var f = p.about, s = p.first || p.st, k = s ? JSON.stringify(s) : ''; if (!f || !k && p.k !== 'work') return;
      if (f.by === p && !p.task) { f.by = null; f.left = k; return; }      /* one of these words was pressed before the page came to them, and that stays (as on the stage: show) */
      if (f === HELD || f.left === k && (f.p === p || f.v === p.pic.v)) return;
      f.by = null; f.left = k; turned(f, p.pic.v); set(f, s, !!p.task, p.led || p.first);
    }
    /* A word that was pressed far from its figure rolls the page to it, and there stand other words, about another state. The page brought
       the reader to them, so they say nothing: the figure is held as the press has set it, until a hand or a key moves the page again */
    var HELD = null;
    /* Who works with the keys, or hears the page, meets the simulation only after all the words, where its frame stands. So the first
       passage beside a simulation, and one that asks to do something in it, end with a way there: a button that is seen only while it has
       the focus. It leads to the control that the text asks for, and Escape, or a step out of the simulation, leads back (ENTRY: the
       button that was pressed). In an article the simulation stands among the words anyway */
    var ENTRY = null;
    function gate(p) {
      var b = ps[ps.indexOf(p) - 1]; if (art() || !p.pic || p.wide || p.k === 'guess') return false;
      return !!p.task || /x-try/.test(p.h) || !b || b.n !== p.n || !b.pic || b.k === 'guess' || b.pic.v !== p.pic.v;
    }
    function enter(p) {
      var i = ps.indexOf(p); ENTRY = p.el.querySelector('.les-to'); if (i !== cur || page.classList.contains('no-fig')) glide(i); else scene();
      frame.focus({ preventScroll: true }); S.take = !S.on; post({ take: true });
    }
    function leave() { var b = ENTRY; ENTRY = null; if (b && b.isConnected) b.focus(); return !!b; }
    root.addEventListener('focusin', function (e) {
      if (!ENTRY || e.target === frame || OPEN) return;
      if (e.target === ENTRY || !document.documentElement.classList.contains('fx-key')) { ENTRY = null; return; }
      roll.scrollTop = V.y; leave();                              /* the browser has just rolled to what stands after the simulation */
    });
    function dress(p) {                                          /* the words of a passage are written, and its pictures come in among them: a photograph under its heading, a simulation after the words that speak of it */
      var b = p.el, im, hd; [].forEach.call(b.querySelectorAll(':scope>:is(.les-ph,.les-lead,.les-to),.les-fig'), function (e) { e.remove(); });
      if (p.of) [].forEach.call(b.querySelectorAll(':scope>.x-try'), function (e) { e.hidden = p.gave; });
      if (gate(p)) b.insertAdjacentHTML('beforeend', '<button type="button" class="les-to" data-do="to" aria-label="לעבור להדגמה. Esc מחזיר לטקסט"></button>');
      if (p.fig) {
        F = F.filter(function (f) { return f !== p.fig; }); im = framed(p.fig); if (p.up && (hd = b.querySelector(':scope>.xworked>p'))) hd.after(im); else b.insertBefore(im, b.querySelector(':scope>:is(.les-goals,.les-more)'));      /* in a worked example it stands after what is given, before the calculation */
        if (p.lead) { im.insertAdjacentHTML('beforebegin', K.held(p.lead)); for (hd = im.previousElementSibling; hd && hd.matches('.x-try'); hd = hd.previousElementSibling) hd.classList.add('les-lead'); }
      }
      if (!p.face) return;
      im = document.createElement('figure'); im.className = 'les-ph'; im.innerHTML = plate(p.face, 'figcaption'); hd = p.k === 'cover' ? b.lastElementChild : b.querySelector(':scope>h2');
      if (hd) hd.after(im); else b.prepend(im);
    }
    function capOf(v) { return K.held((D.caps || {})[v] || ''); }
    function framed(f) {
      var im = document.createElement('figure'); im.className = 'les-fig'; im.innerHTML = '<div></div><figcaption><div>' + capOf(f.v) + '</div><div role="status"></div></figcaption>';
      if (CAME && CAME.f === f) CAME = null; f.fr = null; f.el = im; f.cap = im.lastChild; return im;
    }
    function turned(f, v) { if (f.v === v) return; f.v = v; f.cap.firstChild.innerHTML = capOf(v); if (f.fr) f.fr.title = named(v); }      /* the same figure, with another simulation in it */
    /* A word may speak about a simulation that has no figure on the page: the closing page of a chapter names those of its topics. In an
       article it comes to the words that were pressed: into the figure they have, or into a new one right under them (a: the word). It
       stays there while these words are read; others that speak about the figure bring back its own simulation (says) */
    function called(p, v, a) {
      if (p.fig) { turned(p.fig, v); return p.fig; }
      while (!a.parentElement.matches('.les-in,.les-in-more,.xdeep-b')) a = a.parentElement;
      p.fig = { v: v, s: null, p: p }; a.after(framed(p.fig)); settle(); return p.fig;
    }
    function named(v) { var d = document.createElement('i'); d.innerHTML = (D.caps || {})[v] || ''; return ('הדגמה: ' + d.textContent.split(/[.?] /)[0]).replace(/(: |\.)$/, ''); }      /* what is seen in it, in its first words */
    function live() {                                            /* the ones near the reader come, the ones out of sight rest, and of many the farthest goes. While the page rolls fast they wait */
      var y = roll.scrollTop; clearTimeout(T.live); T.live = 0; if (gone || !art() || !R.h) return;
      if (V.v > 2.6 && performance.now() - V.t < 120) { T.live = setTimeout(live, 120); return; }
      ps.forEach(function (p) {
        var f = p.fig; if (!f || !f.el) return;
        f.far = CAME && CAME.f === f ? 0 : Math.max(0, p.a - y - R.h, y - p.z) / R.h;
        if (!f.fr && f.far < 0.8) { f.fr = document.createElement('iframe'); f.fr.title = named(f.v); f.on = f.rest = false; f.el.firstChild.appendChild(f.fr); F.push(f); bring(f.fr, f.el.firstChild, function () { return f.on; }, function () { f.on = f.rest = false; f.el.classList.remove('on'); }); }
        if (f.on && f.rest !== f.far > 0.1 && (f.rest || performance.now() - f.t > 1200)) { f.rest = !f.rest; post({ rest: f.rest }, f.fr); }      /* not before it was drawn */
      });
      F.sort(function (a, b) { return a.far - b.far; });
      while (F.length > ALIVE && F[F.length - 1].far > 1.4) { y = F.pop(); y.fr.remove(); y.fr = null; y.on = false; y.el.classList.remove('on'); amiss(y.el.firstChild); }
    }
    function set(f, s, asks, led, from) { told(f, ''); if (LET && LET.f === f) letGo(); f.s = s; if (f.on) post({ show: f.v, state: s, ms: 900, fresh: !s, ask: !!asks, led: !!led, from: from }, f.fr); }      /* one that is not there yet will come so, and one that comes anew too */
    /* What is pressed among the words (a: a coloured word, a letter of a formula) sets simulation v, beside them or, in an article, in its
       figure, which is given back. from: the state that the change sets out from (Campus.stage) */
    function sets(a, v, s, from) {
      var i = els.indexOf(a.closest('.les-p')), p = ps[i], f, by = i === cur ? null : p;
      if (art()) { f = figOf(v, i) || called(p, v, a); set(f, s, false, false, from); HELD = f; f.by = by; comes(f, a); return f; }
      page.classList.remove('photo'); S.last = [v, s]; S.by = by; if (!S.on) { S.next = S.last; return null; }
      letGo(); post({ show: v, state: s, ms: 900, from: from }); S.now = v; if (!(v in S.left)) S.left[v] = '';
      return null;
    }
    function figOf(v, i) {                                       /* the figure that a word in passage i speaks about: its own, or the nearest one before it, or after it */
      var j, a = ps[i]; if (a.fig && a.fig.v === v) return a.fig;
      for (j = i - 1; j >= 0; j--) if (ps[j].fig && ps[j].fig.v === v) break;
      if (j < 0 || ps[j].n !== a.n) for (a = i + 1; a < ps.length; a++) if (ps[a].fig && ps[a].fig.v === v && (j < 0 || ps[a].n === ps[i].n)) { j = a; break; }
      return j < 0 ? null : ps[j].fig;
    }
    /* What was pressed among the words of an article is seen together with its figure. A figure that is seen already stays where it is, and so
       does the page. When both have room in the window, the page rolls as far as that takes. When the words stand far from it, the figure comes to them: it leaves its place, which stays empty and as
       large as it was, and lies on the page right above them, over what was read before. There it rolls together with them, also under a
       wheel or a finger that is on it. It goes home when the reader goes back up to what it covers, when it has left the window, when the
       page comes to its own place, with Escape, with a press beside it, and when the keys go on to another passage.
       CAME: {f: the figure, q: the words it lies above (the whole passage, or as much of it as leaves the figure its size), h: how high it is
       there, y: where the page stands when both are seen, here: the page has come there, z: where these words begin on the page} */
    var CAME = null;
    function comes(f, a) {
      var box = f.el.firstChild, w = a.closest('.les-in'), b = a.matches('.xls') ? a.previousSibling : a.closest('p,li') || a, t = roll.getBoundingClientRect().top, H = parseFloat(f.el.style.paddingTop) || box.offsetHeight, was = box.getBoundingClientRect(),
        end = a.getBoundingClientRect().bottom - t, own = f.el.getBoundingClientRect().top - t, y = (a.matches('.xls') ? b : a).getBoundingClientRect().top - t, l = a.matches('.xls') ? [b] : [b, a], q, room, h, d;
      if (sees(own, H)) { goesBack(); return; }      /* where it is: nothing moves */
      if (Math.max(end, own + H) - Math.min(y, own) < R.h - R.bar - 40) {      /* both have room: also as much of its caption as leaves the words in the window */
        goesBack(); rolls(own < R.bar + 12 ? own - R.bar - 12 : Math.min(f.el.getBoundingClientRect().bottom - t + 28 - R.h, y - R.bar - 20)); return;
      }
      if (a.matches('.xls') && b.matches('p+.xeq')) l.unshift(b.previousElementSibling); if (!w.contains(f.el)) l.unshift(w);      /* a formula with the lines that lead to it */
      l.some(function (e) { q = e; y = e.getBoundingClientRect().top - t; room = Math.floor(R.h - R.bar - 44 - end + y); return room >= H; });
      h = Math.min(H, room); d = y - 18 - h - R.bar; if (d > 0) d = Math.max(0, end + 26 - R.h);
      if (h < 200 || roll.scrollTop + d < 0) { goesBack(); inSight(f.el); return; }
      if (CAME && CAME.f !== f) goesBack();
      clearTimeout(f.back); f.back = 0; box.style.transition = 'none'; box.classList.remove('goes'); box.classList.add('came'); f.el.style.paddingTop = H + 'px';
      CAME = { f: f, q: q, h: h, y: Math.min(roll.scrollTop + d, roll.scrollHeight - R.h) }; sit(); from(box, within(was) && was.top); box.classList.add('goes'); box.getBoundingClientRect(); box.style.transition = ''; box.classList.remove('goes');
      if (d) rolls(d); live(); paint();
    }
    function sees(y, h) { return Math.min(y + h, R.h) - Math.max(y, R.bar) > h * 0.8; }      /* well enough: y in the window, h high */
    function within(r) { var t = roll.getBoundingClientRect().top; return r.bottom > t + R.bar + 30 && r.top < t + R.h - 30; }
    function sit() {                                             /* right above its words */
      var c = CAME, box = c.f.el.firstChild, o, p, y; if (!box.offsetParent) { goesBack(true); return; }      /* on paper there are no figures */
      o = c.f.el.getBoundingClientRect(); p = box.offsetParent.getBoundingClientRect(); y = c.q.getBoundingClientRect().top;
      [['left', o.left - p.left], ['top', y - 18 - c.h - p.top], ['width', o.width], ['height', c.h]].forEach(function (x) { box.style[x[0]] = x[1] + 'px'; }); c.z = y - roll.getBoundingClientRect().top + roll.scrollTop;
    }
    function from(box, y) {                                      /* it moves from there (y in the window), or to there. A place that is not seen: it comes out of the page, and goes into it */
      box.style.setProperty('--dy', (y === false ? -16 : y - box.offsetParent.getBoundingClientRect().top - box.offsetTop) + 'px'); box.classList.toggle('fades', y === false);
    }
    function goesBack(now) {                                     /* now: with no motion */
      var c = CAME, box, o; if (!c) return false; CAME = null; box = c.f.el.firstChild; o = c.f.el.getBoundingClientRect();
      if (now || !moves()) landed(c.f); else { from(box, within(o) && o.top); box.classList.add('goes'); c.f.back = setTimeout(landed, 260, c.f); }
      return true;
    }
    function landed(f) {
      var b = f.el.firstChild; clearTimeout(f.back); f.back = 0; f.el.style.paddingTop = ''; b.classList.remove('came', 'goes', 'fades');
      ['left', 'top', 'width', 'height', 'transition', '--dy'].forEach(function (k) { b.style.removeProperty(k); });
    }
    function stays() {
      var c = CAME, y = roll.scrollTop, t = roll.getBoundingClientRect().top, o = c.f.el.getBoundingClientRect();
      if (!c.here) { if (HELD === c.f && Math.abs(y - c.y) > 2) return; c.here = true; c.y = Math.min(c.y, y); }      /* until then the page is on its way there */
      if (c.z - 18 - y < R.bar) goesBack(true);
      else if (y < c.y - 60 || y > c.y + 60 && o.top > c.q.getBoundingClientRect().bottom && o.top < t + R.h - 60) goesBack();
    }
    function first1(n) { var z = ps[ps.length - 1].n; return ps.findIndex(function (p) { return p.n >= Math.min(n, z); }); }      /* where a part begins; an address past the end is its last part */
    function go(key, n) {
      var b; tocOpen(false); viewOpen(false); K.closeWords(); unword(); full(false, null, true);
      if (at && at.key === key) { glide(first1(n || 0)); return; }
      halt(); W = null; b = build(key); $('.les-down span').textContent = b.ps[0].k === 'film' && place(key) >= 0 ? 'לגלול להעמקה' : key === 'fast' ? 'לגלול לסיכום' : 'לגלול'; at = { key: key, n: n || 0, segs: b.segs, img: b.img, of: b.of }; ps = b.ps; cur = -1; G = null; col.textContent = ''; ways(); tint();
      prog.classList.toggle('many', at.segs.length > 9); drawBar(); drawToc(); roll.scrollTop = 0; tall(); draw(); measure(); wideNow = innerWidth;
      b = first1(at.n); if (b) roll.scrollTop = target(b); ps[b].late = false;      /* the film that opens the page plays at once */
      front.style.transition = 'none'; page.classList.remove('leap'); arrive(b, false); paint();
      getComputedStyle(front).opacity; front.style.transition = '';      /* the place beside the words is there with them, it does not come in over them */
      if (!root.contains(document.activeElement) || document.activeElement === root) roll.focus({ preventScroll: true });
      if (calm()) come();                                        /* a page that is read does not wait for its picture */
      early();
    }
    function halt() { ps.forEach(function (p) { if (p.stop) p.stop(); }); }
    /* Formulas and tables take the width of their column. All are read together and then all are written, one round after another:
       one by one, the page would be laid out anew for each of them, and on a weak phone that is felt when a topic opens */
    function fits(el) { formulas([].slice.call(el.querySelectorAll('.xeq'))); tables([].slice.call(el.querySelectorAll('.xtblw'))); }
    function tables(L) {                                         /* a table that is wider than its column (a phone) is read from top to bottom: the first cell is a heading, and every other one says which column it is */
      L = L.filter(function (w) { return w.querySelector('table') && w.clientWidth; }); L.forEach(function (w) { w.classList.remove('lines'); });
      L.filter(function (w) { return w.scrollWidth > w.clientWidth + 1; }).forEach(function (w) {
        var t = w.querySelector('table'), hd = [].map.call(t.rows[0].cells, function (c) { return c.textContent.trim(); });
        [].forEach.call(t.rows, function (r, i) { var at = r.className === 'sub' ? 1 : 0; [].forEach.call(r.cells, function (c) { if (i && at && hd[at]) c.setAttribute('data-h', hd[at]); at += c.colSpan; }); });
        w.classList.add('lines');
      });
    }
    function formulas(L) {                                       /* a formula is large, and as wide as the column at most */
      L = L.map(function (e) { return { e: e, m: e.querySelector('math'), em: 1 }; }).filter(function (q) { return q.m && q.e.clientWidth; }); L.forEach(function (q) { q.m.style.fontSize = ''; });
      for (var i = 0; i < 4 && L.length; i++) {                  /* roots, brackets and fractions do not shrink in step with the letters, so the result is measured again */
        L.forEach(function (q) { q.k = (q.e.clientWidth - 4) / (q.m.firstElementChild || q.m).getBoundingClientRect().width; });
        L = L.filter(function (q) { return q.k < 1; }); L.forEach(function (q) { q.em = Math.max(0.5, q.em * q.k * 0.98); q.m.style.fontSize = q.em + 'em'; });
        L = L.filter(function (q) { return q.em > 0.5; });
      }
    }

    var DO = {
      sound: function (p) { p.sound(); }, film: function (p) { p.again(); }, whole: whole, tip: tip, solve: solve, on: onward, send: send, again: again, to: enter,
      left: function () { var m = missing()[0]; if (m) glide(ps.indexOf(m)); },
      over: function () { glide(ps.findIndex(function (p) { return p.k === 'quiz' && !p.Q.ok; })); },
      finish: function (p) { K.finish(Z.i, 0, 0, true); finishOnly(p.el); drawToc(); settle(); glide(ps.indexOf(p) + 1); }
    };
    function onClick(e) {
      var t = e.target, a, b, p, i; if (!t.closest) return;
      if (!t.closest('.les-def,.xt')) unword();
      if ((b = t.closest('a[href]')) && (b = b.querySelector('.pw img')) && e.detail) { b = b.closest('.pw').getBoundingClientRect(); door = { x: b.left + b.width / 2, y: b.top + b.height / 2, w: b.width }; }      /* its photograph opens out of it */
      a = t.closest('a.apx-set');
      if (a && col.contains(a)) {
        e.preventDefault(); try { b = JSON.parse(a.getAttribute('data-state')); } catch (er) { return; }
        sets(a, a.getAttribute('data-sim'), b); return;
      }
      if ((a = t.closest('.xeq')) && a.matches('[data-f]') && (i = letterAt(a, e)) >= 0) { pick(a, i); return; }
      if ((a = t.closest('.xls button'))) { pick(a.closest('.xls').previousSibling, nth(a)); return; }
      if (t.closest('.les-pm')) { railOpen(!K.rail(), !!e.detail); return; }
      if ((b = t.closest('.les-prog button,.les-rail button'))) { glide(first1(+b.getAttribute('data-n'))); if (e.detail) roll.focus({ preventScroll: true }); return; }      /* after a press by hand the keys go on from passage to passage */
      if (t.closest('[data-down]')) { glide(cur + 1); roll.focus({ preventScroll: true }); return; }
      if ((a = t.closest('.toc a[data-go]'))) {                  /* inside the topic that is open the page only rolls */
        tocOpen(false); roll.focus({ preventScroll: true });     /* the keys go on from there */
        if (a.getAttribute('data-go') === at.key) { e.preventDefault(); glide(first1(+(a.getAttribute('data-n') || at.segs[0] && at.segs[0].n || 0))); }
        return;
      }
      if (t.closest('.toc [data-gl-toggle]')) { tocOpen(false); return; }
      if (t.closest('[data-toc]')) { tocOpen(toc.hidden); return; }
      if (t.closest('[data-view]')) { viewOpen(vs.hidden); return; }
      if ((b = t.closest('[data-full]'))) { full(b.getAttribute('data-full') === '1'); return; }
      if (t.closest('.les-zoom')) { unzoom(); return; }
      if ((b = t.closest('[data-zoom]'))) { zoom(b); return; }
      i = els.indexOf(t.closest('.les-p')); p = ps[i];
      if ((b = t.closest('[data-do]')) && p) { DO[b.getAttribute('data-do')](p); return; }
      if (p && i !== cur && p.o < 0.6) glide(i);                 /* a press on the place of an answer that waits */
      else if (!t.closest('button,a,summary')) goesBack();       /* a press beside a figure that came */
    }
    function onKey(e) {
      HELD = null; if (zoomed) { if (e.key === 'Escape') unzoom(); else if (/^Arrow/.test(e.key)) zw.scrollBy({ left: e.key === 'ArrowLeft' ? -120 : e.key === 'ArrowRight' ? 120 : 0, top: e.key === 'ArrowUp' ? -90 : e.key === 'ArrowDown' ? 90 : 0 }); return; }      /* the page under it stays where it is */
      if (e.key !== 'Escape' && (e.altKey || e.ctrlKey || e.metaKey || (e.target.closest && e.target.closest('input,textarea,button,a,summary,select,video,[role="button"],[role="radio"],.gl,.toc')))) return;
      if (key(e.key, e.shiftKey)) e.preventDefault();
    }
    /* the space bar, the page keys and the arrows to the sides go to the next passage and back, and the other two roll; also when
       the hand is on the simulation (the stage sends them) */
    function key(k, shift) {
      if (k === 'Escape') { if (OPEN) full(false); else if (ENTRY && document.activeElement === frame) leave(); else if (!viewOpen(false) && !unword() && !goesBack()) tocOpen(false); return false; }
      if (cur < 0 || busy()) return false;
      if (k === 'ArrowDown' || k === 'ArrowUp') { roll.scrollBy({ top: k === 'ArrowDown' ? 90 : -90 }); return true; }
      var d = k === 'ArrowLeft' || k === 'PageDown' || (k === ' ' && !shift) ? 1 : k === 'ArrowRight' || k === 'PageUp' || (k === ' ' && shift) ? -1 : 0, p = ps[cur];
      if (!d) return false;
      if (d > 0 && p.z - roll.scrollTop > R.h + (p.wide ? 10 : -10)) roll.scrollBy({ top: Math.min(R.room * 0.8, p.z - roll.scrollTop - R.h + 60) });      /* there is more of this one to read */
      else glide(cur + d);
      return true;
    }
    var wideNow;
    function onSize() {
      var p = ps[cur], f; if (gone || !at) return; if (innerWidth !== wideNow) tint(); if (under()) return;      /* also a simulation that is open now stands in another place */
      if (innerWidth === wideNow) settle();
      else {                                                     /* a phone that was turned, a window that was pulled. Nothing is built anew: the film goes on, the answers stay, and what is read comes back to its line */
        goesBack(true); f = p ? (V.y + R.line - p.a) / Math.max(1, p.z - p.a) : 0; wideNow = innerWidth; G = null; spans(); fits(col); measure();
        if (p) roll.scrollTop = !broad(p) && p.z - p.a > R.room * 0.9 && f > 0 && f < 1 ? p.a + (p.z - p.a) * f - R.line : target(cur);
        opens(p); paint(); if (p) scene();
      }
      lid.again(); reel('auto'); lay();
    }
    /* another way to read was picked (lookShow() in app.js): the same words, answers and film, arranged anew round what is read */
    function turn() {
      if (gone || !at) return; full(false, null, true); goesBack(true);
      G = null; ways(); spans(); beside(); figures(); ps.forEach(dress); tint(); if (art()) hush(); if (calm() && window.CampusDepth) CampusDepth.hide(); else deep();
      ps.forEach(waits); fits(col); measure(); if (ps[cur]) { roll.scrollTop = target(cur); scene(); } paint(); lid.again();
    }
    root.addEventListener('click', onClick);
    if (vs) { root.addEventListener('pointerdown', elsewhere); window.addEventListener('blur', toStage); }
    roll.addEventListener('scroll', onScroll, { passive: true });
    ['wheel', 'touchstart', 'pointerdown'].forEach(function (n) { roll.addEventListener(n, loose, { passive: true }); });
    topEl.addEventListener('wheel', function (e) { roll.scrollBy({ top: e.deltaMode ? e.deltaY * 30 : e.deltaY }); }, { passive: true });
    col.addEventListener('toggle', function (e) { fits(e.target); settle(); }, true);
    col.addEventListener('focusin', function (e) {               /* a key that walked to a passage out of sight brings it */
      var i = els.indexOf(e.target.closest('.les-p')), c = CAME; if (i < 0 || ENTRY || !document.documentElement.classList.contains('fx-key') || c && c.f.el.contains(e.target)) return;
      if (i !== cur) glide(i); else if (c && e.target.getBoundingClientRect().top < c.q.getBoundingClientRect().top - 1) goesBack();      /* what it lies on is seen again */
    });
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', onSize);
    window.addEventListener('beforeprint', onPrint); window.addEventListener('afterprint', onPrint);
    function onPrint(e) { ps.forEach(function (p) { if (p.print) p.print(e.type === 'beforeprint'); }); }
    var RO = window.ResizeObserver ? new ResizeObserver(function () { if (!gone && at && !G) settle(); }) : null; if (RO) RO.observe(col);
    /* the letters of a formula are asked for only when the first one is drawn, and each set of them may come alone: every time some arrive,
       the formulas are measured again (fonts.ready is of no use here: it was over before the first formula) */
    function onFonts() { if (gone || !at) return; fits(col); settle(); lid.again(); lay(); }
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', onFonts);

    /* How long it is studied: only while the tab is in front, and something was done here in the last two minutes or a film plays. The
       rule of the chapter pages (engine/campus.js): a topic that was left open is not an hour of study */
    var CLOCK = { at: Date.now(), ms: 0 }, STIRS = ['pointerdown', 'pointermove', 'touchstart', 'wheel', 'scroll', 'keydown', 'input', 'timeupdate', 'message'];
    function stir() { var n = Date.now(); if (CLOCK.at) CLOCK.ms += Math.min(Math.max(0, n - CLOCK.at), 12e4); CLOCK.at = document.hidden ? 0 : n; }
    STIRS.forEach(function (n) { window.addEventListener(n, stir, { capture: true, passive: true }); }); document.addEventListener('visibilitychange', stir);

    return {
      go: go, word: word, turn: turn, tint: tint,
      time: function () { stir(); var m = CLOCK.ms / 60000; if (m >= 0.5) CLOCK.ms = 0; return m; },      /* minutes since it was last asked, once there is something to write */
      end: function () {
        STIRS.forEach(function (n) { window.removeEventListener(n, stir, { capture: true }); }); document.removeEventListener('visibilitychange', stir);
        gone = true; halt(); opens(); clearTimeout(T.scene); clearTimeout(T.rest); clearTimeout(T.live); if (RO) RO.disconnect();
        document.removeEventListener('keydown', onKey, true); window.removeEventListener('message', onMsg); window.removeEventListener('popstate', onPop); window.removeEventListener('resize', onSize); window.removeEventListener('blur', toStage);
        window.removeEventListener('beforeprint', onPrint); window.removeEventListener('afterprint', onPrint);
        if (document.fonts && document.fonts.removeEventListener) document.fonts.removeEventListener('loadingdone', onFonts);
      }
    };
  }
  window.CampusLesson = { open: open, face: face };
})();
