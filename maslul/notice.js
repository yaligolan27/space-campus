/* The daily notice of the practice, on this device (the user, 2026-12-24: as the red circle of WhatsApp, also when the campus is
   closed): one message a day, at the hour of the reminder, and only when the practice of that day still waits.

   app.js loads this file only when it is needed: the fold of the reminder, the end of a practice, and a device where it is on.
   Here the browser is asked for its permission, in the press itself, and this device gets an address of its own from the browser's
   service (Apple, Google, Microsoft, Mozilla), which is kept in the account. Whom a notice reaches, and when, is decided only in
   the database (supabase/migrations/20261224150000_campus_daily_notice.sql), which also says to whom all this is open: until it
   gives the key of the campus, nothing is shown here. The file that shows the notice itself: campus/assets/notice-worker.js.

   campus-push = {uid, at} in this browser: on for this account, and when that was last confirmed. Signing out turns it off
   (noticeOff() in campus/auth.js). campus-push-asked: it was offered once at the end of a practice, and is not offered again. */
(function () {
  'use strict';
  var NOTE = 'campus-push', ASKED = 'campus-push-asked', AT = '../assets/', WEEK = 6048e5, N = navigator, ua = N.userAgent || '', H = null, keyP = null;
  var APPLE = /iPhone|iPad|iPod/.test(ua) || (N.platform === 'MacIntel' && N.maxTouchPoints > 1), PHONE = /iPhone|iPod/.test(ua) ? 'באייפון' : 'באייפד';

  function noted() { try { return JSON.parse(localStorage.getItem(NOTE)) || null; } catch (e) { return null; } }
  function note(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function able() { return 'serviceWorker' in N && 'PushManager' in window && 'Notification' in window; }
  function saved() { return N.standalone === true || matchMedia('(display-mode:standalone)').matches; }
  function old() { var m = / OS (\d+)_(\d+)/.exec(ua); return !!m && (+m[1] < 16 || (+m[1] === 16 && +m[2] < 4)); }
  function key() {                               /* the public key of the campus; none while this is not open to the account */
    if (!keyP) keyP = H.rpc('notice_key').then(function (k) { return typeof k === 'string' && k.length === 87 ? k : ''; });
    keyP.catch(function () { keyP = null; });
    return keyP;
  }
  function reg() { return N.serviceWorker.getRegistration(AT); }
  /* closed: not open to this account. no: this browser shows no notices. steps: an iPhone or an iPad, which gives them only to a
     campus that was saved on the home screen. denied: they were refused here. off, on */
  function state() {
    return key().then(function (k) {
      if (!k) return 'closed';
      if (!able()) return APPLE && !saved() && !old() && !H.inApp() ? 'steps' : 'no';
      if (Notification.permission === 'denied') return 'denied';
      return reg().then(function (r) { return r ? r.pushManager.getSubscription() : null; }).then(function (s) {
        return s && Notification.permission === 'granted' && (noted() || {}).uid === H.uid() ? 'on' : 'off';
      });
    });
  }

  /* ---------- on, off ---------- */
  function b64(a) { return btoa(String.fromCharCode.apply(null, new Uint8Array(a))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function bytes(k) { return Uint8Array.from(atob(k.replace(/-/g, '+').replace(/_/g, '/')), function (c) { return c.charCodeAt(0); }); }
  function worker() {                            /* the file that shows it, once it runs: a browser gives no address before that */
    return N.serviceWorker.register(AT + 'notice-worker.js').then(function (r) {
      var w = r.installing || r.waiting;
      if (r.active || !w) return r;
      return new Promise(function (ok, no) {
        w.addEventListener('statechange', function () { if (w.state === 'activated') ok(r); else if (w.state === 'redundant') no(new Error('worker')); });
      });
    });
  }
  function address(k) {                          /* the address of this device, made with the key of the campus */
    return worker().then(function (r) {
      return r.pushManager.getSubscription().then(function (s) {
        var was = s && s.options && s.options.applicationServerKey;
        if (s && (!was || b64(was) === k)) return s;
        return (s ? s.unsubscribe() : Promise.resolve()).then(function () { return r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(k) }); });
      });
    }).then(function (s) {
      var j = s.toJSON();
      return H.rpc('notice_on', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_site: location.origin }).then(function () {
        note(NOTE, { uid: H.uid(), at: Date.now() });
        return s;
      });
    });
  }
  function on() {                                /* called straight from the press: an iPhone puts the question only inside it */
    var asked = Notification.requestPermission();
    return Promise.all([asked, key()]).then(function (r) {
      if (r[0] !== 'granted') return r[0] === 'denied' ? 'denied' : 'off';
      return address(r[1]).then(function () { return H.next(); }).then(function () { return 'on'; });
    });
  }
  function off() { return H.off(); }
  /* the campus opens on a device where it is on: once a week its address is confirmed. When another account is signed in here now, or
     the permission was taken away, it is off */
  function refresh() {
    var n = noted(); if (!n || !able()) return Promise.resolve();
    if (n.uid !== H.uid() || Notification.permission !== 'granted') return off();
    if (Date.now() - n.at < WEEK) return Promise.resolve();
    return key().then(function (k) { return k ? address(k) : off(); }).catch(function () { /* the next time */ });
  }
  function clear() {                             /* the practice was done: a notice that still stands goes */
    if (able()) reg().then(function (r) { return r ? r.getNotifications({ tag: 'practice' }) : []; }).then(function (l) { l.forEach(function (x) { x.close(); }); }).catch(function () {});
  }

  /* ---------- the row in the fold of the reminder ---------- */
  var WHAT = 'הודעה אחת במכשיר הזה, בימים א׳ עד ה׳, ורק אם התרגול עוד מחכה';
  function draw(el, st, say) {
    var sw = st === 'on' || st === 'off', h = '';
    if (st === 'steps') h = '<p>' + PHONE + ' התראות מגיעות רק מקמפוס ששמור במסך הבית:</p><ol><li>בתפריט של הדפדפן: ״שיתוף״, ואז ״הוספה למסך הבית״.</li><li>פותחים את הקמפוס מהמסך הבית, ונכנסים לחשבון.</li><li>חוזרים לכאן, ומדליקים.</li></ol>';
    else if (st === 'denied') h = '<p>ההתראות מהקמפוס חסומות במכשיר הזה. ' + (APPLE ? 'פותחים אותן בהגדרות של המכשיר, ב״עדכונים״' : 'פותחים אותן בהגדרות של הדפדפן') + ', וחוזרים לכאן.</p>';
    else if (st === 'no') h = '<p>' + (H.inApp() ? 'החלון הזה לא מציג התראות. כדאי לפתוח את הקמפוס בדפדפן של הטלפון.' : APPLE && old() ? 'התראות מהקמפוס מגיעות מגרסה 16.4 של המכשיר ומעלה.' : 'הדפדפן הזה לא מציג התראות.') + ' גם היומן יכול להזכיר.</p>';
    else if (say || st === 'on') h = '<p role="status">' + H.esc(say || 'פועלת במכשיר הזה.') + (st === 'on' && !say ? ' <button type="button" class="lnk" data-nt-try>לשלוח עכשיו דוגמה</button>' : '') + '</p>';
    el.innerHTML = H.row('התראה יומית', WHAT, sw ? H.sw('data-nt', st === 'on', 'התראה יומית') : '') + (h ? '<div class="nt-say">' + h + '</div>' : '');
    el.hidden = false;
  }
  function row(el) {
    state().then(function (st) { if (st !== 'closed' && el.isConnected) draw(el, st); }, function () { /* no answer now: the calendar is there */ });
    el.onclick = function (e) {
      var b = e.target.closest('[data-nt],[data-nt-try]'), was; if (!b || b.disabled) return;
      function said(st, say) { if (el.isConnected) { draw(el, st, say); var x = el.querySelector('[data-nt]'); if (x) x.focus({ preventScroll: true }); } }
      if (b.hasAttribute('data-nt-try')) {
        b.disabled = true;
        reg().then(function (r) { return r.pushManager.getSubscription(); }).then(function (s) { return H.rpc('notice_try', { p_endpoint: s.endpoint }); })
          .then(function () { said('on', 'הדוגמה בדרך, ומגיעה תוך כמה שניות.'); }, function () { said('on', 'הדוגמה לא נשלחה. אפשר לנסות שוב בעוד כמה דקות.'); });
        return;
      }
      was = b.getAttribute('aria-pressed') === 'true';
      b.disabled = true; b.setAttribute('aria-pressed', String(!was));      /* it answers the hand at once, and goes back if it did not work */
      (was ? off().then(function () { return 'off'; }) : on()).then(function (st) { said(st, st === 'off' && !was ? 'בלי אישור של הדפדפן ההתראה לא מגיעה.' : ''); }, function () { said(was ? 'on' : 'off', 'משהו לא עבד. כדאי לנסות שוב.'); });
    };
  }

  /* ---------- one quiet offer on this device, at the end of a practice ---------- */
  function offer() {
    try { if (localStorage.getItem(ASKED) || noted()) return Promise.resolve(''); } catch (e) { return Promise.resolve(''); }
    return state().then(function (st) { return st === 'off' || st === 'steps' ? st : ''; });
  }
  function offerHtml(st) {
    note(ASKED, 1);
    return '<p class="note nt-ask" role="status">התראה אחת ביום, רק כשהתרגול מחכה. <button type="button" class="lnk" data-nt-ask="' + st + '">' + (st === 'steps' ? 'איך מקבלים ' + PHONE : 'להדליק') + '</button></p>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-nt-ask]'), p = b && b.parentNode; if (!b || b.disabled) return;
    if (b.getAttribute('data-nt-ask') === 'steps') { H.settings(); return; }
    b.disabled = true;
    on().then(function (st) { p.textContent = st === 'on' ? 'ההתראה הודלקה, ותגיע ב-' + H.hour() + ' בימים שהתרגול מחכה.' : 'בלי אישור של הדפדפן ההתראה לא מגיעה. אפשר להדליק אותה גם בהגדרות.'; },
      function () { p.textContent = 'משהו לא עבד. אפשר להדליק את ההתראה גם בהגדרות.'; });
  });

  /* a press on a notice while the campus is open: the worker brings this window to the front, and here it goes to the practice */
  if ('serviceWorker' in N) N.serviceWorker.addEventListener('message', function (e) { if (H && e.data && typeof e.data.notice === 'string') H.open(e.data.notice); });

  /* h (app.js): rpc, uid, off, next [what waits is written to the account], hour, open [the practice], settings, inApp, esc, row, sw */
  window.CampusNotice = { start: function (h) { H = h; }, row: row, offer: offer, offerHtml: offerHtml, refresh: refresh, clear: clear };
})();
