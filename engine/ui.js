/* TEMPORARY: a switch between the current design and the new one ("המסלול"), so the two can be compared on the live site
   and anything worth keeping from the current design is noticed before the new one becomes the only one.
   Runs in <head> before the page paints. The new design is a layer of CSS (engine/maslul.css) that applies only under
   <html data-ui="new">: the pages, their scripts and what they save are the same in both, so nothing is lost by switching.
   The choice is kept under campus-ui. Not a campus:* key on purpose: it is a setting of this browser, and the account
   sync (campus/sync.js) carries campus:* keys to the learner's other devices.
   Who sees the switch: an admin (the account note written at sign-in), and any browser that opened a page once with
   ?ui=new or ?ui=old in the address. Everyone else gets the current design and no switch. */
(function () {
  var KEY = 'campus-ui', SHOW = 'campus-ui-switch', root = document.documentElement, box = null;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  /* ?ui=new or ?ui=old: choose, show the switch on this browser from now on, and clean the address */
  var q = /[?&]ui=(new|old)(?=&|$)/.exec(location.search);
  if (q) {
    put(KEY, q[1]); put(SHOW, '1');
    try {
      var rest = location.search.replace(/([?&])ui=(new|old)(&|$)/, function (m, a, b, c) { return c ? a : ''; });
      history.replaceState(history.state, '', location.pathname + rest + location.hash);
    } catch (e) {}
  }
  function read() { return get(KEY) === 'new' ? 'new' : 'old'; }
  function paint(u) {
    if (u === 'new') root.setAttribute('data-ui', 'new'); else root.removeAttribute('data-ui');
    if (box) [].forEach.call(box.querySelectorAll('button[data-ui-set]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ui-set') === u)); });
  }
  /* a page is drawn once with the design it opened in (a simulation reads its colours when it starts), so a change of
     design opens the page again; the browser keeps the place on the page */
  function set(u) { put(KEY, u); try { location.reload(); } catch (e) { paint(u); } }
  paint(read());

  function allowed() {
    if (get(SHOW) === '1') return true;
    try { var n = JSON.parse(get('campus-acct') || 'null'); return !!(n && n.a); } catch (e) { return false; }
  }
  /* the switch carries its own styles, so it looks the same in both designs and neither stylesheet can break it */
  var CSS = '.uisw{position:fixed;z-index:60;inset-inline-end:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:8px;' +
    'padding:5px 5px 5px 12px;border-radius:999px;background:#10162f;color:#e9edff;font:600 13px/1 "Rubik","Noto Sans Hebrew",Arial,sans-serif;' +
    'box-shadow:0 0 0 1px rgba(255,255,255,.16),0 10px 28px -10px rgba(0,0,0,.55);direction:rtl;-webkit-user-select:none;user-select:none}' +
    '.uisw span{opacity:.8}' +
    '.uisw div{display:flex;gap:2px;padding:2px;border-radius:999px;background:rgba(255,255,255,.1)}' +
    '.uisw button{all:unset;box-sizing:border-box;cursor:pointer;min-width:52px;padding:8px 12px;border-radius:999px;text-align:center;font:inherit;color:#c9d2f5}' +
    '.uisw button:hover{color:#fff}' +
    '.uisw button[aria-pressed="true"]{background:#fff;color:#10162f}' +
    '.uisw button:focus-visible{outline:2px solid #ffc233;outline-offset:2px}' +
    '@media (max-width:760px){.uisw{bottom:calc(74px + env(safe-area-inset-bottom,0px));inset-inline-end:10px;padding:4px 4px 4px 10px}.uisw button{padding:12px 12px}}' +
    '@media (min-width:761px) and (max-width:1180px){html:has(.toc-tab) .uisw{bottom:calc(72px + env(safe-area-inset-bottom,0px))}}' +
    '@media print{.uisw{display:none}}';
  function mount() {
    if (box || !document.body || window.parent !== window || !allowed()) return;   /* not inside a frame (a single simulation shown in a page) */
    if (root.hasAttribute('data-ui-later')) return;                                 /* a page with no new design yet keeps the choice but shows no switch */
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    box = document.createElement('div');
    box.className = 'uisw'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'החלפת עיצוב האתר, זמני');
    box.innerHTML = '<span>עיצוב</span><div><button type="button" data-ui-set="old">נוכחי</button><button type="button" data-ui-set="new">חדש</button></div>';
    box.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button[data-ui-set]') : null;
      if (b && b.getAttribute('data-ui-set') !== read()) set(b.getAttribute('data-ui-set'));
    });
    document.body.appendChild(box);
    paint(read());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  document.addEventListener('campus:acct', mount);                                 /* signed in just now, as an admin */
  window.addEventListener('storage', function (e) { if (e.key === KEY) paint(read()); if (e.key === SHOW || e.key === 'campus-acct') mount(); });
  window.CampusUI = { get: read, set: set };
})();
