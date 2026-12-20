/* The site has one design: the new one ("המסלול", /maslul/). There is no old / new switch any more (removed 2026-12-14,
   at the owner's request: the two versions are kept apart). The previous version of the pages stays at its own addresses
   and opens only from its own entrance, /old/; nothing in it sends to the new screens, and the new screens never send to it.
   This script only clears what the switch left in a browser: its choice (campus-ui), its visibility (campus-ui-switch)
   and ?ui= in an address. It never sets <html data-ui>: a page that wants the new look says so in its own markup. */
(function () {
  try { localStorage.removeItem('campus-ui'); localStorage.removeItem('campus-ui-switch'); } catch (e) { /* private mode */ }
  if (/[?&]ui=(new|old)(?=&|$)/.test(location.search)) {
    try {
      var rest = location.search.replace(/([?&])ui=(new|old)(&|$)/, function (m, a, b, c) { return c ? a : ''; });
      history.replaceState(history.state, '', location.pathname + rest + location.hash);
    } catch (e) { /* ignore */ }
  }
})();
