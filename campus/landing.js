/* The landing page (/welcome/): the day / night button, the simulation in the hero, and the sign-in buttons.
   The page works without this file too: the buttons are plain links to the account page, and the simulation stays a still picture. */
(function () {
  'use strict';
  var root = document.documentElement;
  function $(id) { return document.getElementById(id); }

  /* ---------- day / night (the choice is the same one the rest of the site keeps, campus:theme) ---------- */
  var tb = $('l-theme');
  function paintTheme() {
    var light = root.getAttribute('data-theme') === 'light', mc = document.querySelector('meta[name="theme-color"]');
    if (mc) mc.setAttribute('content', light ? '#F3F6FD' : '#0A0F26');
    if (tb) { tb.setAttribute('aria-pressed', String(!light)); tb.setAttribute('aria-label', light ? 'מעבר למצב כהה' : 'מעבר למצב בהיר'); tb.title = light ? 'מצב כהה' : 'מצב בהיר'; }
  }
  if (tb) tb.addEventListener('click', function () {
    var t = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('campus:theme', t); } catch (e) { /* private mode */ }
    paintTheme();
  });
  paintTheme();

  /* ---------- the way in ----------
     Every button is a link to the account page, where the sign-in with Google lives, and ?next=/ continues to the campus
     once the account is ready. Where the account script is here, one press goes straight to Google and comes back to
     that same address. The buttons always say sign-up and sign-in (asked by the owner, 2026-12-14): for somebody who is
     already signed in the same press simply goes in, with no stop at Google. The site (/) is the new design, the one this
     page is drawn in. */
  var links = document.querySelectorAll('[data-signin]');
  function each(fn) { Array.prototype.forEach.call(links, fn); }
  /* ?to=<screen>: somebody opened a screen of the site (or an old address of it) before signing in. After the sign-in
     the same buttons continue to that screen instead of the campus home. */
  (function () {
    var m = /[?&]to=([\w%\/-]+)/.exec(location.search) || /^#\/([\w\/-]+)$/.exec(location.hash); if (!m) return;
    try { m[1] = decodeURIComponent(m[1]); } catch (e) { return; }
    if (!/^[\w\/-]+$/.test(m[1])) return;   /* /maslul/#/x sent here keeps its #/x */
    var home = '/?to=' + m[1];
    each(function (a) {
      a.setAttribute('href', a.getAttribute('href').replace(/next=%2F$/, 'next=' + encodeURIComponent(home)));
      a.setAttribute('data-home', a.getAttribute('data-home').replace(/\/?$/, '/') + '?to=' + m[1]);
    });
  })();
  function signedIn() { try { return !!(window.CampusAuth && window.CampusAuth.hint()); } catch (e) { return false; } }
  function welcomeBack() {
    if (!signedIn()) return;
    each(function (a) { a.setAttribute('href', a.getAttribute('data-home')); a.removeAttribute('data-signin'); });
  }
  each(function (a) {
    a.addEventListener('click', function (ev) {
      if (!a.hasAttribute('data-signin') || ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      var A = window.CampusAuth;
      if (!A || !A.signIn) return;                           /* no script: the link itself does the work */
      ev.preventDefault();
      var to = a.href, done = false;
      function plain() { if (!done) { done = true; location.href = to; } }
      a.setAttribute('aria-busy', 'true');
      try { if (location.hash) history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
      var timer = setTimeout(plain, 6000);                   /* Google did not open: the account page explains what to do */
      try {
        A.signIn({ redirectTo: to }).then(function () { /* the browser is on its way to Google */ }, function () { clearTimeout(timer); plain(); });
      } catch (e) { clearTimeout(timer); plain(); }
    });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', welcomeBack); else welcomeBack();
  window.addEventListener('pageshow', function () { each(function (a) { a.removeAttribute('aria-busy'); }); });

  /* ---------- the simulation: a satellite above a turning Earth ----------
     A view from above the north pole, to scale. The ground station turns with the Earth once a (sidereal) day, shown as
     12 seconds. The satellite goes round at the pace its height dictates (Kepler's third law), so below 35,786 km it runs
     ahead of the station, above it falls behind, and exactly there it stays overhead. Drag the satellite or use the slider. */
  var svg = $('ls');
  if (!svg) return;
  var MU = 398600.4418, RE = 6378, K = 0.00313, DAY = 86164.09, CX = 280, CY = 180, GEO = 35786, GPS = 20200;
  var el = { orbit: $('ls-orbit'), land: $('ls-land'), st: $('ls-st'), ray: $('ls-ray'), zen: $('ls-zen'), trail: $('ls-trail'), glow: $('ls-glow'), sat: $('ls-sat'), hit: $('ls-hit'),
    range: $('ls-range'), val: $('ls-val'), period: $('ls-period'), verdict: $('ls-verdict'), vbox: $('ls-vbox'), say: $('ls-say'), box: $('ls-box') };
  var alt = GPS, te = 50 * Math.PI / 180, off = 0, hold = 0, drag = false, last = 0, found = false;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function kin(h) { var a = RE + h, T = 2 * Math.PI * Math.sqrt(a * a * a / MU); return { r: a * K, T: T, revs: DAY / T }; }
  function f(n) { return n.toFixed(1); }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function ltr(x) { return '⁦' + x + '⁩'; }
  function setAlt(v) {
    v = Math.max(300, Math.min(42000, Math.round(v / 2) * 2));
    if (Math.abs(v - GEO) < 420) v = GEO; else if (Math.abs(v - GPS) < 260) v = GPS;
    off = 0; hold = performance.now() + 600;
    if (v !== alt) { alt = v; el.box.classList.add('used'); }
    draw();
  }
  function draw() {
    var k = kin(alt), th = te + off, locked = alt === GEO;
    var sx = CX + k.r * Math.cos(th), sy = CY - k.r * Math.sin(th);
    var span = Math.max(0.14, Math.min(1.6, k.revs * (2 * Math.PI / 12) * 0.4));
    var tx = CX + k.r * Math.cos(th - span), ty = CY - k.r * Math.sin(th - span);
    var turn = 'rotate(' + f(-te * 180 / Math.PI) + ' ' + CX + ' ' + CY + ')';
    el.orbit.setAttribute('r', f(k.r));
    el.land.setAttribute('transform', turn);
    el.st.setAttribute('transform', turn);
    el.ray.setAttribute('d', 'M301 180H' + f(CX + Math.max(k.r, 22)));
    el.zen.setAttribute('cx', f(CX + k.r));
    el.zen.setAttribute('stroke', locked ? '#6BE3A8' : '#FFD978');
    el.zen.setAttribute('stroke-dasharray', locked ? 'none' : '3 4');
    el.trail.setAttribute('d', 'M' + f(tx) + ' ' + f(ty) + 'A' + f(k.r) + ' ' + f(k.r) + ' 0 0 0 ' + f(sx) + ' ' + f(sy));
    el.glow.setAttribute('cx', f(sx)); el.glow.setAttribute('cy', f(sy)); el.glow.setAttribute('fill', locked ? '#6BE3A8' : '#FF7D5C');
    el.hit.setAttribute('cx', f(sx)); el.hit.setAttribute('cy', f(sy));
    el.sat.setAttribute('transform', 'translate(' + f(sx) + ' ' + f(sy) + ') rotate(' + f(90 - th * 180 / Math.PI) + ') scale(' + (0.62 + 0.38 * Math.min(1, k.r / 132)).toFixed(2) + ')');
    if (draw.alt === alt) return;                            /* the words change only when the height does */
    draw.alt = alt;
    var t = Math.round(k.T), verdict = 'נשאר מעל התחנה';
    if (!locked && k.revs >= 1.95) verdict = 'מקדים, ' + (k.revs >= 10 ? String(Math.round(k.revs)) : k.revs.toFixed(1).replace('.0', '')) + ' הקפות';
    else if (!locked && k.revs > 1) verdict = 'מקדים ב-' + ltr(Math.round(360 * (k.revs - 1)) + '°');
    else if (!locked) verdict = 'מפגר ב-' + ltr(Math.round(360 * (1 - k.revs)) + '°');
    var text = alt.toLocaleString('en-US') + ' ק״מ';
    el.range.value = alt;
    el.range.setAttribute('aria-valuetext', text + ', ' + verdict);
    el.range.style.background = 'linear-gradient(to left,#F0623E ' + f((alt - 300) / 417) + '%,#2A3570 ' + f((alt - 300) / 417) + '%)';
    el.val.textContent = text;
    el.period.textContent = Math.floor(t / 3600) + ':' + two(Math.floor(t % 3600 / 60)) + ':' + two(t % 60);
    el.verdict.textContent = verdict;
    el.vbox.classList.toggle('good', locked);
    if (locked && !found) { found = true; el.say.hidden = false; el.say.innerHTML = '<b>זה הגובה: 35,786 ק״מ.</b> כאן הקפה אחת נמשכת בדיוק יממה, והלוויין נשאר מעל אותה נקודה. קוראים לזה מסלול גאוסטציונרי, ובפרק 4 מבינים למה דווקא שם.'; }
  }
  function point(ev) {
    var m = svg.getScreenCTM(); if (!m) return null;
    var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY;
    return p.matrixTransform(m.inverse());
  }
  el.hit.addEventListener('pointerdown', function (ev) { drag = true; try { el.hit.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ } ev.preventDefault(); });
  el.hit.addEventListener('pointermove', function (ev) { if (!drag) return; var q = point(ev); if (q) setAlt(Math.hypot(q.x - CX, q.y - CY) / K - RE); });
  function up() { drag = false; hold = performance.now() + 350; }
  el.hit.addEventListener('pointerup', up); el.hit.addEventListener('pointercancel', up);
  el.range.addEventListener('input', function () { setAlt(+el.range.value); });
  el.range.addEventListener('keydown', function (ev) {        /* a keyboard step a person can feel: 250 km, a page is 2,500 km */
    var d = { ArrowLeft: 250, ArrowUp: 250, ArrowRight: -250, ArrowDown: -250, PageUp: 2500, PageDown: -2500 }[ev.key];
    if (ev.key === 'Home') { ev.preventDefault(); return setAlt(300); }
    if (ev.key === 'End') { ev.preventDefault(); return setAlt(42000); }
    if (!d) return;
    ev.preventDefault(); setAlt(alt + d);
  });
  draw();
  if (calm) return;
  var seen = true;
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; last = 0; }).observe(svg);
  (function step(now) {
    requestAnimationFrame(step);
    var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (drag || document.hidden || !seen) return;
    var w = 2 * Math.PI / 12;
    te += w * dt;
    if (now > hold) off += w * (kin(alt).revs - 1) * dt;
    draw();
  })(performance.now());
})();
