/* The trainee's attendance page (/apollo-system/checkin/).
   "אני כאן" asks the device for its location ONCE, sends it to campus.check_in(), and the database answers whether it is
   inside the base area. Only that answer is kept. The location itself is not stored anywhere, and this page never
   learns where the base is. Without consent to the location check, or outside the check-in window, a commander marks by hand. */
(function () {
  'use strict';
  var A = App.A, h = App.h, root = document.getElementById('app'), D = window.APP || {};
  var ME = null, AT = null, msg = null;                    /* msg = what the last attempt said, shown under the button */

  function load() {
    return A.me().then(function (m) {
      ME = m;
      if (!m || !m.profile.registered_at || m.profile.status !== 'active') { AT = null; return draw(); }
      return A.rpc('my_attendance').then(function (a) { AT = a; draw(); });
    }).catch(function (e) {
      App.clear(root); root.removeAttribute('aria-busy');
      root.appendChild(card('הנוכחות לא נטענה', (e && e.text) || A.explain(e), [btn('לנסות שוב', '', function () { load(); })]));
    });
  }
  function btn(label, cls, fn) { var b = h('button', { class: 'btn ' + (cls || ''), type: 'button' }, label); b.addEventListener('click', function () { fn(b); }); return b; }
  function card(title, text, acts) {
    return h('section', { class: 'card pnl' }, [h('h2', {}, title), h('p', { class: 'lead' }, text), acts && acts.length ? h('div', { class: 'f-actions' }, acts) : null]);
  }

  function draw() {
    App.clear(root); root.removeAttribute('aria-busy');
    if (!ME) return root.appendChild(App.signInCard({ title: 'נוכחות', text: 'נכנסים עם חשבון Google כדי לסמן נוכחות בקורס ולראות את היסטוריית הנוכחות שלך.' }));
    if (!AT) return root.appendChild(card('קודם משלימים הרשמה', 'הנוכחות פתוחה לחניכי הקורס. משלימים את ההרשמה באזור האישי, ושולחים משם בקשת הצטרפות לקורס.', [h('a', { class: 'btn', href: D.root + 'account/index.html#join' }, 'לאזור האישי')]));
    if (!AT.enrolled) return root.appendChild(card('הנוכחות פתוחה לחניכי הקורס', 'החשבון הזה עוד לא שייך לקורס הפרונטלי. שולחים בקשת הצטרפות באזור האישי, ומפקדי הקורס מאשרים אותה.', [h('a', { class: 'btn', href: D.root + 'account/index.html#join' }, 'לבקשת הצטרפות')]));
    root.appendChild(today());
    root.appendChild(how());
    root.appendChild(history());
  }

  function locate() {
    return new Promise(function (res, rej) {
      if (!navigator.geolocation) return rej({ geo: 'unsupported' });
      navigator.geolocation.getCurrentPosition(function (p) { res(p.coords); },
        function (e) { rej({ geo: e.code === 1 ? 'denied' : e.code === 3 ? 'timeout' : 'unavailable' }); },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
    });
  }
  var SAID = {
    outside: 'המיקום שהתקבל מחוץ לאזור הבסיס, ולכן הנוכחות לא סומנה. אם את/ה בבסיס, כדאי לצאת לשטח פתוח, לוודא שה-GPS פועל ולנסות שוב, או לבקש מהמפקד/ת לסמן ידנית.',
    low_accuracy: 'המכשיר לא הצליח לקבוע מיקום מדויק מספיק. מפעילים מיקום מדויק (GPS), יוצאים לשטח פתוח ומנסים שוב.',
    too_many: 'היו יותר מדי ניסיונות היום. המפקד/ת יכול/ה לסמן אותך ידנית.',
    denied: 'הדפדפן לא קיבל הרשאה למיקום. מאשרים "מיקום" לאתר הזה בהגדרות הדפדפן, ואז מנסים שוב.',
    timeout: 'המכשיר לא הצליח לקבוע מיקום בזמן. בודקים שהמיקום (GPS) פועל ומנסים שוב.',
    unavailable: 'המכשיר לא הצליח לקבוע מיקום. בודקים שהמיקום (GPS) פועל ומנסים שוב.',
    unsupported: 'הדפדפן הזה לא תומך בבדיקת מיקום. המפקד/ת יכול/ה לסמן אותך ידנית.'
  };
  function checkIn(b) {
    msg = null;
    b.textContent = 'בודק מיקום…';
    return App.run(b, function () {
      return locate().then(function (c) {
        return A.rpc('check_in', { p_lat: c.latitude, p_lng: c.longitude, p_accuracy: c.accuracy });
      }).then(function (r) {
        if (r.result === 'marked') App.toast(r.status === 'late' ? 'סומנת, עם איחור.' : 'סומנת. יום טוב!', 'ok');
        else if (SAID[r.result]) msg = SAID[r.result];
        return A.rpc('my_attendance').then(function (a) { AT = a; draw(); });
      }, function (e) {
        if (e && e.geo) { msg = SAID[e.geo]; draw(); return; }
        throw e;
      });
    }).then(function () { if (b.isConnected) b.textContent = 'אני כאן'; });
  }

  function today() {
    var w = AT.window || {}, m = AT.mark, kids = [h('p', { class: 'ci-day' }, App.fmtDay(AT.today, true) + ' · ' + AT.cohort)];
    function state(text, cls) { kids.push(h('p', { class: 'ci-state ' + (cls || '') }, text)); }
    function say(text) { kids.push(h('p', {}, text)); }
    if (m) {
      var at = App.fmtTime(m.at), by = m.source === 'self' ? 'סומן ב-' + at + ', באזור הבסיס.' : 'סומן על ידי סגל הקורס ב-' + at + '.';
      if (m.status === 'present') { state('נוכח/ת', 'ok'); say(by); }
      else if (m.status === 'late') { state('איחור', 'warn'); say(by); }
      else if (m.status === 'excused') { state('היעדרות מוצדקת'); say(by); }
      else { state('חיסור', 'bad'); say(by + ' אם זו טעות, פונים למפקד/ת האישי/ת.'); }
    } else if (AT.state === 'off') { state('אין סימון נוכחות'); say('מפקדי הקורס עוד לא הפעילו סימון נוכחות במחזור הזה.'); }
    else if (AT.state === 'not_course_day') { state('אין קורס היום'); say('היום אין סימון נוכחות.'); }
    else if (AT.state === 'before') { state('עוד מוקדם'); say('הסימון נפתח ב-' + w.from + ' ונסגר ב-' + (w.late_until || w.until) + '.'); }
    else if (AT.state === 'closed') { state('חלון הסימון נסגר', 'warn'); say('הסימון העצמי היה פתוח עד ' + (w.late_until || w.until) + '. מי שבבסיס ולא סימן מבקש מהמפקד/ת לסמן ידנית.'); }
    else if (!AT.area_set) { state('הסימון עוד לא מוכן'); say('מפקדי הקורס עוד לא הגדירו את אזור הבסיס. בינתיים המפקד/ת מסמנ/ת את הנוכחות ידנית.'); }
    else if (!AT.consent) {
      state('רגע לפני');
      say('כדי לסמן נוכחות בעצמך, המערכת בודקת פעם אחת, ברגע הלחיצה, אם המיקום של המכשיר באזור הבסיס. נשמרת רק התשובה, כן או לא. בלי ההסכמה המפקד/ת מסמנ/ת אותך ידנית.');
      kids.push(btn('אני מסכים/ה לבדיקת מיקום', '', function (b) {
        App.run(b, function () { return A.rpc('set_location_consent', { p_enrollment: AT.enrollment_id, p_on: true }).then(function () { AT.consent = true; draw(); }); });
      }));
    } else {
      state(AT.state === 'late' ? 'מסמנים, באיחור' : 'מסמנים נוכחות');
      say(AT.state === 'late' ? 'שעת ההתייצבות (' + w.until + ') עברה, ולכן הסימון יירשם כאיחור. אפשר לסמן עד ' + w.late_until + '.' : 'אפשר לסמן עד ' + w.until + (w.late_until ? ', ועם איחור עד ' + w.late_until : '') + '.');
      var b = h('button', { class: 'btn ci-btn', type: 'button' }, 'אני כאן');
      b.addEventListener('click', function () { checkIn(b); });
      kids.push(b);
      if (AT.tries_today) kids.push(h('p', { class: 'f-help', style: 'margin-top:12px' }, 'ניסיונות היום: ' + AT.tries_today + ' מתוך 12'));
    }
    if (msg && !m) kids.push(h('div', { class: 'note-box warn', role: 'alert', style: 'margin-top:14px;text-align:start' }, msg));
    return h('section', { class: 'card ci' }, kids);
  }

  function how() {
    var kids = [
      h('summary', { style: 'cursor:pointer;font-weight:700' }, 'מה בדיוק נבדק ונשמר'),
      h('ul', { class: 'small', style: 'margin:12px 0 0;padding-inline-start:20px;color:var(--ink-2)' }, [
        h('li', {}, 'המיקום נבדק פעם אחת, ברגע הלחיצה על "אני כאן". אין מעקב רציף, גם לא כשהדף פתוח.'),
        h('li', {}, 'נשמר רק אם הסימון היה באזור הבסיס ומתי. המיקום עצמו לא נשמר ולא מוצג לאף אחד.'),
        h('li', {}, 'ניסיון לסמן מחוץ לאזור הבסיס נרשם כניסיון, עם השעה ובלי המיקום, והמפקדים רואים שהיה כזה.'),
        h('li', {}, 'המפקד/ת האישי/ת והסגל הבכיר יכולים לסמן ולתקן נוכחות ידנית.')
      ])
    ];
    if (AT.consent) {
      var off = h('button', { class: 'link-btn', type: 'button' }, 'לבטל את ההסכמה לבדיקת מיקום');
      off.addEventListener('click', function () {
        App.ask({ title: 'לבטל את ההסכמה?', text: 'בלי ההסכמה אי אפשר לסמן נוכחות בעצמך, והמפקד/ת יסמנו אותך ידנית. אפשר להסכים שוב בכל רגע.', ok: 'לבטל את ההסכמה', no: 'להשאיר' }).then(function (yes) {
          if (yes) App.run(off, function () { return A.rpc('set_location_consent', { p_enrollment: AT.enrollment_id, p_on: false }).then(function () { AT.consent = false; msg = null; draw(); }); });
        });
      });
      kids.push(h('p', { class: 'small', style: 'margin:12px 0 0' }, off));
    }
    return h('details', { class: 'card pnl' }, kids);
  }

  function history() {
    var days = AT.days || [];
    return h('section', { class: 'card pnl' }, [
      h('h2', {}, 'הנוכחות שלי'), h('p', { class: 'lead' }, '30 הימים האחרונים.'),
      days.length ? h('div', { class: 'hist', role: 'list' }, days.map(function (d) {
        return h('span', { class: d.status, role: 'listitem', title: App.ATT[d.status] }, [h('i', { 'aria-hidden': 'true' }), App.fmtDay(d.day), h('b', {}, App.ATT[d.status])]);
      })) : h('div', { class: 'empty' }, 'עוד אין ימים מסומנים.')
    ]);
  }

  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && ME && AT && AT.enrolled) A.rpc('my_attendance').then(function (a) { AT = a; draw(); }).catch(function () {}); });
  load();
})();
