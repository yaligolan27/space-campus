/* Course schedule page of the Apollo in-person system (/apollo-system/schedule/).
   Reads the schedule from /api/apollo-schedule (which reads the course's Google Calendar), asks again every minute
   while the page is open, and shows: now and next, the course track, the week (grid) or the day (list), and what
   changed in the calendar since this browser last looked. All times are Israel time, whatever the device's zone.
   The real schedule opens only to people signed in with a Google account that was invited to the course (the server
   checks it, see server/supabase-auth.mjs); the sign-in library is loaded only when someone signs in or is signed in. */
(function () {
  'use strict';
  var D = window.SCHED || {};
  var TZ = 'Asia/Jerusalem';
  var POLL_MS = 60000;
  var K = { code: 'apollo:schedule:code', last: 'apollo:schedule:last', seen: 'apollo:schedule:seen:', hide: 'apollo:schedule:hide', view: 'apollo:schedule:view', staff: 'apollo:schedule:nostaff', owner: 'apollo:schedule:owner' };
  var $ = function (id) { return document.getElementById(id); };
  var el = {
    main: $('sched'), status: $('sc-status'), track: $('sc-track'), hero: $('sc-hero'), changes: $('sc-changes'), gate: $('sc-gate'),
    board: $('sc-board'), week: $('sc-week'), days: $('sc-days'), view: $('sc-view'), legend: $('sc-legend'), foot: $('sc-foot'),
    dlg: $('sc-dlg'), toast: $('sc-toast')
  };

  /* ---------- storage (private mode or a full disk must never break the page) ---------- */
  function load(k, def) { try { var v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }

  /* ---------- Israel time ---------- */
  var fmtParts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short' });
  var WD = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  function jp(ms) {
    var o = {};
    fmtParts.formatToParts(new Date(ms)).forEach(function (p) { o[p.type] = p.value; });
    return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, wd: WD[o.weekday] };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function keyOf(y, m, d) { var t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate()); }
  function dayKey(ms) { var p = jp(ms); return keyOf(p.y, p.m, p.d); }
  function kParts(k) { return { y: +k.slice(0, 4), m: +k.slice(5, 7), d: +k.slice(8, 10) }; }
  function addDays(k, n) { var p = kParts(k); return keyOf(p.y, p.m, p.d + n); }
  function wdOf(k) { var p = kParts(k); return new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay(); }
  function sundayOf(k) { return addDays(k, -wdOf(k)); }
  function daysBetween(a, b) { var A = kParts(a), B = kParts(b); return Math.round((Date.UTC(B.y, B.m - 1, B.d) - Date.UTC(A.y, A.m - 1, A.d)) / 864e5); }
  function offsetMin(ms) { var p = jp(ms); return Math.round((Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi) - Math.floor(ms / 60000) * 60000) / 60000); }
  function wallMs(k, h, mi) {   /* Israel wall-clock time on day k -> epoch ms */
    var p = kParts(k), guess = Date.UTC(p.y, p.m - 1, p.d, h || 0, mi || 0);
    var ms = guess - offsetMin(guess) * 60000;
    return guess - offsetMin(ms) * 60000;
  }
  function hm(ms) { var p = jp(ms); return pad(p.h) + ':' + pad(p.mi); }
  var DAYN = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  var DAYL = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
  var MONTHS = ['בינואר', 'בפברואר', 'במרץ', 'באפריל', 'במאי', 'ביוני', 'ביולי', 'באוגוסט', 'בספטמבר', 'באוקטובר', 'בנובמבר', 'בדצמבר'];
  function dShort(k) { var p = kParts(k); return p.d + '.' + p.m; }
  function dLong(k) { var p = kParts(k); return 'יום ' + DAYN[wdOf(k)] + ', ' + p.d + ' ' + MONTHS[p.m - 1]; }
  function mins(n) { return n < 60 ? n + ' דק׳' : (n % 60 ? Math.floor(n / 60) + ':' + pad(n % 60) + ' שע׳' : (n / 60 === 1 ? 'שעה' : n / 60 === 2 ? 'שעתיים' : n / 60 + ' שעות')); }
  function ago(ms) {
    var s = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (s < 45) return 'עכשיו';
    if (s < 3600) return 'לפני ' + mins(Math.round(s / 60));
    return 'ב־' + hm(ms);
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- what kind of session, and which chapter of the digital course ---------- */
  var KINDS = {
    lecture:  { label: 'הרצאה' },
    self:     { label: 'עבודה עצמית' },
    exam:     { label: 'מבחן' },
    practice: { label: 'התנסות' },
    debrief:  { label: 'תחקור' },
    trip:     { label: 'סיור ופעילות חוץ' },
    internal: { label: 'מפגש פנימי' },
    ceremony: { label: 'מסדר' },
    breaks:   { label: 'הפסקות' }
  };
  var RULES = [
    ['breaks',   /^\s*(הפסקה|הפסקת|ארוחת|ארוחה|צהריים|זמן פנוי|פנוי\s*$)/],
    ['self',     /ע"ע|ע״ע|עבודה עצמית|למידה עצמית|תרגול עצמי/],
    ['exam',     /מבחן|בוחן|בחינה/],
    ['practice', /התנסות|סדנ|תרגיל/],
    ['debrief',  /תחקור|משוב/],
    ['ceremony', /מסדר|טקס/],
    ['trip',     /סיור|פעילות חוץ|פעילות חיצונית|יציאה/],
    ['internal', /מפגש פנימי|פנימי|מסווג/]
  ];
  function kindOf(ev) {
    for (var i = 0; i < RULES.length; i++) if (RULES[i][1].test(ev.title)) return RULES[i][0];
    return 'lecture';
  }
  /* Book topics as the course plan names them -> chapter of the digital course. An explicit "פרק 7" in the title or description wins. */
  var TOPICS = [
    [/קפלר|מאפייני מסלול|אלמנטים מסלוליים|האלמנטים המסלוליים/, 2],
    [/עקבת קרקע|עקבה|חליפות|כיסוי/, 3],
    [/סוגי מסלולים|מסלול גאו|מולניה/, 4],
    [/הפרעות מסלול|תמרונ|מסלול קפוא|סינכרוני לשמש/, 5],
    [/מערכות זמנים|מערכות צירים|זוויות שמש|הכוונת|גישה וזווית/, 6],
    [/מכניקה|כבידה|כוחות/, 1],
    [/סביבת (ה)?חלל|גרר|פעילות (ה)?שמש|קרינה/, 7],
    [/עיבוד תמונה|דחיסה|הדמא/, 12],
    [/אופטיקה|חישה מרחוק|מצלמ|אלקטרו.?אופט/, 8],
    [/מכ"ם|מכ״ם|מכ"מ|SAR|סאר/i, 10],
    [/GNSS|GPS|ניווט לווייני|איכון|אלינט/i, 11],
    [/תחנת (ה)?קרקע|תחנות קרקע|עקיבת אנטנות|עקיבה של אנטנות/, 13],
    [/שידור וקליטה|אנטנה|RF|דופלר|אותות/i, 9]
  ];
  var CH = {};
  (D.chapters || []).forEach(function (c) { CH[c.n] = c; });
  function chapterOf(ev) {
    var m = /פרק\s*(\d{1,2})(?!\d)/.exec(ev.title) || /פרק\s*(\d{1,2})(?!\d)/.exec(ev.desc || '');
    if (m && CH[+m[1]]) return CH[+m[1]];
    /* an event written from the course plan says its category, and its chapter when it has one: no guessing by the title */
    if (/^קטגוריה:/m.test(ev.desc || '')) return null;
    if (ev.kind !== 'lecture' && ev.kind !== 'self') return null;
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i][0].test(ev.title)) return CH[TOPICS[i][1]] || null;
    return null;
  }

  /* ---------- state ---------- */
  var S = {
    data: null, events: [], fetchedAt: 0, offline: false, error: '', need: '', wrongCode: false, forceSample: false,
    authReason: '', authEmail: '', googleReady: null,
    view: load(K.view, null), weekStart: null, day: null, hide: load(K.hide, []), hideStaff: !!load(K.staff, false), diff: null, seenKey: '', lastVersion: '', busy: false
  };
  var narrow = window.matchMedia('(max-width: 819px)');
  function currentView() { return S.view || (narrow.matches ? 'day' : 'week'); }

  function prep(data) {
    return (data.events || []).map(function (e) {
      var ev = {
        key: e.key, title: e.title, location: e.location || '', desc: e.desc || '', allDay: !!e.allDay, staff: !!e.staff,
        created: e.created ? Date.parse(e.created) : 0, updated: e.updated ? Date.parse(e.updated) : 0
      };
      if (ev.allDay) { ev.s = wallMs(e.start, 0, 0); ev.e = wallMs(e.end, 0, 0); ev.dayS = e.start; ev.dayE = e.end; }
      else { ev.s = Date.parse(e.start); ev.e = Date.parse(e.end); }
      ev.kind = kindOf(ev);
      ev.ch = chapterOf(ev);
      return ev;
    });
  }

  /* ---------- the staff layer ----------
     Meetings of the course staff come from a second calendar. The server sends them only to an admin or a commander, each marked
     staff: true. Nothing of that layer is kept on the device beyond the visit: the offline copy is saved without it, and the
     "what changed" memory of the staff view lives under its own key, forgotten on sign-out and when another account arrives. */
  var STAFF_TAG = '<em class="st-tag">סגל</em>';
  function forCache(b) {
    if (!b.staffLayer) return b;
    var c = {};
    Object.keys(b).forEach(function (k) { if (k !== 'staffLayer') c[k] = b[k]; });
    c.events = (b.events || []).filter(function (e) { return !e.staff; });
    return c;
  }
  function forgetStaffView() { drop(K.seen + 'calendar:staff'); }
  /* another account on this device starts clean: no saved copy and no "changes" computed against what the previous person saw */
  function ownedBy(who) {
    if (load(K.owner, '') === who) return;
    drop(K.last); drop(K.seen + 'calendar'); forgetStaffView();
    save(K.owner, who);
  }
  function shown(e) { return !(e.staff && S.hideStaff); }
  /* a staff meeting with no other kind in its title is not a lecture */
  function labelOf(e) { return e.staff && e.kind === 'lecture' ? 'מפגש סגל' : KINDS[e.kind].label; }

  /* ---------- sign-in with Google (Supabase Auth, the same session as the rest of the campus) ---------- */
  var BK = D.backend || {};
  var REF = (/^https:\/\/([a-z0-9]+)\.supabase\.co/.exec(BK.url || '') || [])[1] || '';
  var AUTH = { sb: null, ready: null, session: null };
  function authWanted() {   /* a stored session, or the page is coming back from Google */
    if (!BK.url || !BK.lib) return false;
    if (/[#&](access_token|error_description)=/.test(location.hash) || /[?&]code=/.test(location.search)) return true;
    try { return !!(REF && localStorage.getItem('sb-' + REF + '-auth-token')); } catch (e) { return false; }
  }
  function authClient() {
    if (AUTH.ready) return AUTH.ready;
    AUTH.ready = new Promise(function (res, rej) {
      if (window.supabase && window.supabase.createClient) return res();
      var sc = document.createElement('script');
      sc.src = BK.lib; sc.async = true; sc.onload = function () { res(); }; sc.onerror = function () { rej(new Error('auth_lib')); };
      document.head.appendChild(sc);
    }).then(function () {
      AUTH.sb = window.supabase.createClient(BK.url, BK.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
      return AUTH.sb;
    });
    AUTH.ready.catch(function () { AUTH.ready = null; });
    return AUTH.ready;
  }
  function accessToken() {
    if (!AUTH.sb && !authWanted()) return Promise.resolve('');
    return authClient().then(function (sb) { return sb.auth.getSession(); }).then(function (r) {
      AUTH.session = (r && r.data && r.data.session) || null;
      if (/#$/.test(location.href)) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ } }
      return AUTH.session ? AUTH.session.access_token : '';
    }).catch(function () { return ''; });
  }
  function signedEmail() { return (AUTH.session && AUTH.session.user && AUTH.session.user.email) || ''; }
  function signIn(other) {
    el.status.lastChild.textContent = 'עוברים לכניסה עם Google…';
    return authClient().then(function (sb) {
      return (other ? sb.auth.signOut({ scope: 'local' }) : Promise.resolve()).then(function () {
        return sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname, queryParams: { prompt: 'select_account' } } });
      });
    }).then(function (r) { if (r && r.error) throw r.error; })
      .catch(function () { toast('הכניסה עם Google לא נפתחה. כדאי לנסות שוב בעוד רגע.'); renderStatus(); });
  }
  function signOut() {
    drop(K.last);
    var done = function () { location.reload(); };
    forgetStaffView();
    authClient().then(function (sb) { return sb.auth.signOut({ scope: 'local' }); }).then(done, done);
  }
  /* Is Google sign-in switched on in the campus project? (a public setting; asked only when the gate shows) */
  function checkGoogleReady() {
    if (S.googleReady !== null || !BK.url) return;
    S.googleReady = 'checking';
    fetch(BK.url + '/auth/v1/settings', { headers: { apikey: BK.key } }).then(function (r) { return r.json(); }).then(function (b) {
      S.googleReady = !!(b && b.external && b.external.google);
    }).catch(function () { S.googleReady = true; }).then(function () { if (S.need === 'google' && !S.data) renderGate(); });
  }

  /* ---------- network ---------- */
  function apiUrls() {
    var list = [D.api];
    if (location.protocol === 'file:' || /github\.io$/.test(location.hostname)) list = [D.remoteApi];
    return list.filter(Boolean);
  }
  function fetchSchedule(opts) {
    if (S.busy) return Promise.resolve();
    S.busy = true;
    opts = opts || {};
    var code = load(K.code, '');
    var urls = apiUrls();
    var q = S.forceSample ? '?sample=1' : '';
    var i = 0, tok = '';
    function attempt() {
      var url = urls[i] + q;
      var headers = {};
      if (code && !S.forceSample) headers['x-course-code'] = code;
      if (tok && !S.forceSample) headers.Authorization = 'Bearer ' + tok;
      return fetch(url, { headers: headers, cache: 'no-store' }).then(function (r) {
        return r.json().catch(function () { return { ok: false, error: 'bad_answer' }; }).then(function (b) { b._status = r.status; return b; });
      });
    }
    function next(err) {
      i++;
      if (i < urls.length) return attempt().then(done, next);
      return failed(err);
    }
    function done(b) {
      S.busy = false;
      var need = b.need || (b.needCode ? 'code' : '');
      if ((b._status === 401 || b._status === 403) && need) {
        if (need === 'google' && b.reason === 'expired' && AUTH.sb && !opts.retried) {   /* refresh the sign-in once, then ask again */
          return AUTH.sb.auth.refreshSession().catch(function () {}).then(function () { return fetchSchedule({ poll: opts.poll, retried: true }); });
        }
        S.need = need; S.wrongCode = !!b.wrongCode;
        S.authReason = b.reason || ''; S.authEmail = b.email || signedEmail();
        if (b.wrongCode) drop(K.code);
        drop(K.last);   /* a device that may not see the schedule keeps no copy of it */
        S.offline = false; S.data = null; S.error = '';
        if (need === 'google') checkGoogleReady();
        return render();
      }
      if (!b.ok) return failed(new Error(b.error || 'error'), b.error);
      S.need = ''; S.wrongCode = false; S.offline = false; S.error = '';
      var changed = S.lastVersion && b.version !== S.lastVersion;
      S.lastVersion = b.version;
      S.data = b; S.fetchedAt = Date.now();
      S.events = prep(b);
      if (b.source === 'calendar') ownedBy(signedEmail().toLowerCase());
      save(K.last, { at: S.fetchedAt, body: forCache(b) });
      computeDiff();
      if (changed && opts && opts.poll) toast('הלוח עודכן עכשיו ביומן הקורס');
      render();
    }
    function failed(err, code) {
      S.busy = false;
      var cached = load(K.last, null);
      S.error = code || 'offline';
      if (SETUP[S.error]) { S.offline = false; S.data = null; return render(); }
      if (!S.data && cached && cached.body && cached.body.events) {
        S.data = cached.body; S.fetchedAt = cached.at; S.events = prep(cached.body); S.lastVersion = cached.body.version;
        computeDiff();
      }
      S.offline = true;
      render();
    }
    return (S.forceSample ? Promise.resolve('') : accessToken()).then(function (t) { tok = t; return attempt(); }).then(done, next);
  }

  /* ---------- changes since the last visit ---------- */
  function snapshotKey() {
    if (!S.data) return '';
    if (S.data.source === 'sample') return K.seen + 'sample:' + ((S.data.course && S.data.course.start) || '');
    return K.seen + 'calendar' + (S.data.staffLayer ? ':staff' : '');
  }
  function snapshot(now) {
    var ev = {};
    S.events.forEach(function (e) { if (e.e > now) ev[e.key] = { t: e.title, s: e.s, e: e.e, l: e.location, a: e.allDay ? 1 : 0 }; });
    return { at: now, events: ev };
  }
  function computeDiff() {
    var now = Date.now(), key = snapshotKey();
    S.seenKey = key;
    var seen = load(key, null);
    if (!seen || !seen.events) { save(key, snapshot(now)); S.diff = null; return; }
    var cur = {}, list = [];
    S.events.forEach(function (e) {
      cur[e.key] = 1;
      if (e.e <= now) return;
      var o = seen.events[e.key];
      if (!o) { list.push({ type: 'new', ev: e }); return; }
      if (o.s !== e.s || o.e !== e.e) list.push({ type: 'moved', ev: e, from: o });
      else if (o.t !== e.title || (o.l || '') !== e.location) list.push({ type: 'edited', ev: e, from: o });
    });
    Object.keys(seen.events).forEach(function (k) {
      var o = seen.events[k];
      if (!cur[k] && o.e > now) list.push({ type: 'cancelled', key: k, from: o });
    });
    list.sort(function (a, b) { return (a.ev ? a.ev.s : a.from.s) - (b.ev ? b.ev.s : b.from.s); });
    S.diff = list.length ? list : null;
  }
  function acknowledge() {
    save(S.seenKey, snapshot(Date.now()));
    S.diff = null;
    render();
  }
  function changeOf(key) {
    if (!S.diff) return null;
    for (var i = 0; i < S.diff.length; i++) if ((S.diff[i].ev && S.diff[i].ev.key === key)) return S.diff[i];
    return null;
  }
  /* Sample only: pretend the last visit saw an older version of the calendar, to show how a change looks. */
  function demoChange() {
    var now = Date.now();
    var snap = snapshot(now);
    var future = S.events.filter(function (e) { return e.s > now && e.kind !== 'breaks' && !e.allDay; });
    var parade = future.filter(function (e) { return e.kind === 'ceremony'; })[0];
    if (parade && snap.events[parade.key]) { snap.events[parade.key].s = parade.s - 15 * 60000; }
    var lec = future.filter(function (e) { return e.kind === 'lecture' && e.ch; })[1];
    if (lec && snap.events[lec.key]) snap.events[lec.key].t = 'נושא ייקבע בהמשך';
    var inner = future.filter(function (e) { return e.kind === 'internal'; })[0];
    if (inner) snap.events['demo-cancelled'] = { t: 'הרצאת אורח: חלל ותעשייה', s: inner.s, e: inner.e, l: '' };
    var self = future.filter(function (e) { return e.kind === 'self'; })[0];
    if (self) delete snap.events[self.key];
    save(S.seenKey, snap);
    computeDiff();
    render();
    toast('כך נראה עדכון ביומן: השינויים מסומנים עד שלוחצים "ראיתי"');
    el.changes.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  /* Answers that mean "the real schedule is still being set up", not "you are offline". */
  var SETUP = { setup_incomplete: 1, backend_schema_hidden: 1, auth_backend_unreachable: 1 };

  /* ---------- render ---------- */
  function render() {
    el.main.setAttribute('aria-busy', 'false');
    renderStatus();
    if ((S.need || SETUP[S.error]) && !S.data) {
      el.gate.hidden = false; el.board.hidden = true; el.hero.hidden = true; el.track.hidden = true; el.changes.hidden = true;
      renderGate();
      return;
    }
    el.gate.hidden = true;
    if (!S.data) {
      el.board.hidden = true; el.hero.hidden = true; el.track.hidden = true; el.changes.hidden = true;
      el.foot.innerHTML = S.offline ? 'לוח הזמנים מתעדכן מיומן הקורס, ולכן צריך חיבור לאינטרנט. כשהחיבור יחזור הלוח יופיע כאן מעצמו.' : '';
      return;
    }
    var today = dayKey(Date.now());
    if (!S.weekStart) {
      var first = S.events.length ? dayKey(S.events[0].s) : today, last = S.events.length ? dayKey(S.events[S.events.length - 1].s) : today;
      var anchor = today < first ? first : today > last ? last : today;
      S.weekStart = sundayOf(anchor);
      S.day = anchor;
    }
    renderTrack(today);
    renderHero();
    renderChanges();
    el.board.hidden = false;
    renderBoard(today);
    renderFoot();
  }

  function renderStatus() {
    var cls = 'live', txt;
    if (S.need && !S.data) { cls = 'lock'; txt = S.need === 'google' ? (S.authReason === 'not_invited' || S.authReason === 'not_member' || S.authReason === 'not_registered' || S.authReason === 'blocked' ? 'החשבון הזה לא פתוח ללוח' : 'נדרשת כניסה עם Google') : 'נדרש קוד קורס'; }
    else if (SETUP[S.error] && !S.data) { cls = 'lock'; txt = 'הלוח האמיתי עוד בהגדרה'; }
    else if (!S.data) { cls = S.offline ? 'off' : ''; txt = S.offline ? 'אין חיבור ליומן' : 'טוען את הלוח…'; }
    else if (S.offline) { cls = 'off'; txt = 'אין חיבור כרגע · מוצג עותק שמור מ־' + hm(S.fetchedAt); }
    else if (S.data.source === 'sample') { cls = 'sample'; txt = S.data.connected ? 'לוח לדוגמה' : 'לוח לדוגמה · היומן האמיתי עוד לא חובר'; }
    else txt = 'מחובר ליומן הקורס · עודכן ' + ago(S.fetchedAt);
    el.status.className = 'sc-status ' + cls;
    el.status.lastChild.textContent = txt;
  }

  function courseInfo() {
    var c = S.data && S.data.course;
    if (!c || !c.start) return null;
    return { start: sundayOf(c.start), weeks: c.weeks || 4 };
  }
  function weekNo(k) {
    var c = courseInfo();
    if (!c) return 0;
    var n = Math.floor(daysBetween(c.start, k) / 7) + 1;
    return n >= 1 && n <= c.weeks ? n : 0;
  }

  function renderTrack(today) {
    var c = courseInfo();
    if (!c) { el.track.hidden = true; return; }
    var total = c.weeks * 5, done = 0, nowIdx = -1, html = '';
    for (var w = 0; w < c.weeks; w++) {
      var ws = addDays(c.start, w * 7);
      html += '<button type="button" class="tr-week' + (ws === S.weekStart ? ' on' : '') + '" data-week="' + ws + '" aria-label="שבוע ' + (w + 1) + ', ' + dShort(ws) + ' עד ' + dShort(addDays(ws, 4)) + '">';
      for (var d = 0; d < 5; d++) {
        var k = addDays(ws, d), idx = w * 5 + d, st = k < today ? 'past' : k === today ? 'now' : '';
        if (k < today) done = idx + 1;
        if (k === today) nowIdx = idx;
        html += '<i class="' + st + '"></i>';
      }
      html += '<span>שבוע ' + (w + 1) + '</span></button>';
    }
    var label;
    if (nowIdx >= 0) label = 'שבוע ' + (Math.floor(nowIdx / 5) + 1) + ' מתוך ' + c.weeks + ' · יום ' + (nowIdx + 1) + ' מתוך ' + total;
    else if (today < c.start) label = 'הקורס מתחיל ב' + dLong(c.start).replace('יום ', 'יום ');
    else if (done >= total) label = 'הקורס הסתיים';
    else label = 'שבוע ' + (Math.floor(done / 5) + 1) + ' מתוך ' + c.weeks + ' · סוף שבוע';
    el.track.innerHTML = '<p class="tr-label">' + esc(label) + '</p><div class="tr-weeks">' + html + '</div>';
    el.track.hidden = false;
  }

  function isSession(e) { return !e.allDay && e.kind !== 'breaks'; }
  function renderHero() {
    var now = Date.now();
    var timed = S.events.filter(function (e) { return !e.allDay && shown(e); });
    var cur = timed.filter(function (e) { return e.s <= now && e.e > now; });
    /* what the class is doing comes before a staff meeting at the same hour */
    var curMain = cur.filter(function (e) { return isSession(e) && !e.staff; })[0] || cur.filter(isSession)[0] || cur[0] || null;
    var after = curMain ? Math.max(now, curMain.e - 1) : now;
    var nxt = timed.filter(function (e) { return isSession(e) && e.s > after && (!curMain || e.key !== curMain.key); })[0] || null;
    var allDayNow = S.events.filter(function (e) { return e.allDay && shown(e) && e.s <= now && e.e > now; })[0];
    var html = '';
    if (curMain) {
      var total = curMain.e - curMain.s, left = Math.max(0, Math.round((curMain.e - now) / 60000));
      var pct = Math.min(100, Math.max(0, (now - curMain.s) / total * 100));
      html += '<article class="hr-now k-' + curMain.kind + '"><p class="hr-k">עכשיו' + (curMain.kind === 'breaks' || curMain.staff ? '' : ' בכיתה') + (curMain.staff ? ' ' + STAFF_TAG : '') + '</p>' +
        '<h2>' + esc(curMain.title) + '</h2>' +
        '<p class="hr-time"><span class="gauge">' + hm(curMain.s) + '–' + hm(curMain.e) + '</span>' + (curMain.location ? ' · ' + esc(curMain.location) : '') + '</p>' +
        '<div class="hr-prog" role="progressbar" aria-label="כמה עבר מהמפגש" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(pct) + '"><i style="width:' + pct.toFixed(1) + '%"></i></div>' +
        '<p class="hr-left">נשארו ' + mins(left) + '</p>' + links(curMain) + '</article>';
    } else if (allDayNow) {
      html += '<article class="hr-now k-' + allDayNow.kind + '"><p class="hr-k">היום</p><h2>' + esc(allDayNow.title) + '</h2>' + (allDayNow.desc ? '<p class="hr-time">' + esc(allDayNow.desc) + '</p>' : '') + '</article>';
    }
    if (nxt) {
      var dm = Math.max(0, Math.round((nxt.s - now) / 60000));
      var sameDay = dayKey(nxt.s) === dayKey(now);
      var big, pre, post = '';
      if (sameDay && dm < 1) { pre = ''; big = 'עכשיו'; }
      else if (sameDay && dm < 100) { pre = 'בעוד'; big = String(dm); post = dm === 1 ? 'דקה' : 'דקות'; }
      else if (sameDay) { pre = 'בעוד'; big = Math.floor(dm / 60) + ':' + pad(dm % 60); post = 'שעות'; }
      else { pre = dayKey(nxt.s) === addDays(dayKey(now), 1) ? 'מחר ב־' : 'ביום ' + DAYN[wdOf(dayKey(nxt.s))] + ' ב־'; big = hm(nxt.s); }
      html += '<article class="hr-next k-' + nxt.kind + '"><p class="hr-k">' + (curMain ? 'אחר כך' : 'הבא בתור') + (nxt.staff ? ' ' + STAFF_TAG : '') + '</p>' +
        '<div class="hr-count">' + (pre ? '<span>' + esc(pre) + '</span>' : '') + '<b class="gauge">' + esc(big) + '</b>' + (post ? '<span>' + esc(post) + '</span>' : '') + '</div>' +
        '<h3>' + esc(nxt.title) + '</h3><p class="hr-time"><span class="gauge">' + hm(nxt.s) + '–' + hm(nxt.e) + '</span>' + (nxt.location ? ' · ' + esc(nxt.location) : '') + '</p>' + links(nxt) + '</article>';
    }
    if (!html) {
      html = '<article class="hr-next hr-empty"><p class="hr-k">הבא בתור</p><h3>אין מפגשים קרובים בלוח</h3><p class="hr-time">כשיתווספו מפגשים ליומן הקורס הם יופיעו כאן.</p></article>';
    }
    el.hero.innerHTML = html;
    el.hero.hidden = false;
  }

  function links(e) {
    var a = [];
    if (e.ch && e.ch.built) a.push('<a class="ln" href="' + esc(e.ch.href) + '">לפרק ' + e.ch.n + ' בחומרי הקורס</a>');
    else if (e.ch) a.push('<span class="ln off" title="הפרק עוד בהכנה">פרק ' + e.ch.n + ' · בקרוב בחומרי הקורס</span>');
    if (e.kind === 'self' && D.reviewHref) a.push('<a class="ln" href="' + esc(D.reviewHref) + '">לתרגול היומי</a>');
    return a.length ? '<p class="lns">' + a.join('') + '</p>' : '';
  }

  var CHANGE_WORD = { moved: 'הוזז', cancelled: 'בוטל', 'new': 'חדש', edited: 'עודכן' };
  function whenOf(s, e) { return dLong(dayKey(s)).replace('יום ', '') + ', ' + hm(s) + '–' + hm(e); }
  function renderChanges() {
    if (!S.diff) {
      el.changes.hidden = !(S.data && S.data.source === 'sample');
      el.changes.className = 'sc-changes demo';
      el.changes.innerHTML = S.data && S.data.source === 'sample' ? '<button type="button" class="sc-demo" id="sc-demo">איך נראה שינוי ביומן? להדגמה</button>' : '';
      var b = $('sc-demo');
      if (b) b.onclick = demoChange;
      return;
    }
    var items = S.diff.map(function (c) {
      var t, detail;
      if (c.type === 'cancelled') { t = c.from.t; detail = '<s>' + esc(whenOf(c.from.s, c.from.e)) + '</s>'; }
      else if (c.type === 'moved') {
        t = c.ev.title;
        var sameDay = dayKey(c.from.s) === dayKey(c.ev.s);
        detail = sameDay ? esc(dLong(dayKey(c.ev.s)).replace('יום ', '')) + ', <s class="gauge">' + hm(c.from.s) + '–' + hm(c.from.e) + '</s> <span class="gauge">' + hm(c.ev.s) + '–' + hm(c.ev.e) + '</span>'
          : '<s>' + esc(whenOf(c.from.s, c.from.e)) + '</s> ' + esc(whenOf(c.ev.s, c.ev.e));
      } else if (c.type === 'edited') {
        t = c.ev.title;
        detail = esc(whenOf(c.ev.s, c.ev.e)) + (c.from.t !== c.ev.title ? ' · היה: ' + esc(c.from.t) : '') + ((c.from.l || '') !== c.ev.location ? ' · מקום: ' + esc(c.ev.location || 'לא צוין') : '');
      } else { t = c.ev.title; detail = esc(c.ev.allDay ? dLong(c.ev.dayS) : whenOf(c.ev.s, c.ev.e)); }
      var attr = c.ev ? ' data-key="' + esc(c.ev.key) + '"' : '';
      return '<li class="ch-' + c.type + '"><button type="button"' + attr + (c.ev ? '' : ' disabled') + '><b>' + CHANGE_WORD[c.type] + '</b><span class="ch-t">' + esc(t) + (c.ev && c.ev.staff ? ' ' + STAFF_TAG : '') + '</span><span class="ch-d">' + detail + '</span></button></li>';
    }).join('');
    var n = S.diff.length;
    el.changes.className = 'sc-changes';
    el.changes.innerHTML = '<div class="ch-head"><h2>' + (n === 1 ? 'שינוי אחד בלוח' : n + ' שינויים בלוח') + ' מאז הביקור הקודם</h2><button type="button" class="btn ghost sm" id="sc-ack">ראיתי</button></div><ul>' + items + '</ul>';
    el.changes.hidden = false;
    $('sc-ack').onclick = acknowledge;
    Array.prototype.forEach.call(el.changes.querySelectorAll('button[data-key]'), function (b) {
      b.onclick = function () { var e = byKey(b.getAttribute('data-key')); if (e) { goTo(dayKey(e.s)); openEvent(e); } };
    });
  }

  function byKey(k) { for (var i = 0; i < S.events.length; i++) if (S.events[i].key === k) return S.events[i]; return null; }
  function goTo(k) { S.weekStart = sundayOf(k); S.day = k; renderBoard(dayKey(Date.now())); renderTrack(dayKey(Date.now())); }

  function weekDays() {
    var days = [];
    for (var i = 0; i < 7; i++) days.push(addDays(S.weekStart, i));
    return days.filter(function (k, i) { return i < 5 || eventsOfDay(k).length; });
  }
  function eventsOfDay(k) {
    var a = wallMs(k, 0, 0), b = wallMs(addDays(k, 1), 0, 0);
    return S.events.filter(function (e) { return e.s < b && e.e > a; });
  }
  function visible(e) { return S.hide.indexOf(e.kind) < 0 && shown(e); }

  function renderBoard(today) {
    var v = currentView();
    Array.prototype.forEach.call(document.querySelectorAll('.sc-views [data-view]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === v)); });
    var wn = weekNo(S.weekStart);
    var range = dShort(S.weekStart) + '–' + dShort(addDays(S.weekStart, 4));
    el.week.innerHTML = (wn ? 'שבוע ' + wn + ' <small>' + range + '</small>' : '<small>שבוע</small> ' + range);
    var days = weekDays();
    if (S.day < days[0] || S.day > days[days.length - 1]) S.day = days.indexOf(today) >= 0 ? today : days[0];
    el.days.hidden = v !== 'day';
    el.days.innerHTML = days.map(function (k) {
      return '<button type="button" role="tab" data-day="' + k + '" aria-selected="' + (k === S.day) + '" class="' + (k === today ? 'today' : '') + '" aria-label="' + esc(dLong(k)) + '">' +
        '<b>' + DAYL[wdOf(k)] + '</b><span class="gauge">' + dShort(k) + '</span></button>';
    }).join('');
    Array.prototype.forEach.call(el.days.querySelectorAll('[data-day]'), function (b) {
      b.onclick = function () { S.day = b.getAttribute('data-day'); renderBoard(dayKey(Date.now())); };
    });
    if (v === 'week') renderWeek(days, today); else renderDay(S.day, today);
    renderLegend();
  }

  /* Week grid: one column per day, a time axis, blocks placed by time; overlapping sessions share the column. */
  function lanes(list) {
    var out = [], cluster = [], end = 0;
    function flush() {
      var cols = [];
      cluster.forEach(function (e) {
        var c = 0;
        while (cols[c] && cols[c] > e.s) c++;
        cols[c] = e.e; e._lane = c;
      });
      cluster.forEach(function (e) { e._lanes = cols.length; out.push(e); });
      cluster = [];
    }
    list.slice().sort(function (a, b) { return a.s - b.s || b.e - a.e; }).forEach(function (e) {
      if (cluster.length && e.s >= end) { flush(); end = 0; }
      cluster.push(e); end = Math.max(end, e.e);
    });
    if (cluster.length) flush();
    return out;
  }
  function renderWeek(days, today) {
    var now = Date.now();
    var timed = [], allDay = [];
    days.forEach(function (k) {
      eventsOfDay(k).forEach(function (e) {
        if (!shown(e)) return;
        if (e.allDay) { if (allDay.indexOf(e) < 0) allDay.push(e); }
        else if (visible(e) || e.kind === 'breaks') timed.push({ k: k, e: e });
      });
    });
    var lo = 9 * 60, hi = 19 * 60 + 30;
    timed.forEach(function (x) {
      var a = wallMs(x.k, 0, 0);
      lo = Math.min(lo, Math.max(0, (x.e.s - a) / 60000));
      hi = Math.max(hi, Math.min(1440, (x.e.e - a) / 60000));
    });
    lo = Math.floor(lo / 60) * 60; hi = Math.ceil(hi / 60) * 60;
    var ppm = 1.15, H = (hi - lo) * ppm;
    var cols = days.length;
    var head = '<div class="wk-corner"></div>' + days.map(function (k) {
      return '<div class="wk-dh' + (k === today ? ' today' : '') + '"><b>' + DAYN[wdOf(k)] + '</b><span class="gauge">' + dShort(k) + '</span></div>';
    }).join('');
    var allRow = '';
    if (allDay.length) {
      allRow = '<div class="wk-allh">כל היום</div>' + days.map(function (k) {
        return '<div class="wk-all">' + allDay.filter(function (e) { return e.dayS <= k && e.dayE > k; }).map(function (e) {
          return '<button type="button" class="ad k-' + e.kind + (e.staff ? ' st' : '') + '" data-key="' + esc(e.key) + '">' + esc(e.title) + '</button>';
        }).join('') + '</div>';
      }).join('');
    }
    var axis = '<div class="wk-axis" style="height:' + H + 'px">';
    for (var m = lo; m <= hi; m += 60) axis += '<span class="gauge" style="top:' + ((m - lo) * ppm) + 'px">' + pad(m / 60) + ':00</span>';
    if (days.indexOf(today) >= 0) {
      var nm = (now - wallMs(today, 0, 0)) / 60000;
      if (nm >= lo && nm <= hi) axis += '<span class="gauge now" style="top:' + ((nm - lo) * ppm) + 'px">' + hm(now) + '</span>';
    }
    axis += '</div>';
    var body = days.map(function (k) {
      var a = wallMs(k, 0, 0);
      var ghosts = (S.diff || []).filter(function (c) { return c.type === 'cancelled' && !c.from.a && dayKey(c.from.s) === k; })
        .map(function (c) { return { ghost: true, s: c.from.s, e: c.from.e, title: c.from.t }; });
      var items = lanes(timed.filter(function (x) { return x.k === k && x.e.kind !== 'breaks'; }).map(function (x) { return x.e; }).concat(ghosts));
      var html = '<div class="wk-col' + (k === today ? ' today' : '') + '" style="height:' + H + 'px;--hour:' + (60 * ppm) + 'px">';
      if (S.hide.indexOf('breaks') < 0) {
        timed.filter(function (x) { return x.k === k && x.e.kind === 'breaks'; }).forEach(function (x) {
          var t = Math.max(0, (x.e.s - a) / 60000 - lo) * ppm, h = Math.max(2, (x.e.e - x.e.s) / 60000 * ppm);
          html += '<div class="wk-break" style="top:' + t + 'px;height:' + h + 'px" title="' + esc(x.e.title + ' ' + hm(x.e.s) + '–' + hm(x.e.e)) + '">' + (h >= 26 ? '<span>' + esc(shortBreak(x.e.title)) + '</span>' : '') + '</div>';
        });
      }
      items.forEach(function (e) {
        var top = Math.max(0, (e.s - a) / 60000 - lo) * ppm, h = Math.max(18, (Math.min(e.e, a + 1440 * 60000) - Math.max(e.s, a)) / 60000 * ppm - 2);
        var w = 100 / e._lanes;
        if (e.ghost) {
          html += '<div class="ev ghost' + (h < 34 ? ' tiny' : h < 52 ? ' small' : '') + '" style="top:' + top + 'px;height:' + h + 'px;inset-inline-start:calc(' + (e._lane * w) + '% + 2px);width:calc(' + w + '% - 4px)"><span class="ev-t"><s>' + esc(e.title) + '</s></span><span class="ev-m"><span class="gauge">' + hm(e.s) + '–' + hm(e.e) + '</span></span><span class="ev-ch">בוטל</span></div>';
          return;
        }
        var ch = changeOf(e.key);
        var cls = 'ev k-' + e.kind + (e.e <= now ? ' past' : '') + (e.s <= now && e.e > now ? ' live' : '') + (ch ? ' changed' : '') + (e.staff ? ' st' : '') + (h < 34 ? ' tiny' : h < 52 ? ' small' : '');
        html += '<button type="button" class="' + cls + '" data-key="' + esc(e.key) + '" style="top:' + top + 'px;height:' + h + 'px;inset-inline-start:calc(' + (e._lane * w) + '% + 2px);width:calc(' + w + '% - 4px)" aria-label="' + esc(e.title + ', ' + DAYN[wdOf(k)] + ' ' + hm(e.s) + ' עד ' + hm(e.e) + (e.staff ? ', סגל בלבד' : '') + (ch ? ', ' + CHANGE_WORD[ch.type] : '')) + '">' +
          '<span class="ev-t">' + (e.staff ? STAFF_TAG + ' ' : '') + esc(e.title) + '</span><span class="ev-m"><span class="gauge">' + hm(e.s) + '–' + hm(e.e) + '</span>' + (e.ch ? '<em>פרק ' + e.ch.n + '</em>' : '') + '</span>' + (ch ? '<span class="ev-ch">' + CHANGE_WORD[ch.type] + '</span>' : '') + '</button>';
      });
      if (k === today) {
        var nm = (now - a) / 60000;
        if (nm >= lo && nm <= hi) html += '<i class="wk-now" style="top:' + ((nm - lo) * ppm) + 'px" aria-hidden="true"></i>';
      }
      return html + '</div>';
    }).join('');
    el.view.innerHTML = '<div class="wk" style="--cols:' + cols + '">' + head + allRow + axis + body + '</div>';
    bindEvents(el.view);
  }
  function shortBreak(t) { return /צהריים|ארוח/.test(t) ? 'צהריים' : /פנוי/.test(t) ? 'זמן פנוי' : 'הפסקה'; }

  /* Day list: the selected day as a timeline, with the now marker between sessions. */
  function renderDay(k, today) {
    var now = Date.now();
    var list = eventsOfDay(k).filter(function (e) { return shown(e) && (visible(e) || (e.kind === 'breaks' && S.hide.indexOf('breaks') < 0)); });
    (S.diff || []).forEach(function (c) {
      if (c.type === 'cancelled' && !c.from.a && dayKey(c.from.s) === k) list.push({ ghost: true, s: c.from.s, e: c.from.e, title: c.from.t });
    });
    list.sort(function (a, b) { return (a.allDay ? -1 : 0) - (b.allDay ? -1 : 0) || a.s - b.s || (a.ghost ? 1 : 0) - (b.ghost ? 1 : 0); });
    var rows = [], nowPlaced = k !== today;
    list.forEach(function (e) {
      if (!nowPlaced && e.s > now && !e.allDay) { rows.push(nowRow(now)); nowPlaced = true; }
      if (e.ghost) {
        rows.push('<li class="dy-ev ghost"><span class="dy-time gauge"><b>' + hm(e.s) + '</b>' + hm(e.e) + '</span><i class="dy-node" aria-hidden="true"></i><div class="dy-body"><span class="dy-k"><em>בוטל</em></span><span class="dy-t"><s>' + esc(e.title) + '</s></span></div></li>');
        return;
      }
      if (e.allDay) { rows.push('<li class="dy-all k-' + e.kind + (e.staff ? ' st' : '') + '"><button type="button" data-key="' + esc(e.key) + '"><b>' + esc(e.title) + '</b><span>' + (e.staff ? STAFF_TAG + ' ' : '') + 'כל היום</span></button></li>'); return; }
      if (e.kind === 'breaks') {
        rows.push('<li class="dy-break' + (e.e <= now ? ' past' : '') + (e.s <= now && e.e > now ? ' live' : '') + '"><span class="gauge">' + hm(e.s) + '</span><span>' + esc(shortBreak(e.title)) + ' · ' + mins(Math.round((e.e - e.s) / 60000)) + '</span></li>');
        return;
      }
      var ch = changeOf(e.key);
      var live = e.s <= now && e.e > now;
      rows.push('<li class="dy-ev k-' + e.kind + (e.e <= now ? ' past' : '') + (live ? ' live' : '') + (ch ? ' changed' : '') + (e.staff ? ' st' : '') + '">' +
        '<span class="dy-time gauge"><b>' + hm(e.s) + '</b>' + hm(e.e) + '</span><i class="dy-node" aria-hidden="true"></i>' +
        '<button type="button" class="dy-body" data-key="' + esc(e.key) + '">' + (e.title === labelOf(e) && !ch && !e.staff ? '' : '<span class="dy-k">' + (e.title === labelOf(e) ? '' : labelOf(e) + (e.ch ? ' · פרק ' + e.ch.n : '')) + (e.staff ? ' ' + STAFF_TAG : '') + (ch ? ' <em>' + CHANGE_WORD[ch.type] + '</em>' : '') + '</span>') +
        '<span class="dy-t">' + esc(e.title) + '</span>' + (e.location ? '<span class="dy-l">' + esc(e.location) + '</span>' : '') + '</button></li>');
    });
    if (!nowPlaced && list.length) rows.push(nowRow(now));
    var title = '<h3 class="dy-h">' + esc(dLong(k)) + (k === today ? ' <span class="tag">היום</span>' : '') + '</h3>';
    el.view.innerHTML = title + (rows.length ? '<ol class="dy">' + rows.join('') + '</ol>' : '<p class="dy-empty">אין מפגשים ביום הזה.</p>');
    bindEvents(el.view);
  }
  function nowRow(now) { return '<li class="dy-now" aria-label="עכשיו"><span class="gauge">' + hm(now) + '</span><i></i></li>'; }

  function bindEvents(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-key]'), function (b) {
      b.onclick = function () { var e = byKey(b.getAttribute('data-key')); if (e) openEvent(e); };
    });
  }

  function renderLegend() {
    var present = {};
    S.events.forEach(function (e) { present[e.kind] = 1; });
    el.legend.innerHTML = Object.keys(KINDS).filter(function (k) { return present[k]; }).map(function (k) {
      var on = S.hide.indexOf(k) < 0;
      return '<button type="button" class="lg k-' + k + '" data-kind="' + k + '" aria-pressed="' + on + '"><i></i>' + KINDS[k].label + '</button>';
    }).join('') + (S.events.some(function (e) { return e.staff; }) ?
      '<button type="button" class="lg lg-st" id="sc-staff" aria-pressed="' + !S.hideStaff + '" title="כיבוי מציג את הלוח כפי שחניכים רואים אותו"><i></i>מפגשי סגל</button>' : '');
    var sb = $('sc-staff');
    if (sb) sb.onclick = function () {
      S.hideStaff = !S.hideStaff; save(K.staff, S.hideStaff);
      renderHero(); renderBoard(dayKey(Date.now()));
    };
    Array.prototype.forEach.call(el.legend.querySelectorAll('[data-kind]'), function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-kind'), i = S.hide.indexOf(k);
        if (i < 0) S.hide.push(k); else S.hide.splice(i, 1);
        save(K.hide, S.hide);
        renderBoard(dayKey(Date.now()));
      };
    });
  }

  function renderFoot() {
    var t = [];
    if (S.data.source === 'sample') {
      t.push('זה לוח לדוגמה באותו קצב של תכנון הקורס, עם נושאי הספר בלבד.' + (S.data.connected ? '' : ' כשיומן הקורס יחובר, הלוח האמיתי יופיע כאן ויתעדכן מעצמו.'));
      if (S.data.connected) t.push('<a href="#" id="sc-real">' + (S.data.access === 'google' && !signedEmail() ? 'כניסה עם Google ללוח האמיתי' : 'חזרה ללוח האמיתי') + '</a>');
    } else {
      t.push('הלוח נקרא מיומן הקורס בכל דקה שהעמוד פתוח. שינוי ביומן מופיע כאן תוך דקה, ומסומן עד שלוחצים "ראיתי".');
      if (S.data.staffLayer === 'on') t.push('מפגשים עם התווית "סגל" מגיעים מיומן הסגל. רק סגל הקורס רואה אותם, וחניכים רואים את הלוח בלעדיהם.');
      else if (S.data.staffLayer === 'error') t.push('יומן הסגל לא נקרא כרגע, ולכן מוצג כאן רק לוח החניכים.');
      else if (S.data.staffLayer === 'unset') t.push('יומן הסגל עוד לא חובר, ולכן מוצג כאן רק לוח החניכים.');
      if (signedEmail()) t.push('<span class="sc-who">מחובר לחשבון <bdi>' + esc(signedEmail()) + '</bdi> · <a href="#" id="sc-signout">יציאה</a></span>');
      else if (load(K.code, '')) t.push('<a href="#" id="sc-forget">יציאה מהלוח במכשיר הזה</a>');
    }
    el.foot.innerHTML = t.join(' ');
    var r = $('sc-real'); if (r) r.onclick = function (ev) { ev.preventDefault(); S.forceSample = false; S.data = null; S.weekStart = null; fetchSchedule(); };
    var f = $('sc-forget'); if (f) f.onclick = function (ev) { ev.preventDefault(); drop(K.code); drop(K.last); location.reload(); };
    var so = $('sc-signout'); if (so) so.onclick = function (ev) { ev.preventDefault(); signOut(); };
  }

  function renderGate() {
    if (SETUP[S.error] && !S.need) return renderSetup();
    if (S.need === 'google') return renderGoogleGate();
    el.gate.innerHTML = '<h2>לוח הזמנים של הקורס</h2><p>הלוח פתוח לחניכי הקורס. את קוד הקורס מקבלים בכיתה.</p>' +
      '<form id="sc-codeform" autocomplete="off"><label for="sc-code">קוד הקורס</label><div class="row"><input id="sc-code" name="code" type="text" inputmode="text" autocapitalize="off" spellcheck="false" required' + (S.wrongCode ? ' aria-invalid="true" aria-describedby="sc-codeerr"' : '') + '>' +
      '<button class="btn" type="submit">כניסה ללוח</button></div>' + (S.wrongCode ? '<p class="err" id="sc-codeerr">הקוד לא נכון. כדאי לבדוק אותו מול מה שנמסר בכיתה.</p>' : '') + '</form>' +
      '<p class="alt"><a href="#" id="sc-sample">בינתיים, להציג לוח לדוגמה</a></p>';
    $('sc-codeform').onsubmit = function (ev) {
      ev.preventDefault();
      var v = $('sc-code').value.trim();
      if (!v) return;
      save(K.code, v);
      el.status.lastChild.textContent = 'בודק את הקוד…';
      fetchSchedule();
    };
    $('sc-sample').onclick = function (ev) { ev.preventDefault(); S.forceSample = true; fetchSchedule(); };
    if (S.wrongCode) $('sc-code').focus();
  }

  var ACCOUNT = (D.accountHref || '../../account/index.html');
  var G_ICON = '<svg class="g-ic" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.5c-.5-1.4-.8-2.9-.8-4.5s.3-3.1.8-4.5l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
  function renderGoogleGate() {
    var r = S.authReason, mail = S.authEmail ? '<bdi>' + esc(S.authEmail) + '</bdi>' : 'הזה';
    var off = S.googleReady === false;
    var h = '<h2>לוח הזמנים של הקורס</h2>';
    if (r === 'not_registered') {
      h += '<p>החשבון ' + mail + ' נכנס, אבל ההרשמה לקמפוס עוד לא הושלמה. משלימים פרטים באזור האישי, ומשם שולחים בקשת הצטרפות לקורס.</p>' +
        '<div class="row"><a class="btn" href="' + ACCOUNT + '">להשלמת ההרשמה</a><button class="btn ghost" type="button" id="sc-gout">יציאה</button></div>';
    } else if (r === 'not_member' || r === 'not_invited') {
      h += '<p>החשבון ' + mail + ' רשום בקמפוס, אבל עוד לא שייך לקורס הפרונטלי, ולכן הלוח האמיתי סגור בפניו. שולחים בקשת הצטרפות באזור האישי, ומפקדי הקורס מאשרים אותה. אם יש לך חשבון אחר שכבר בקורס, אפשר להיכנס איתו.</p>' +
        '<div class="row"><a class="btn" href="' + ACCOUNT + '#join">לבקשת הצטרפות</a><button class="btn ghost" type="button" id="sc-gother">' + G_ICON + 'חשבון אחר</button><button class="btn ghost" type="button" id="sc-gout">יציאה</button></div>';
    } else if (r === 'blocked') {
      h += '<p>הגישה של החשבון ' + mail + ' לקורס נחסמה. לשאלות אפשר לפנות לצוות הקורס.</p>' +
        '<div class="row"><button class="btn ghost" type="button" id="sc-gout">יציאה</button></div>';
    } else {
      h += '<p>' + (r === 'expired' ? 'פג תוקף הכניסה הקודמת. ' : '') + 'הלוח פתוח לחניכי הקורס ולסגל. נכנסים עם חשבון Google, פעם אחת בכל מכשיר.</p>' +
        '<div class="row"><button class="btn" type="button" id="sc-gin"' + (off ? ' disabled aria-describedby="sc-goff"' : '') + '>' + G_ICON + 'כניסה עם Google</button></div>' +
        (off ? '<p class="note" id="sc-goff">הכניסה עם Google עוד לא הופעלה במערכת. כשהיא תופעל, הכפתור יעבוד.</p>' : '');
    }
    h += '<p class="alt"><a href="#" id="sc-sample">בינתיים, להציג לוח לדוגמה</a></p>';
    el.gate.innerHTML = h;
    var b;
    if ((b = $('sc-gin'))) b.onclick = function () { signIn(false); };
    if ((b = $('sc-gother'))) b.onclick = function () { signIn(true); };
    if ((b = $('sc-gout'))) b.onclick = signOut;
    $('sc-sample').onclick = function (ev) { ev.preventDefault(); S.forceSample = true; fetchSchedule(); };
  }
  function renderSetup() {
    el.gate.innerHTML = '<h2>לוח הזמנים של הקורס</h2><p>החיבור ליומן הקורס עוד בהגדרה, ולכן הלוח האמיתי לא מוצג כרגע. בינתיים אפשר לראות לוח לדוגמה באותו קצב של הקורס.</p>' +
      '<div class="row"><button class="btn" type="button" id="sc-sample">ללוח לדוגמה</button></div>';
    $('sc-sample').onclick = function () { S.forceSample = true; fetchSchedule(); };
  }

  /* ---------- event details ---------- */
  function openEvent(e) {
    var ch = changeOf(e.key), when;
    if (e.allDay) {
      var lastDay = addDays(e.dayE, -1);
      when = lastDay === e.dayS ? dLong(e.dayS) + ' · כל היום' : dLong(e.dayS) + ' עד ' + dLong(lastDay);
    } else when = dLong(dayKey(e.s)) + ' · <span class="gauge">' + hm(e.s) + '–' + hm(e.e) + '</span> (' + mins(Math.round((e.e - e.s) / 60000)) + ')';
    var note = '';
    if (ch) {
      if (ch.type === 'moved') note = 'הוזז ביומן. היה: ' + esc(whenOf(ch.from.s, ch.from.e));
      else if (ch.type === 'new') note = 'נוסף ליומן מאז הביקור הקודם.';
      else if (ch.type === 'edited') note = 'עודכן ביומן' + (ch.from.t !== e.title ? '. השם הקודם: ' + esc(ch.from.t) : '') + ((ch.from.l || '') !== e.location ? '. המקום הקודם: ' + esc(ch.from.l || 'לא צוין') : '') + '.';
    } else if (e.updated && e.created && e.updated - e.created > 60000 && Date.now() - e.updated < 2 * 864e5) {
      note = 'עודכן ביומן ' + ago(e.updated) + '.';
    }
    /* the line that names the chapter is shown as the link below, not twice */
    var desc = e.ch ? e.desc.replace(/^בחומרי הקורס: פרק \d+[ \t]*$/m, '').replace(/\n{2,}/g, '\n').trim() : e.desc;
    el.dlg.className = 'sc-dlg k-' + e.kind;
    el.dlg.innerHTML = '<form method="dialog"><p class="dl-k"><i></i>' + labelOf(e) + (e.staff ? ' ' + STAFF_TAG : '') + '</p><h2 id="sc-dlg-title">' + esc(e.title) + '</h2>' +
      '<p class="dl-when">' + when + '</p>' + (e.location ? '<p class="dl-loc">' + esc(e.location) + '</p>' : '') +
      (e.staff ? '<p class="dl-staff">מיומן הסגל. חניכים לא רואים את המפגש הזה.</p>' : '') + (note ? '<p class="dl-note">' + note + '</p>' : '') + (desc ? '<p class="dl-desc">' + esc(desc) + '</p>' : '') + links(e) +
      '<div class="dl-actions"><button class="btn ghost sm" value="close">סגירה</button></div></form>';
    if (el.dlg.showModal) { if (!el.dlg.open) el.dlg.showModal(); } else el.dlg.setAttribute('open', '');
  }
  el.dlg.addEventListener('click', function (ev) { if (ev.target === el.dlg) el.dlg.close(); });

  var toastTimer;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('on'); }, 5200);
  }

  /* ---------- controls ---------- */
  $('sc-prev').onclick = function () { S.weekStart = addDays(S.weekStart, -7); S.day = S.weekStart; renderBoard(dayKey(Date.now())); renderTrack(dayKey(Date.now())); };
  $('sc-next').onclick = function () { S.weekStart = addDays(S.weekStart, 7); S.day = S.weekStart; renderBoard(dayKey(Date.now())); renderTrack(dayKey(Date.now())); };
  $('sc-today').onclick = function () { goTo(dayKey(Date.now())); };
  Array.prototype.forEach.call(document.querySelectorAll('.sc-views [data-view]'), function (b) {
    b.onclick = function () { S.view = b.getAttribute('data-view'); save(K.view, S.view); renderBoard(dayKey(Date.now())); };
  });
  el.track.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-week]');
    if (b) { var ws = b.getAttribute('data-week'); var t = dayKey(Date.now()); goTo(sundayOf(t) === ws ? t : ws); }
  });
  (narrow.addEventListener ? narrow.addEventListener.bind(narrow, 'change') : narrow.addListener.bind(narrow))(function () { if (S.data && !S.view) renderBoard(dayKey(Date.now())); });

  /* A link from the course staff may carry the code: …/schedule/#code=XXXX. It is saved here and removed from the address bar. */
  var hm2 = /[#&]code=([^&]+)/.exec(location.hash);
  if (hm2) {
    save(K.code, decodeURIComponent(hm2[1]));
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
  }

  /* Coming back from Google without a sign-in (cancelled, or the account could not be used). */
  var gerr = /[#&]error_description=([^&]*)/.exec(location.hash);
  if (gerr) {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    setTimeout(function () { toast('הכניסה עם Google לא הושלמה. אפשר לנסות שוב.'); }, 300);
  }

  /* ---------- keep it live ---------- */
  /* While the page waits for a sign-in or a code there is nothing to refresh, and redrawing would wipe what is being typed. */
  function waiting() { return (S.need || SETUP[S.error]) && !S.data; }
  fetchSchedule();
  setInterval(function () { if (document.visibilityState === 'visible' && !waiting()) fetchSchedule({ poll: true }); }, POLL_MS);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && !waiting() && Date.now() - S.fetchedAt > 20000) fetchSchedule({ poll: true });
  });
  window.addEventListener('online', function () { fetchSchedule({ poll: true }); });
  setInterval(function () {   /* move the now line, the countdown and "updated N minutes ago" without asking the server */
    if (!S.data || document.visibilityState !== 'visible') return;
    renderStatus(); renderHero();
    if (!el.dlg.open) renderBoard(dayKey(Date.now()));
  }, 30000);
})();
