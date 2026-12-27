/* The account page (/account/): the main way into the campus.
   Signed out: sign in with Google, or with a user name and a password. The first sign-in IS the registration: no form and nothing to confirm (the user,
   2026-12-22), the name comes from the Google account (or is the user name) and the person goes straight on to the campus.
   After that: my details, my courses, and the request to join the in-person Apollo course, which goes to the course commanders.
   Everything is read and written through the database functions campus.me / register / request_enrollment (campus/auth.js). */
(function () {
  'use strict';
  var A = App.A, h = App.h, root = document.getElementById('app'), D = window.APP || {};
  var ME = null, editing = false, joining = null;        /* joining = {cohort, enrollment} while the request form is open */
  var wantsJoin = location.hash === '#join';
  /* back from Google without a sign-in: the person pressed "cancel" there, or it answered with an error. The card says so,
     and campus/auth.js clears it from the address. */
  var NOT_IN = /[?&]error=/.test(location.search) || /[#&]error=/.test(location.hash);

  /* Someone who asked for a closed page (a chapter, the campus) is sent here by the materials' door (server/gate.mjs)
     with ?next=<that page>. It is kept for this tab only, survives the trip to Google and back, and once the account
     may open the page (signed in, registered, active) the person continues to it. Only addresses inside this site count. */
  var NEXT_KEY = 'campus-next';
  function readNext() { try { return JSON.parse(sessionStorage.getItem(NEXT_KEY) || 'null'); } catch (e) { return null; } }
  function saveNext(n) { try { if (n) sessionStorage.setItem(NEXT_KEY, JSON.stringify(n)); else sessionStorage.removeItem(NEXT_KEY); } catch (e) { /* private mode */ } }
  function inside(to) {
    if (typeof to !== 'string' || to.charAt(0) !== '/' || /^\/[\/\\]/.test(to) || /^\/account(\/|$)/.test(to)) return false;
    try { return new URL(to, location.origin).origin === location.origin; } catch (e) { return false; }
  }
  (function () {
    var q = /[?&]next=([^&#]*)/.exec(location.search), to = '';
    if (!q) {
      /* the person already went on to that page, and now came to the account page by choice: they stay here. When the door
         sends somebody back, the address always carries ?next= again. */
      var done = readNext();
      if (done && done.tries) saveNext(null);
      return;
    }
    try { to = decodeURIComponent(q[1]); } catch (e) { to = ''; }
    /* back from Google: the address carries the sign-in itself (#access_token=… or ?code=…), which the sign-in library
       reads a moment later. It must stay in the address, and it is not a place in the page that was asked for. */
    var fromGoogle = NOT_IN || /[#&]access_token=/.test(location.hash) || /[?&]code=/.test(location.search);
    if (inside(to)) {
      if (location.hash.length > 1 && !wantsJoin && !fromGoogle) to += location.hash;      /* the browser carries "#topic" over the redirect */
      var was = readNext(), again = was && was.to === to && Date.now() - (was.last || 0) < 20000;
      saveNext({ to: to, at: Date.now(), tries: again ? was.tries || 0 : 0, last: again ? was.last : 0 });
    }
    try {
      if (fromGoogle) history.replaceState(null, '', location.pathname + location.search.replace(/([?&])next=[^&#]*&?/, '$1').replace(/[?&]$/, '') + location.hash);
      else history.replaceState(null, '', location.pathname + (wantsJoin ? '#join' : ''));
    } catch (e) { /* ignore */ }
  })();
  /* A link that invites (#/manage/links): /account/?join=<token>. The token is kept for this tab, survives the trip to Google,
     and after the sign-in the page says who invites, to which courses, and what a manager will see. Nothing happens before the
     person agrees. A visitor is told only that they were invited: the database answers nothing to who is not signed in. */
  var JOIN_KEY = 'campus-join', JOIN = null, INFO = null;
  function joinToken(t) { JOIN = t || null; try { if (t) sessionStorage.setItem(JOIN_KEY, t); else sessionStorage.removeItem(JOIN_KEY); } catch (e) { /* private mode */ } }
  (function () {
    var q = /[?&]join=([0-9a-f]{32})(?=&|#|$)/.exec(location.search);
    if (q) {
      joinToken(q[1]);
      try { history.replaceState(null, '', location.pathname + location.search.replace(/([?&])join=[^&#]*&?/, '$1').replace(/[?&]$/, '') + location.hash); } catch (e) { /* ignore */ }
    } else try { JOIN = sessionStorage.getItem(JOIN_KEY); } catch (e) { /* private mode */ }
  })();
  /* the sign-in card says why the person is here. The buttons of the entry page ask for the campus itself (/), which is not a page that waits */
  /* The in-person system has its own entrance: the course's own address (vercel.json), and every link to one of its screens.
     There the sign-in carries the name of the system and leads into it. The account is the same one (the user, 2026-12-24). */
  var sysAt = window.sysAt, SYSTEM = document.documentElement.classList.contains('sys-door');      /* both from account.html, before the page is painted */
  var WAITING = !!readNext() && readNext().to !== D.root && readNext().to !== new URL(D.root, location.href).pathname;
  var CAMPUS = new URL(D.root + 'maslul/', location.href).pathname;
  function toCampus() { saveNext({ to: CAMPUS + (SYSTEM ? '#/sys' : ''), at: Date.now(), tries: 0, last: 0 }); }
  /* The page has three looks (engine/maslul.css): 'door', the sign-in; 'go', on the way into the campus, where nothing is left to
     do and the camera goes on into the picture of the sign-in; and '', the account itself. The class stands before the page is
     painted (engine/theme.js), so the picture is there from the first moment. */
  var page = document.documentElement, SINCE = 0;        /* SINCE: when the wait began, with the page itself or with a press on it */
  function look(k) {
    page.classList.toggle('way-in', !!k); page.classList.toggle('going', k === 'go');
    if (k && !document.querySelector('.door-v')) document.body.prepend(document.getElementById('view').content.cloneNode(true));
    if (k !== 'go') SINCE = null;
  }
  /* on the way in one line says so, and only when it takes long */
  function onTheWay() {
    var words = root.querySelector('.door');
    if (SINCE == null) SINCE = performance.now();
    [].slice.call(root.children).forEach(function (c) { if (c !== words) c.remove(); });
    if (words) { words.classList.add('gone'); words.setAttribute('inert', ''); }      /* the words of the sign-in go softly */
    look('go'); root.setAttribute('aria-busy', 'true');
    root.appendChild(h('p', { class: 'app-load', role: 'status', style: 'animation-delay:' + Math.round(1300 + SINCE - performance.now()) + 'ms' }, SYSTEM ? 'נכנסים למערכת אפולו…' : 'נכנסים לקמפוס…'));
  }
  /* the campus goes on with the same picture, from where the camera is now (maslul/index.html) */
  function pass(to) {
    var im = document.querySelector('.door-v img'), a = (im && im.getAnimations ? im.getAnimations() : []).filter(function (x) { return x.animationName === 'door-in'; })[0];
    if (to.indexOf(CAMPUS) !== 0) return;
    try { sessionStorage.setItem('campus-in', JSON.stringify({ at: Date.now(), k: Math.round(+(a && a.currentTime) || 0), w: Math.round(performance.now() - SINCE) })); } catch (e) { /* the campus opens without it */ }
  }
  /* true when the page is leaving for the page that was asked for; what to say when that page did not open */
  function goNext() {
    var n = readNext();
    if (!n || !inside(n.to) || Date.now() - n.at > 30 * 60000) { saveNext(null); return false; }
    if ((n.tries || 0) >= 2) {                 /* the door sent the person back twice in a row: stop, and say what to check */
      saveNext(null);
      return h('section', { class: 'card pnl' }, [
        h('h2', {}, 'העמוד לא נפתח'),
        h('p', { class: 'lead' }, 'הכניסה הצליחה, אבל האתר לא הצליח לפתוח את העמוד שביקשת. בדרך כלל זה קורה כשהדפדפן חוסם עוגיות (cookies) לאתר הזה, למשל בגלישה פרטית מחמירה. אחרי שמאפשרים עוגיות לאתר, אפשר לנסות שוב.'),
        h('div', { class: 'f-actions' }, [h('a', { class: 'btn', href: n.to }, 'לנסות שוב')])
      ]);
    }
    if (n.to === new URL(D.root, location.href).pathname) n.to = CAMPUS;      /* the address of the site only sends on to the campus: straight there */
    else if (sysAt(n.to)) n.to = CAMPUS + sysAt(n.to);
    n.tries = (n.tries || 0) + 1; n.last = Date.now(); saveNext(n);
    onTheWay();
    /* the campus does not take part in the change-of-page animation of a phone (engine/feel.js), and a browser reports one
       that is left half way as an error there: so none is started on the way in */
    window.addEventListener('pageswap', function (e) { if (e.viewTransition) e.viewTransition.skipTransition(); });
    var go = function () { pass(n.to); location.replace(n.to); };
    A.door().then(go, go);
    return true;
  }

  function load(force) {
    return A.me(force).then(function (m) { ME = m; draw(); }, function (e) { drawError(e); });
  }
  function took(m) { ME = A.took(m, ME && ME.email); draw(); }
  /* Whoever waits for an answer often stays here until it comes: the staff's, to a request to join the in-person course, or an
     admin's, to the account itself when the registration is by approval. The page asks now and then, and at once when it is looked
     at again, and is drawn again only when the answer came, never over a form that is open or under someone who is writing. */
  var WAIT = 0;
  function answers(m) { return JSON.stringify([m.profile.status, m.registration_mode, (m.enrollments || []).map(function (e) { return [e.id, e.status, e.commander]; })]); }
  function waitAnswer() {
    clearTimeout(WAIT); WAIT = 0;
    if (ME && (ME.profile.status === 'pending' || (ME.enrollments || []).some(function (e) { return e.status === 'requested'; }))) WAIT = setTimeout(askAnswer, 20000);
  }
  function askAnswer() {
    function busy() { return document.hidden || editing || joining || !!document.querySelector('dialog') || /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName); }
    if (!ME || busy()) return waitAnswer();
    clearTimeout(WAIT); WAIT = 0;
    A.me(true).then(function (m) {
      if (!m || !ME || busy() || answers(m) === answers(ME)) return waitAnswer();
      /* let in: on to the page that was asked for, however long ago (goNext() forgets a wish after half an hour), or to the campus */
      if (ME.profile.status === 'pending' && m.profile.status === 'active') { var n = readNext(); if (n) { n.at = Date.now(); saveNext(n); } else if (!wantsJoin) toCampus(); }
      ME = m; draw();
    }, waitAnswer);
  }
  document.addEventListener('visibilitychange', function () { if (WAIT && !document.hidden) askAnswer(); });
  function mail() { return A.mail(ME.email); }          /* the address, or the user name of an account that has one */
  function first(name) { return String(name || '').trim().split(/\s+/)[0] || ''; }

  function draw() {
    function say(node) { App.clear(root); look(''); root.appendChild(node); }
    root.removeAttribute('aria-busy');
    if (!ME) { App.clear(root); look('door'); root.appendChild(signedOut()); return; }
    var p = ME.profile, next;
    if (p.status === 'blocked') return say(message('הגישה נחסמה', 'הגישה של החשבון ' + mail() + ' לקמפוס נחסמה. לשאלות אפשר לפנות לצוות הקורס.'));
    if (JOIN) return invited();
    if (!p.registered_at) {
      if (p.status === 'pending' && ME.registration_mode === 'invite') return say(message('ההרשמה בהזמנה בלבד', 'כרגע נרשמים לקמפוס רק בהזמנה. החשבון ' + mail() + ' עוד לא הוזמן. אם זה החשבון שלך בקורס, צוות הקורס יכול להוסיף אותו.'));
      return enter();
    }
    if (p.status === 'pending') { say(ME.registration_mode === 'open' ? opened() : pending()); return waitAnswer(); }
    next = goNext(); if (next === true) return;
    App.clear(root); look(''); if (next) root.appendChild(next);
    home();
  }

  /* the invitation, read once, and the person's answer to it */
  function invited() {
    var t = JOIN;
    function on(to) { joinToken(null); INFO = null; if (to) saveNext({ to: to, at: Date.now(), tries: 0, last: 0 }); }
    if (!INFO) {
      App.clear(root); look(''); root.appendChild(h('p', { class: 'app-load', role: 'status' }, 'פותחים את ההזמנה…'));
      A.rpc('link_info', { p_token: t }).then(function (r) { INFO = r || { state: 'none' }; draw(); }, function (e) { if (e && e.code === 'PGRST202') { on(); draw(); } else drawError(e); });
      return;
    }
    var i = INFO, names = (i.courses || []).map(function (c) { return c.title; });
    App.clear(root); look('');
    if (i.state !== 'open') {
      if (i.state === 'used') { on(CAMPUS); return draw(); }
      var go = h('button', { class: 'btn', type: 'button' }, 'להמשיך לקמפוס');
      go.addEventListener('click', function () { on(CAMPUS); draw(); });
      root.appendChild(h('section', { class: 'card pnl', id: 'join' }, [h('h2', {}, 'הקישור כבר לא פעיל'), h('p', { class: 'lead' }, 'אפשר לבקש קישור חדש ממי ששלח לך אותו.'), h('div', { class: 'f-actions' }, [go])]));
      return;
    }
    var yes = h('button', { class: 'btn', type: 'button', 'data-join': '' }, 'להצטרף'), no = h('button', { class: 'btn ghost', type: 'button' }, 'לא להצטרף');
    yes.addEventListener('click', function () {
      App.run(yes, function () {
        return A.rpc('link_join', { p_token: t }).then(function (r) {
          var c = (r && r.courses) || [];
          on(CAMPUS + (c.length === 1 && typeof c[0] === 'string' ? '#/course/' + c[0] : ''));
          return load(true);
        });
      });
    });
    no.addEventListener('click', function () { on(); draw(); });
    root.appendChild(h('section', { class: 'card pnl', id: 'join' }, [
      h('h2', {}, i.by ? i.by + ' מזמין/ה אותך לקמפוס' : 'הוזמנת לקמפוס'),
      names.length ? h('p', { class: 'lead' }, (names.length === 1 ? 'הקורס שייפתח לך: ' : 'הקורסים שייפתחו לך: ') + names.join(', ') + '.') : null,
      i.manager ? h('p', {}, 'בהצטרפות נכנסים לרשימה של ' + i.manager + ', שיכול/ה לראות את השם, המייל, ההתקדמות והתוצאה הטובה ביותר שלך בכל מבחן תרגול. את התשובות עצמן לא רואים.') : null,
      h('div', { class: 'f-actions' }, [yes, no]), h('p', { class: 'muted small' }, ['נכנסת עם ', h('bdi', {}, mail()), '.'])
    ]));
  }

  /* The first sign-in: the account is registered by itself and the person goes on to the page that was asked for, or to
     the campus. Whoever signed in while there was still a form and never sent it gets in the same way. */
  function enter() {
    var p = ME.profile;
    onTheWay();
    A.rpc('register', { p_full_name: p.full_name || p.display_name || '', p_phone: p.phone || '', p_org: {}, p_accept: false }).then(function (m) {
      if (!m.profile.registered_at) throw new Error('not registered');          /* never in a loop, whatever the server answers */
      if (m.profile.status === 'active' && !wantsJoin && !readNext()) toCampus();
      took(m);
    }).catch(drawError);
  }

  function signedOut() {
    return h('div', { class: 'door' }, [
      App.signInCard({
        title: JOIN ? 'הוזמנת לקמפוס חלל' : SYSTEM ? 'כניסה למערכת' : WAITING ? 'כדי לפתוח את העמוד צריך להיכנס' : 'כניסה לקמפוס',
        /* A visitor cannot know whether the registration is open or by approval (docs/access.md), and an admin changes it with one
           press: the line is true in both. */
        text: NOT_IN ? 'הכניסה עם Google לא הושלמה. אפשר לנסות שוב.' : JOIN ? 'אחרי הכניסה רואים מי הזמין אותך ולאילו קורסים, ואז מחליטים.' : SYSTEM ? 'לחניכים ולסגל של הקורס הפרונטלי. מי שכבר נרשם לקמפוס נכנס עם אותו חשבון.' : 'בכניסה הראשונה נפתח לך חשבון, בלי טופס הרשמה.',
        foot: 'נשמרים השם והמייל מחשבון Google. לא כותבים באתר מידע מסווג.',
        footUser: 'נשמרים השם והמייל מחשבון Google, או שם המשתמש. לא כותבים באתר מידע מסווג.',
        onUser: function () { if (!wantsJoin && !JOIN && !readNext()) toCampus(); root.setAttribute('aria-busy', 'true'); return load(true); }
      }),
      h('p', { class: 'agree' }, [SYSTEM ? 'בכניסה למערכת מסכימים ל' : 'בכניסה לקמפוס מסכימים ל', legal('terms', 'תנאי השימוש'), ' ול', legal('privacy', 'מדיניות הפרטיות'), '.']),
      privacy(false)
    ]);
  }

  function message(title, text) {
    return h('section', { class: 'card pnl' }, [h('h2', {}, title), h('p', { class: 'lead' }, text), outRow()]);
  }

  /* The account waits for an admin. One that was opened with a user name has no other name yet, and nobody can tell from it who
     asks to come in: the full name can be written here. Nothing is held up by it. */
  function pending() {
    var box = h('section', { class: 'card pnl', id: 'pending' }, [
      h('h2', {}, 'ההרשמה התקבלה'),
      h('p', { class: 'lead' }, 'החשבון שלך מחכה לאישור של מנהלי הקמפוס. ברגע שיאשרו אותו, ' + (SYSTEM ? 'מערכת אפולו תיפתח' : 'הקמפוס ייפתח') + ' כאן לבד. אפשר גם לסגור את העמוד ולחזור אחר כך.')
    ]);
    if (nameless() && ME.registration_mode === 'approval') {
      var who = App.form(nameField('כך מנהלי הקמפוס ידעו מי מבקש להיכנס.')), put = h('button', { class: 'btn', type: 'submit' }, 'לשלוח את השם');
      var f = h('form', { class: 'f', novalidate: true }, [who.nodes, h('div', { class: 'f-actions' }, [put])]);
      f.addEventListener('submit', function (ev) {
        ev.preventDefault(); var ans = who.read(); if (!ans) return;
        App.run(put, function () { return putName(ans.full_name).then(function (m) { took(m); App.toast('השם נשלח למנהלי הקמפוס.', 'ok'); }, function (e) { who.mark('full_name', e.text); }); });
      });
      box.appendChild(f);
    }
    box.appendChild(h('div', { class: 'leave' }, [h('p', { class: 'muted small' }, ['נכנסת עם ', h('bdi', {}, mail()), '.']), outRow()]));
    return box;
  }
  /* An account that was opened with a user name has no other name yet, and whoever has to approve it must know who is asking: the
     full name is asked for there, once. Whoever signed in with Google brings a name along and is not asked. */
  function nameless() { return (ME.profile.full_name || ME.profile.display_name || '') === mail(); }
  function nameField(help) { return [{ key: 'full_name', label: 'שם מלא', required: true, max: 80, autocomplete: 'name', help: help }]; }
  function putName(name) { return A.rpc('register', { p_full_name: name, p_phone: ME.profile.phone || '', p_org: ME.profile.org || {}, p_accept: false }); }

  /* An account that registered while every registration waited for an admin, and the registration has been opened
     since: nobody has to approve it any more. campus.register lets a waiting account in when the mode is "open", so one
     press sends the details the account already has, and the campus opens. Nothing is asked again, unless a detail the
     form asks for today is missing: then the form itself is shown, and saving it lets the account in. */
  function opened() {
    var p = ME.profile, box = h('section', { class: 'card pnl' });
    var go = h('button', { class: 'btn', type: 'button', 'data-enter': '' }, 'להיכנס לקמפוס');
    go.addEventListener('click', function () {
      App.run(go, function () {
        return A.rpc('register', { p_full_name: p.full_name || p.display_name || '', p_phone: p.phone || '', p_org: p.org || {}, p_accept: false }).then(function (m) {
          took(m);
          if (m.profile.status === 'active') App.toast('ברוכים הבאים לקמפוס.', 'ok');
        }, function () {
          App.clear(box);
          [h('h2', {}, 'נשאר לעדכן את הפרטים'), h('p', { class: 'lead' }, 'אחד הפרטים חסר או לא מתאים לטופס של היום. מעדכנים, שומרים, והקמפוס נפתח.'),
            detailsForm(), outRow()].forEach(function (n) { box.appendChild(n); });
        });
      });
    });
    [h('h2', {}, 'ההרשמה לקמפוס נפתחה'),
      h('p', { class: 'lead' }, 'מאז שנרשמת כבר לא צריך אישור של מנהלי הקמפוס. הפרטים שלך שמורים, ונשאר רק להיכנס.'),
      h('div', { class: 'f-actions' }, [go]), outRow()].forEach(function (n) { box.appendChild(n); });
    return box;
  }

  function outRow() {
    var out = h('button', { class: 'btn ghost sm', type: 'button' }, 'יציאה מהחשבון');
    var other = h('button', { class: 'btn ghost sm', type: 'button' }, 'כניסה עם חשבון אחר');
    out.addEventListener('click', function () { App.run(out, function () { return A.signOut(); }); });
    other.addEventListener('click', function () { App.run(other, function () { return A.signIn({ other: true }); }); });
    return h('div', { class: 'f-actions' }, [out, other]);
  }
  function drawError(e) {
    App.clear(root); root.removeAttribute('aria-busy'); look('');
    var again = h('button', { class: 'btn', type: 'button' }, 'לנסות שוב');
    again.addEventListener('click', function () { App.clear(root).appendChild(h('p', { class: 'app-load' }, 'טוען…')); load(true); });
    root.appendChild(h('section', { class: 'card pnl' }, [h('h2', {}, 'החשבון לא נטען'), h('p', { class: 'lead' }, (e && e.text) || A.explain(e)), h('div', { class: 'f-actions' }, [again]), h('div', { style: 'margin-top:12px' }, outRow())]));
  }

  /* ---------- editing my details ---------- */
  function detailsForm() {
    var p = ME.profile, guess = p.full_name || (/\s/.test(p.display_name || '') ? p.display_name : '');
    var base = App.form([
      { key: 'full_name', label: 'שם מלא', required: true, max: 80, autocomplete: 'name' },
      { key: 'phone', label: 'טלפון נייד (לא חובה)', max: 20, input: 'tel', inputmode: 'tel', autocomplete: 'tel', dir: 'ltr', placeholder: '0501234567' }
    ], { full_name: guess, phone: p.phone });
    var org = App.form(ME.forms.profile, p.org || {});
    var save = h('button', { class: 'btn', type: 'submit' }, 'לשמור');
    var cancel = h('button', { class: 'btn ghost', type: 'button' }, 'ביטול');
    cancel.addEventListener('click', function () { editing = false; draw(); });
    var f = h('form', { class: 'f', novalidate: true }, [
      h('div', { class: 'f-two' }, base.nodes),
      org.nodes.length ? h('div', { class: 'f-two' }, org.nodes) : null,
      h('div', { class: 'f-actions' }, [save, cancel])
    ]);
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var b = base.read(), o = org.read();
      if (!b || !o) return;
      App.run(save, function () {
        return A.rpc('register', { p_full_name: b.full_name, p_phone: b.phone || '', p_org: o, p_accept: false }).then(function (m) {
          editing = false; took(m);
          App.toast('הפרטים עודכנו.', 'ok');
        }, function (e) {
          if (/invalid phone/.test(e.message)) base.mark('phone', e.text);
          else if (/invalid name/.test(e.message)) base.mark('full_name', e.text);
          else App.formError(e, [org]);
        });
      });
    });
    return f;
  }

  /* ---------- the signed-in home ---------- */
  function home() {
    var p = ME.profile, name = p.full_name || p.display_name || '';
    root.appendChild(h('div', { class: 'hello' }, [
      h('div', { class: 'ava-i', 'aria-hidden': 'true' }, App.initials(name)),
      h('div', {}, [h('h1', {}, 'שלום, ' + first(name)), h('p', {}, [h('bdi', {}, mail())])])
    ]));
    if (wantsJoin && !joining) {
      wantsJoin = false;
      var open = openCohorts();
      if (open.length) joining = { cohort: open[0].id, enrollment: null };
    }
    root.appendChild(courses());
    if (joining) { var jf = joinForm(); root.appendChild(jf); setTimeout(function () { jf.scrollIntoView({ block: 'start' }); }, 60); }
    if (ME.is_admin || commandStaff().length) root.appendChild(staffPanel());
    root.appendChild(myDetails());
    root.appendChild(privacy(true));
    root.appendChild(h('div', { class: 'leave' }, outRow()));
    waitAnswer();
  }

  /* the cohorts where this person is a commander or senior staff (a lecturer has no commanders' system) */
  function commandStaff() { return (ME.staff || []).filter(function (s) { return s.role === 'lead' || s.role === 'commander'; }); }
  function staffRoleIn(cohort) { var s = (ME.staff || []).filter(function (x) { return x.cohort_id === cohort; })[0]; return s && s.role; }
  function openCohorts() {
    var mine = {};
    (ME.enrollments || []).forEach(function (e) { mine[e.cohort_id] = 1; });
    return (ME.cohorts || []).filter(function (c) { return !mine[c.id]; });
  }
  /* the join request asks for the role alone since 21.12.2026; the wording follows the form, in case a field is added to it */
  function asksMore() { return ((ME && ME.forms && ME.forms.enroll) || []).length > 0; }
  function formIncomplete(e) {
    return (ME.forms.enroll || []).some(function (f) { return f.required && (e.answers || {})[f.key] == null; });
  }

  /* [Apollo adaptation] A trainee of the in-person course learns Apollo in the course system only (the user, 2026-12-20:
     trainees and self-learners are two separate audiences, and the staff see only the record of the system). The staff,
     an admin and who is responsible for the digital course keep the row of the digital courses. The same rule as away()
     in maslul/app.js, with the name and the line the campus gives the system there (systems()). */
  function traineeOnly() {
    var z = ME.campus || {};
    return (ME.enrollments || []).some(function (e) { return e.status === 'approved'; }) && !ME.is_admin && !(ME.staff || []).length && (z.owner_of || []).indexOf('apollo') < 0;
  }
  function courses() {
    var list = h('div', { class: 'rows' }), sys = traineeOnly();
    list.appendChild(h('a', { class: 'row', href: D.root + (sys ? 'maslul/#/sys' : 'maslul/#/') }, [
      h('span', { class: 'row-t' }, sys
        ? [h('b', {}, 'מערכת אפולו'), h('small', {}, 'המערכת של הקורס שלך: לוח הזמנים, הנוכחות והתרגול של הקורס')]
        : [h('b', {}, 'הקורסים הדיגיטליים'), h('small', {}, 'לימוד עצמי בקצב שלך, פתוח לכל הרשומים')]),
      h('span', { class: 'row-go', 'aria-hidden': 'true' })]));
    (ME.enrollments || []).forEach(function (e) { list.appendChild(enrollment(e)); });
    var open = openCohorts(), none = !(ME.enrollments || []).length;
    var foot = null;
    if (open.length && !joining) {
      var b = h('button', { class: none ? 'btn' : 'btn ghost', type: 'button' }, 'בקשת הצטרפות לקורס אפולו הפרונטלי');
      b.addEventListener('click', function () { joining = { cohort: open[0].id, enrollment: null }; draw(); });
      foot = h('div', { class: 'f-actions', style: 'margin-top:20px' }, [b]);
    } else if (!open.length && none) {
      foot = h('p', { class: 'muted small', style: 'margin:12px 0 0' }, 'כרגע אין מחזור של הקורס הפרונטלי שפתוח לבקשות הצטרפות.');
    }
    return h('section', { class: 'card pnl' }, [
      h('h2', {}, 'הקורסים'),
      h('p', { class: 'lead' }, none ? 'הקורסים הדיגיטליים פתוחים לך כבר עכשיו. לקורס הפרונטלי שולחים בקשה, ומפקדי הקורס מאשרים אותה.' : 'כאן רואים את מצב ההצטרפות לקורס הפרונטלי.'),
      list, foot]);
  }

  function enrollment(e) {
    var st = App.ENR[e.status] || [e.status, ''], kids = [], acts = [], role = e.requested_role || 'trainee', staffReq = role !== 'trainee';
    kids.push(h('div', { class: 'enr-h' }, [h('b', {}, e.cohort), staffReq && e.status !== 'staff' ? h('span', { class: 'chip' }, App.ROLE[role]) : null, h('span', { class: 'chip ' + st[1] }, st[0])]));
    function act(label, cls, fn) { var b = h('button', { class: 'btn sm ' + (cls || 'ghost'), type: 'button' }, label); b.addEventListener('click', function () { fn(b); }); acts.push(b); }
    function link(label, href, cls) { acts.push(h('a', { class: 'btn sm ' + (cls || 'ghost'), href: href }, label)); }
    function edit() { joining = { cohort: e.cohort_id, enrollment: e }; draw(); }
    if (e.status === 'requested') {
      kids.push(h('p', {}, staffReq
        ? 'בקשה להצטרף לסגל הקורס בתפקיד ' + App.ROLE[role] + '. נשלחה ב-' + App.fmtStamp(e.updated_at || e.created_at) + ' ומחכה לאישור של מנהלי הקורס.'
        : 'הבקשה נשלחה ב-' + App.fmtStamp(e.updated_at || e.created_at) + ' ומחכה לאישור של מפקדי הקורס.'));
      act(asksMore() ? 'לעדכן את הפרטים' : 'לעדכן את הבקשה', 'ghost', edit);
      act('לבטל את הבקשה', 'ghost', function (b) {
        App.ask({ title: 'לבטל את הבקשה?', text: 'אפשר יהיה לשלוח בקשה חדשה בכל רגע.', ok: 'לבטל את הבקשה', no: 'להשאיר' }).then(function (yes) {
          if (yes) App.run(b, function () { return A.rpc('withdraw_enrollment', { p_enrollment: e.id }).then(function (m) { took(m); App.toast('הבקשה בוטלה.'); }); });
        });
      });
    } else if (e.status === 'approved') {
      kids.push(h('p', {}, ['הבקשה אושרה, ומערכת הקורס פתוחה לך.', e.commander ? ' המפקד/ת האישי/ת שלך: ' + e.commander + '.' : '']));
      if (formIncomplete(e)) kids.push(h('div', { class: 'note-box warn' }, 'חסרים פרטים שמפקדי הקורס צריכים. כדאי להשלים אותם עכשיו.'));
      link('למערכת הקורס', D.root + 'maslul/#/sys', '');
      if (e.attendance_on) link('נוכחות', D.root + 'maslul/#/sys/checkin');
      link('לוח הזמנים', D.root + 'maslul/#/sys/schedule');
      act(formIncomplete(e) ? 'להשלים פרטים' : asksMore() ? 'לעדכן את הפרטים' : 'הסכמה לבדיקת מיקום', 'ghost', edit);
    } else if (e.status === 'staff') {
      var sr = staffRoleIn(e.cohort_id) || role;
      kids.push(h('p', {}, 'הבקשה אושרה. את/ה בסגל הקורס בתפקיד ' + (App.STAFF[sr] || App.ROLE[sr] || sr) + '.'));
      if (sr === 'lead' || sr === 'commander') link('למערכת המפקדים', D.root + 'maslul/#/sys/staff', '');
      else link('למערכת הקורס', D.root + 'maslul/#/sys', '');
      link('לוח הזמנים', D.root + 'maslul/#/sys/schedule');
    } else if (e.status === 'rejected') {
      kids.push(h('p', {}, ['הבקשה לא אושרה.', e.decision_note ? ' ההסבר של מפקדי הקורס: ' + e.decision_note : '']));
      act('לשלוח בקשה מחדש', '', edit);
    } else if (e.status === 'withdrawn') {
      kids.push(h('p', {}, 'ביטלת את הבקשה.'));
      act('לשלוח בקשה שוב', '', edit);
    } else if (e.status === 'removed') {
      kids.push(h('p', {}, ['סגל הקורס סגר את ההרשמה הזו.', e.decision_note ? ' ' + e.decision_note : '', ' לפרטים אפשר לפנות למפקדי הקורס.']));
    }
    if (acts.length) kids.push(h('div', { class: 'f-actions' }, acts));
    return h('div', { class: 'enr' }, kids);
  }

  /* ---------- the request to join the in-person course ---------- */
  function joinForm() {
    var e = joining.enrollment, open = openCohorts();
    var cohorts = e ? [{ id: e.cohort_id, name: e.cohort }] : open;
    var pick = cohorts.length > 1 ? h('select', { class: 'in', id: 'join-cohort' }, cohorts.map(function (c) {
      return h('option', { value: c.id, selected: c.id === joining.cohort }, c.name + (c.starts_on ? ', מתחיל ב-' + App.fmtDay(c.starts_on) : ''));
    })) : null;
    /* the role: chosen freely until the request is approved; after that only the course staff change it */
    var role = joining.role || (e && e.requested_role) || 'trainee', locked = !!(e && e.status === 'approved');
    var defs = (ME.forms.enroll || []).map(function (d) { var c = {}; for (var k in d) c[k] = d[k]; c.base = !!d.required; return c; });
    var fm = App.form(defs, e ? e.answers : {});
    var asked = !locked && nameless(), who = App.form(asked ? nameField('השם שמפקדי הקורס יראו ליד הבקשה.') : []);
    var consent = h('input', { type: 'checkbox', checked: !!(e && e.location_consent) });
    var consentRow = h('label', { class: 'f-check' }, [consent, h('span', {}, [h('b', {}, 'אני מסכים/ה לבדיקת מיקום בזמן סימון נוכחות'),
        'בלחיצה על "אני כאן" הדפדפן שולח את המיקום פעם אחת, והמערכת בודקת אם הוא באזור הבסיס. נשמרת רק התשובה, כן או לא. המיקום עצמו לא נשמר, ואין מעקב רציף. בלי ההסכמה, המפקד/ת מסמנ/ת את הנוכחות שלך ידנית, ואפשר לשנות את הבחירה בכל רגע.'])]);
    var roleNote = h('div', { class: 'note-box', hidden: true });
    var roles = locked ? null : h('fieldset', { class: 'roles' }, [h('legend', {}, 'התפקיד שלי בקורס')].concat(['trainee', 'commander', 'lecturer', 'lead'].map(function (k) {
      var r = h('input', { type: 'radio', name: 'join-role', value: k, checked: k === role });
      r.addEventListener('change', function () { if (r.checked) { role = k; joining.role = k; fit(); } });
      return h('label', { class: 'role-o' }, [r, h('span', {}, [h('b', {}, App.ROLE[k]), h('small', {}, App.ROLE_HELP[k])])]);
    })));
    /* a trainee fills the whole form and may agree to the location check; staff roles skip both */
    function fit() {
      var trainee = role === 'trainee';
      fm.fields.forEach(function (x) { x.def.required = x.def.base && trainee; var star = x.node.querySelector('label .req'); if (star) star.hidden = !x.def.required; if (!trainee) x.mark(''); });
      consentRow.hidden = !trainee;
      roleNote.hidden = trainee;
      roleNote.textContent = trainee ? '' : 'בקשה להצטרף לסגל מאשרים מנהלי הקורס. ' + (role === 'lecturer'
        ? 'מרצה רואה את לוח הזמנים ואת חומרי הקורס, בלי מידע אישי על חניכים.'
        : 'אחרי האישור נפתחת לך מערכת המפקדים, לפי התפקיד.') + (asksMore() ? ' השדות למטה לא חובה.' : '');
    }
    var send = h('button', { class: 'btn', type: 'submit' }, e && (e.status === 'requested' || e.status === 'approved') ? 'לשמור' : 'לשלוח בקשה');
    var cancel = h('button', { class: 'btn ghost', type: 'button' }, 'ביטול');
    cancel.addEventListener('click', function () { joining = null; draw(); });
    var f = h('form', { class: 'f', novalidate: true }, [
      pick ? h('div', { class: 'f-row' }, [h('label', { for: 'join-cohort' }, 'מחזור'), pick]) : null,
      who.nodes, roles, roleNote,
      asksMore() ? h('div', { class: 'f-two' }, fm.nodes.filter(function (n, i) { return (ME.forms.enroll[i].type || 'text') !== 'textarea'; })) : null,
      fm.nodes.filter(function (n, i) { return ME.forms.enroll[i].type === 'textarea'; }),
      consentRow,
      h('div', { class: 'f-actions' }, [send, cancel])
    ]);
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ans = fm.read(), mine = who.read(); if (!ans || !mine) return;
      var cohort = pick ? pick.value : cohorts[0].id;
      App.run(send, function () {
        return (asked ? putName(mine.full_name) : Promise.resolve()).then(function () {
          return A.rpc('request_enrollment', { p_cohort: cohort, p_answers: ans, p_location_consent: role === 'trainee' && consent.checked, p_role: role });
        }).then(function (m) {
          var was = e && e.status; joining = null; took(m);
          App.toast(was === 'requested' || was === 'approved' ? 'הפרטים עודכנו.' : role === 'trainee' ? 'הבקשה נשלחה למפקדי הקורס.' : 'הבקשה נשלחה למנהלי הקורס.', 'ok');
        }, function (err) { if (/invalid name/.test(err.message)) who.mark('full_name', err.text); else App.formError(err, [fm]); });
      });
    });
    fit();
    return h('section', { class: 'card pnl', id: 'join' }, [
      h('h2', {}, !e ? 'בקשת הצטרפות לקורס אפולו הפרונטלי' : asksMore() ? 'הפרטים שלי בקורס ' + e.cohort : e.status === 'approved' ? 'בדיקת המיקום בקורס ' + e.cohort : 'הבקשה שלי לקורס ' + e.cohort),
      h('p', { class: 'lead' }, e && e.status === 'approved'
        ? (asksMore() ? 'הפרטים האלה מוצגים למפקדי הקורס שלך.' : 'כאן משנים את ההסכמה לבדיקת מיקום בזמן סימון נוכחות.')
        : e && e.status === 'requested' ? 'הבקשה מחכה לאישור, ועד אז אפשר לשנות אותה כאן.'
        : (asked ? 'כותבים שם מלא, ' : '') + 'בוחרים תפקיד' + (asksMore() ? ', ממלאים את הפרטים' : '') + ' ושולחים. הבקשה מגיעה למפקדי הקורס, ואחרי האישור נפתחים לך לוח הזמנים ושאר המערכת.'),
      f]);
  }

  function staffPanel() {
    var rows = [h('a', { class: 'row', href: D.root + 'maslul/#/sys/staff' }, [
      h('span', { class: 'row-t' }, [h('b', {}, 'מערכת המפקדים'), h('small', {}, ME.is_admin ? 'בקשות, חניכים, נוכחות, סגל והרשאות' : commandStaff().map(function (s) { return s.cohort + ': ' + (App.STAFF[s.role] || s.role); }).join(', '))]),
      h('span', { class: 'row-go', 'aria-hidden': 'true' })])];
    if (ME.is_admin) rows.push(h('a', { class: 'row', href: D.root + 'maslul/#/sys/admin' }, [
      h('span', { class: 'row-t' }, [h('b', {}, 'לוח הבקרה למפתחים'), h('small', {}, 'מצב המערכת, שימוש ותקלות')]),
      h('span', { class: 'row-go', 'aria-hidden': 'true' })]));
    return h('section', { class: 'card pnl' }, [h('h2', {}, 'סגל וניהול'), h('div', { class: 'rows', style: 'margin-top:10px' }, rows)]);
  }

  function myDetails() {
    var p = ME.profile;
    if (editing) return h('section', { class: 'card pnl' }, [h('h2', {}, 'הפרטים שלי'), h('div', { style: 'margin-top:12px' }, detailsForm())]);
    var dl = h('dl', { class: 'kv' }, [h('dt', {}, 'שם מלא'), h('dd', {}, p.full_name || '')]);
    if (p.phone) { dl.appendChild(h('dt', {}, 'טלפון')); dl.appendChild(h('dd', {}, h('bdi', {}, p.phone))); }
    (ME.forms.profile || []).forEach(function (f) {
      var v = (p.org || {})[f.key];
      if (v != null && v !== '') { dl.appendChild(h('dt', {}, f.label)); dl.appendChild(h('dd', {}, String(v))); }
    });
    var named = A.isUser(ME.email);
    dl.appendChild(h('dt', {}, named ? 'שם משתמש' : 'חשבון Google')); dl.appendChild(h('dd', {}, h('bdi', {}, mail())));
    if (named) { dl.appendChild(h('dt', {}, 'סיסמה')); dl.appendChild(h('dd', {}, passwordRow())); }
    var b = h('button', { class: 'btn ghost sm', type: 'button' }, 'עריכה');
    b.addEventListener('click', function () { editing = true; draw(); });
    return h('section', { class: 'card pnl' }, [h('div', { class: 'pnl-h' }, [h('h2', {}, 'הפרטים שלי'), b]), dl]);
  }

  /* an account with a user name changes its password here (also after an admin gave it a temporary one) */
  var changing = location.hash === '#password';
  function passwordRow() {
    var box = h('div', { id: 'password' });
    function paint() {
      App.clear(box);
      if (!changing) {
        var open = h('button', { class: 'btn ghost sm', type: 'button' }, 'החלפת סיסמה');
        open.addEventListener('click', function () { changing = true; paint(); box.querySelector('.in').focus(); });
        return box.appendChild(open);
      }
      var pw = App.passField('סיסמה חדשה', 'new-password'), msg = h('p', { class: 'f-err', role: 'alert', hidden: true });
      var save = h('button', { class: 'btn sm', type: 'submit' }, 'לשמור'), no = h('button', { class: 'btn ghost sm', type: 'button' }, 'ביטול');
      no.addEventListener('click', function () { changing = false; paint(); });
      var f = h('form', { class: 'f', novalidate: true }, [pw.node, h('p', { class: 'f-help' }, '8 תווים לפחות.'), msg, h('div', { class: 'f-actions' }, [save, no])]);
      f.addEventListener('submit', function (ev) {
        ev.preventDefault(); msg.hidden = true;
        function bad(t) { msg.textContent = t; msg.hidden = false; pw.input.focus(); }
        if (pw.input.value.length < 8) return bad(A.explain({ message: 'account: password_short' }));
        App.run(save, function () { return A.setPassword(pw.input.value).then(function () { changing = false; paint(); App.toast('הסיסמה הוחלפה.', 'ok'); }, function (e) { bad(e.text); }); });
      });
      box.appendChild(f);
    }
    paint();
    return box;
  }

  /* the two documents (campus/legal/): a link, never a box to tick */
  function legal(name, text) { return h('a', { href: D.root + name + '/' }, text); }
  function privacy(signedIn) {
    return h('details', { class: 'card pnl' }, [
      h('summary', {}, 'מה נשמר עליי, ומי רואה את זה'),
      h('ul', {}, [
        h('li', {}, 'השם וכתובת המייל של חשבון Google, או שם המשתמש, וטלפון אם הוספת. רואים אותם מנהלי הקמפוס. סיסמה נשמרת מוצפנת, ואף אחד לא רואה אותה.'),
        /* these two lines, and the one on a course in a classroom below, are word for word the lines of the list in the
           settings of the app (PRIVACY in maslul/app.js): keep them alike (tools/e2e_accounts.mjs compares them) */
        h('li', {}, 'אחראי/ת של קורס דיגיטלי רואה את השם, המייל וההתקדמות של מי שרשום לקורס שלו או ביקש גישה אליו, ולא יותר.'),
        h('li', {}, 'מנהל/ת שצורפת לרשימה שלו/ה רואה את השם, המייל, ההתקדמות בקורסים הדיגיטליים, ימי הלימוד האחרונים, הרצף, והתוצאה הטובה ביותר בכל מבחן תרגול. את התשובות עצמן לא רואים. מי המנהלים שלך כתוב ב"ההתקדמות שלי".'),
        h('li', {}, 'מנהל/ת יכולים לקבוע לך תאריך יעד לקורס ולשלוח הודעה בתוך הקמפוס. רואים אותם מי ששלח ומנהלי הקמפוס, וגם אם ההודעה נקראה.'),
        h('li', {}, 'בקשת הצטרפות לקורס פרונטלי: התפקיד שביקשת' + (asksMore() ? ' ומה שמילאת בה' : '') + '. רואים אותה מפקדי הקורס.'),
        h('li', {}, 'אחרי אישור לקורס פרונטלי: המפקד/ת האישי/ת והסגל הבכיר רואים את כל התוצאות, גם של התרגול היומי, את ההתקדמות ואת הנוכחות, ונעזרים בהן בהערכה. אף תוצאה אינה ציון רשמי בקורס. הם יכולים גם לרשום הערות, כמו פטורים ואישורים, ולתת מועד נוסף למבחן, עם הסיבה לכך.'),
        h('li', {}, 'נוכחות: נשמר רק אם סומנת באזור הבסיס ומתי. המיקום עצמו לא נשמר, ואין מעקב אחרי המיקום שלך.'),
        h('li', {}, 'ההתקדמות בלמידה נשמרת בחשבון כדי שתעבור איתך בין מכשירים. השיחות עם ריקי נשארות במכשיר.'),
        h('li', {}, 'אין במערכת מידע מסווג, ואסור להזין כזה.'),
        h('li', {}, signedIn ? 'למחיקת החשבון והמידע שנשמר עליו פונים למנהלי הקמפוס.' : 'אפשר לבקש ממנהלי הקמפוס למחוק את החשבון והמידע בכל רגע.')
      ]),
      signedIn ? h('p', { class: 'small' }, [legal('privacy', 'מדיניות הפרטיות המלאה'), ' ו', legal('terms', 'תנאי השימוש')]) : null
    ]);
  }

  window.addEventListener('hashchange', function () { if (location.hash === '#join' && ME && ME.profile.registered_at) { wantsJoin = true; draw(); } });
  if (page.classList.contains('going')) onTheWay();
  load(false);
})();
