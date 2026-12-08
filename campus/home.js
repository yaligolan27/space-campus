/* Entrance of the Apollo course system: the gate, once per visit. After it, straight to the course page.
   Kept as its own page so later course-wide features (course schedule and calendar, announcements) have a home. */
(function () {
  'use strict';
  var ss = null; try { ss = window.sessionStorage; } catch (e) {}
  function pass() { try { ss && ss.setItem('apollo:gate', '1'); } catch (e) {} }
  if (!/[?&]gate\b/.test(location.search) && ss && ss.getItem('apollo:gate')) { location.replace('apollo/index.html' + location.hash); return; }
  ['gate-go', 'gate-video'].forEach(function (id) { var a = document.getElementById(id); if (a) a.addEventListener('click', pass); });
})();
