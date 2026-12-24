/* The daily notice of the practice, on this device (maslul/notice.js turns it on, supabase/functions/notice sends it).
   This file runs also when the campus is closed, and does two things: it shows the notice, and a press on it opens the practice.
   It has no "fetch" and keeps no copy of the site, so it never stands between a page and the server, and an old version of it
   cannot hold an old version of the campus. It lives under /assets/, which is open to every browser: nothing here is private.
   An iPhone reads the notice by itself (the same JSON, "web_push": 8030) and does not need this file for it. */
/* Safari takes the address away from a site that got three messages and did not show them, also when the site was in front, so there
   every notice is shown */
var SAFARI = /AppleWebKit\//.test(self.navigator.userAgent) && !/Chrom(e|ium)\//.test(self.navigator.userAgent);
function inCampus(c) { return new URL(c.url).pathname.indexOf('/maslul/') === 0; }
function windows() { return self.clients.matchAll({ type: 'window', includeUncontrolled: true }); }
self.addEventListener('push', function (e) {
  var n = {};
  try { n = e.data.json().notification || {}; } catch (x) { /* not in our shape: the browser still asks that something be shown */ }
  var red = +n.app_badge, img = new URL('img/', self.location.href).href;
  e.waitUntil(windows().then(function (all) {
    if (red && !SAFARI && all.some(function (c) { return inCampus(c) && c.visibilityState === 'visible'; })) return;      /* the campus is in front of them now, maybe in the practice itself: the red circle there says it */
    return Promise.all([
      self.registration.showNotification(n.title || 'קמפוס חלל', {
        body: n.body || '', lang: 'he', dir: 'rtl', tag: n.tag || 'practice', renotify: true,      /* the one of yesterday, if it still stands, gives its place */
        icon: img + 'campus-logo-192.png', badge: img + 'campus-badge-96.png', data: { to: n.navigate || '/' }
      }),
      red && self.navigator.setAppBadge ? self.navigator.setAppBadge(red).catch(function () {}) : null
    ]);
  }));
});

/* A press: a campus that is already open comes to the front and goes to the practice by itself (maslul/notice.js: not out of an
   exam), and otherwise it is opened there */
self.addEventListener('notificationclick', function (e) {
  var to = new URL((e.notification.data || {}).to || '/', self.location.origin);
  if (to.origin !== self.location.origin) to = new URL('/', self.location.origin);
  e.notification.close();
  function anew() { return self.clients.openWindow(to.href); }
  e.waitUntil(windows().then(function (all) {
    var w = all.filter(inCampus)[0];
    if (!w) return anew();
    return w.focus().then(function () { w.postMessage({ notice: to.searchParams.get('to') || '' }); }, anew);
  }));
});
