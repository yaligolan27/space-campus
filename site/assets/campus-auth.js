/* Campus account: sign-in with Google (Supabase Auth) and calls to the campus database functions.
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
  var sb = null, ready = null, meP = null, googleP = null;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  function returning() { return /[#&](access_token|error_description)=/.test(location.hash) || /[?&]code=/.test(location.search); }
  var CAME_BACK = returning();
  function wanted() { return !!(REF && (lsGet(TOKEN_KEY) || returning())); }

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
      if (!s) lsSet(HINT_KEY, null);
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

  function signOut() {
    var done = function () { location.reload(); };
    /* the last progress is saved to the account before leaving it (campus/sync.js), then this browser forgets the sign-in */
    var flush = window.CampusSync && window.CampusSync.flush ? window.CampusSync.flush().catch(function () {}) : Promise.resolve();
    return flush.then(function () { lsSet(HINT_KEY, null); meP = null; return client(); })
      .then(function (c) { return c.auth.signOut({ scope: 'local' }); }).then(done, done);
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
    meP = session().then(function (s) {
      if (!s) return null;
      return rpc('me').then(function (m) {
        m.email = (s.user && s.user.email) || (m.profile && m.profile.email) || '';
        var p = m.profile || {}, name = String(p.full_name || p.display_name || '').trim();
        lsSet(HINT_KEY, JSON.stringify({
          n: name.split(/\s+/)[0] || '',
          r: !!p.registered_at,
          a: !!m.is_admin,
          s: !!m.is_admin || (m.staff || []).some(function (x) { return x.role === 'lead' || x.role === 'commander'; }),   /* the commanders' system (a lecturer has none) */
          t: (m.enrollments || []).some(function (e) { return e.status === 'approved'; }),
          k: (m.enrollments || []).some(function (e) { return e.status === 'approved' && e.attendance_on; })
        }));
        return m;
      });
    });
    meP.catch(function () { meP = null; });
    return meP;
  }
  function hint() { if (!lsGet(TOKEN_KEY)) return null; try { return JSON.parse(lsGet(HINT_KEY) || 'null'); } catch (e) { return null; } }

  /* Is Google sign-in switched on in the campus project? (a public setting) */
  function googleReady() {
    if (googleP) return googleP;
    googleP = fetch(CFG.url + '/auth/v1/settings', { headers: { apikey: CFG.key } }).then(function (r) { return r.json(); })
      .then(function (b) { return !!(b && b.external && b.external.google); }).catch(function () { return true; });
    return googleP;
  }

  var TEXT = [
    [/not signed in|JWT expired|invalid JWT/i, 'פג תוקף הכניסה. צריך להיכנס שוב עם Google.'],
    [/account is blocked/, 'הגישה של החשבון הזה נחסמה. לשאלות אפשר לפנות לצוות הקורס.'],
    [/account is not active/, 'החשבון עוד לא פעיל. צריך להשלים את ההרשמה באזור האישי.'],
    [/by invitation only/, 'ההרשמה לקמפוס כרגע בהזמנה בלבד.'],
    [/invalid name/, 'צריך שם מלא, בין 2 ל-80 תווים.'],
    [/terms not accepted/, 'כדי להירשם צריך לאשר את שני הסעיפים שבתחתית הטופס.'],
    [/invalid phone/, 'מספר הטלפון לא תקין. ספרות בלבד, למשל 0501234567.'],
    [/missing field/, 'חסר שדה חובה.'],
    [/invalid number|number out of range/, 'המספר שהוזן מחוץ לטווח המותר.'],
    [/invalid option/, 'צריך לבחור אחת מהאפשרויות שברשימה.'],
    [/complete the registration first/, 'קודם משלימים את ההרשמה לקמפוס, ואז אפשר לבקש להצטרף לקורס.'],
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
    [/invalid staff details|invalid email/, 'כתובת המייל או התפקיד לא תקינים.'],
    [/invalid area/, 'אזור לא תקין. הרדיוס צריך להיות בין 50 ל-5,000 מטר.'],
    [/invalid location/, 'המיקום שהתקבל מהמכשיר לא תקין. כדאי לנסות שוב.'],
    [/cohort name|needs a name|invalid cohort/, 'למחזור צריך שם, בין 2 ל-80 תווים.'],
    [/cohorts_window_ok/, 'שעת הסיום צריכה להיות אחרי שעת ההתחלה, ושעת האיחור אחרי שעת הסיום.'],
    [/cohorts_dates_ok/, 'תאריך הסיום צריך להיות אחרי תאריך ההתחלה.'],
    [/cohorts_name_key/, 'כבר יש מחזור בשם הזה.'],
    [/form is a list|invalid form field|select field needs/, 'הגדרת הטופס לא תקינה: לכל שדה צריך שם, ולשדה בחירה צריך אפשרויות.'],
    [/state quota/, 'נגמר המקום לשמירת ההתקדמות בחשבון הזה.'],
    [/admin only|staff only|not allowed|permission denied/, 'אין לך הרשאה לפעולה הזו.'],
    [/Failed to fetch|NetworkError|Load failed|auth_lib/i, 'אין חיבור לשרת. כדאי לבדוק את הרשת ולנסות שוב.']
  ];
  function explain(e) {
    var m = String((e && e.message) || '');
    if (e && (e.code === 'PGRST106' || e.code === 'PGRST202')) return 'מערכת החשבונות עוד בהקמה, ולכן הפעולה לא זמינה כרגע.';
    for (var i = 0; i < TEXT.length; i++) if (TEXT[i][0].test(m)) return TEXT[i][1];
    return 'משהו לא עבד. כדאי לנסות שוב בעוד רגע.';
  }
  /* the form field a validation error talks about ("missing field: team" -> "team") */
  function fieldOf(e) { var m = /(?:missing field|invalid number|number out of range|invalid option): ([a-z0-9_]+)/.exec(String((e && e.message) || '')); return m ? m[1] : ''; }

  var G_ICON = '<svg class="g-ic" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.5c-.5-1.4-.8-2.9-.8-4.5s.3-3.1.8-4.5l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';

  window.CampusAuth = {
    root: ROOT, ref: REF, tokenKey: TOKEN_KEY,
    wanted: wanted, client: client, session: session, signIn: signIn, signOut: signOut,
    rpc: rpc, table: table, me: me, hint: hint, googleReady: googleReady, explain: explain, fieldOf: fieldOf, G_ICON: G_ICON
  };

  /* Any element with data-acct becomes the account entry: "כניסה" for a visitor, the first name once signed in. */
  function paintEntries() {
    var h = hint(), list = document.querySelectorAll('[data-acct]');
    for (var i = 0; i < list.length; i++) {
      var t = list[i].querySelector('[data-acct-t]') || list[i];
      t.textContent = h && h.n ? h.n : (h ? 'החשבון שלי' : 'כניסה');
      list[i].setAttribute('aria-label', h ? 'האזור האישי' : 'כניסה לקמפוס');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintEntries); else paintEntries();
  window.CampusAuth.paintEntries = paintEntries;
})();
