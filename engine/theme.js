/* Light / dark mode. Runs in <head> before the page paints, so a light page never flashes dark.
   Default is dark (the night-sky design). The choice is kept under campus:theme, like every other learner setting
   (the backend sync mirrors campus:* keys as they are), and every open tab follows a change.
   The toggle button is added to the page's .topbar; pages without one (the entry gate) stay dark.
   The account page (<html data-entry>) belongs to the campus (maslul/), which is always dark: one look for everybody, no
   button, and whatever was once chosen here does not count. The choice is of the pages of the previous version. */
(function () {
  var KEY = 'campus:theme', root = document.documentElement;
  var SUN = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
  var ENTRY = root.hasAttribute('data-entry');
  function known() { try { return !!(JSON.parse(localStorage.getItem('campus-acct')) || {}).r; } catch (e) { return false; } }
  /* the account page was opened to go on from it into the campus: a page waits for the sign-in, or Google has just sent the
     person back. And whether a sign-in is already here, so that no words will stand on the way (campus/account.js) */
  function onWay() {
    var q = location.search + location.hash;
    if (/[?&#]error=/.test(q)) return false;
    if (/[?&](next|code)=|[&#]access_token=/.test(q)) return true;
    try { var n = JSON.parse(sessionStorage.getItem('campus-next')); return !!n && !n.tries; } catch (e) { return false; }
  }
  function signed() {
    if (/[?&]code=|[&#]access_token=/.test(location.search + location.hash)) return true;
    try { for (var i = 0; i < localStorage.length; i++) if (/^sb-.+-auth-token$/.test(localStorage.key(i))) return true; } catch (e) {}
    return false;
  }
  function read() { if (ENTRY) return 'dark'; try { return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; } }
  function apply(t) {
    if (t === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
    /* the phone's own status bar follows the page: night sky, or paper where the page has a top bar to switch from */
    var mc = document.querySelector('meta[name="theme-color"]');
    var neu = root.getAttribute('data-ui') === 'new';                                  /* the new design, while both are on the site (engine/ui.js) */
    if (mc) mc.setAttribute('content', t === 'light' && (!document.body || document.querySelector('.topbar')) ? (neu ? '#F3F6FD' : '#fbf9f4') : (neu ? '#02040B' : '#060a19'));
    var b = document.getElementById('theme-toggle');
    if (b) {
      var light = t === 'light';
      b.innerHTML = light ? MOON : SUN;
      b.setAttribute('aria-pressed', String(light));
      b.setAttribute('aria-label', light ? 'מעבר למצב כהה' : 'מעבר למצב בהיר');
      b.title = light ? 'מצב כהה' : 'מצב בהיר';
    }
  }
  /* a change of theme is a short cross-fade where the browser can do one (not an abrupt jump in brightness) */
  function set(t) {
    try { localStorage.setItem(KEY, t); } catch (e) {}
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !calm) { try { document.startViewTransition(function () { apply(t); }); return; } catch (e) {} }
    apply(t);
  }
  apply(read());
  if (ENTRY && (!known() || onWay())) root.classList.add('way-in');                       /* the dark picture of the way in, from the first moment (engine/maslul.css) */
  if (ENTRY && onWay() && signed()) root.classList.add('going');
  function mount() {
    var bar = document.querySelector('.topbar');
    if (!bar) { apply(read()); return; }
    if (ENTRY || document.getElementById('theme-toggle')) { apply(read()); return; }
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'theme-toggle'; b.className = 'tb-theme';
    b.addEventListener('click', function () { set(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'); });
    bar.appendChild(b);
    apply(read());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  window.addEventListener('storage', function (e) { if (e.key === KEY) apply(read()); });
  window.CampusTheme = { get: function () { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }, set: set };
})();
