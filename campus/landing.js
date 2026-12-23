/* The entry page (/welcome/): the sign-in buttons and the film.
   The page works without this file too: the buttons are plain links to the account page. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }

  /* ---------- the way in ----------
     Every button is a link to the account page, where the sign-in with Google lives, and ?next=/ continues to the campus
     once the account is ready. Where the account script is here, one press goes straight to Google and comes back to
     that same address. The buttons always say sign-in: for somebody who is already signed in the same press simply
     goes in, with no stop at Google. The site (/) is the new design, the one this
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
      if (!A || !A.signIn || (A.embedded && A.embedded())) return;           /* no script, or a window where Google refuses to sign in: the link itself does the work, and the account page explains */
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
  /* Somebody whose account has a user name goes to the account page itself: a line beside the big buttons, only while that way
     is switched on (the same check as the page it leads to). */
  function named() {
    var A = window.CampusAuth;
    if (!A || !A.userReady || signedIn()) return;
    A.userReady().then(function (on) {
      if (on) each(function (a) {
        if (!a.classList.contains('go')) return;
        var l = document.createElement('a'); l.className = 'named'; l.href = a.getAttribute('href'); l.textContent = 'או עם שם משתמש';
        a.parentNode.insertBefore(l, a.nextSibling);
      });
    });
  }
  function ready() { welcomeBack(); named(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
  window.addEventListener('pageshow', function () { each(function (a) { a.removeAttribute('aria-busy'); }); });

  /* ---------- the film (docs/campus-film.md): it opens over the whole screen and stops when it is closed ---------- */
  var film = $('film'), box = $('theater');
  if (film && box) {
    var v = box.querySelector('video');
    film.addEventListener('click', function () { box.showModal(); v.play().catch(function () { /* the controls are there */ }); });
    box.querySelector('button').addEventListener('click', function () { box.close(); });
    box.addEventListener('close', function () { v.pause(); });
  }
})();
