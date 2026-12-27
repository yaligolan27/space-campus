/* The sounds and the small visual effects of the site: ONE layer for the campus, a course and the in-person system.
   It stands beside the screens, not inside them: it listens to what the learner does (a press) and watches what the
   screens draw (the feedback of an answer, the result of a topic, of an exam, of the daily practice), so a new screen
   that uses the same pieces (.btn, .opt, feedback(), .done-s) gets its sounds and effects with no code of its own.
   Nothing here draws a screen again, changes an address or keeps progress.

   What plays:
     a press on a button, a tab, a row of the navigation        a soft tick
     choosing an answer                                          a tick; a right answer chimes and throws a few stars,
                                                                 a wrong one sounds low and soft, "show me" stays neutral
     a topic finished (its short quiz)                           a rising phrase and stars; not passed: two calm notes
     a practice exam passed (a chapter finished)                 a fanfare and a rain of stars
     the daily practice done (the streak)                        the flame: a sweep and a chime
   Sounds are made here (Web Audio): no files, nothing to download, and nothing sounds before the first press.

   The learner's choices:
     sound      on / off, kept on this device (maslul:sound). The switch is a row of the settings screen (any element
                with data-fx-sound switches it), and a button at the top of a focused screen (a lesson, an exam, a
                practice session), which has no menu.
     motion     follows the system: with "reduce motion" there are no stars, no springs and no moving screens.
   What moves (the curves and the times: the top of fx.css): a screen that opens, the next step or question, a bar or a
   ring that grew since it was last seen, the mark of a choice (.seg), a photograph that came late, folds and windows.
   For other screens: window.CampusFx { play(name), burst(el), celebrate('done'|'big'|'streak'|'again', el),
     sound(), setSound(on), motion(), control(cls) -> html of the switch }. The event campus:fx tells of a change. */
(function () {
  'use strict';
  var W = window, D = document, R = D.documentElement, KEY = 'maslul:sound';
  var ON = true;
  try { ON = localStorage.getItem(KEY) !== '0'; } catch (e) { /* private mode */ }
  function still() { return !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function motion() { return !still(); }
  function paintMotion() { R.classList.toggle('fx-on', motion()); }
  paintMotion();
  try { var mm = W.matchMedia('(prefers-reduced-motion: reduce)'); (mm.addEventListener ? mm.addEventListener.bind(mm, 'change') : mm.addListener.bind(mm))(paintMotion); } catch (e) { /* an old browser */ }

  /* ---------- sound ---------- */
  var AC = null, OUT = null, LOG = [];          /* LOG: the last sounds that played, for the site's tests */
  function ctx() {
    if (AC) return AC;
    var K = W.AudioContext || W.webkitAudioContext; if (!K) return null;
    try {
      AC = new K();
      var comp = AC.createDynamicsCompressor();
      OUT = AC.createGain(); OUT.gain.value = 0.55;
      OUT.connect(comp); comp.connect(AC.destination);
    } catch (e) { AC = null; }
    return AC;
  }
  /* one note: f Hz (to: glides there), at t seconds from now, d long, v loud, type of wave */
  function note(f, t, d, v, type, to) {
    var a = AC, o = a.createOscillator(), g = a.createGain(), s = a.currentTime + (t || 0) + 0.005;
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, s);
    if (to) o.frequency.exponentialRampToValueAtTime(to, s + d);
    g.gain.setValueAtTime(0.0001, s);
    g.gain.exponentialRampToValueAtTime(v, s + Math.min(0.012, d / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, s + d);
    o.connect(g); g.connect(OUT);
    o.start(s); o.stop(s + d + 0.03);
  }
  var NOISE = null;                              /* a short burst of noise, made once: the body of the tick */
  function click() {
    var a = AC, k, d;
    if (!NOISE) { NOISE = a.createBuffer(1, Math.ceil(a.sampleRate * 0.02), a.sampleRate); d = NOISE.getChannelData(0); for (k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / d.length, 4); }
    var src = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain(), s = a.currentTime + 0.002;
    src.buffer = NOISE; bp.type = 'bandpass'; bp.frequency.value = 3200 + Math.random() * 500; bp.Q.value = 1.2; g.gain.value = 0.55;
    src.connect(bp); bp.connect(g); g.connect(OUT); src.start(s);
  }
  function bell(f, t, d, v) { note(f, t, d, v, 'triangle'); note(f * 2, t, d * 0.6, v * 0.28, 'sine'); }
  var SOUNDS = {
    tap: function () { note(660, 0, 0.055, 0.10, 'sine', 500); },
    /* the wheel of the chapters (#/course on a phone): the flapper of a wheel of fortune hitting a peg, "tick" */
    tick: function () { click(); note(1900, 0, 0.018, 0.05, 'square', 1200); },
    nav: function () { note(520, 0, 0.05, 0.07, 'sine', 430); },
    pick: function () { note(587, 0, 0.06, 0.10, 'triangle', 540); },
    on: function () { bell(659, 0, 0.12, 0.14); bell(880, 0.08, 0.2, 0.14); },
    right: function () { bell(659.3, 0, 0.16, 0.20); bell(987.8, 0.09, 0.34, 0.22); },
    wrong: function () { note(233, 0, 0.16, 0.16, 'sine', 220); note(185, 0.13, 0.26, 0.15, 'sine', 174); },
    reveal: function () { note(440, 0, 0.22, 0.10, 'sine'); },
    again: function () { bell(392, 0, 0.22, 0.14); bell(349.2, 0.16, 0.36, 0.13); },
    done: function () { [523.3, 659.3, 784, 1046.5].forEach(function (f, k) { bell(f, k * 0.085, k === 3 ? 0.5 : 0.2, 0.18); }); },
    big: function () {
      [523.3, 659.3, 784, 1046.5, 1318.5].forEach(function (f, k) { bell(f, k * 0.09, 0.24, 0.17); });
      [523.3, 784, 1046.5, 1568].forEach(function (f) { bell(f, 0.5, 0.95, 0.11); });
      note(2093, 0.52, 0.7, 0.03, 'sine', 3136);
    },
    streak: function () { note(220, 0, 0.36, 0.09, 'triangle', 880); bell(880, 0.3, 0.2, 0.17); bell(1174.7, 0.4, 0.2, 0.17); bell(1568, 0.5, 0.55, 0.17); },
    /* a part of a launcher goes into its place (streak.js): something heavy, and the metal rings after it */
    dock: function () { click(); note(104, 0, 0.36, 0.34, 'sine', 40); note(415, 0.015, 0.42, 0.045, 'triangle', 411); note(1245, 0.015, 0.16, 0.02, 'sine', 1230); }
  };
  function play(name) {
    if (!ON || !SOUNDS[name]) return;
    var a = ctx(); if (!a) return;
    try {
      if (a.state === 'suspended') a.resume();
      SOUNDS[name]();
      LOG.push(name); if (LOG.length > 40) LOG.shift();
    } catch (e) { /* a browser that refuses: silence */ }
  }
  function buzz(p) { if (motion() && navigator.vibrate) { try { navigator.vibrate(p); } catch (e) { /* not allowed */ } } }

  /* ---------- the switch ---------- */
  var SPK = '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>';
  function icon(on) {
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + SPK +
      (on ? '<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>' : '<path d="m16 9.5 5 5M21 9.5l-5 5"/>') + '</svg>';
  }
  function label() { return ON ? 'צלילים: פועלים' : 'צלילים: כבויים'; }
  function control(cls) {
    return '<button type="button" class="' + (cls || 'fx-btn') + ' fx-snd" data-fx-sound aria-pressed="' + ON + '" aria-label="' + label() + '" title="' + label() + '">' + icon(ON) + '<span>' + label() + '</span></button>';
  }
  function paint() {
    [].forEach.call(D.querySelectorAll('[data-fx-sound]'), function (b) {
      b.setAttribute('aria-pressed', String(ON)); b.setAttribute('aria-label', label()); b.setAttribute('title', label());
      if (b.classList.contains('fx-snd')) b.innerHTML = icon(ON) + '<span>' + label() + '</span>';
    });
  }
  function setSound(on) {
    ON = !!on;
    try { localStorage.setItem(KEY, ON ? '1' : '0'); } catch (e) { /* private mode */ }
    paint();
    if (ON) play('on');
    try { D.dispatchEvent(new CustomEvent('campus:fx', { detail: { sound: ON } })); } catch (e) { /* an old browser */ }
  }
  W.addEventListener('storage', function (e) { if (e.key === KEY) { ON = e.newValue !== '0'; paint(); } });
  /* ---------- visual effects ---------- */
  var OWN = ['#FFFFFF', '#FFB81C', '#DCE3F7', '#8FA6E8', '#FFFFFF', '#FFD98A'];
  function lookColors() {                                 /* the confetti in the colours the learner picked (data-look), or the campus' own; in the light mode those of the day (looks.css) */
    var r = D.documentElement, day = r.getAttribute('data-theme') === 'light', st = day || r.hasAttribute('data-look') ? getComputedStyle(r) : null;
    return st ? ['sun', 'ok', 'pri', 'vio', day ? 'sun' : 'hero', 'coral'].map(function (n, i) { return st.getPropertyValue((day ? '--d-' : '--m-') + n).trim() || OWN[i]; }) : OWN;
  }
  function layer() {
    var l = D.getElementById('fx-layer');
    if (!l) { l = D.createElement('div'); l.id = 'fx-layer'; l.setAttribute('aria-hidden', 'true'); D.body.appendChild(l); }
    return l;
  }
  function center(el) {
    var r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    if (!r || (!r.width && !r.height)) return { x: W.innerWidth / 2, y: W.innerHeight * 0.4 };
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }
  var STAR = 'polygon(50% 0,61% 36%,98% 36%,68% 58%,79% 94%,50% 72%,21% 94%,32% 58%,2% 36%,39% 36%)';
  /* a few stars fly out of an element: a right answer */
  function burst(el, n) {
    if (!motion() || !el || !el.animate) return;
    var c = center(el), l = layer(), k, p, a, d, s, COLORS = lookColors();
    if (c.y < -40 || c.y > W.innerHeight + 40) return;
    n = n || 9;
    for (k = 0; k < n; k++) {
      p = D.createElement('i'); p.className = 'fx-p';
      a = (k / n) * Math.PI * 2 + Math.random() * 0.6; d = 34 + Math.random() * 44; s = 7 + Math.random() * 8;
      p.style.cssText = 'left:' + c.x + 'px;top:' + c.y + 'px;width:' + s + 'px;height:' + s + 'px;background:' + COLORS[k % 3 === 0 ? 0 : k % 3 === 1 ? 1 : 5 - (k % 2) * 2] + ';clip-path:' + STAR;
      l.appendChild(p);
      p.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 },
        { transform: 'translate(calc(-50% + ' + Math.cos(a) * d + 'px),calc(-50% + ' + (Math.sin(a) * d - 10) + 'px)) scale(1) rotate(' + (Math.random() * 180 - 90) + 'deg)', opacity: 1, offset: 0.6 },
        { transform: 'translate(calc(-50% + ' + Math.cos(a) * d * 1.15 + 'px),calc(-50% + ' + (Math.sin(a) * d * 1.15 + 8) + 'px)) scale(.4) rotate(' + (Math.random() * 260 - 130) + 'deg)', opacity: 0 }],
        { duration: 620 + Math.random() * 200, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = (function (x) { return function () { x.remove(); }; })(p);
    }
  }
  /* a rain of stars and paper over the whole screen: something was finished. big: from both sides and longer. When what was
     finished went back into its round window (rim() in app.js), only stars, off the ring that was just closed */
  var RAIN = null;
  function rain(from, big) {
    if (!motion()) return;
    if (RAIN) RAIN();
    var cv = D.createElement('canvas'), g = cv.getContext && cv.getContext('2d'); if (!g) return;
    var dpr = Math.min(W.devicePixelRatio || 1, 2), w = W.innerWidth, h = W.innerHeight, ps = [], raf = 0, t0 = 0, life = big ? 2600 : 1500, k, c = center(from), COLORS = lookColors();
    cv.className = 'fx-rain'; cv.width = w * dpr; cv.height = h * dpr;
    layer().appendChild(cv); g.scale(dpr, dpr);
    function add(x, y, ang, spread, speed, n) {
      for (var j = 0; j < n; j++) {
        var a = ang + (Math.random() - 0.5) * spread, v = speed * (0.45 + Math.random() * 0.75);
        ps.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 5 + Math.random() * 7, r: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.4, c: COLORS[(j + ps.length) % COLORS.length], star: j % 3 === 0, w: Math.random() * 6.3 });
      }
    }
    function ring(r) {
      for (var j = 0; j < 40; j++) {
        var a = j / 40 * 6.283, v = 2 + Math.random() * 5;
        ps.push({ x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, g: 0.12, s: 5 + Math.random() * 6, r: a, vr: (Math.random() - 0.5) * 0.2, c: COLORS[j % 3 ? 0 : 1], star: true, w: Math.random() * 6.3 });
      }
    }
    if (big) { add(0, h * 0.72, -Math.PI / 3.2, 0.9, 19, 60); add(w, h * 0.72, -Math.PI + Math.PI / 3.2, 0.9, 19, 60); }
    if (from && from.classList.contains('pw')) ring(from.offsetWidth / 2);
    else if (big) add(c.x, c.y, -Math.PI / 2, 6.3, 9, 30);
    else add(c.x, c.y, -Math.PI / 2, 2.6, 12, 46);
    function star(s) {
      g.beginPath();
      for (k = 0; k < 10; k++) { var rr = k % 2 ? s * 0.45 : s, an = k * Math.PI / 5 - Math.PI / 2; g[k ? 'lineTo' : 'moveTo'](Math.cos(an) * rr, Math.sin(an) * rr); }
      g.closePath(); g.fill();
    }
    function end() { cancelAnimationFrame(raf); cv.remove(); RAIN = null; }
    function tick(ts) {
      if (!t0) t0 = ts;
      var el = ts - t0, fade = Math.max(0, Math.min(1, (life - el) / 500));
      g.clearRect(0, 0, w, h);
      ps.forEach(function (p) {
        p.vy += p.g || 0.34; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx + Math.sin(p.w + el / 260) * 0.5; p.y += p.vy; p.r += p.vr;
        g.save(); g.globalAlpha = fade; g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c;
        if (p.star) star(p.s * 0.75); else g.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.66);
        g.restore();
      });
      if (el < life) raf = requestAnimationFrame(tick); else end();
    }
    RAIN = end; raf = requestAnimationFrame(tick);
  }
  function celebrate(kind, el) {
    if (kind === 'again') { play('again'); return; }
    play(kind === 'big' ? 'big' : kind === 'streak' ? 'streak' : 'done');
    buzz(kind === 'big' ? [18, 60, 18, 60, 40] : [14, 50, 26]);
    if (kind === 'streak') { burst(el, 14); return; }
    rain(el, kind === 'big');
  }

  /* ---------- what the learner does ---------- */
  var touched = 0, answered = 0, open = 0, lastPress = null;   /* open: answers given since the last result */
  var first = !!D.querySelector('#bg :is(.way,[data-first])'), entering = first;   /* the first screen comes in over a picture that is already there (index.html), and its bars with it; over the dark it is simply there */
  var byKey = false, enterAt = Date.now() + 15000;                 /* the last thing the learner used: moves made on the keyboard do not animate */
  function mark() { touched = Date.now(); }
  function hand(key) { simply('fx-key', key); byKey = key; simply('fx-had', false); mark(); }      /* html.fx-key: what is opened from the keyboard is simply there (fx.css) */
  D.addEventListener('pointerdown', function () { hand(false); }, true);
  D.addEventListener('keydown', function () { hand(true); }, true);
  /* a class of html under which things are simply there comes or goes. What stood still under it does not begin to move because the class goes: the bar of
     a topic that was read with the arrows would come in again with the first press of the mouse. So what would only now begin is at its end already */
  function simply(name, on) {
    var c = D.documentElement.classList, was; if (c.contains(name) === on) return;
    was = !on && D.getAnimations ? D.getAnimations() : null; c.toggle(name, on);
    if (was) D.getAnimations().forEach(function (a) { if (was.indexOf(a) < 0) try { a.finish(); } catch (e) { /* one that has no end goes on */ } });
  }
  /* The way back and forward of the browser. A swipe from the edge of a phone has shown the screen that comes already, so there it is simply there
     (html.fx-had, for the second in which it is drawn), and at once (campus:had, app.js): shown again with a motion it would change twice. After a button of
     the browser the screen comes in as after any press. at: a place in the history that was here before (go() in app.js); the event comes also with a step
     forward, and then it has none */
  var back = 0, hadT = 0;
  W.addEventListener('popstate', function (e) {
    back = e.state && e.state.at && !e.hasUAVisualTransition ? Date.now() : 0; if (!e.hasUAVisualTransition) return;
    simply('fx-had', true); clearTimeout(hadT); hadT = setTimeout(function () { simply('fx-had', false); }, 1000);
    D.dispatchEvent(new CustomEvent('campus:had'));
  }, true);
  var GO = '.nav-i, .tab, a.menu-i, a.tile, a.day, a.rowl, a.side-link, .tps a';           /* a press that leads to another screen */
  var PRESS = '.btn, .opt, .iconbtn, .link, .seg button, .av, button, [role="button"], summary, ' + GO;
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest(PRESS);
    if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
    lastPress = b; mark();
    if (b.matches('.seg button') && !byKey && motion()) slide(b);
    if (b.hasAttribute('data-fx-sound')) { setSound(!ON); return; }
    if (b.hasAttribute('data-fin')) { open = 0; setTimeout(function () { celebrate('done', b); }, 0); return; }
    var name = b.classList.contains('opt') ? 'pick' : b.matches(GO) ? 'nav' : 'tap';
    /* an answer that is checked on the press sounds its result, not the press: the screens answer before this runs */
    setTimeout(function () { if (Date.now() - answered > 120) play(name); }, 0);
  }, true);
  /* a move to another screen by the learner: the new screen comes in softly (a screen drawn again in the background does not) */
  /* capture: before the listener of app.js, which draws the screen */
  W.addEventListener('hashchange', function () { entering = !byKey && Date.now() - Math.max(back, touched) < 1500 && !D.documentElement.classList.contains('fx-had'); enterAt = Date.now(); open = 0; }, true);

  /* ---------- small motions ---------- */
  var OUT_E = 'cubic-bezier(.23,1,.32,1)', IO_E = 'cubic-bezier(.77,0,.175,1)';       /* --ease-out and --ease-in-out of fx.css */
  /* the mark of a choice slides from the button that was on to the one that was picked, also when the screen drew the choice again */
  function slide(b) {
    var seg = b.closest('.seg'), old = seg.querySelector('[aria-pressed="true"]'), name = seg.getAttribute('aria-label'), from = old && old.getBoundingClientRect();
    if (!old || old === b) return;
    requestAnimationFrame(function () {
      var s = seg.isConnected ? seg : [].filter.call(D.querySelectorAll('.seg'), function (x) { return x.getAttribute('aria-label') === name; })[0];
      var now = s && s.querySelector('[aria-pressed="true"]'), to = now && now.getBoundingClientRect(), a;
      if (!to || !to.width || Math.abs(to.top - from.top) > 2 || Math.abs(to.left - from.left) < 2) return;
      now.classList.add('fx-slide');
      a = now.animate([{ transform: 'translateX(' + ((from.left + from.right - to.left - to.right) / 2) + 'px) scaleX(' + from.width / to.width + ')' }, { transform: 'none' }],
        { duration: 200, easing: IO_E, pseudoElement: '::before' });
      a.onfinish = a.oncancel = function () { now.classList.remove('fx-slide'); };
    });
  }
  /* a bar, or the ring of a round window, that grew since the learner last saw it shows the part that was added. The first
     time, and one that did not change, simply stand there: nothing fills from zero on every visit */
  var SEEN = {};
  function grew(key, v) { var was = SEEN[key]; SEEN[key] = v; return was != null && v > was ? was : null; }
  function progress(app) {
    var sys = location.hash.indexOf('#/sys') === 0;
    [].forEach.call(app.querySelectorAll('.meter i, .cl-l b'), function (i) {
      var v = parseFloat(i.style.width), of = i.parentNode.getAttribute('data-of'), box = i.closest('[data-course], a, li') || i.parentNode, t = box.querySelector('h2, b, .t'), was;
      if (isNaN(v)) return;
      was = grew(of ? (sys ? 'sys-line|' : 'line|') + of : location.hash + '|' + i.parentNode.className + '|' + (box.getAttribute('data-course') || (t && t.textContent) || ''), v);
      if (was == null || !motion()) return;
      i.animate([{ clipPath: 'inset(0 0 0 ' + (100 - 100 * was / v) + '% round 99px)' }, { clipPath: 'inset(0 0 0 0 round 99px)' }], { duration: 600, delay: 240, easing: OUT_E, fill: 'backwards' });
    });
    [].forEach.call(app.querySelectorAll('.pw'), function (w) {
      var box = w.closest('[data-ch], [data-course]'), p = w.querySelector('.p'), v = p ? parseFloat(p.getAttribute('stroke-dasharray')) : 0, was;
      if (!box) return;
      was = grew((sys ? 'sys|' : 'ring|') + (box.getAttribute('data-ch') || box.getAttribute('data-course')), v);      /* one course, or one chapter, on every screen that shows it */
      if (was != null && motion()) p.animate([{ strokeDasharray: was + ' 100' }, { strokeDasharray: v + ' 100' }], { duration: 600, delay: 240, easing: OUT_E, fill: 'backwards' });
    });
  }
  /* the next question (data-bq): which way it went */
  var quizAt = null;
  function way(el, d) {
    if (!el || !d || byKey || !motion()) return;
    el.classList.remove('fx-next', 'fx-prev'); void el.offsetWidth; el.classList.add(d > 0 ? 'fx-next' : 'fx-prev');
  }
  function steps() {
    var q = D.querySelector('#bqQ[data-bq], #ask[data-bq]'), j = q ? { q: q, n: +q.getAttribute('data-bq') } : null;
    if (j && quizAt && j.q === quizAt.q && j.n !== quizAt.n) way(q.querySelector('.q') || q, j.n - quizAt.n);
    quizAt = j;
  }
  /* a photograph of a course that was not here yet when the screen was drawn comes in softly; one from the cache is simply there */
  function photos(n) {
    if (n.nodeType !== 1 || !motion()) return;
    var l = [].slice.call(n.querySelectorAll('.crs img, .win>img'));
    l.forEach(function (im) {
      var t = Date.now();
      if (!im.complete) im.addEventListener('load', function () { if (Date.now() - t > 120) im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: OUT_E }); }, { once: true });
    });
  }
  /* a panel or a window that is part of a screen drawn again was open before: it is there, and does not open a second time */
  function settle(n) {
    if (n.nodeType !== 1 || !n.getAnimations) return;
    var l = [].slice.call(n.querySelectorAll('.gl, .toc, .gl-scrim, .toc-scrim, .sc-pop'));
    if (n.matches('.gl, .toc, .gl-scrim, .toc-scrim, .sc-pop')) l.push(n);
    l.forEach(function (x) {
      if (x.hidden || (x.classList.contains('sc-pop') && !byKey && fresh(600))) return;
      x.getAnimations().forEach(function (a) { a.finish(); });
    });
  }

  /* ---------- what the screens draw ---------- */
  var seen = typeof WeakSet === 'function' ? new WeakSet() : null;
  function once(el) { if (!seen) return true; if (seen.has(el)) return false; seen.add(el); return true; }
  function fresh(ms) { return Date.now() - touched < ms; }
  /* what just happened, for whoever stands on the screen (Riki and Gabai): 'right', 'wrong', 'again', 'done', 'big', 'streak' */
  function tell(kind) { D.dispatchEvent(new CustomEvent('campus:moment', { detail: kind })); }
  function answer(fb) {
    if (!once(fb) || !fresh(3000)) return;
    answered = Date.now(); open++;
    if (fb.hasAttribute('data-own')) { play('reveal'); return; }      /* an answer to compare with: the learner says how it went */
    var ok = fb.classList.contains('ok'), shown = lastPress && lastPress.matches && lastPress.matches('[data-act="reveal"], [data-show], [data-rv="idk"]');
    var scope = fb.closest('.ck, .player, main') || D, at = scope.querySelector('.opt.right, .numin.right') || fb;
    if (ok) { play('right'); buzz(12); burst(at); tell('right'); }
    else if (shown) play('reveal');
    else { play('wrong'); buzz([16, 40, 16]); tell('wrong'); }
  }
  /* what closes a run of questions (ended() in app.js says its kind, data-end) and the result of a topic (lesson.js). It
     sounds only after answers: the same screen that was only opened says nothing */
  function result(el) {
    if (!once(el) || !open) return;
    var kind = el.getAttribute('data-end') || (el.classList.contains('ok') ? 'done' : 'again'), num = el.querySelector('.df-n b'),
      home = motion() && !D.documentElement.classList.contains('fx-key') && D.querySelector('.rim .now .pw');
    open = 0;
    function sound() { celebrate(kind, home || num || (el.hasAttribute('data-end') ? el.querySelector('h1') : el)); tell(kind); }
    if (home) landed(sound);
    else setTimeout(sound, Date.now() - answered < 400 ? 520 : 60);      /* the last answer of a quiz sounds first; the result follows it */
  }
  /* a photograph that goes back into its round window (lid() in app.js): the result sounds when it is there and the ring round it has
     almost closed (--t-scene in fx.css), however slow the device is. Its window may still move a little on the way; and if the reader
     went on before it landed, then at once */
  function landed(then) {
    var h = D.querySelector('.les-bg[data-lid]') || D.querySelector('#bg[data-lid]');
    Promise.all(h && h.getAnimations ? h.getAnimations().map(function (a) { return a.finished; }) : []).then(function () { setTimeout(then, 400); },
      function () { if (h.getAttribute('data-lid') === 'shut') landed(then); else then(); });
  }
  function scan(n, fbs, ics) {
    if (n.nodeType !== 1) return;
    var k, l;
    if (n.matches('.fb')) fbs.push(n);
    else if (n.matches('[data-end], .les-score')) ics.push(n);
    else if (n.matches('.rk-l.me.new') && fresh(3000)) open++;      /* what was explained to Riki is an answer too: how it ended has a sound */
    if (!n.firstElementChild) return;
    l = n.querySelectorAll('.fb'); for (k = 0; k < l.length; k++) fbs.push(l[k]);
    l = n.querySelectorAll('[data-end], .les-score'); for (k = 0; k < l.length; k++) ics.push(l[k]);
  }
  /* several answers shown at once are a quiz that kept its answers to the end: they count, and only its result sounds */
  function together(fbs) {
    var n = 0, k;
    for (k = 0; k < fbs.length; k++) if (once(fbs[k])) n++;
    if (n && fresh(3000)) open += n;
  }
  function watch() {
    var app = D.getElementById('app'); if (!app || !W.MutationObserver) return;
    new MutationObserver(function (list) {
      var k, j, a;
      var fbs = [], ics = [];
      for (k = 0; k < list.length; k++) { a = list[k].addedNodes; for (j = 0; j < a.length; j++) { scan(a[j], fbs, ics); photos(a[j]); settle(a[j]); } }
      if (fbs.length > 1) together(fbs); else if (fbs.length) answer(fbs[0]);
      for (k = 0; k < ics.length; k++) result(ics[k]);
      progress(app); steps();
      var m = D.getElementById('main');
      if (entering && Date.now() - enterAt > 5000) entering = false;
      if (entering && m && !app.classList.contains('leaving') && !m.querySelector('.app-load')) {       /* a screen that is still loading comes in when it is here */
        entering = false;
        if (motion()) [m].concat(first ? [D.getElementById('bar'), app.querySelector('.tabbar')] : []).forEach(function (x) { if (x) { x.classList.add('fx-enter'); setTimeout(function () { x.classList.remove('fx-enter'); }, 500); } });
        first = false;
      }
    }).observe(app, { childList: true, subtree: true });
    progress(app); steps();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', watch); else watch();

  W.CampusFx = { play: play, burst: burst, celebrate: celebrate, sound: function () { return ON; }, setSound: setSound, motion: motion, hand: hand, control: control, buzz: buzz, log: LOG };
})();
