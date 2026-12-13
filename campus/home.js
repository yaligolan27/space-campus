/* Home of the Apollo in-person course system (/apollo-system/). Course-wide features of the in-person
   format (schedule and calendar, attendance, feedback, class exams) will live here. The course material
   itself is the digital course at /apollo/, which is also the Apollo course inside Space Campus (/). */
(function () {
  'use strict';
  /* The entries follow the signed-in account (the note campus/auth.js keeps; a convenience, not a permission):
     course staff get the commanders' system first, an admin also gets staff and permissions, and the account entry
     greets by first name. ("האזור האישי" is the learner's own page in the course, /apollo/me/; the account is /account/.) Painted again whenever the note changes (campus:acct). */
  function byAccount() {
    var hint = window.CampusAuth && window.CampusAuth.hint && window.CampusAuth.hint();
    function el(id) { return document.getElementById(id); }
    function show(id, on) { var e = el(id); if (e) e.hidden = !on; }
    var staff = !!(hint && hint.s);
    show('gate-staff', staff); show('gate-perm', !!(hint && hint.a)); show('gate-staff-link', !staff);
    if (staff && el('gate-staff-s')) el('gate-staff-s').textContent = hint.a ? 'חניכים, בקשות הצטרפות, נוכחות והגדרות' : hint.l ? 'כל המחזור: חניכים, בקשות ונוכחות' : 'החניכים שלי, נוכחות והערות';
    var t = el('gate-account-t'), s = el('gate-account-s');
    if (!t || !s) return;
    t.textContent = hint && hint.n ? 'החשבון של ' + hint.n : 'החשבון שלי';
    s.textContent = !hint ? 'כניסה עם Google, הרשמה ובקשה להצטרף לקורס' : !hint.r ? 'נשאר להשלים את ההרשמה' : hint.t ? 'הפרטים שלי, הקורסים והנוכחות' : 'הפרטים שלי ובקשה להצטרף לקורס';
  }
  document.addEventListener('DOMContentLoaded', byAccount);
  document.addEventListener('campus:acct', byAccount);
  /* the daily practice entry shows today's state (the same browser state the course pages write) */
  var line = document.getElementById('gate-practice-s'); if (!line) return;
  function get(k) { try { return JSON.parse(localStorage.getItem('campus:course:apollo:' + k)); } catch (e) { return null; } }
  var d = new Date(), t = Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000) + (get('dayOffset') || 0);
  var srs = get('srs'), st = get('streak');
  if (!srs || !srs.atoms || !Object.keys(srs.atoms).length) return;
  if (srs.days && srs.days[t]) line.textContent = 'המפגש של היום הושלם' + (st && st.n ? (st.n === 1 ? ' · יום אחד ברצף' : ' · ' + st.n + ' ימים ברצף') : '');
  else line.textContent = 'המפגש של היום מחכה לך, כחמש דקות';
})();
