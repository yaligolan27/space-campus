/* Keeps a signed-in learner's progress in their campus account (campus.user_state), so that it follows them between
   devices and so that their commanders can see scores and progress. Published as assets/campus-sync.js.

   For a visitor who never signed in this file does nothing at all: no request, no library, the progress stays in the browser.

   What moves: the same keys the course pages already keep in the browser (campus:<chapter>:<key> and
   campus:course:<course>:<key>), as they are. What stays on the device: conversations and results with Riki,
   reminders, and the unfinished session of today. A short summary per course (campus:course:<id>:sum) is written
   for the commanders' list: share of reading, topics passed, study time and the last day of study.

   Rules for one key: a change made on this device since the last sync goes up; otherwise a newer value in the
   account comes down. The first time an account meets a browser that already has progress, the account's value
   wins for keys both sides have, and everything else is merged. A different account on the same browser starts
   from its own saved progress, never from the previous person's, and course pages still open in other tabs of the
   browser open again from scratch, so that nothing they hold in memory is saved under the new account. */
(function () {
  'use strict';
  var A = window.CampusAuth;
  if (!A || !A.wanted() || window.CampusSync) return;
  if (/[?&]view=1/.test(location.search)) return;          /* a commander looking at a trainee's page: read only, never synced */

  var COURSES = {"apollo": {"chapters": [{"id": "apollo-01", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t1-s5", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t2-s6", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t3-s6", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t4-s5"], "t": ["t1", "t2", "t3", "t4"], "q": ["t1", "t2", "t3", "t4"]}, {"id": "apollo-02", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5"], "t": ["t1", "t2", "t3", "t4", "t5"], "q": ["t1", "t2", "t3", "t4", "t5"]}, {"id": "apollo-03", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4"], "t": ["t1", "t2", "t3", "t4", "t5"], "q": ["t1", "t2", "t3", "t4", "t5"]}, {"id": "apollo-04", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t6-s1", "t6-s2", "t6-s3", "t6-s4", "t6-s5"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}, {"id": "apollo-05", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t6-s1", "t6-s2", "t6-s3", "t6-s4", "t6-s5"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}, {"id": "apollo-06", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t1-s5", "t1-s6", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t4-s5", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5"], "t": ["t1", "t2", "t3", "t4", "t5"], "q": ["t1", "t2", "t3", "t4", "t5"]}, {"id": "apollo-07", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5"], "t": ["t1", "t2", "t3", "t4", "t5"], "q": ["t1", "t2", "t3", "t4", "t5"]}, {"id": "apollo-08", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t1-s5", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t4-s5", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5"], "t": ["t1", "t2", "t3", "t4", "t5"], "q": ["t1", "t2", "t3", "t4", "t5"]}, {"id": "apollo-09", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t6-s1", "t6-s2", "t6-s3", "t6-s4", "t6-s5"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}, {"id": "apollo-10", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t4-s5", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5", "t5-s6", "t6-s1", "t6-s2", "t6-s3", "t6-s4", "t6-s5"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}, {"id": "apollo-11", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t4-s5", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5"], "t": ["t1", "t2", "t3", "t4", "t5"], "q": ["t1", "t2", "t3", "t4", "t5"]}, {"id": "apollo-12", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t1-s5", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5"], "t": ["t1", "t2", "t3", "t4", "t5"], "q": ["t1", "t2", "t3", "t4", "t5"]}, {"id": "apollo-13", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t6-s1", "t6-s2", "t6-s3", "t6-s4", "t6-s5"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}]}, "spaceeng": {"chapters": [{"id": "spaceeng-01", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t1-s5", "t1-s6", "t1-s7", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t2-s6", "t2-s7", "t2-s8", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t3-s6", "t3-s7", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t4-s5", "t4-s6", "t4-s7", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5", "t5-s6", "t5-s7", "t5-s8", "t6-s1", "t6-s2", "t6-s3", "t6-s4", "t6-s5", "t6-s6", "t7-s1", "t7-s2", "t7-s3", "t7-s4", "t7-s5", "t8-s1", "t8-s2", "t8-s3", "t8-s4", "t8-s5", "t8-s6", "t8-s7"], "t": ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8"], "q": ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8"]}, {"id": "spaceeng-02", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t1-s5", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t4-s5", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5", "t6-s1", "t6-s2", "t6-s3", "t6-s4", "t6-s5", "t6-s6"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}, {"id": "spaceeng-03", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t1-s5", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t4-s5", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5", "t6-s1", "t6-s2", "t6-s3", "t6-s4", "t6-s5"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}, {"id": "spaceeng-04", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t1-s5", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t2-s5", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t3-s5", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t5-s5", "t6-s1", "t6-s2", "t6-s3", "t6-s4"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}, {"id": "spaceeng-05", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t6-s1", "t6-s2", "t6-s3", "t6-s4"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}, {"id": "spaceeng-06", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t6-s1", "t6-s2", "t6-s3", "t6-s4"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}, {"id": "spaceeng-07", "s": ["t1-s1", "t1-s2", "t1-s3", "t1-s4", "t2-s1", "t2-s2", "t2-s3", "t2-s4", "t3-s1", "t3-s2", "t3-s3", "t3-s4", "t4-s1", "t4-s2", "t4-s3", "t4-s4", "t5-s1", "t5-s2", "t5-s3", "t5-s4", "t6-s1", "t6-s2", "t6-s3", "t6-s4"], "t": ["t1", "t2", "t3", "t4", "t5", "t6"], "q": ["t1", "t2", "t3", "t4", "t5", "t6"]}]}};
  var META_KEY = 'campus-sync';                              /* this browser's bookkeeping: {uid, pull, k: {key: [hash, remote time]}} */
  var SKIP = /^campus:(view$|course:[^:]+:(dayOffset|remindAt|sessNow|riki)$)/;
  var MAX = 240000, PULL_EVERY = 120000, PUSH_EVERY = 45000;
  var busy = null, stopped = false, uid = '';
  var pageUid = meta().uid || '';                            /* whose progress this page read when it opened */

  function hash(s) { var h = 5381, i = s.length; while (i) h = (h * 33) ^ s.charCodeAt(--i); return s.length + ':' + (h >>> 0); }
  function meta() { try { return JSON.parse(localStorage.getItem(META_KEY)) || {}; } catch (e) { return {}; } }
  function saveMeta(m) { try { localStorage.setItem(META_KEY, JSON.stringify(m)); } catch (e) { /* full or private */ } }
  function parse(s) { try { return JSON.parse(s); } catch (e) { return undefined; } }
  /* every campus:* entry of this browser that holds JSON: {key: raw string} */
  function localState() {
    var out = {}, i, k, v;
    try {
      for (i = 0; i < localStorage.length; i++) {
        k = localStorage.key(i);
        if (!k || k.indexOf('campus:') !== 0 || SKIP.test(k)) continue;
        v = localStorage.getItem(k);
        if (v == null || v.length > MAX || parse(v) === undefined) continue;
        out[k] = v;
      }
    } catch (e) { /* storage blocked */ }
    return out;
  }

  /* ---------- the short summary the commanders' list shows ---------- */
  function get(k) { return parse(localStorage.getItem(k) || 'null') || null; }
  function isoDay(n) { return new Date(n * 86400000).toISOString().slice(0, 10); }
  function summarize() {
    Object.keys(COURSES).forEach(function (id) {
      var def = COURSES[id], ch = {}, rSum = 0, rN = 0, pass = 0, topics = 0, seen = false;
      def.chapters.forEach(function (c) {
        var read = get('campus:' + c.id + ':read') || {}, done = get('campus:' + c.id + ':done') || {};
        var r = 0, p = 0, q = [], x;
        c.s.forEach(function (a) { r += Math.max(0, Math.min(1, +read[a] || 0)); });
        c.t.forEach(function (t) { if (done[t]) p++; });
        c.q.forEach(function (z) { x = get('campus:' + c.id + ':quiz:' + z); if (typeof x === 'number') q.push(x); });
        rSum += r; rN += c.s.length; pass += p; topics += c.t.length;
        if (r > 0 || p > 0 || q.length) {
          seen = true;
          ch[c.id] = { r: c.s.length ? +(r / c.s.length).toFixed(3) : 0, p: p, n: c.t.length,
                       q: q.length ? +(q.reduce(function (a, b) { return a + b; }, 0) / q.length).toFixed(3) : null };
        }
      });
      var time = get('campus:course:' + id + ':time') || {}, days = time.days || {}, st = get('campus:course:' + id + ':streak') || {};
      var today = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000), t7 = 0, all = 0, last = 0;
      Object.keys(days).forEach(function (d) {
        var sec = +days[d] || 0, n = +d;
        all += sec; if (n > today - 7 && n <= today) t7 += sec; if (sec > 0 && n > last && n <= today) last = n;
      });
      if (!seen && !all) return;
      var sum = { v: 1, read: rN ? +(rSum / rN).toFixed(3) : 0, topics: [pass, topics], ch: ch, t7: Math.round(t7), time: Math.round(all),
                  streak: +st.n || 0, last: last ? isoDay(last) : null };
      var key = 'campus:course:' + id + ':sum', old = get(key) || {}, day = isoDay(today);
      var same = JSON.stringify(Object.assign({}, old, { day: 0 })) === JSON.stringify(Object.assign({}, sum, { day: 0 }));
      if (!same) { sum.day = day; try { localStorage.setItem(key, JSON.stringify(sum)); } catch (e) { /* full */ } }
    });
  }

  /* ---------- another account on this browser ---------- */
  function appPage() { return document.body.classList.contains('app-page'); }
  function live() { return document.documentElement.hasAttribute('data-sync-live'); }
  /* This page opened with another person's progress (another account signed in, in this tab or in another tab of this
     browser). A course page keeps some of it in memory (study time, reading), so it opens again from scratch before any
     of it can be saved under the new account. The account pages hold no progress: they only take the new owner. The new
     screens (data-sync-live) read the device's record afresh each time: they are told, and draw themselves again. */
  function reopen(who) {
    if (appPage()) { pageUid = who; return false; }
    if (live()) { pageUid = who; document.dispatchEvent(new CustomEvent('campus:restored')); return false; }
    stopped = true;
    try { if (sessionStorage.getItem('campus-sync-reload') === who) return true; sessionStorage.setItem('campus-sync-reload', who); } catch (e) { /* ignore */ }
    location.reload();
    return true;
  }
  window.addEventListener('storage', function (e) {
    if (e.key !== META_KEY || !pageUid) return;              /* also when this page stopped syncing: the other tab signed out first */
    var who = (parse(e.newValue || 'null') || {}).uid || '';
    if (who && who !== pageUid) reopen(who);
  });

  /* ---------- one round: up, and (now and then) down ---------- */
  function round(forcePull) {
    if (stopped) return Promise.resolve();
    if (busy) return busy;
    var added = 0;                                         /* how much another device had added to the account since the last round */
    busy = A.session().then(function (s) {
      if (!s || !s.user) { stopped = true; return; }
      uid = s.user.id;
      var m = meta(), first = !m.uid, switched = !!m.uid && m.uid !== uid;
      if (!switched && pageUid && pageUid !== uid && reopen(uid)) return;   /* another tab already moved this browser to this account */
      if (switched) {
        /* another person used this browser: their progress is in their own account. Start clean from this account.
           The new owner is written first, so that other open pages of this browser reload before they save anything. */
        m = { uid: uid, pull: 0, k: {} };
        saveMeta(m);
        Object.keys(localState()).forEach(function (k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } });
      }
      if (!m.uid) m = { uid: uid, pull: 0, k: {} };
      summarize();
      var wantPull = forcePull || first || switched || Date.now() - (m.pull || 0) > PULL_EVERY;
      return (wantPull ? pull(m, first, switched) : Promise.resolve(0)).then(function (restored) {
        if (!first && !switched) added = restored;
        return push(m).then(function () {
          saveMeta(m);
          if (switched || (restored && first)) {
            /* progress arrived from the account after the page was drawn: show it (once). After a switch, also drop
               the previous person's progress from this page's memory. Not on the account pages: they show no progress,
               and a form may be half filled. A page that draws itself again from the device's record (data-sync-live
               on <html>, the new screens) is told, and is not reloaded under the hand of the person using it. */
            if (!appPage()) try {
              if (sessionStorage.getItem('campus-sync-reload') !== uid) {
                sessionStorage.setItem('campus-sync-reload', uid);
                if (live()) document.dispatchEvent(new CustomEvent('campus:restored'));
                else { location.reload(); return; }
              }
            } catch (e) { /* ignore */ }
          }
          pageUid = uid;
        });
      });
    }).catch(function (e) {
      var msg = String((e && e.message) || '');
      if (/state quota|permission denied|not active|row-level security/.test(msg)) stopped = true;   /* row-level security: signed in, registration not finished yet */
      /* a save that failed for a reason other than "offline" or "this account may not save yet" goes to the dashboard's
         error log (once per page): otherwise nobody learns that progress is not being kept. Only the error text is sent. */
      var normal = !msg || /permission denied|not active|row-level security|Failed to fetch|NetworkError|Load failed|auth_lib|aborted/i.test(msg);
      if (!normal && window.CampusErrors) window.CampusErrors.report('sync: ' + msg.slice(0, 300), { source: 'sync', level: /state quota/.test(msg) ? 'warn' : 'error', context: { code: String((e && e.code) || '') } });
    }).then(function () {
      busy = null;
      if (added && live()) document.dispatchEvent(new CustomEvent('campus:synced'));      /* the new screens decide by themselves when to show it */
    });
    return busy;
  }

  function pull(m, first, switched) {
    return A.table('user_state').then(function (t) { return t.select('key,updated_at').eq('user_id', uid); }).then(function (r) {
      if (r.error) throw r.error;
      var loc = localState(), need = [];
      (r.data || []).forEach(function (row) {
        if (row.key.indexOf('campus:') !== 0 || SKIP.test(row.key)) return;
        var known = m.k[row.key], have = loc[row.key];
        var changedHere = have != null && known && hash(have) !== known[0];
        var newer = !known || known[1] !== row.updated_at;
        if (have == null) need.push(row.key);                                   /* missing on this device: restore */
        else if (first || switched) { if (!known) need.push(row.key); }          /* first meeting: the account's value wins */
        else if (newer && !changedHere) need.push(row.key);                      /* changed on another device */
      });
      m.pull = Date.now();
      if (!need.length) return 0;
      var jobs = [], i;
      for (i = 0; i < need.length; i += 40) jobs.push(fetchKeys(need.slice(i, i + 40)));
      return Promise.all(jobs).then(function (parts) {
        var n = 0;
        parts.forEach(function (rows) {
          rows.forEach(function (row) {
            var raw = JSON.stringify(row.value);
            try { localStorage.setItem(row.key, raw); } catch (e) { return; }
            m.k[row.key] = [hash(raw), row.updated_at]; n++;
          });
        });
        return n;
      });
    });
  }
  function fetchKeys(keys) {
    return A.table('user_state').then(function (t) { return t.select('key,value,updated_at').eq('user_id', uid).in('key', keys); })
      .then(function (r) { if (r.error) throw r.error; return r.data || []; });
  }

  function push(m) {
    var loc = localState(), rows = [];
    Object.keys(loc).forEach(function (k) {
      var h = hash(loc[k]);
      if (!m.k[k] || m.k[k][0] !== h) rows.push({ user_id: uid, key: k, value: parse(loc[k]), _h: h });
    });
    if (!rows.length) return Promise.resolve();
    var jobs = [], i;
    for (i = 0; i < rows.length; i += 25) jobs.push(send(rows.slice(i, i + 25), m));
    return Promise.all(jobs);
  }
  function send(part, m) {
    var body = part.map(function (r) { return { user_id: r.user_id, key: r.key, value: r.value }; });
    return A.table('user_state').then(function (t) { return t.upsert(body, { onConflict: 'user_id,key' }).select('key,updated_at'); }).then(function (r) {
      if (r.error) throw r.error;
      var at = {};
      (r.data || []).forEach(function (row) { at[row.key] = row.updated_at; });
      part.forEach(function (row) { m.k[row.key] = [row._h, at[row.key] || (m.k[row.key] || [])[1] || '']; });
    });
  }

  window.CampusSync = { flush: function () { return round(false); }, pull: function () { return round(true); } };

  function start() {
    round(false);
    setInterval(function () { if (document.visibilityState === 'visible') round(false); }, PUSH_EVERY);
    /* who leaves sends what was learnt here, and who comes back gets what was learnt on another device meanwhile */
    document.addEventListener('visibilitychange', function () { round(false); });
    window.addEventListener('pagehide', function () { round(false); });
  }
  if (document.readyState === 'complete') setTimeout(start, 600);
  else window.addEventListener('load', function () { setTimeout(start, 600); });
})();
