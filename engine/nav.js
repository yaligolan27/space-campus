/* ============================================================================================
   The navigation of the Apollo system: who sees which row, which row is the open page, and the
   whole list as a sheet on a phone. The rows themselves are written by the build (tools/build.py,
   side_nav); the looks are in campus/site.css (side bar, rail) and engine/mobile.css (tab bar, sheet).

   The build puts this file in <head> on every page that carries the navigation, so the first part runs
   before the page paints: a commander never sees the trainee's list flash by, and the other way round.

   Who is signed in comes from the small note campus/auth.js keeps in this browser (first name + which
   areas the account may enter). It is a convenience and never a permission: every page asks the
   database again. The note becomes classes on <html>, and the styles show a row when one of the
   classes it names (data-for) is there:
     nv-out  nobody is signed in          nv-in  somebody is
     nv-c    belongs to the in-person course (trainee or staff): the schedule
     nv-k    marks attendance             nv-s   the commanders' system
     nv-sn   senior staff (admin, lead)   nv-a   admin
     nv-ln   lead who is not an admin     nv-na  staff who is not an admin
   ============================================================================================ */
(function () {
  'use strict';
  var root = document.documentElement, NOTE = 'campus-acct';
  var FLAGS = ['out', 'in', 'c', 'k', 's', 'sn', 'a', 'ln', 'na'];
  function note() { try { return JSON.parse(localStorage.getItem(NOTE) || 'null'); } catch (e) { return null; } }
  function who(h) {
    var f = h ? { 'in': 1, c: h.c || h.t || h.s, k: h.k, s: h.s, sn: h.a || h.l, a: h.a, ln: h.l && !h.a, na: h.s && !h.a } : { out: 1 };
    FLAGS.forEach(function (k) { root.classList.toggle('nv-' + k, !!f[k]); });
  }
  who(note());

  function ready() {
    var nav = document.getElementById('sidenav');
    if (!nav) return;
    var body = document.body, more = nav.querySelector('.sn-more'), sheet = null, scrim = null;
    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
    function seen(el) { return el.getClientRects().length > 0; }
    function mine(r) { var f = r.getAttribute('data-for'); return !f || f.split(' ').some(function (k) { return root.classList.contains('nv-' + k); }); }

    /* The commanders' system is one page with several screens (#today, #requests, #team, #users): the row of the open
       screen is the current one. On every other page the build already marked the page's own row. */
    function mark() {
      var own = nav.querySelector('.sn-row[data-here]'), want = own ? own.getAttribute('data-id') : '';
      each('.sn-row[href^="#"]', function (r) { if (r.getAttribute('href') === location.hash && location.hash.length > 1 && mine(r)) want = r.getAttribute('data-id'); });
      each('.sn-row[data-id]', function (r) {
        var on = !!want && r.getAttribute('data-id') === want && (r.hasAttribute('data-here') || r.getAttribute('href').charAt(0) === '#');
        if (on) r.setAttribute('aria-current', 'page'); else r.removeAttribute('aria-current');
      });
      tabs();
    }
    /* a phone: when the open page has no tab of its own in the bar, "עוד" is the lit one (the page is inside its list) */
    function tabs() {
      if (!more) return;
      var lit = false;
      Array.prototype.forEach.call(nav.querySelectorAll('.sn-row[aria-current="page"]'), function (r) { if (seen(r)) lit = true; });
      more.classList.toggle('sn-cur', seen(more) && !lit);
    }

    /* ---------- the whole list, as a sheet from the bottom (phones) ---------- */
    function open() { return body.classList.contains('nav-open'); }
    function set(on) {
      if (on && !sheet) build();
      body.classList.toggle('nav-open', on);
      more.setAttribute('aria-expanded', String(on));
      if (on) { mark(); sheet.scrollTop = 0; try { sheet.focus({ preventScroll: true }); } catch (e) { sheet.focus(); } }
    }
    function close(back) { if (!open()) return; set(false); if (back === true) more.focus(); }
    function build() {
      scrim = document.createElement('div'); scrim.className = 'sn-scrim';
      sheet = document.createElement('div'); sheet.className = 'sn-sheet'; sheet.id = 'sn-sheet'; sheet.tabIndex = -1;
      sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'כל העמודים');
      var head = document.createElement('div'); head.className = 'panel-head sn-head';
      head.innerHTML = '<h2>כל העמודים</h2><button class="panel-x" type="button" aria-label="סגירת הרשימה" title="סגירה">×</button>';
      sheet.appendChild(head);
      Array.prototype.forEach.call(nav.querySelectorAll('.sn-g'), function (g) {
        var c = g.cloneNode(true);
        Array.prototype.forEach.call(c.querySelectorAll('.tb-pill'), function (p) { p.parentNode.removeChild(p); });
        sheet.appendChild(c);
      });
      body.appendChild(scrim); body.appendChild(sheet);
      scrim.addEventListener('click', function () { close(); });
      head.querySelector('button').addEventListener('click', function () { close(true); });
      sheet.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) close(); });
      sheet.addEventListener('keydown', function (e) {       /* the sheet sits at the end of the page: Tab past either end returns to the button */
        if (e.key !== 'Tab') return;
        var f = Array.prototype.filter.call(sheet.querySelectorAll('a,button'), seen), at = document.activeElement;
        if (e.shiftKey ? (at === f[0] || at === sheet) : at === f[f.length - 1]) { e.preventDefault(); close(true); }
      });
      /* the finger moves it (engine/feel.js); without that script, or for whoever asked for less motion, the styles slide it */
      if (window.Feel && window.Feel.sheet) window.Feel.sheet(sheet, { cls: 'nav-open', scrim: scrim, set: function (on) { if (open() !== on) set(on); } });
    }
    if (more) {
      more.setAttribute('aria-controls', 'sn-sheet');
      more.addEventListener('click', function () { set(!open()); });
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open()) { e.stopPropagation(); close(true); } }, true);
    window.addEventListener('resize', function () { if (open() && !seen(more)) set(false); tabs(); });
    window.addEventListener('hashchange', mark);
    window.addEventListener('pageshow', function (e) { if (e.persisted) { if (open()) set(false); who(note()); mark(); } });
    document.addEventListener('campus:acct', function (e) { who(e.detail || null); mark(); });
    mark();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
