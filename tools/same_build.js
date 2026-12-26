/* The first lines of every script that the app asks for later: tools/build_web.sh puts them at its head. A tab may have been open since
   before a deploy. Its page is then of an older build than this file, the two do not know each other, and a topic opened without its
   simulations. So the file stops here, before it began anything, and the page loads again at the same address, once. If the page is
   still another build after that, the file goes on as it is. A file that was only fetched ahead waits for the change of screen. */
(function (id, screen) {
  var page = document.querySelector('meta[name="campus-build"]'), me = document.currentScript, KEY = 'campus-again';
  if (!page || page.content === id) return;
  try { if (sessionStorage.getItem(KEY) === id) return; } catch (e) { return; }
  function again() { sessionStorage.setItem(KEY, id); location.reload(); }
  if (me) me.onload = null;                      /* the one who asked goes on waiting, and does not say that the screen did not come */
  if (screen.test(location.hash)) again(); else window.addEventListener('hashchange', again);
  throw new Error('a page of an older build: it loads again');
})('BUILD', /SCREEN/);
