/* Campus account: sign-in with Google or with a user name and a password (Supabase Auth), and calls to the campus database functions.
   One small file shared by every page (published as assets/campus-auth.js). Nothing is loaded from the network
   unless this browser already holds a sign-in, is coming back from Google, or the page asks to sign in.

   The project address and the publishable key are public by design: every permission is enforced in the database
   (row level security + functions that check who is calling). tools/build.py fills the two values from admin/config.js. */
(function () {
  'use strict';
  if (window.CampusAuth) return;
  var CFG = { url: 'https://nnwacphiiwauzytzhsgw.supabase.co', key: 'sb_publishable_P1YsJIn9BmSV8Zi4d2Zv5w_-0wGLP8R' };
  var self = document.currentScript;
  var BASE = self && self.src ? self.src.replace(/[^\/]*$/, '') : 'assets/';          /* .../assets/ */
  var ROOT = BASE.replace(/assets\/$/, '');                                          /* the site root, wherever it is hosted */
  var REF = (/^https:\/\/([a-z0-9]+)\.supabase\.co/.exec(CFG.url) || [])[1] || '';
  var TOKEN_KEY = 'sb-' + REF + '-auth-token';
  var HINT_KEY = 'campus-acct';        /* a tiny, non-sensitive note for menus: first name + which areas to link to. Not a permission. */
  var HINT_FRESH = 5 * 60 * 1000;      /* a page that does not ask who is signed in refreshes the note once it is older than this */
  var sb = null, ready = null, meP = null, meAt = 0, googleP = null;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  function returning() { return /[#&](access_token|error|error_description)=/.test(location.hash) || /[?&](code|error)=/.test(location.search); }
  var CAME_BACK = returning();
  function wanted() { return !!(REF && (lsGet(TOKEN_KEY) || returning())); }

  /* ---------- the door of the learning materials (server/gate.mjs) ----------
     The server opens the course pages only to a signed-in, registered account, and a server reads cookies, not this
     browser's storage. So the access token of the sign-in is copied into the cookie `campus_at`, for exactly as long as
     the token itself is valid (an hour), and renewed five minutes before it runs out while a page is open. Signing out
     removes it. The cookie adds nothing a script on this site could not already read, and it is sent only to this site.
     A visitor who never signed in gets no cookie and no network call.
     A second cookie, `campus_known`, holds only "1": this browser has a sign-in. It lasts half a year and goes at
     sign-out. With it the campus address sends the person through the sign-in page (which renews the door cookie and
     comes straight back) instead of to the landing page for visitors, after the door cookie itself has run out. */
  var DOOR = 'campus_at', KNOWN = 'campus_known', PIECE = 3600, doorTimer = null, renewedAt = 0;
  function stored() { try { var t = JSON.parse(lsGet(TOKEN_KEY) || 'null'); return t && t.access_token ? t : null; } catch (e) { return null; } }
  function bake(name, value, seconds) {
    document.cookie = name + '=' + value + '; Path=/; Max-Age=' + Math.max(0, Math.floor(seconds)) + '; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
  }
  function known(yes) {
    try {
      var has = (';' + document.cookie.replace(/\s/g, '')).indexOf(';' + KNOWN + '=1') >= 0;
      if (yes && !has) bake(KNOWN, '1', 183 * 86400);
      else if (!yes && has) bake(KNOWN, '', 0);
    } catch (e) { /* cookies are off */ }
  }
  function doorCookie(token, expiresAt) {
    var left = token ? (expiresAt || 0) - Date.now() / 1000 : 0, i, piece;
    known(!!token);
    try {
      if (!token || left <= 0) { if (document.cookie.indexOf(DOOR) < 0) return; token = ''; left = 0; }
      /* one cookie holds about 4,000 characters; a longer token travels in pieces campus_at_0, campus_at_1, ... */
      bake(DOOR, token.length <= PIECE ? token : '', token.length <= PIECE ? left : 0);
      for (i = 0; i < 4; i++) { piece = token.length > PIECE ? token.slice(i * PIECE, (i + 1) * PIECE) : ''; bake(DOOR + '_' + i, piece, piece ? left : 0); }
    } catch (e) { /* cookies are off: the door stays closed and the account page says so */ }
  }
  function keepDoor(s) {
    s = s || stored();
    clearTimeout(doorTimer);
    if (!s) return doorCookie('', 0);
    var left = (s.expires_at || 0) - Date.now() / 1000;
    doorCookie(s.access_token, s.expires_at);
    if (left > 360) doorTimer = setTimeout(renewDoor, Math.min((left - 300) * 1000, 2147000000));
    else renewDoor();
  }
  function renewDoor() {
    if (Date.now() - renewedAt < 60000) return;            /* never in a loop, whatever the server answers */
    var now = stored();
    if (now && (now.expires_at || 0) - Date.now() / 1000 > 360) return keepDoor(now);     /* another tab renewed it meanwhile */
    renewedAt = Date.now();
    client().then(function (c) {
      return c.auth.getSession().then(function (r) {                 /* the library renews a token that already ran out by itself */
        var s = r && r.data && r.data.session;
        if (s && (s.expires_at || 0) - Date.now() / 1000 <= 360) return c.auth.refreshSession();
        if (s) keepDoor(s);
      });
    }).catch(function () { /* offline: the next page or the next look at this tab tries again */ });
  }
  /* For a page that is about to send the person to a closed page: resolves true once the cookie holds the current sign-in. */
  function door() {
    return session().then(function (s) { if (s) keepDoor(s); return !!s && document.cookie.indexOf(DOOR) >= 0; });
  }
  if (REF) {
    if (lsGet(TOKEN_KEY)) keepDoor(); else doorCookie('', 0);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && lsGet(TOKEN_KEY)) keepDoor(); });
  }

  function client() {
    if (ready) return ready;
    ready = new Promise(function (res, rej) {
      if (window.supabase && window.supabase.createClient) return res();
      var sc = document.createElement('script');
      sc.src = ROOT + 'admin/vendor/supabase.js'; sc.async = true;
      sc.onload = function () { res(); }; sc.onerror = function () { rej(new Error('auth_lib')); };
      document.head.appendChild(sc);
    }).then(function () {
      sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
      watchErrors(sb);
      /* signed in, renewed, signed out (here or in another tab): the door's cookie follows. Only cookies and a timer here, no calls. */
      sb.auth.onAuthStateChange(function (ev, s2) { if (ev === 'SIGNED_OUT' || !s2) { clearTimeout(doorTimer); doorCookie('', 0); } else keepDoor(s2); });
      return sb;
    });
    ready.catch(function () { ready = null; });
    return ready;
  }

  /* Faults on the site reach the dashboard's error log (admin/report-errors.js -> campus.log_client_error).
     Loaded only once a client exists, i.e. for a signed-in browser; a visitor never downloads it. Never blocks the page. */
  function watchErrors(c) {
    function go() { try { window.CampusErrors.start(c); } catch (e) { /* reporting must never break a page */ } }
    if (window.CampusErrors) return go();
    var sc = document.createElement('script');
    sc.src = ROOT + 'admin/report-errors.js'; sc.async = true;
    sc.onload = go;
    document.head.appendChild(sc);
  }
  /* A database call that failed for a reason the person could not have caused (a missing function, a server fault, a timeout)
     is worth a line in the log. Wrong input and "not allowed" are normal answers and are not reported.
     Only the function's name and the error code are sent, never the arguments. */
  function unexpected(e) {
    var code = String((e && e.code) || '');
    if (code === '42501' || code === 'PGRST301') return false;
    return /^(PGRST|42|XX|53|54|57|08|0A|3F|3D)/.test(code);
  }
  function noteFailure(fn, e) {
    if (!window.CampusErrors || !unexpected(e)) return;
    window.CampusErrors.report('campus.' + fn + ': ' + String((e && e.message) || 'error').slice(0, 300), { source: 'api', context: { fn: fn, code: String(e.code || '') } });
  }

  /* The current sign-in, or null. Does not touch the network when this browser never signed in. */
  function session() {
    if (!sb && !wanted()) return Promise.resolve(null);
    return client().then(function (c) { return c.auth.getSession(); }).then(function (r) {
      var s = (r && r.data && r.data.session) || null;
      try {
        if (CAME_BACK) {            /* back from Google: clean the address and return to the part of the page the person was on */
          CAME_BACK = false;
          var after = sessionStorage.getItem('campus-after') || '';
          sessionStorage.removeItem('campus-after');
          history.replaceState(null, '', location.pathname + after);
        } else if (/#$/.test(location.href)) history.replaceState(null, '', location.pathname + location.search);
      } catch (e) { /* ignore */ }
      if (!s && lsGet(HINT_KEY)) { lsSet(HINT_KEY, null); paintEntries(); }
      return s;
    }).catch(function () { return null; });
  }

  function signIn(opts) {
    opts = opts || {};
    try { if (location.hash && location.hash.length > 1) sessionStorage.setItem('campus-after', location.hash); } catch (e) { /* ignore */ }
    return client().then(function (c) {
      return (opts.other ? c.auth.signOut({ scope: 'local' }) : Promise.resolve()).then(function () {
        return c.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: opts.redirectTo || (location.origin + location.pathname), queryParams: { prompt: 'select_account' } } });
      });
    }).then(function (r) { if (r && r.error) throw r.error; });
  }

  /* ---------- a user name and a password, beside Google ----------
     Supabase keeps a password only for an email address, so such an account has an inner one that belongs to nobody:
     <user name>@campus.invalid. People never see it: mail() turns it back into the name, and addr() turns a name typed
     where an address is expected into it. The account is opened by a service of ours (supabase/functions/account), which
     also gives an admin a temporary password; signing in and changing one's own password go straight to Supabase. */
  var INNER = '@campus.invalid', NAME = /^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$/;
  function isUser(e) { e = String(e || '').toLowerCase(); return e.length > INNER.length && e.slice(-INNER.length) === INNER; }
  function mail(e) { return isUser(e) ? String(e).slice(0, -INNER.length) : e || ''; }
  function addr(v) { v = String(v || '').trim().toLowerCase(); return NAME.test(v) ? v + INNER : v; }
  function service(body) {
    return session().then(function (s) {
      var headers = { apikey: CFG.key, 'content-type': 'application/json' };
      if (s) headers.authorization = 'Bearer ' + s.access_token;
      return fetch(CFG.url + '/functions/v1/account', { method: 'POST', headers: headers, body: JSON.stringify(body) });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (b) { if (!r.ok || !b.ok) throw new Error('account: ' + (b.error || 'upstream')); return b; });
    }).catch(function (e) { throw fail(e); });
  }
  function signInUser(name, password) {
    return client().then(function (c) { return c.auth.signInWithPassword({ email: addr(name), password: password }); })
      .then(function (r) { if (r.error) throw r.error; meP = null; }).catch(function (e) { throw fail(e); });
  }
  function signUpUser(name, password) {
    return service({ action: 'signup', username: name, password: password }).then(function () { return signInUser(name, password); });
  }
  function setPassword(password) {
    return client().then(function (c) { return c.auth.updateUser({ password: password }); }).then(function (r) { if (r.error) throw r.error; }).catch(function (e) { throw fail(e); });
  }
  function resetPassword(id) { return service({ action: 'reset', user: id }); }

  /* the daily notice of this device (maslul/notice.js) belongs to the sign-in and stops with it, so that whoever uses this browser
     next does not get it. A short wait at most: a device whose address is gone is forgotten by the next notice that is sent to it */
  var NOTICE = 'campus-push';
  function noticeAt() {
    if (!lsGet(NOTICE) || !navigator.serviceWorker) return Promise.resolve(null);
    return navigator.serviceWorker.getRegistration(BASE).then(function (r) { return r ? r.pushManager.getSubscription().then(function (s) { return { reg: r, sub: s }; }) : null; }).catch(function () { return null; });
  }
  function noticeOff() {
    var work = noticeAt().then(function (n) {
      lsSet(NOTICE, null);
      return n && Promise.all(n.sub ? [rpc('notice_off', { p_endpoint: n.sub.endpoint }).catch(function () {}), n.sub.unsubscribe().catch(function () {})] : []).then(function () { return n.reg.unregister(); });
    });
    return Promise.race([work, new Promise(function (ok) { setTimeout(ok, 3000); })]).catch(function () {});
  }

  function signOut() {
    var done = function () { location.reload(); };
    /* the last progress is saved to the account before leaving it (campus/sync.js), then this browser forgets the sign-in */
    var flush = window.CampusSync && window.CampusSync.flush ? window.CampusSync.flush().catch(function () {}) : Promise.resolve();
    return flush.then(noticeOff).then(function () {
      lsSet(HINT_KEY, null); meP = null;
      clearTimeout(doorTimer); doorCookie('', 0);
      lsSet('apollo:schedule:seen:calendar:staff', null);   /* what the schedule page remembers of the staff-only layer */
      lsSet('apollo:today', null);                          /* and the home of the in-person system: what is on now, and the attendance of today */
      try { sessionStorage.removeItem('apollo:talk'); } catch (e) { /* ignore */ }      /* a talk with Riki that was not finished */
      return client();
    })
      .then(function (c) { return c.auth.signOut({ scope: 'local' }); }).then(done, done);
  }

  /* every other device is signed out: it cannot renew its sign-in, so within an hour at most it asks to sign in again */
  function signOutOthers() {
    return client().then(function (c) { return c.auth.signOut({ scope: 'others' }); }).then(function (r) { if (r && r.error) throw r.error; }).catch(function (e) { throw fail(e); })
      .then(noticeAt).then(function (n) { rpc('notice_off', { p_endpoint: n && n.sub ? n.sub.endpoint : '', p_others: true }).catch(function () { /* their address ends with them */ }); });
  }

  function fail(e) {
    var x = new Error((e && e.message) || 'error');
    x.code = (e && e.code) || '';
    x.text = explain(x);
    return x;
  }
  /* Calls campus.<fn>(args) as the signed-in person. Rejects with an Error that has .code and a Hebrew .text. */
  function rpc(fn, args) {
    return client().then(function (c) { return c.schema('campus').rpc(fn, args || {}); }).then(function (r) {
      if (r.error) { noteFailure(fn, r.error); throw fail(r.error); }
      return r.data;
    }, function (e) { throw fail(e); });
  }
  function table(name) { return client().then(function (c) { return c.schema('campus').from(name); }); }

  /* Everything the site needs to know about the signed-in person, in one call (campus.me()). null when signed out. */
  function me(force) {
    if (meP && !force) return meP;
    meAt = Date.now();
    meP = session().then(function (s) {
      return s ? rpc('me').then(function (m) { return heard(m, s.user && s.user.email); }) : null;
    });
    meP.catch(function () { meP = null; });
    return meP;
  }
  /* A call that changes the account answers with the whole of campus.me() (register, request_enrollment, withdraw_enrollment), and
     that answer is kept as if it had just been asked for. Who was registered this very moment goes on to the campus at once, and
     with a note from before the registration it would open without a single course (seen() in maslul/app.js). */
  function took(m, mail) { meAt = Date.now(); meP = Promise.resolve(heard(m, mail)); return m; }
  /* the note, written from campus.me() as it came */
  function heard(m, mail) {
    m.email = mail || (m.profile && m.profile.email) || '';
    var p = m.profile || {}, name = String(p.full_name || p.display_name || '').trim();
    var mine = p.status === 'blocked' ? [] : (m.enrollments || []), staff = m.staff || [];
    var cz = m.campus || null;         /* the digital campus (campus.me().campus); absent until its migration is installed */
    lsSet(HINT_KEY, JSON.stringify({
      n: name.split(/\s+/)[0] || '',
      r: !!p.registered_at,
      a: !!m.is_admin,
      s: !!m.is_admin || staff.some(function (x) { return x.role === 'lead' || x.role === 'commander'; }),   /* the commanders' system (a lecturer has none) */
      l: staff.some(function (x) { return x.role === 'lead'; }),
      c: !!m.is_admin || staff.length > 0 || mine.some(function (e) { return e.status === 'approved'; }),      /* belongs to the in-person course: schedule */
      g: staff.some(function (x) { return x.role === 'lecturer'; }),
      t: mine.some(function (e) { return e.status === 'approved'; }),
      k: mine.some(function (e) { return e.status === 'approved' && e.attendance_on; }),
      q: mine.some(function (e) { return e.status === 'requested'; }),           /* asked to join the in-person course, not answered yet */
      o: !!(cz && (cz.owner_of || []).length),                    /* responsible for a digital course: the management screens */
      cm: !!(cz && cz.commander),                                  /* a manager of people in the campus: "האנשים שלי" in the management screens */
      ib: (cz && +cz.inbox) || 0,                                  /* what waits for an answer: inquiries and accounts (an admin), requests for a course */
      cz: cz ? Object.assign({ o: cz.owner_of || [], h: cz.hidden || [], x: cz.closed || [], e: cz.enrolled || [] },   /* course ids only; what each letter is: maslul/app.js, cz() */
        cz.see ? { s: cz.see, k: cz.can || [], q: cz.by_request || [], w: cz.asked || [], n: cz.refused || [], lv: cz.levels || {} } : {}) : null,
      gl: (cz && cz.goals) || [],                                  /* until when a course is to be finished: [{c: course id, due: day}] */
      ms: (cz && cz.messages) || null,                             /* messages to this learner: how many, how many are new, who wrote the last new one */
      at: Date.now()
    }));
    paintEntries();                     /* the account button on this page follows what the database just said */
    return m;
  }
  function hint() { if (!lsGet(TOKEN_KEY)) return null; try { return JSON.parse(lsGet(HINT_KEY) || 'null'); } catch (e) { return null; } }
  /* Whose sign-in this browser holds, read from the saved session without waiting for it (empty when signed out). The new
     screens use it to tell a learner's own progress from one that another account left on a shared browser. */
  function uid() { try { var t = JSON.parse(lsGet(TOKEN_KEY) || 'null'); return String((t && t.user && t.user.id) || ''); } catch (e) { return ''; } }

  /* Which ways in are switched on in the campus project? (a public setting). When it cannot be read, Google is offered and
     the user name is not: that one is shown only when it is known to work. */
  function ways() {
    if (!googleP) googleP = fetch(CFG.url + '/auth/v1/settings', { headers: { apikey: CFG.key } }).then(function (r) { return r.json(); })
      .then(function (b) { var x = (b && b.external) || {}; return { google: !!x.google, user: !!x.email }; }).catch(function () { return { google: true, user: false }; });
    return googleP;
  }
  function googleReady() { return ways().then(function (w) { return w.google; }); }
  function userReady() { return ways().then(function (w) { return w.user; }); }
  /* A link that was opened inside another app (Instagram, Facebook, Telegram and the like) is shown in that app's own window,
     where Google refuses to sign in (its page says 403 disallowed_useragent, in English). The page is told, and says what to do.
     An iPhone gives such a window no "Safari" in its name; a screen that was saved to the home screen has none either, and is no such app. */
  function embedded() {
    var u = navigator.userAgent || '';
    return /FBAN|FBAV|FB_IAB|Instagram|LinkedInApp|musical_ly|TikTok|Bytedance|Snapchat|MicroMessenger|Telegram|\bLine\/|; wv\)/i.test(u) || (/iPhone|iPad|iPod/.test(u) && !/Safari\//.test(u) && !navigator.standalone);
  }

  var TEXT = [
    [/not signed in|JWT expired|invalid JWT/i, 'פג תוקף הכניסה. צריך להיכנס שוב.'],
    [/Invalid login credentials/i, 'שם המשתמש או הסיסמה לא נכונים. מי ששכח סיסמה פונה למנהלי הקמפוס, והם מאפסים אותה.'],
    [/account: name_taken/, 'שם המשתמש הזה כבר תפוס. אפשר לבחור שם אחר.'],
    [/account: name_bad/, 'שם משתמש: 3 עד 30 תווים, אותיות באנגלית, ספרות, נקודה, מקף או קו תחתון.'],
    [/account: name_closed/, 'ההרשמה לקמפוס כרגע בהזמנה בלבד.'],
    [/account: name_busy/, 'נפתחו עכשיו הרבה חשבונות עם שם משתמש. אפשר להיכנס עם Google, או לנסות שוב בעוד שעה.'],
    [/rate limit|too many requests from/i, 'היו עכשיו הרבה ניסיונות. כדאי לנסות שוב בעוד כמה דקות.'],
    [/account: password_short|at least \d+ characters/i, 'הסיסמה צריכה להיות באורך 8 תווים לפחות.'],
    [/account: password_long|longer than 72/i, 'הסיסמה ארוכה מדי.'],
    [/account: password_weak|weak.*password|password.*weak/i, 'הסיסמה קלה מדי לניחוש. כדאי לבחור אחרת.'],
    [/different from the old password/i, 'זו הסיסמה הנוכחית. צריך לבחור סיסמה חדשה.'],
    [/account: sign_in/, 'פג תוקף הכניסה. צריך להיכנס שוב.'],
    [/account: forbidden/, 'אין לך הרשאה לפעולה הזו.'],
    [/account: not_found/, 'החשבון לא נמצא.'],
    [/account is blocked/, 'הגישה של החשבון הזה נחסמה. לשאלות אפשר לפנות לצוות הקורס.'],
    [/account is not active/, 'החשבון עוד לא פעיל. צריך להיכנס קודם לקמפוס מדף החשבון.'],
    [/by invitation only/, 'ההרשמה לקמפוס כרגע בהזמנה בלבד.'],
    [/invalid name/, 'צריך שם מלא, בין 2 ל-80 תווים.'],
    [/invalid phone/, 'מספר הטלפון לא תקין. ספרות בלבד, למשל 0501234567.'],
    [/missing field/, 'חסר שדה חובה.'],
    [/invalid number|number out of range/, 'המספר שהוזן מחוץ לטווח המותר.'],
    [/invalid option/, 'צריך לבחור אחת מהאפשרויות שברשימה.'],
    [/complete the registration first/, 'קודם נכנסים לקמפוס מדף החשבון, ואז אפשר לבקש להצטרף לקורס.'],
    [/not accepting requests/, 'המחזור הזה לא מקבל כרגע בקשות הצטרפות.'],
    [/closed this enrollment/, 'סגל הקורס סגר את ההרשמה הזו. לפרטים אפשר לפנות למפקדי הקורס.'],
    [/too many requests/, 'יש כבר יותר מדי בקשות פתוחות מהחשבון הזה.'],
    [/no open request to withdraw/, 'אין בקשה פתוחה לביטול.'],
    [/not waiting for a decision/, 'הבקשה הזו כבר טופלה.'],
    [/commander is not on this course staff/, 'אפשר להצמיד רק למי שנמצא בסגל של המחזור.'],
    [/only an approved trainee can be removed|is not removed/, 'הפעולה לא מתאימה למצב הנוכחי של החניך.'],
    [/invalid note/, 'בהערה חסרה כותרת, או שהתאריכים לא מסתדרים.'],
    [/note not found/, 'ההערה לא נמצאה. ייתכן שנמחקה.'],
    [/day is outside the allowed range/, 'אפשר לסמן נוכחות מהיום ועד 60 יום אחורה.'],
    [/invalid status or role|invalid status/, 'הערך שנבחר לא תקין.'],
    [/invalid range/, 'אפשר להציג עד חודש בכל פעם.'],
    [/cannot change your own access/, 'אי אפשר לשנות את ההרשאות של עצמך. מנהל אחר יכול לעשות את זה.'],
    [/invalid staff details|invalid email/, 'הכתובת או התפקיד לא תקינים. שם משתמש אפשר להוסיף רק אחרי שנפתח לו חשבון.'],
    [/invalid area/, 'אזור לא תקין. הרדיוס צריך להיות בין 50 ל-5,000 מטר.'],
    [/invalid location/, 'המיקום שהתקבל מהמכשיר לא תקין. כדאי לנסות שוב.'],
    [/cohort name|needs a name|invalid cohort/, 'למחזור צריך שם, בין 2 ל-80 תווים.'],
    [/cohorts_window_ok/, 'שעת הסיום צריכה להיות אחרי שעת ההתחלה, ושעת האיחור אחרי שעת הסיום.'],
    [/cohorts_dates_ok/, 'תאריך הסיום צריך להיות אחרי תאריך ההתחלה.'],
    [/cohorts_name_key/, 'כבר יש מחזור בשם הזה.'],
    [/form is a list|invalid form field|select field needs/, 'הגדרת הטופס לא תקינה: לכל שדה צריך שם, ולשדה בחירה צריך אפשרויות.'],
    [/state quota/, 'נגמר המקום לשמירת ההתקדמות בחשבון הזה.'],
    [/too many owners/, 'לקורס אחד אפשר למנות עד 20 אחראים.'],
    [/between 1 and 200 emails/, 'אפשר להזמין בין כתובת אחת ל-200 כתובות בכל פעם.'],
    [/not enrolled/, 'הכתובת הזו לא רשומה לקורס ולא הוזמנה אליו.'],
    [/invalid course id/, 'המזהה של קורס נכתב באנגלית: אות קטנה ואחריה אותיות קטנות או ספרות, בלי רווחים.'],
    [/invalid title/, 'לקורס צריך שם, עד 200 תווים.'],
    [/comes from its content/, 'השם של קורס שכבר יש בו תוכן מגיע מקובצי התוכן, ואי אפשר לשנות אותו מכאן.'],
    [/the course is in use/, 'אי אפשר למחוק קורס שכבר יש בו תוכן, לומדים או מחזור. אפשר להסתיר אותו.'],
    [/course not found/, 'הקורס לא נמצא. ייתכן שנמחק.'],
    [/already joined/, 'האדם הזה כבר נכנס לאתר. את החשבון שלו מנהלים ברשימת האנשים.'],
    [/date out of range/, 'התאריך צריך להיות ממחר ועד שנתיים קדימה.'],
    [/message is empty or too long/, 'צריך לכתוב הודעה, עד 2,000 תווים.'],
    [/nobody to write to/, 'אין ברשימה מי שיש לו חשבון פעיל.'],
    [/too many messages/, 'נשלחו כבר 30 הודעות ביממה האחרונה. אפשר להמשיך מחר, או לכתוב במייל.'],
    [/message not found/, 'ההודעה לא נמצאה. ייתכן שנמחקה.'],
    [/link is empty/, 'צריך לבחור קורס, או רשימה של מנהל/ת.'],
    [/link not found/, 'הקישור לא נמצא. אפשר לבקש קישור חדש.'],
    [/link is /, 'הקישור כבר לא פעיל. אפשר לבקש קישור חדש.'],
    [/confirmation does not match/, 'מה שנכתב לא זהה לכתובת או לשם המשתמש של החשבון.'],
    [/an admin account is not deleted/, 'חשבון של מנהל/ת מערכת לא נמחק מכאן. קודם מסירים את הניהול.'],
    [/not a commander/, 'הכתובת הזו לא מונתה למנהל/ת.'],
    [/not in the team/, 'האדם הזה כבר לא ברשימה.'],
    [/invite not found/, 'לא נמצאה הזמנה לכתובת הזו.'],
    [/course is unclassified/, 'כדי לשלוח את הבקשה צריך לאשר שהקורס בלתי מסווג.'],
    [/empty inquiry/, 'הפנייה ריקה. צריך למלא את השדות.'],
    [/text is too long/, 'הטקסט ארוך מדי, עד 2,000 תווים.'],
    [/inquiry not found/, 'הפנייה לא נמצאה.'],
    [/user not found/, 'החשבון לא נמצא.'],
    [/admin only|staff only|not allowed|permission denied/, 'אין לך הרשאה לפעולה הזו.'],
    [/Failed to fetch|NetworkError|Load failed|auth_lib/i, 'אין חיבור לשרת. כדאי לבדוק את הרשת ולנסות שוב.']
  ];
  function explain(e) {
    var m = String((e && e.message) || '');
    if (e && (e.code === 'PGRST106' || e.code === 'PGRST202')) return 'מערכת החשבונות עוד בהקמה, ולכן הפעולה לא זמינה כרגע.';
    var un = /username not found: ([a-z0-9._-]+)/.exec(m);
    if (un) return 'שם המשתמש ' + un[1] + ' לא קיים. מוסיפים לפי שם משתמש רק מי שכבר נרשם לקמפוס.';
    for (var i = 0; i < TEXT.length; i++) if (TEXT[i][0].test(m)) return TEXT[i][1];
    return 'משהו לא עבד. כדאי לנסות שוב בעוד רגע.';
  }
  /* the form field a validation error talks about ("missing field: team" -> "team") */
  function fieldOf(e) { var m = /(?:missing field|invalid number|number out of range|invalid option): ([a-z0-9_]+)/.exec(String((e && e.message) || '')); return m ? m[1] : ''; }

  var G_ICON = '<svg class="g-ic" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.5c-.5-1.4-.8-2.9-.8-4.5s.3-3.1.8-4.5l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';

  window.CampusAuth = {
    root: ROOT, ref: REF, tokenKey: TOKEN_KEY,
    wanted: wanted, client: client, session: session, signIn: signIn, signOut: signOut, signOutOthers: signOutOthers, noticeOff: noticeOff, door: door,
    rpc: rpc, table: table, me: me, took: took, hint: hint, uid: uid, googleReady: googleReady, userReady: userReady, embedded: embedded, explain: explain, fieldOf: fieldOf, G_ICON: G_ICON,
    signInUser: signInUser, signUpUser: signUpUser, setPassword: setPassword, resetPassword: resetPassword, isUser: isUser, mail: mail, addr: addr
  };

  /* ---------- the account button and its menu ----------
     Whoever is signed in sees, on every page, the areas their account may enter: a personal commander reaches the
     commanders' system from a chapter, an admin reaches staff and permissions from anywhere, a trainee reaches the
     schedule and the attendance check. The list is drawn from the note above (hint), so a visitor pays nothing for it.
     It is a convenience and never a permission: every area checks again in the database.
     A page with a .topbar gets the button at the end of the bar, a page may place it itself with data-acct-slot (the
     course system's entrance), and an element with data-acct (the campus hub) shows the name and opens the same menu. */
  var SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var IC = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    enter: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M9 16.5 13.5 12 9 7.5"/><path d="M13.5 12H4"/>',
    cmd: '<path d="M12 3.5l7 3v5c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9v-5z"/><path d="M9 12l2 2 4-4"/>',
    req: '<circle cx="9.5" cy="8" r="3.5"/><path d="M3 20a6.5 6.5 0 0 1 13 0"/><path d="M19 8v6M16 11h6"/>',
    key: '<circle cx="8" cy="15.5" r="4"/><path d="M11 12.5 20 3.5M16.5 7l3 3M14 9.5l2 2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
    chart: '<path d="M3 20.5h18"/><path d="M6.5 17v-6M12 17V5M17.5 17v-9"/>',
    media: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13.5" width="4.5" height="7" rx="1.8"/><rect x="17" y="13.5" width="4.5" height="7" rx="1.8"/>',
    book: '<path d="M4 5.5h6.5a2 2 0 0 1 2 2V20a2.5 2.5 0 0 0-2.5-2.5H4zM20 5.5h-6.5a2 2 0 0 0-2 2V20a2.5 2.5 0 0 1 2.5-2.5H20z"/>',
    cal: '<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><path d="m9 10 2 2 4-4"/>',
    out: '<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M15 16.5 19.5 12 15 7.5"/><path d="M19.5 12H9"/>'
  };
  function ic(k) { return SVG + IC[k] + '</svg>'; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function inside() { return !!(REF && lsGet(TOKEN_KEY)); }                       /* this browser holds a sign-in */
  function email() { try { var t = JSON.parse(lsGet(TOKEN_KEY) || 'null'); return (t && t.user && t.user.email) || ''; } catch (e) { return ''; } }
  function roleOf(h) { return !h ? '' : h.a ? 'מנהל/ת' : h.l ? 'סגל בכיר' : h.s ? 'מפקד/ת אישי/ת' : h.g ? 'מרצה' : h.t ? 'חניך/ה בקורס' : ''; }

  /* What this account may enter, in the order a person looks for it: what they run, what they study, their own account.
     The rows match what each area lets the role do (campus/staff.js: requests and staff for seniors, users for admins). */
  function areas(h) {
    if (document.documentElement.getAttribute('data-ui') === 'new') return areasNew(h);
    var sys = ROOT + 'apollo-system/', st = sys + 'staff/index.html', groups = [];
    if (h && h.s) {
      var rows = [[st + '#today', 'cmd', 'מערכת המפקדים']];
      if (h.a || h.l) rows.push([st + '#requests', 'req', 'בקשות הצטרפות'], [st + '#team', 'key', h.a ? 'סגל והרשאות' : 'סגל המחזור']);
      if (h.a) rows.push([st + '#users', 'users', 'משתמשים']);
      rows.push([ROOT + 'admin/index.html' + (h.a ? '' : '#course'), 'chart', h.a ? 'לוח בקרה' : 'סטטיסטיקת הקורס']);
      if (h.a) rows.push([ROOT + 'admin/media.html', 'media', 'תוצרי הפרקים']);          /* podcast, slides and notebook of each chapter */
      groups.push({ t: 'ניהול הקורס', rows: rows });
    }
    var course = [[ROOT + 'apollo/index.html', 'book', 'חומרי הקורס']];
    if (h && (h.c || h.t || h.s)) course.push([sys + 'schedule/index.html', 'cal', 'לוח הזמנים']);
    if (h && h.k) course.push([sys + 'checkin/index.html', 'pin', 'נוכחות']);
    groups.push({ t: 'קורס אפולו', rows: course });
    groups.push({ t: '', rows: [[ROOT + 'account/index.html', 'user', h && !h.r ? 'להיכנס לקמפוס' : 'החשבון שלי']] });
    return groups;
  }
  /* A page of the site itself (the account page, in the new design): the same areas, in the new screens (/maslul/).
     The pages of the previous version keep their own rows above, so neither version sends into the other. */
  function areasNew(h) {
    var m = ROOT + 'maslul/#/', groups = [];
    if (h && h.s) {
      var rows = [[m + 'sys/staff/today', 'cmd', 'מערכת המפקדים']];
      if (h.a || h.l) rows.push([m + 'sys/staff/requests', 'req', 'בקשות הצטרפות'], [m + 'sys/staff/team', 'key', h.a ? 'סגל והרשאות' : 'סגל המחזור']);
      if (h.a) rows.push([m + 'sys/staff/users', 'users', 'משתמשים']);
      rows.push([m + 'sys/admin' + (h.a ? '' : '/course'), 'chart', h.a ? 'לוח בקרה' : 'סטטיסטיקת הקורס']);
      groups.push({ t: 'ניהול הקורס', rows: rows });
    }
    if (h && (h.a || h.o || h.cm)) groups.push({ t: 'ניהול הקמפוס', rows: [[m + 'manage', 'key', h.a ? 'אנשים, קורסים ופניות' : h.o ? 'הקורסים שבאחריותי' : 'האנשים שלי']] });
    var learn = [[ROOT + 'maslul/', 'book', 'הקמפוס']];
    if (h && (h.c || h.t || h.s || h.a)) learn.push([m + 'sys', 'book', 'מערכת אפולו']);
    if (h && (h.c || h.t || h.s)) learn.push([m + 'sys/schedule', 'cal', 'לוח הזמנים']);
    if (h && h.k) learn.push([m + 'sys/checkin', 'pin', 'נוכחות']);
    groups.push({ t: 'לימוד', rows: learn });
    groups.push({ t: '', rows: [[ROOT + 'account/index.html', 'user', h && !h.r ? 'להיכנס לקמפוס' : 'החשבון שלי']] });
    return groups;
  }
  /* is this link the page (and, in the commanders' system, the screen) that is open now? */
  function here(url) {
    var a = document.createElement('a'); a.href = url;
    function dir(p) { return p.replace(/index\.html$/, ''); }
    if (dir(a.pathname) !== dir(location.pathname)) return false;
    return !a.hash || /\/admin\/$/.test(dir(a.pathname)) || (location.hash || '#today') === a.hash;
  }
  function menuHTML(h) {
    var name = (h && h.n) || '', mail = window.CampusAuth.mail(email()), role = roleOf(h), groups = areas(h);
    var out = '<div class="ca-grab" aria-hidden="true"></div><div class="ca-head"><span class="ca-av">' + ic('user') + '</span>'
      + '<div class="ca-who"><b>' + esc(name || 'החשבון שלי') + '</b>' + (mail ? '<small><bdi>' + esc(mail) + '</bdi></small>' : '') + '</div>'
      + (role ? '<span class="ca-role">' + role + '</span>' : '') + '</div>';
    groups.forEach(function (g, i) {
      out += '<div class="ca-group"' + (g.t ? ' role="group" aria-label="' + g.t + '"' : '') + '>' + (g.t ? '<div class="ca-t">' + g.t + '</div>' : '');
      g.rows.forEach(function (r) { out += '<a class="ca-row" href="' + r[0] + '"' + (here(r[0]) ? ' aria-current="page"' : '') + '>' + ic(r[1]) + '<span>' + r[2] + '</span></a>'; });
      if (i === groups.length - 1) out += '<button type="button" class="ca-row ca-out">' + ic('out') + '<span>יציאה מהחשבון</span></button>';
      out += '</div>';
    });
    return out;
  }

  var CSS = '.ca-btn,.ca-menu{--ca-text:var(--text,var(--ink,#f3f0e7));--ca-2:var(--ink-2,#b6becc);--ca-face:var(--panel,#12192c);--ca-up:var(--panel-3,#1c2539);--ca-hair:var(--hair,rgba(255,255,255,.075));--ca-hair2:var(--hair-2,rgba(255,255,255,.14));--ca-gold:var(--star,#f4c767)}'
    + '.ca-btn{flex:none;display:inline-flex;align-items:center;gap:8px;height:38px;padding:4px;border:0;border-radius:999px;font:inherit;font-size:14px;font-weight:600;line-height:1;color:var(--ca-2);background:var(--ca-face);box-shadow:inset 0 0 0 1px var(--ca-hair);text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:color .2s,box-shadow .2s}'
    + '.ca-btn:hover,.ca-btn[aria-expanded="true"]{color:var(--ca-text);box-shadow:inset 0 0 0 1px var(--ca-hair2)}'
    + '.ca-av{position:relative;flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;font-size:15px;font-weight:700;line-height:1;color:var(--ca-text);background:var(--ca-up)}'
    + '.ca-av svg{width:18px;height:18px}.ca-head .ca-av svg{width:22px;height:22px}'
    + '.ca-guest .ca-av{background:none;color:inherit}'
    + '.ca-staff .ca-av::after{content:"";position:absolute;inset-block-end:-1px;inset-inline-end:-1px;width:9px;height:9px;border-radius:50%;background:var(--ca-gold);box-shadow:0 0 0 2px var(--ca-face)}'
    + '.ca-n{max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-inline-end:10px;line-height:1.5}'
    + '@media (max-width:1099px){.topbar .ca-n{display:none}}'
    + '@media (max-width:760px){.ca-btn{height:40px;padding:5px}.ca-n{display:none}}'
    + '.ca-scrim{position:fixed;inset:0;z-index:120;background:transparent}'
    + '.ca-menu{position:fixed;z-index:121;box-sizing:border-box;width:min(304px,calc(100vw - 16px));overflow-y:auto;overscroll-behavior:contain;padding:8px;border-radius:20px;color:var(--ca-text);background:var(--ca-face);box-shadow:inset 0 0 0 1px var(--ca-hair2),0 26px 70px -18px rgba(0,0,0,.72),0 2px 8px rgba(0,0,0,.3);font-family:var(--f-ui,inherit);font-size:15px;line-height:1.3;text-align:start;opacity:0;transform:translateY(-6px) scale(.98);transition:opacity .16s,transform .22s cubic-bezier(.2,.9,.3,1.1);outline:none}'
    + '.ca-menu.on{opacity:1;transform:none}'
    + '.ca-menu *{box-sizing:border-box}'
    + '.ca-grab{display:none}'
    + '.ca-head{display:flex;align-items:center;gap:11px;padding:8px 8px 12px}'
    + '.ca-head .ca-av{width:40px;height:40px;font-size:19px;box-shadow:inset 0 0 0 1px var(--ca-hair2)}'
    + '.ca-who{flex:1;min-width:0;display:grid;gap:4px}'
    + '.ca-who b{font-family:var(--f-display,inherit);font-size:27px;line-height:.95;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.ca-who small{font-size:12.5px;color:var(--ca-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.ca-role{flex:none;padding:5px 10px;border-radius:999px;font-size:12.5px;font-weight:700;line-height:1.2;color:var(--ca-gold);background:rgba(244,199,103,.14);background:color-mix(in srgb,var(--ca-gold) 14%,transparent)}'
    + '.ca-group{padding:6px 0;border-top:1px solid var(--ca-hair)}'
    + '.ca-t{padding:6px 10px 4px;font-size:12.5px;font-weight:600;color:var(--ca-2)}'
    + '.ca-row{display:flex;align-items:center;gap:12px;width:100%;min-height:42px;margin:0;padding:8px 10px;border:0;border-radius:12px;font:inherit;font-weight:600;color:var(--ca-text);background:none;text-decoration:none;text-align:start;cursor:pointer;-webkit-tap-highlight-color:transparent}'
    + '.ca-row svg{flex:none;color:var(--ca-2)}'
    + '.ca-row:hover,.ca-row:focus-visible,.ca-row[aria-current="page"]{background:var(--ca-up)}'
    + '.ca-row[aria-current="page"] svg{color:var(--ca-gold)}'
    + '.ca-out{font-weight:500;color:var(--ca-2)}'
    + '[data-theme="light"] .ca-menu:not(.theme-dark){box-shadow:inset 0 0 0 1px var(--ca-hair2),0 26px 70px -22px rgba(40,44,70,.38),0 2px 8px rgba(40,44,70,.12)}'
    + '@media (max-width:760px){'
    + '.ca-scrim{background:rgba(1,3,11,.62);opacity:0;transition:opacity .28s;touch-action:none}.ca-scrim.on{opacity:1}'
    + '[data-theme="light"] .ca-scrim{background:rgba(40,44,60,.45)}'
    + '.ca-menu{inset:auto 0 0 0;width:auto;max-height:86vh;max-height:86dvh;padding:6px 12px calc(14px + env(safe-area-inset-bottom,0px));border-radius:24px 24px 0 0;opacity:1;transform:translateY(105%);transition:transform .42s cubic-bezier(.32,.72,0,1)}'
    + '.ca-menu.on{transform:none}'
    + '.ca-grab{display:block;height:21px;margin:0 -12px;touch-action:none}'
    + '.ca-grab::before{content:"";display:block;width:38px;height:5px;margin:8px auto 0;border-radius:3px;background:var(--ca-hair2)}'
    + '.ca-head{padding-top:2px;touch-action:none}'
    + '.ca-row{min-height:50px;font-size:16.5px}'
    + '}'
    + '@media (prefers-reduced-motion:reduce){.ca-menu,.ca-scrim{transition:none}}'
    + '@media print{.ca-btn,.ca-menu,.ca-scrim{display:none}}';
  function css() {
    if (document.getElementById('campus-acct-css')) return;
    var st = document.createElement('style'); st.id = 'campus-acct-css'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  var menu = null, scrim = null, anchor = null;
  function wide() { return !window.matchMedia || !window.matchMedia('(max-width:760px)').matches; }
  /* wide screens: a small panel under the button, kept inside the window. Phones: a sheet from the bottom (the styles place it). */
  function place() {
    if (!menu || !anchor) return;
    if (!wide()) { menu.style.top = menu.style.left = menu.style.maxHeight = ''; return; }
    var r = anchor.getBoundingClientRect(), w = menu.offsetWidth, vw = document.documentElement.clientWidth;
    var left = r.left + r.width / 2 > vw / 2 ? r.right - w : r.left;
    menu.style.left = Math.round(Math.max(8, Math.min(left, vw - w - 8))) + 'px';
    menu.style.top = Math.round(r.bottom + 8) + 'px';
    menu.style.maxHeight = Math.max(220, window.innerHeight - r.bottom - 20) + 'px';
  }
  function onEsc(e) { if (e.key === 'Escape') { e.stopPropagation(); closeMenu(true); } }
  function onKey(e) {                 /* the menu sits at the end of the page, so Tab past either end returns to the button */
    if (e.key !== 'Tab' || !menu) return;
    var f = menu.querySelectorAll('a,button'), at = document.activeElement;
    if (e.shiftKey ? (at === f[0] || at === menu) : at === f[f.length - 1]) { e.preventDefault(); closeMenu(true); }
  }
  function onPick(e) {
    var t = e.target && e.target.closest ? e.target.closest('.ca-row') : null;
    if (!t) return;
    var leave = t.classList.contains('ca-out');
    closeMenu();
    if (leave) signOut();
  }
  /* on a phone the sheet follows a finger that pulls it down by its head, and lets go when pulled far or fast enough */
  function pull(m) {
    var y0 = null, dy = 0, t0 = 0;
    m.addEventListener('pointerdown', function (e) {
      if (wide() || e.pointerType === 'mouse' || !e.target.closest || !e.target.closest('.ca-grab,.ca-head')) return;
      y0 = e.clientY; dy = 0; t0 = e.timeStamp; m.style.transition = 'none';
      try { m.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
    });
    m.addEventListener('pointermove', function (e) { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); m.style.transform = 'translateY(' + dy + 'px)'; });
    function end(e) {
      if (y0 == null) return;
      var fast = dy / Math.max(1, e.timeStamp - t0) > 0.5;
      y0 = null; m.style.transition = ''; m.style.transform = '';
      if (dy > 90 || (dy > 24 && fast)) closeMenu();
    }
    m.addEventListener('pointerup', end); m.addEventListener('pointercancel', end);
  }
  function openMenu(from) {
    if (menu) closeMenu();
    css();
    anchor = from;
    scrim = document.createElement('div'); scrim.className = 'ca-scrim';
    menu = document.createElement('nav'); menu.className = 'ca-menu'; menu.id = 'campus-acct-menu';
    menu.dir = 'rtl'; menu.lang = 'he'; menu.tabIndex = -1; menu.setAttribute('aria-label', 'החשבון והאזורים שלי');
    if (from.closest && from.closest('.gate,.theme-dark')) menu.classList.add('theme-dark');     /* a night-sky page keeps a night-sky menu in light mode */
    menu.innerHTML = menuHTML(hint());
    document.body.appendChild(scrim); document.body.appendChild(menu);
    place();
    void menu.offsetWidth;                                                         /* so the opening is a transition from the closed state */
    scrim.classList.add('on'); menu.classList.add('on');
    from.setAttribute('aria-expanded', 'true');
    scrim.addEventListener('click', function () { closeMenu(); });
    menu.addEventListener('click', onPick);
    menu.addEventListener('keydown', onKey);
    document.addEventListener('keydown', onEsc, true);
    window.addEventListener('resize', place);
    pull(menu);
    try { menu.focus({ preventScroll: true }); } catch (e) { menu.focus(); }
  }
  function closeMenu(back) {
    if (!menu) return;
    var m = menu, s = scrim, a = anchor;
    menu = scrim = anchor = null;
    document.removeEventListener('keydown', onEsc, true);
    window.removeEventListener('resize', place);
    m.classList.remove('on'); s.classList.remove('on');
    if (a && document.documentElement.contains(a)) { a.setAttribute('aria-expanded', 'false'); if (back === true) a.focus(); }
    setTimeout(function () { if (m.parentNode) m.parentNode.removeChild(m); if (s.parentNode) s.parentNode.removeChild(s); }, 440);
  }
  function toggle(from) { if (menu && anchor === from) closeMenu(); else openMenu(from); }

  /* The button itself: a link to the sign-in for a visitor; once signed in, a person mark (with a gold dot for course staff)
     and, where the bar has room, the first name. */
  function makeButton(h, id) {
    var b, role = roleOf(h);
    if (!inside()) {
      b = document.createElement('a'); b.className = 'ca-btn ca-guest'; b.href = ROOT + 'account/index.html';
      b.setAttribute('aria-label', 'כניסה לקמפוס'); b.title = 'כניסה';
      b.innerHTML = '<span class="ca-av">' + ic('enter') + '</span><span class="ca-n">כניסה</span>';
    } else {
      b = document.createElement('button'); b.type = 'button'; b.className = 'ca-btn' + (h && h.s ? ' ca-staff' : '');
      b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'campus-acct-menu');
      b.setAttribute('aria-label', 'החשבון שלי' + (h && h.n ? ': ' + h.n : '') + (role ? ', ' + role : ''));
      b.title = 'החשבון והאזורים שלי';
      b.innerHTML = '<span class="ca-av">' + ic('user') + '</span><span class="ca-n">' + esc((h && h.n) || 'החשבון שלי') + '</span>';
      b.addEventListener('click', function () { toggle(b); });
    }
    b.id = id; b.setAttribute('data-ca', inside() ? JSON.stringify([h && h.n, h && h.s, role]) : 'guest');
    return b;
  }
  function seat(host, id, last) {
    var h = hint(), old = document.getElementById(id);
    var onAccount = !inside() && /\/account\/(index\.html)?$/.test(location.pathname);       /* the sign-in page needs no link to itself */
    var b = onAccount ? null : makeButton(h, id);
    if (old && b && old.getAttribute('data-ca') === b.getAttribute('data-ca')) b = old;       /* nothing changed: keep the element (and an open menu) */
    else if (old) { if (anchor === old) closeMenu(); old.parentNode.removeChild(old); }
    if (b && (b.parentNode !== host || (last && host.lastElementChild !== b))) host.appendChild(b);
  }
  function paintEntries() {
    var h = hint(), bar = document.querySelector('.topbar'), slot = document.querySelector('[data-acct-slot]');
    var list = document.querySelectorAll('[data-acct]');
    if (bar || slot || list.length) css();
    for (var i = 0; i < list.length; i++) {
      var el = list[i], t = el.querySelector('[data-acct-t]') || el;
      t.textContent = h && h.n ? h.n : (inside() ? 'החשבון שלי' : 'כניסה');
      el.setAttribute('aria-label', inside() ? 'החשבון והאזורים שלי' : 'כניסה לקמפוס');
      if (inside()) el.setAttribute('aria-expanded', String(anchor === el)); else el.removeAttribute('aria-expanded');
      var mark = el.querySelector('svg');
      if (mark) mark.innerHTML = inside() ? IC.user : IC.enter;
      if (!el._ca) { el._ca = 1; el.addEventListener('click', onEntry); }
    }
    if (bar) seat(bar, 'campus-acct', true);
    if (slot) seat(slot, 'campus-acct-s', false);
    if (menu && !inside()) closeMenu();
    else if (menu) { menu.innerHTML = menuHTML(h); place(); }
    try { document.dispatchEvent(new CustomEvent('campus:acct', { detail: h })); } catch (e) { /* old browsers */ }
  }
  function onEntry(e) { if (!inside()) return; e.preventDefault(); toggle(e.currentTarget); }
  /* Only the account pages ask the database who is signed in. Everywhere else the note is refreshed quietly when it is
     missing or old, so a new permission (or a removed one) shows up in the menu without a visit to the account page: when
     a page opens, and when it comes back to the front (an app on the home screen can stay open for days). Someone who asked
     to join the in-person course waits for an answer, so their note grows old within seconds. */
  function refresh(gap) {
    if (!wanted()) return;
    var h = hint(), old = +gap || (h && h.q ? 15000 : HINT_FRESH);
    if (h && h.at && Date.now() - h.at < old) return;
    setTimeout(function () { if (!meP || Date.now() - meAt >= old) me(true).catch(function () { /* the page works without it */ }); }, h ? 1200 : 0);
  }
  function start() { paintEntries(); refresh(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else { start(); document.addEventListener('DOMContentLoaded', paintEntries); }             /* after the theme switch has taken its place in the bar */
  window.addEventListener('pageshow', function (e) { if (e.persisted) start(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(); });
  window.addEventListener('storage', function (e) { if (e.key === HINT_KEY || e.key === TOKEN_KEY) paintEntries(); });
  window.CampusAuth.paintEntries = paintEntries;
  window.CampusAuth.refresh = refresh;
  window.CampusAuth.areas = areas;
  window.CampusAuth.menu = { open: openMenu, close: closeMenu };
})();
