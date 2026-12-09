/* Home of the Apollo in-person course system (/apollo-system/). Course-wide features of the in-person
   format (schedule and calendar, attendance, feedback, class exams) will live here. The course material
   itself is the digital course at /apollo/, which is also the Apollo course inside Space Campus (/). */
(function () {
  'use strict';
  /* the account entry greets a signed-in person by first name (the hint campus/auth.js keeps; not a permission) */
  document.addEventListener('DOMContentLoaded', function () {
    var hint = window.CampusAuth && window.CampusAuth.hint && window.CampusAuth.hint();
    var t = document.getElementById('gate-account-t'), s = document.getElementById('gate-account-s');
    if (!hint || !t || !s) return;
    t.textContent = hint.n ? 'האזור האישי של ' + hint.n : 'האזור האישי';
    s.textContent = !hint.r ? 'נשאר להשלים את ההרשמה' : hint.t ? 'הפרטים שלי, הקורסים והנוכחות' : 'הפרטים שלי ובקשה להצטרף לקורס';
  });
  /* the daily practice entry shows today's state (the same browser state the course pages write) */
  var line = document.getElementById('gate-practice-s'); if (!line) return;
  function get(k) { try { return JSON.parse(localStorage.getItem('campus:course:apollo:' + k)); } catch (e) { return null; } }
  var d = new Date(), t = Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000) + (get('dayOffset') || 0);
  var srs = get('srs'), st = get('streak');
  if (!srs || !srs.atoms || !Object.keys(srs.atoms).length) return;
  if (srs.days && srs.days[t]) line.textContent = 'המפגש של היום הושלם' + (st && st.n ? (st.n === 1 ? ' · יום אחד ברצף' : ' · ' + st.n + ' ימים ברצף') : '');
  else line.textContent = 'המפגש של היום מחכה לך, כחמש דקות';
})();
