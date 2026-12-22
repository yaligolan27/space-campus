/* ============================================================================================
   The feel of an app on a phone. One small script for every page of the Apollo course and of the
   course system; the build puts it in <head> right after the theme script (tools/build.py, fill).

   The rules come from Apple's fluid-interface guidance, translated to the web:
     - answer the finger at once, and keep answering for as long as it is down (no waiting for the end of a gesture);
     - what the finger drags stays under the finger, 1:1, from the place it was taken;
     - every motion can be caught in flight and turned around: it always starts from where things are on screen now;
     - motion is a spring, not a timed clip: a release hands the finger's speed to the spring, and a flick lands
       where its momentum would carry it, not at the point where the finger left;
     - an edge gives way softly (rubber band) instead of stopping dead;
     - things leave the way they came, and bars stay put while pages change under them;
     - whoever asked the system for less motion gets cross-fades and no springs.

   What is here:
     Feel.spring    a spring animation: damping ratio + response, starts from a value and a velocity, can be stopped mid-way
     Feel.sheet     a bottom sheet driven by the finger: detents, rubber band, momentum, velocity hand-off, scrim in step
     Feel.haptic    a short tick where the browser can give one (Android; Safari on iPhone gives web pages no haptics)
     Feel.answer    the moment an answer is checked: a tick, and a class the styles animate
     page changes   the direction of a change of page (deeper, back, sideways) for the styles in engine/mobile.css
     the bars       the title joins the top bar once the big title has scrolled under it; while reading a chapter the
                    tab bar slides away on the way down and returns on the way up
   Everything is progressive: without this script, or on a browser that lacks a piece, pages work as before.
   ============================================================================================ */
(function () {
  'use strict';
  var W = window, root = document.documentElement;
  function mq(q) { return !!(W.matchMedia && W.matchMedia(q).matches); }
  function still() { return mq('(prefers-reduced-motion: reduce)'); }
  function phone() { return W.innerWidth <= 760; }
  var COARSE = mq('(pointer: coarse)');

  /* ---------- springs ---------- */
  /* o = { from, to, velocity (units per second), damping (ratio: 1 = no overshoot, below 1 = bounce), response (seconds),
     update(value), done() }. Closed-form solution, so a frame that comes late does not change the path.
     stop() returns { value, velocity }: what a new motion needs in order to continue from exactly here. */
  function spring(o) {
    var to = o.to, x0 = o.from - to, v0 = o.velocity || 0, z = o.damping == null ? 1 : o.damping, w = 2 * Math.PI / (o.response || 0.35);
    var wd = z < 1 ? w * Math.sqrt(1 - z * z) : 0, t0 = 0, raf = 0, live = true, x = o.from, v = v0;
    function at(t) {
      var e;
      if (z < 1) {
        e = Math.exp(-z * w * t); var c = Math.cos(wd * t), s = Math.sin(wd * t), B = (v0 + z * w * x0) / wd;
        x = to + e * (x0 * c + B * s); v = e * (v0 * c - (z * w * B + x0 * wd) * s);
      } else {
        e = Math.exp(-w * t); var C = v0 + w * x0;
        x = to + (x0 + C * t) * e; v = (v0 - w * C * t) * e;
      }
    }
    function tick(ts) {
      if (!live) return;
      if (!t0) t0 = ts - 16;                                   // the first frame already moves
      at(Math.min((ts - t0) / 1000, 4));
      if (Math.abs(x - to) < 0.4 && Math.abs(v) < 10) { live = false; x = to; v = 0; o.update(to); if (o.done) o.done(); return; }
      o.update(x); raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return { stop: function () { live = false; cancelAnimationFrame(raf); return { value: x, velocity: v }; } };
  }
  /* Where a flick would come to rest (the scroll-deceleration curve), and how far a pull past an edge is allowed to go. */
  function project(v, d) { d = d || 0.998; return (v / 1000) * d / (1 - d); }
  function rubber(over, dim, c) { c = c || 0.55; return (over * dim * c) / (dim + c * Math.abs(over)); }

  /* ---------- haptics ---------- */
  /* Only where it earns its place: a choice, a sheet settling on a detent, an answer checked. */
  var PULSE = { tap: 8, select: 10, snap: 12, success: [12, 70, 18], error: [22, 60, 22] };
  function haptic(kind) { if (!COARSE || !navigator.vibrate) return; try { navigator.vibrate(PULSE[kind] || 8); } catch (e) {} }
  /* An answer was checked: the box gets .q-yes or .q-no (the styles pop the right option, shake the wrong one). */
  function answer(box, ok) { if (box && box.classList) box.classList.add(ok ? 'q-yes' : 'q-no'); haptic(ok ? 'success' : 'error'); }

  /* ---------- a change of page ---------- */
  /* Pages opt in to cross-document view transitions in engine/mobile.css (phones, motion allowed). Here the new page only
     says which way the change goes, by depth: campus 0, the course and its tabs 1, a chapter, an exam, Riki, the schedule 2.
     Deeper = push, shallower = pop, same depth = a cross-fade under bars that stay where they are.
     Back and forward (a swipe from the edge, the back button) are left to the browser: it has its own animation, and a second
     one on top of it reads as a stutter. */
  var NAV = 'campus:nav', depth = +(root.getAttribute('data-depth') || 1), restored = false;
  function leave() { try { sessionStorage.setItem(NAV, depth + '|' + Date.now()); } catch (e) {} }
  /* html.vt = a page change is in flight: only then do the bars carry their transition names (see engine/mobile.css) */
  function hush() {}
  function flight(vt) {
    root.classList.add('vt');
    function land() { root.classList.remove('vt'); }
    /* a page that does not take part (another site, an older page) ends the transition early: that is not an error */
    if (vt && vt.ready) vt.ready.then(hush, hush);
    if (vt && vt.updateCallbackDone) vt.updateCallbackDone.then(hush, hush);
    if (vt && vt.finished) vt.finished.then(land, land); else land();
  }
  W.addEventListener('pagehide', leave);
  W.addEventListener('pageswap', function (e) { leave(); if (e.viewTransition) flight(e.viewTransition); });
  W.addEventListener('pageshow', function (e) { if (e.persisted) { restored = true; root.classList.remove('vt'); } });
  W.addEventListener('pagereveal', function (e) {
    var vt = e.viewTransition; if (!vt) return;
    var act = W.navigation && W.navigation.activation, kind = act && act.navigationType;
    var nav = W.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    if (restored || kind === 'traverse' || kind === 'reload' || (!kind && nav && nav.type !== 'navigate')) { restored = false; if (vt.ready) vt.ready.then(hush, hush); vt.skipTransition(); return; }
    var from = depth;
    try { var p = (sessionStorage.getItem(NAV) || '').split('|'); if (p.length === 2 && Date.now() - p[1] < 20000) from = +p[0]; } catch (err) {}
    try { vt.types.add(depth > from ? 'push' : depth < from ? 'pop' : 'tab'); } catch (err) {}
    flight(vt);
  });

  /* ---------- bottom sheets ---------- */
  /* sheet(panel, o): o = { cls, scrim, medium, set(on) }.
     The page keeps saying "open" or "closed" the way it always did, with a class on <body> (o.cls); the sheet watches that
     class, so every existing way to open or close it works unchanged. o.set(on) is how the sheet tells the page when the
     finger, not a button, opened or closed it.
     Position: y = how far the sheet is pushed down from fully open. Detents: large (0), medium (a bit over half the screen,
     only with o.medium), closed (off the screen). Feel.detent('medium') before opening picks where it rises to. */
  var next = null, scrims = [];
  function sheet(panel, o) {
    var body = document.body, H = 0, y = 0, at = 'closed', anim = null, shown = false, g = null, topAt = 0, me = { level: 0, scrim: o.scrim };
    scrims.push(me);
    function on() { return phone() && !still(); }
    function measure() { H = panel.offsetHeight || Math.round(W.innerHeight * 0.88); }
    function stops() { var s = { large: 0, closed: H + 28 }, m = H - Math.round(W.innerHeight * 0.56); if (o.medium && m > 110) s.medium = m; return s; }
    function paint() {
      panel.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
      me.level = Math.max(0, Math.min(1, 1 - y / (H || 1)));
      if (o.scrim) { var lv = 0; scrims.forEach(function (s) { if (s.scrim === o.scrim && s.level > lv) lv = s.level; }); o.scrim.style.opacity = lv.toFixed(3); }
    }
    function show(v) { shown = v; panel.classList.toggle('sheet-on', v); if (!v) { panel.style.transform = ''; panel.style.overflowY = ''; me.level = 0; } }
    function go(name, vel) {
      var s = stops(); if (s[name] == null) name = 'large';
      var moved = name !== at; at = name;
      if (anim) anim.stop();
      var flick = Math.abs(vel || 0) > 320 && name !== 'closed';
      panel.style.overflowY = name === 'large' ? '' : 'hidden';   // at medium a drag on the content moves the sheet
      panel.classList.toggle('sheet-medium', name === 'medium');
      if (o.set && body.classList.contains(o.cls) !== (name !== 'closed')) o.set(name !== 'closed');
      anim = spring({ from: y, to: s[name], velocity: vel || 0, damping: flick ? 0.8 : 1, response: flick ? 0.32 : 0.38,
        update: function (v) { y = v; paint(); },
        done: function () { anim = null; if (name === 'closed') show(false); } });
      return moved;
    }
    /* the page asked: follow the class on <body> */
    function sync() {
      var want = body.classList.contains(o.cls);
      if (!on()) {
        if (anim) { anim.stop(); anim = null; }
        if (shown || panel.style.transform) { show(false); if (o.scrim) o.scrim.style.opacity = ''; }
        at = want ? 'large' : 'closed'; return;
      }
      if (want && (at === 'closed' || !shown)) {
        measure(); if (!shown) { y = stops().closed; show(true); paint(); }
        var d = next || 'large'; next = null; go(d, 0);
      } else if (!want && at !== 'closed') go('closed', 0);
    }
    new MutationObserver(sync).observe(body, { attributes: true, attributeFilter: ['class'] });
    W.addEventListener('resize', function () {
      root.classList.toggle('fs', on());
      if (!on()) return sync();
      if (shown && !g) { measure(); if (anim) anim.stop(); anim = null; y = stops()[at] != null ? stops()[at] : 0; paint(); }
    });
    root.classList.toggle('fs', on());

    /* the finger */
    function take(py) { if (anim) { anim.stop(); anim = null; } g.mode = 'drag'; g.y0 = py; g.base = y; panel.classList.add('sheet-held'); }
    function track(py, t) { g.hist.push([t, py]); while (g.hist.length > 2 && t - g.hist[0][0] > 110) g.hist.shift(); }
    function follow(py) { var ny = g.base + (py - g.y0); if (ny < 0) ny = -rubber(-ny, H); y = ny; paint(); }
    function release(t) {
      panel.classList.remove('sheet-held');
      var h = g.hist, v = 0, a = h[0], b = h[h.length - 1];
      if (h.length > 1 && b[0] > a[0] && t - b[0] < 90) v = (b[1] - a[1]) / (b[0] - a[0]) * 1000;   // a finger that rested before lifting throws nothing
      var s = stops(), p = y + project(v), best = 'large', bd = Infinity, k, d;
      for (k in s) { d = Math.abs(s[k] - p); if (d < bd) { bd = d; best = k; } }
      if (go(best, v) && best !== 'closed') haptic('snap');
    }
    panel.addEventListener('scroll', function () { if (panel.scrollTop <= 0) topAt = Date.now(); }, { passive: true });
    panel.addEventListener('touchstart', function (e) {
      if (!on() || !shown || g || e.touches.length > 1) return;
      var t = e.changedTouches[0], tg = e.target;
      g = { id: t.identifier, x0: t.clientX, y0: t.clientY, base: y, hist: [], mode: 'wait' };
      if (e.defaultPrevented || (tg.closest && tg.closest('input,textarea,select'))) { g.mode = 'no'; return; }   // a figure's handle, a slider, a text field
      if (anim || (tg.closest && tg.closest('.panel-head') && !tg.closest('button,a'))) take(t.clientY);         // caught in flight, or taken by its header
      track(t.clientY, e.timeStamp);
    }, { passive: true });
    panel.addEventListener('touchmove', function (e) {
      if (!g || g.mode === 'no' || g.mode === 'scroll') return;
      var t = null, i; for (i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === g.id) t = e.changedTouches[i];
      if (!t) return;
      if (g.mode === 'wait') {
        var dy = t.clientY - g.y0, dx = t.clientX - g.x0;
        if (!dy && !dx) return;
        if (Math.abs(dx) > Math.abs(dy)) { g.mode = 'no'; return; }
        /* fully open: the content scrolls; only a pull down from the very top moves the sheet (and not in the instant a
           scroll has just hit the top: that is a scroll that overshot, not a wish to close) */
        if (at === 'large' && !(dy > 0 && panel.scrollTop <= 0 && Date.now() - topAt > 100)) { g.mode = 'scroll'; return; }
        take(g.y0);
      }
      if (e.cancelable) e.preventDefault();
      track(t.clientY, e.timeStamp); follow(t.clientY);
    }, { passive: false });
    function lift(e) {
      if (!g) return;
      var i, mine = false; for (i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === g.id) mine = true;
      if (!mine) return;
      var was = g.mode; if (was === 'drag') release(e.timeStamp); g = null;
    }
    panel.addEventListener('touchend', lift); panel.addEventListener('touchcancel', lift);
    /* a mouse (a narrow window on a computer): the header drags it */
    var head = panel.querySelector('.panel-head');
    if (head) {
      head.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || !on() || !shown || (e.target.closest && e.target.closest('button,a'))) return;
        g = { id: -1, hist: [], mode: 'wait' }; take(e.clientY); track(e.clientY, e.timeStamp);
        try { head.setPointerCapture(e.pointerId); } catch (err) {}
      });
      head.addEventListener('pointermove', function (e) { if (g && g.id === -1) { track(e.clientY, e.timeStamp); follow(e.clientY); } });
      ['pointerup', 'pointercancel'].forEach(function (n) { head.addEventListener(n, function (e) { if (g && g.id === -1) { release(e.timeStamp); g = null; } }); });
    }
    sync();
    return { go: go, get at() { return at; } };
  }

  /* ---------- the bars ---------- */
  function ready() {
    var body = document.body;
    /* :active on a touch screen needs a touch listener somewhere on the page (Safari) */
    document.addEventListener('touchstart', function () {}, { passive: true });
    /* a tick when a tab or a segment is chosen */
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('.tb-tabs .tb-btn,.view-btn,.vlang button,.ctl-choice .sim-btn,.chip');
      if (t) haptic('select');
    }, true);
    /* the hairline under the top bar appears only when something has scrolled under it */
    var scrolled = false;
    function edge() { var s = W.scrollY > 6; if (s !== scrolled) { scrolled = s; root.classList.toggle('scrolled', s); } }
    W.addEventListener('scroll', edge, { passive: true }); edge();
    /* large title: while the page's own big title is on screen the bar does not repeat it */
    var big = document.querySelector('#article h1.chapter-title, .hero h1, h1.page-title, .page-title');
    if (big && 'IntersectionObserver' in W) {
      root.classList.add('lt');
      new IntersectionObserver(function (es) { root.classList.toggle('lt-in', !es[es.length - 1].isIntersecting); }, { rootMargin: '-56px 0px 0px 0px' }).observe(big);
    }
    /* reading a chapter: the tab bar gives its place to the text on the way down, and is back on the way up */
    if (body.classList.contains('chapter-page')) {
      var last = W.scrollY, acc = 0, away = false;
      W.addEventListener('scroll', function () {
        var yy = W.scrollY, d = yy - last; last = yy;
        if (!phone()) { if (away) { away = false; root.classList.remove('bars-away'); } return; }
        if ((d > 0) !== (acc > 0)) acc = 0; acc += d;
        var max = root.scrollHeight - W.innerHeight, edgeNear = yy < 120 || yy > max - 120;
        var want = away ? !(acc < -24 || edgeNear) : (acc > 56 && !edgeNear);
        if (want !== away) { away = want; root.classList.toggle('bars-away', away); }
      }, { passive: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();

  W.Feel = { spring: spring, project: project, rubber: rubber, haptic: haptic, answer: answer, sheet: sheet,
    detent: function (d) { next = d; }, phone: phone, still: still };
})();
