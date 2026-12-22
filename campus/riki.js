/* Riki: the learner teaches a topic to a virtual student. Riki starts with the topic's common misconceptions, asks, writes what she
   understood in her notebook, and at the end answers a short quiz only from that notebook. A separate judge reads the whole talk and
   decides which of her mistakes the learner's own words fixed. The result is an understanding level per topic that rises over time,
   plus the gaps, each linked to the section of the chapter that explains it.

   Two modes:
   - "ai": the AI service (supabase/functions/riki) plays Riki and the judge. It holds the API key; this page never sees one.
     The service answers only a signed-in, registered account: every call carries the account's sign-in token (campus/auth.js),
     and the daily quota is counted per account. A visitor who is not signed in is offered the sign-in, and can still use:
   - "self": no service (not signed in, not set up yet, offline, or the daily quota is used). Riki asks scripted questions built
     from the same mistakes, and the learner checks their own answers against the right explanation. Stored separately, marked as self-check.

   Progress: localStorage campus:course:<course>:riki = { v:1, topics: { "<chapter id>/<topic id>": {
     best (0..1, AI only), self (0..1, last self-check), n, proven (ISO time), last: {...}, hist: [{d, score, holes:[fixed,total], quiz:[ok,total], persona, mode, pass}], gaps: [{kind, text, anchor}] } } }
   The progress page and the admin dashboard read this key. Contract in docs/riki.md. */
(function () {
  'use strict';
  var D = JSON.parse(document.getElementById('riki-data').textContent);
  var raw = Campus.raw, CID = D.course.id;
  function el(tag, attrs, kids) { return Campus.el(tag, attrs, kids == null ? kids : [].concat(kids).filter(function (k) { return k != null && k !== false; })); }
  Campus.boot({ meta: { id: 'riki-' + CID, course_id: CID } });
  var root = document.getElementById('riki'), KEY = 'campus:course:' + CID + ':riki';
  var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN_TURNS = D.minTurns || 3, PASS = D.pass || { holes: 0.6, quiz: 0.75 };
  var backend = { ready: null, why: '', model: '' };              // ready: null = still checking
  var S = null;                                                    // the current session
  /* Said before the first word is typed: where the text goes, and what not to write. */
  var PRIVACY = 'כשריקי מחוברת, מה שכותבים לה נשלח לעיבוד בשירות בינה מלאכותית חיצוני (Claude של Anthropic) כדי שתוכל לענות. השיחה לא נשמרת בשרת של הקורס: היא נשארת במכשיר הזה. אל תכתבו לריקי מידע אישי, מסווג או מבצעי. היא צריכה רק את ההסבר שלכם על חומר הלימוד.';

  /* ---------- helpers ---------- */
  function pct(x) { return Math.round((x || 0) * 100); }
  function topicKey(c, t) { return c.id + '/' + t.id; }
  function find(chId, tId) {
    var c = D.chapters.filter(function (x) { return x.id === chId && x.built; })[0]; if (!c) return null;
    var t = c.topics.filter(function (x) { return x.id === tId; })[0]; return t ? { c: c, t: t } : null;
  }
  function sectionHref(c, anchor) { return c.href + '#' + encodeURIComponent(anchor || ''); }
  function subTitle(t, anchor) {
    var s = (t.subs || []).filter(function (x) { return x.anchor === anchor; })[0];
    return s ? s.title : t.title;
  }
  function load() { var s = raw.get(KEY, null); return s && s.topics ? s : { v: 1, topics: {} }; }
  function save(s) { raw.set(KEY, s); }
  function device() {
    var id = raw.get('campus:device', null);
    if (!id) {
      var b = new Uint8Array(12); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(b) : b.forEach(function (_, i) { b[i] = Math.random() * 256; });
      id = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); raw.set('campus:device', id);
    }
    return id;
  }
  function personaById(id) { return D.personas.filter(function (p) { return p.id === id; })[0] || D.personas[0]; }
  function holesFor(t, personaId) {
    var ids = (t.personas || {})[personaId] || [];
    return ids.map(function (id) { return t.holes.filter(function (h) { return h.id === id; })[0]; }).filter(Boolean);
  }
  function dateHe(iso) { try { return new Date(iso).toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' }); } catch (e) { return ''; } }

  /* ---------- the AI service ---------- */
  /* The sign-in module (assets/campus-auth.js) is a deferred script, so it is there only once the page has been parsed. */
  var authReady = new Promise(function (res) {
    if (window.CampusAuth || document.readyState !== 'loading') return res();
    document.addEventListener('DOMContentLoaded', function () { res(); });
  });
  /* The access token of the signed-in account, or '' for a visitor. Never touches the network for a browser that never signed in. */
  function accessToken() {
    return authReady.then(function () {
      var A = window.CampusAuth;
      if (!A || !A.session) return '';
      return A.session().then(function (s) { return (s && s.access_token) || ''; });
    }).catch(function () { return ''; });
  }
  function call(action, body, ms) {
    if (!D.backend) return Promise.reject({ code: 'no_backend' });
    return accessToken().then(function (token) {
      if (!token) throw { code: 'sign_in' };                       // the service answers only a signed-in account: do not even ask
      var ctl = window.AbortController ? new AbortController() : null, timer = ctl && setTimeout(function () { ctl.abort(); }, ms || 60000);
      var payload = Object.assign({ action: action, course: CID, device: device() }, body || {});
      return fetch(D.backend, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: JSON.stringify(payload), signal: ctl ? ctl.signal : undefined })
        .then(function (r) { return r.json().catch(function () { return { error: 'bad_response' }; }).then(function (j) { if (!r.ok || j.error) throw { code: j.error || ('http_' + r.status), message: j.message }; return j; }); })
        .catch(function (e) { throw e && e.code ? e : { code: e && e.name === 'AbortError' ? 'timeout' : 'network' }; })
        .finally(function () { if (timer) clearTimeout(timer); });
    });
  }
  /* Reasons that are about the account, not about the service: each has its own short explanation and one clear next step. */
  var ACCOUNT = {
    sign_in: 'כדי לדבר עם ריקי צריך להיכנס עם Google.',
    expired: 'פג תוקף הכניסה. צריך להיכנס שוב עם Google כדי לדבר עם ריקי.',
    register: 'כדי לדבר עם ריקי צריך להיכנס קודם לקמפוס מדף החשבון.',
    blocked: 'הגישה של החשבון הזה נחסמה, ולכן ריקי לא זמינה בו.',
    not_member: 'ריקי פתוחה כרגע לחניכי הקורס ולסגל בלבד.'
  };
  function isAccount(code) { return Object.prototype.hasOwnProperty.call(ACCOUNT, code || ''); }
  function accountHref() { return ((window.CampusAuth && CampusAuth.root) || '../../') + 'account/index.html'; }
  /* The one next step for an account reason: a sign-in button, or a link to the account page. null when there is nothing to do. */
  function accountStep(code, small) {
    var cls = 'btn' + (small ? ' sm' : '');
    if (code === 'sign_in' || code === 'expired') {
      return el('button', { class: cls, type: 'button', onclick: function () {
        var b = this; b.disabled = true;
        authReady.then(function () { if (!window.CampusAuth) throw new Error('auth'); return CampusAuth.signIn(); })
          .catch(function () { b.disabled = false; location.href = accountHref(); });
      } }, 'כניסה עם Google');
    }
    if (code === 'register') return el('a', { class: cls, href: accountHref() }, 'להיכנס לקמפוס');
    return null;
  }
  var ERR = {
    no_backend: 'ריקי עוד לא מחוברת לשרת.',
    not_configured: 'השרת של ריקי עוד לא הוגדר (חסר מפתח).',
    quota_device: 'הגעתם לתקרה היומית של שיחות עם ריקי. אפשר להמשיך מחר, או עכשיו במצב תרגול עצמי.',
    quota_ip: 'הגעתם לתקרה היומית של הרשת הזאת. אפשר להמשיך מחר, או עכשיו במצב תרגול עצמי.',
    quota_day: 'ריקי עייפה: התקרה היומית של כל הקורס נוצלה. נסו שוב מחר.',
    quota_month: 'התקציב החודשי של ריקי נוצל. אפשר להמשיך במצב תרגול עצמי.',
    refused: 'ריקי לא יכולה לענות על זה. נסו לנסח מחדש, ולהישאר בנושא.',
    timeout: 'ריקי חשבה יותר מדי זמן. נסו שוב.',
    network: 'אין חיבור לשרת של ריקי. בדקו את החיבור ונסו שוב.',
    upstream: 'תקלה זמנית בשירות של ריקי. נסו שוב בעוד רגע.',
    unknown_topic: 'השרת עוד לא מכיר את הנושא הזה (הוא מתעדכן כמה דקות אחרי כל עדכון של האתר).'
  };
  function errText(e) { var c = e && e.code; return ACCOUNT[c] || ERR[c] || ('משהו השתבש (' + (c || 'שגיאה') + ').'); }
  function isQuota(e) { return e && /^quota_/.test(e.code || ''); }
  function checkBackend() {
    if (!D.backend) { backend.ready = false; backend.why = 'no_backend'; return Promise.resolve(); }
    return call('status', {}, 9000).then(function (j) { backend.ready = !!j.ready; backend.why = j.ready ? '' : (j.why || 'not_configured'); backend.model = j.model || ''; backend.left = j.left; })
      .catch(function (e) { backend.ready = false; backend.why = e.code || 'network'; });
  }

  /* ---------- Riki's face (from the original Space Campus) ---------- */
  var novaN = 0;
  function novaSVG(u) {
  return '<svg viewBox="0 0 320 380" role="img" aria-label="ריקי, הסטודנטית הווירטואלית"><defs><radialGradient id="ng' + u + '"><stop class="sg0" offset="0"/><stop class="sg1" offset=".26"/><stop class="sg2" offset=".6"/><stop class="sg3" offset="1"/></radialGradient><linearGradient id="nf' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="nm' + u + '" maskUnits="userSpaceOnUse" x="-40" y="0" width="400" height="382"><rect x="-40" y="0" width="400" height="382" fill="url(#nf' + u + ')"/></mask></defs><g class="star"><circle class="star-glow" cx="160" cy="170" r="205" fill="url(#ng' + u + ')"/><path class="star-rays" d="M160 -70 L162 167 L400 170 L162 173 L160 410 L158 173 L-80 170 L158 167 Z"/></g><g><circle class="o-ticks" cx="160" cy="170" r="150"/><circle class="o-track" cx="160" cy="170" r="150"/><g class="sat-arm"><circle class="sat-halo" cx="160" cy="20" r="9"/><circle class="sat" cx="160" cy="20" r="4"/></g></g><g mask="url(#nm' + u + ')"><path class="hair hair-back" d="M84 152 Q80 58 160 54 Q240 58 236 152 L241 236 Q239 262 213 264 L107 264 Q81 262 79 236 Z"/><g class="body-group"><path class="suit" d="M54 380 Q56 304 104 284 Q132 273 160 273 Q188 273 216 284 Q264 304 266 380 Z"/><path class="suit-deep" d="M54 380 Q55 330 76 304 L92 380 Z"/><path class="suit-deep" d="M266 380 Q265 330 244 304 L228 380 Z"/><path class="skin-shade" d="M139 232 L139 282 Q160 298 181 282 L181 232 Z"/><path class="skin" d="M139 252 L139 282 Q160 298 181 282 L181 252 Q160 266 139 252 Z"/><path class="suit-deep" d="M124 279 L160 316 L196 279 L186 271 L160 297 L134 271 Z"/><path class="suit-seam" d="M124 279 L160 316 L196 279"/><path class="suit-stripe" d="M78 300 L98 289 L104 300 L84 312 Z"/><circle class="patch-ring" cx="214" cy="334" r="15"/><ellipse class="patch-orbit" cx="214" cy="334" rx="11" ry="4.5" transform="rotate(-28 214 334)"/><circle class="patch-dot" cx="214" cy="334" r="3.4"/></g><g class="head-tilt"><g class="head-sway"><ellipse class="skin" cx="91" cy="176" rx="9" ry="14"/><ellipse class="skin" cx="229" cy="176" rx="9" ry="14"/><path class="skin" d="M92 152 Q92 96 160 92 Q228 96 228 152 Q228 208 196 234 Q178 248 160 248 Q142 248 124 234 Q92 208 92 152 Z"/><path class="hair" d="M89 160 Q82 70 160 64 Q238 70 231 160 Q226 120 199 103 Q207 122 200 132 Q176 96 138 101 Q106 107 98 142 Q94 150 89 160 Z"/><g><ellipse class="eye-white" cx="132" cy="166" rx="14" ry="15"/><g class="gaze"><circle class="iris" cx="132" cy="167" r="8.6"/><circle class="pupil" cx="132" cy="167" r="4.4"/><circle class="glint" cx="135.4" cy="163.2" r="2.5"/></g><rect class="lid" x="116" y="148" width="32" height="36" rx="13"/><path class="lash" d="M117 159 Q132 146 148 159"/></g><g><ellipse class="eye-white" cx="188" cy="166" rx="14" ry="15"/><g class="gaze"><circle class="iris" cx="188" cy="167" r="8.6"/><circle class="pupil" cx="188" cy="167" r="4.4"/><circle class="glint" cx="191.4" cy="163.2" r="2.5"/></g><rect class="lid" x="172" y="148" width="32" height="36" rx="13"/><path class="lash" d="M172 159 Q188 146 203 159"/></g><path class="brow brow-l" d="M115 141 Q131 132 148 140"/><path class="brow brow-r" d="M172 140 Q189 132 205 141"/><path class="nose" d="M156 186 Q158 197 166 193"/><ellipse class="cheek" cx="115" cy="200" rx="10" ry="6"/><ellipse class="cheek" cx="205" cy="200" rx="10" ry="6"/><path class="mouth-line" d="M145 213 Q160 222 175 213"/><g class="mouth-open"><ellipse class="mouth-inner" cx="160" cy="216" rx="13.5" ry="11"/><ellipse class="mouth-tongue" cx="160" cy="222" rx="8" ry="4.5"/><path class="mouth-teeth" d="M150.5 209.5 Q160 213.5 169.5 209.5"/></g></g></g></g></svg>';
  }
  function mountNova(host) {
    host.classList.add('nova'); host.innerHTML = novaSVG(++novaN);
    (function blink() { setTimeout(function () { host.classList.add('blink'); setTimeout(function () { host.classList.remove('blink'); }, 130); if (host.isConnected) blink(); }, 2200 + Math.random() * 3400); })();
    if (!REDUCED) (function gaze() {
      setTimeout(function () {
        var x = Math.random() < 0.55 ? 0 : Math.random() * 9 - 4.5, y = Math.random() < 0.55 ? 0 : Math.random() * 4.5 - 2.5;
        host.style.setProperty('--gx', x.toFixed(1) + 'px'); host.style.setProperty('--gy', y.toFixed(1) + 'px'); if (host.isConnected) gaze();
      }, 1400 + Math.random() * 2200);
    })();
    return host;
  }
  function talk(host, ms) {
    if (!host || REDUCED) return; var t0 = performance.now(); ms = ms || 1400;
    (function f(t) { var k = (t - t0) / ms; if (k > 1) { host.style.setProperty('--mouth', 0); return; } host.style.setProperty('--mouth', (Math.abs(Math.sin(t / 90)) * 0.7 * (1 - k * 0.3)).toFixed(2)); requestAnimationFrame(f); })(t0);
  }

  /* ---------- voice: dictation in, optional Riki voice out (browser only, no cost) ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function hebrewVoice() { try { return (speechSynthesis.getVoices() || []).filter(function (v) { return /^he|^iw/i.test(v.lang); })[0] || null; } catch (e) { return null; } }
  function speak(text) {
    if (!raw.get('campus:riki:voice', false) || !window.speechSynthesis) return;
    var v = hebrewVoice(); if (!v) return;
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 1.02; u.pitch = 1.15; speechSynthesis.speak(u); } catch (e) {}
  }
  function micButton(ta) {
    if (!SR) return null;
    var rec = null, on = false, base = '';
    var b = el('button', { class: 'rk-mic', type: 'button', 'aria-pressed': 'false', title: 'להסביר בקול (הדפדפן ממיר לטקסט)' }, [el('span', { class: 'rk-mic-dot', 'aria-hidden': 'true' }), 'לדבר']);
    function stop() { on = false; b.setAttribute('aria-pressed', 'false'); b.lastChild.textContent = 'לדבר'; try { rec && rec.stop(); } catch (e) {} }
    b.addEventListener('click', function () {
      if (on) { stop(); return; }
      rec = new SR(); rec.lang = 'he-IL'; rec.interimResults = true; rec.continuous = true; base = ta.value ? ta.value.replace(/\s*$/, ' ') : '';
      rec.onresult = function (e) { var s = ''; for (var i = 0; i < e.results.length; i++) s += e.results[i][0].transcript; ta.value = base + s; ta.dispatchEvent(new Event('input')); };
      rec.onerror = function () { stop(); }; rec.onend = function () { if (on) stop(); };
      try { rec.start(); on = true; b.setAttribute('aria-pressed', 'true'); b.lastChild.textContent = 'מקשיב… לחצו לעצירה'; } catch (e) { stop(); }
    });
    b._stop = stop;
    return b;
  }

  /* ---------- screens ---------- */
  function clear() { if (S && S.mic && S.mic._stop) S.mic._stop(); try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} root.innerHTML = ''; window.scrollTo(0, 0); }

  function statusLine() {
    var p = el('p', { class: 'rk-status' });
    function paint() {
      p.className = 'rk-status ' + (backend.ready === null ? 'wait' : backend.ready ? 'on' : 'off');
      p.innerHTML = backend.ready === null ? '<i></i>בודק אם ריקי מחוברת…'
        : backend.ready ? '<i></i>ריקי מחוברת: היא מבינה את מה שכותבים לה, ושופט נפרד בודק בסוף.'
        : isAccount(backend.why) ? '<i></i><span class="rk-status-t"><b>' + ACCOUNT[backend.why] + '</b> בינתיים אפשר לתרגל לבד: ריקי שואלת שאלות קבועות, ואתם בודקים את עצמכם מול ההסבר הנכון.</span>'
        : '<i></i><b>ריקי במצב תרגול עצמי.</b> ' + (backend.why === 'not_configured' || backend.why === 'no_backend' ? 'השרת שלה עוד לא הופעל, אז היא שואלת שאלות קבועות, ואתם בודקים את עצמכם מול ההסבר הנכון.' : errText({ code: backend.why }) + ' בינתיים היא שואלת שאלות קבועות, ואתם בודקים את עצמכם.');
      var step = backend.ready === false && isAccount(backend.why) ? accountStep(backend.why, true) : null;
      if (step) p.lastChild.appendChild(el('span', { class: 'rk-status-step' }, step));
    }
    paint(); p._paint = paint; return p;
  }

  function home() {
    clear(); S = null;
    var st = load();
    var hero = el('section', { class: 'rk-hero' });
    var av = el('div', { class: 'rk-hero-av' }); mountNova(av); av.dataset.emotion = 'curious';
    var agent = (D.agents || [])[0] || { name: 'ריקי', intro: '' };
    var status = statusLine();
    hero.appendChild(av);
    hero.appendChild(el('div', { class: 'rk-hero-txt' }, [
      el('div', { class: 'chapter-kicker' }, D.course.name + ' · ללמוד דרך ללמד'),
      el('h1', { class: 'page-title' }, 'מלמדים את ' + agent.name),
      el('p', { class: 'rk-lead' }, agent.intro),
      el('ol', { class: 'rk-how' }, [
        el('li', {}, el('span', {}, [el('b', {}, 'בוחרים נושא'), ' שכבר למדתם, ודמות שתלמד מכם.'])),
        el('li', {}, el('span', {}, [el('b', {}, 'מסבירים במילים שלכם'), ', בכתב או בקול. ריקי מגיעה עם הטעויות הנפוצות של הנושא, ומתעקשת עליהן עד שההסבר באמת סותר אותן.'])),
        el('li', {}, el('span', {}, [el('b', {}, 'רואים מה עבר'), ': אילו טעויות תיקנתם, מה ריקי יודעת לענות רק מהמחברת שלה, ומה עוד חסר. כל פער מקושר לסעיף בפרק.']))
      ]),
      status
    ]));
    root.appendChild(hero);

    /* understanding per topic */
    var all = 0, taught = 0, sum = 0;
    D.chapters.forEach(function (c) { (c.topics || []).forEach(function (t) { all++; var r = st.topics[topicKey(c, t)]; if (r && (r.best != null)) { taught++; sum += r.best; } }); });
    var sec = el('section', { class: 'rk-topics' });
    sec.appendChild(el('div', { class: 'rk-topics-h' }, [
      el('h2', {}, 'רמת ההבנה שלך לפי נושא'),
      el('p', { class: 'rk-sum' }, taught ? 'לימדת את ריקי ' + taught + ' מתוך ' + all + ' נושאים · ממוצע ' + pct(sum / taught) + '%' : 'עוד לא לימדת את ריקי. כדאי להתחיל בנושא שסיימת לקרוא.')
    ]));
    D.chapters.forEach(function (c) {
      var box = el('div', { class: 'rk-ch' + (c.built ? '' : ' off') });
      box.appendChild(el('h3', {}, [el('span', { class: 'rk-ch-n' }, 'פרק ' + c.n), c.title]));
      if (!c.built) { box.appendChild(el('p', { class: 'rk-soon' }, 'הפרק עוד בבנייה. ריקי תכיר אותו ברגע שיעלה.')); sec.appendChild(box); return; }
      var list = el('div', { class: 'rk-trows' });
      c.topics.forEach(function (t, i) {
        var r = st.topics[topicKey(c, t)] || null, best = r && r.best != null ? r.best : null, self = r && r.self != null ? r.self : null;
        var val = best != null ? best : self;
        var row = el('button', { class: 'rk-trow' + (r && r.proven ? ' proven' : ''), type: 'button', onclick: function () { choose(c, t); } }, [
          el('span', { class: 'rk-tn' }, String(i + 1)),
          el('span', { class: 'rk-tt' }, [el('b', {}, t.title), el('small', {}, r ? (r.n + (r.n === 1 ? ' שיחה' : ' שיחות') + (r.last ? ' · אחרונה ' + dateHe(r.last.t) : '') + (best == null && self != null ? ' · הערכה עצמית' : '')) : t.holes.length + ' טעויות נפוצות מחכות לך')]),
          el('span', { class: 'rk-tbar', style: '--p:' + pct(val || 0), 'aria-label': val != null ? 'הבנה ' + pct(val) + '%' : 'עוד לא נבדק' }, [el('i')]),
          el('span', { class: 'rk-tp num' }, val != null ? pct(val) + '%' : '·'),
          el('span', { class: 'rk-tgo' }, r ? 'ללמד שוב' : 'ללמד')
        ]);
        list.appendChild(row);
      });
      box.appendChild(list); sec.appendChild(box);
    });
    root.appendChild(sec);
    root.appendChild(el('p', { class: 'rk-foot' }, 'למה זה עובד: מי שמסביר לאחר לומד לעומק ומגלה לבד איפה לא הבין (אפקט הפרוטז\'ה ושיטת פיינמן). ' + PRIVACY));
    if (backend.ready === null) checkBackend().then(function () { status._paint(); });
  }

  function choose(c, t, personaId) {
    clear();
    var pid = personaId || D.personas[0].id, last = (load().topics[topicKey(c, t)] || {}).last;
    if (!personaId && last && last.persona) {                      // next time, suggest someone new
      var i = D.personas.map(function (p) { return p.id; }).indexOf(last.persona); pid = D.personas[(i + 1) % D.personas.length].id;
    }
    root.appendChild(el('button', { class: 'rk-back', type: 'button', onclick: home }, '← כל הנושאים'));
    root.appendChild(el('div', { class: 'chapter-kicker' }, 'פרק ' + c.n + ' · ' + c.title));
    root.appendChild(el('h1', { class: 'exam-title' }, t.title));
    root.appendChild(el('p', { class: 'exam-sub' }, t.summary));
    var n = holesFor(t, pid).length;
    var sec = el('section', { class: 'rk-choose' });
    sec.appendChild(el('h2', {}, 'מי לומדת ממך היום?'));
    var grid = el('div', { class: 'rk-personas' }), btns = [];
    D.personas.forEach(function (p) {
      var b = el('button', { class: 'rk-persona', type: 'button', 'aria-pressed': String(p.id === pid), onclick: function () { pid = p.id; btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); } }, [el('b', {}, 'ריקי · ' + p.n), el('span', {}, p.card || p.who)]);
      btns.push(b); grid.appendChild(b);
    });
    sec.appendChild(grid);
    sec.appendChild(el('p', { class: 'rk-note' }, 'ריקי מגיעה עם ' + (n === 1 ? 'טעות אחת' : n + ' טעויות') + ' בנושא, ולא תגלה לך מה הן. תסבירו לה עד שההסבר שלכם יסתור אותן. אפשר לסיים אחרי ' + MIN_TURNS + ' הסברים, וכדאי להמשיך עד שהיא מבינה.'));
    var status = statusLine(); sec.appendChild(status);
    sec.appendChild(el('p', { class: 'rk-privacy' }, PRIVACY));
    var go = el('button', { class: 'btn', type: 'button', onclick: function () { teach(c, t, pid); } }, 'להתחיל ללמד');
    sec.appendChild(el('div', { class: 'rk-actions' }, [go, el('a', { class: 'btn ghost', href: sectionHref(c, t.anchor) }, 'לקרוא שוב את הנושא')]));
    root.appendChild(sec);
    if (backend.ready === null) checkBackend().then(function () { status._paint(); });
  }

  /* scripted Riki for self-check mode: one question per mistake, then "why?" about the sub-topics */
  function scripted(t, holes) {
    var lines = holes.map(function (h, i) { return (i ? 'רשמתי. ועוד משהו שאני חושבת: ' : '') + h.belief + ' נכון?'; });
    var subs = (t.subs || []).slice(0, 3).map(function (s) { return 'ואיך זה מתחבר ל' + s.title.replace(/^ה/, 'ה') + '? תסבירו לי כאילו אני שומעת על זה בפעם הראשונה.'; });
    return lines.concat(subs, ['ולמה זה ככה? מה היה קורה אם זה לא היה נכון?', 'תודה! יש עוד משהו שחשוב שאדע?']);
  }

  function teach(c, t, pid) {
    clear();
    var persona = personaById(pid), holes = holesFor(t, pid), mode = backend.ready ? 'ai' : 'self';
    S = { c: c, t: t, persona: persona, holes: holes, mode: mode, transcript: [], notebook: [], script: scripted(t, holes), step: 0, asked: [] };
    root.appendChild(el('div', { class: 'chapter-kicker' }, 'פרק ' + c.n + ' · מלמדים את ריקי · ' + persona.n));
    root.appendChild(el('h1', { class: 'exam-title rk-title-sm' }, t.title));
    var stage = el('section', { class: 'rk-stage' });
    var side = el('div', { class: 'rk-side' }), av = el('div', { class: 'rk-av' }), nb = el('ol', { class: 'rk-nb-list' }, [el('li', { class: 'faint' }, '(ריקה)')]);
    mountNova(av); av.dataset.emotion = 'curious';
    side.appendChild(av);
    side.appendChild(el('div', { class: 'rk-notebook' }, [el('h4', {}, 'המחברת של ריקי'), nb, mode === 'self' ? el('p', { class: 'rk-nb-note' }, 'במצב תרגול ריקי רושמת את מה שכתבתם כמו שהוא.') : null]));
    var chat = el('div', { class: 'rk-chat', 'aria-live': 'polite' });
    /* On a touch keyboard Enter is the only way to start a new line, so there only the button sends. */
    var touchKeys = !!(window.matchMedia && matchMedia('(pointer:coarse)').matches && !matchMedia('(hover:hover)').matches);
    var ta = el('textarea', { id: 'rk-in', rows: '3', placeholder: touchKeys ? 'תסבירו לריקי…' : 'תסבירו לריקי… (Enter שולח, Shift+Enter שורה חדשה)' });
    if (touchKeys) ta.setAttribute('enterkeyhint', 'enter');
    var send = el('button', { class: 'btn', type: 'submit' }, 'שליחה');
    var mic = micButton(ta); S.mic = mic;
    var voice = window.speechSynthesis && hebrewVoice() ? el('button', { class: 'rk-voice', type: 'button', 'aria-pressed': String(!!raw.get('campus:riki:voice', false)), onclick: function () { var v = !raw.get('campus:riki:voice', false); raw.set('campus:riki:voice', v); voice.setAttribute('aria-pressed', String(v)); if (!v) speechSynthesis.cancel(); } }, 'ריקי מדברת') : null;
    var form = el('form', { class: 'rk-form' }, [el('label', { class: 'sr', for: 'rk-in' }, 'מה אתם אומרים לריקי'), ta, el('div', { class: 'rk-form-row' }, [mic, voice, el('span', { class: 'rk-spacer' }), send])]);
    var hint = el('p', { class: 'rk-hint' }, 'אפשר לסיים אחרי ' + MIN_TURNS + ' הסברים לפחות.');
    var finish = el('button', { class: 'btn ghost', type: 'button', disabled: '' }, 'סיימתי ללמד');
    var main = el('div', { class: 'rk-main' }, [chat, form, el('div', { class: 'rk-finish' }, [hint, finish])]);
    stage.appendChild(side); stage.appendChild(main); root.appendChild(stage);
    if (mode === 'self') root.insertBefore(el('p', { class: 'rk-status off' }, [el('i'), el('b', {}, 'מצב תרגול עצמי. '), 'ריקי לא קוראת את התשובות שלכם: היא שואלת שאלות קבועות על הטעויות הנפוצות, ובסוף אתם בודקים את עצמכם מול ההסבר הנכון.']), stage);

    function bubble(who, text, cls) {
      var b = el('div', { class: 'rk-bub ' + (who === 'riki' ? 'n' : 'me') + (cls ? ' ' + cls : '') }, text);
      chat.appendChild(b); b.scrollIntoView({ block: 'nearest', behavior: REDUCED ? 'auto' : 'smooth' });
      if (who === 'riki' && !cls) { talk(av, Math.min(2600, text.length * 45)); speak(text); }
      return b;
    }
    function rikiSays(text) { bubble('riki', text); S.transcript.push({ who: 'riki', text: text }); }
    function paintNotebook() { nb.innerHTML = ''; (S.notebook.length ? S.notebook : ['(ריקה)']).forEach(function (n) { nb.appendChild(el('li', { class: S.notebook.length ? '' : 'faint' }, n)); }); }
    function mine() { return S.transcript.filter(function (x) { return x.who === 'me'; }).length; }
    function updateFinish() {
      var k = mine(); finish.disabled = k < MIN_TURNS;
      hint.textContent = k >= MIN_TURNS ? 'אפשר לסיים, או להמשיך להסביר.' : 'עוד ' + (MIN_TURNS - k) + (MIN_TURNS - k === 1 ? ' הסבר' : ' הסברים') + ' לפחות.';
    }

    var hello = mode === 'self' ? 'היי, אני ריקי. שמעתי ש' + (holes[0] ? holes[0].belief.replace(/\.$/, '') : 'זה נושא מסובך') + '. נכון?'
      : 'היי, אני ריקי, ' + persona.who.replace(/,.*$/, '') + '. ' + (holes[0] ? 'שמעתי ש' + holes[0].belief.replace(/\.$/, '') + '. ' : '') + 'מה תלמדו אותי על ' + t.title.replace(/[:,].*$/, '') + '?';
    if (mode === 'self') { S.asked.push({ hole: holes[0] ? holes[0].id : null, q: hello }); S.step = 1; }
    rikiSays(hello);

    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !touchKeys && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : send.click(); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = ta.value.trim(); if (!msg || send.disabled) return;
      if (msg.length > 1200) { hint.textContent = 'ארוך מדי. נסו לחלק לכמה הסברים קצרים יותר.'; return; }
      if (mic && mic._stop) mic._stop();
      ta.value = ''; bubble('me', msg);
      var history = S.transcript.slice(); S.transcript.push({ who: 'me', text: msg });
      if (S.mode === 'self') {
        var last = S.asked[S.asked.length - 1]; if (last && !last.a) last.a = msg;
        S.notebook.push(msg.length > 140 ? msg.slice(0, 137) + '…' : msg); paintNotebook();
        var next = S.script[S.step++] || 'הבנתי. משהו נוסף?';
        var hole = S.step - 1 < holes.length ? holes[S.step - 1] : null;
        S.asked.push({ hole: hole ? hole.id : null, q: next });
        setTimeout(function () { rikiSays(next); av.dataset.emotion = S.step > holes.length ? 'happy' : 'curious'; updateFinish(); }, 450);
        return;
      }
      send.disabled = true;
      var th = el('p', { class: 'rk-thinking' }, ['ריקי חושבת', el('i'), el('i'), el('i')]); chat.appendChild(th);
      av.dataset.emotion = 'curious';
      call('turn', { chapter: c.id, topic: t.id, persona: persona.id, history: history.slice(-20), notebook: S.notebook, message: msg }, 70000)
        .then(function (r) {
          th.remove();
          rikiSays(String(r.say || '').trim() || 'אה. ספרו עוד?');
          if (r.note && String(r.note).trim()) { S.notebook.push(String(r.note).trim()); paintNotebook(); }
          av.dataset.emotion = r.emotion || (S.notebook.length > 2 ? 'happy' : 'curious');
        })
        .catch(function (e) {
          th.remove(); S.transcript.pop();                           // the message did not reach Riki: let them send it again
          ta.value = msg; bubble('riki', '(' + errText(e) + ')', 'err');
          if (isAccount(e.code)) { var stepBtn = accountStep(e.code, true); if (stepBtn) chat.appendChild(stepBtn); }
          if (isQuota(e) || e.code === 'not_configured' || isAccount(e.code)) {
            var sw = el('button', { class: 'btn ghost sm', type: 'button', onclick: function () { backend.ready = false; backend.why = e.code; teach(c, t, pid); } }, 'להמשיך במצב תרגול עצמי');
            chat.appendChild(sw);
          }
        })
        .finally(function () { send.disabled = false; updateFinish(); ta.focus(); });
    });
    finish.addEventListener('click', function () { if (mic && mic._stop) mic._stop(); S.mode === 'ai' ? reportAI() : reportSelf(); });
    updateFinish(); ta.focus();
  }

  /* ---------- the report ---------- */
  function reportHead(sub) {
    clear();
    root.appendChild(el('div', { class: 'chapter-kicker' }, 'פרק ' + S.c.n + ' · ' + S.t.title));
    root.appendChild(el('h1', { class: 'exam-title' }, 'מה ריקי למדה ממך'));
    if (sub) root.appendChild(el('p', { class: 'exam-sub' }, sub));
  }
  function gauge(score, prev, label) {
    var g = el('div', { class: 'rk-gauge', style: '--p:' + pct(score) }, [
      el('div', { class: 'rk-ring', role: 'img', 'aria-label': label + ' ' + pct(score) + '%' }, [el('b', { class: 'num' }, pct(score) + '%')]),
      el('div', {}, [el('span', { class: 'rk-g-l' }, label),
        prev != null ? el('span', { class: 'rk-g-d ' + (score > prev ? 'up' : score < prev ? 'down' : '') }, score > prev ? '▲ ' + (pct(score) - pct(prev)) + ' מהשיא הקודם (' + pct(prev) + '%)' : score < prev ? 'השיא שלך נשאר ' + pct(prev) + '%' : 'בדיוק כמו השיא הקודם') : el('span', { class: 'rk-g-d' }, 'הפעם הראשונה בנושא הזה')])
    ]);
    return g;
  }
  function record(res) {
    var st = load(), k = topicKey(S.c, S.t), r = st.topics[k] || { n: 0, hist: [] }, now = new Date().toISOString();
    var entry = { d: now, score: res.score, holes: [res.holesFixed, res.holesTotal], quiz: [res.quizOk, res.quizTotal], persona: S.persona.id, mode: S.mode, pass: !!res.pass };
    var prevBest = r.best != null ? r.best : null;
    r.n = (r.n || 0) + 1; r.hist = (r.hist || []).concat([entry]).slice(-12); r.last = { t: now, persona: S.persona.id, mode: S.mode, score: res.score };
    if (S.mode === 'ai') { r.best = Math.max(r.best || 0, res.score); if (res.pass && !r.proven) r.proven = now; } else r.self = res.score;
    r.gaps = res.gaps || [];
    st.topics[k] = r; save(st);
    Campus.bump(3, Math.round(res.score * 40) + (res.pass ? 20 : 0));   /* a full teaching session is retrieval practice: it counts for the day */
    return prevBest;
  }
  function gapLinks(gaps) {
    var seen = {}, list = el('ul', { class: 'rk-gaps' });
    gaps.forEach(function (g) {
      if (seen[g.anchor]) return; seen[g.anchor] = 1;
      list.appendChild(el('li', {}, [el('a', { href: sectionHref(S.c, g.anchor) }, 'לקרוא שוב: ' + subTitle(S.t, g.anchor))]));
    });
    return gaps.length ? el('div', { class: 'rk-panel' }, [el('h3', {}, 'לאן לחזור בפרק'), list]) : null;
  }
  function endActions() {
    var c = S.c, t = S.t, pid = S.persona.id, i = D.personas.map(function (p) { return p.id; }).indexOf(pid), other = D.personas[(i + 1) % D.personas.length];
    return el('div', { class: 'rk-actions' }, [
      el('button', { class: 'btn', type: 'button', onclick: function () { choose(c, t, other.id); } }, 'ללמד שוב (' + other.n + ')'),
      el('button', { class: 'btn ghost', type: 'button', onclick: home }, 'כל הנושאים')
    ]);
  }

  function reportAI() {
    reportHead('ריקי נבחנת רק ממה שרשמה במחברת, ושופט נפרד קורא את כל השיחה.');
    var box = el('div', { id: 'rk-rep' }, [el('p', { class: 'rk-thinking' }, ['ריקי נבחנת מהמחברת, והשופט קורא את השיחה', el('i'), el('i'), el('i')])]);
    root.appendChild(box);
    var transcript = S.transcript.slice(), notebook = S.notebook.slice();
    function run() {
      call('judge', { chapter: S.c.id, topic: S.t.id, persona: S.persona.id, history: transcript.slice(-40), notebook: notebook }, 150000).then(function (r) {
        var holes = r.holes || [], quiz = r.quiz || [];
        var res = { score: r.score, pass: r.pass, holesFixed: holes.filter(function (h) { return h.closed; }).length, holesTotal: holes.length, quizOk: quiz.filter(function (q) { return q.ok; }).length, quizTotal: quiz.length };
        res.gaps = holes.filter(function (h) { return !h.closed; }).map(function (h) { return { kind: 'hole', text: h.belief, anchor: h.anchor }; })
          .concat(quiz.filter(function (q) { return !q.ok; }).map(function (q) { return { kind: 'quiz', text: q.q, anchor: q.anchor }; }));
        var prev = record(res);
        box.innerHTML = '';
        box.appendChild(el('div', { class: 'rk-top' + (res.pass ? ' pass' : '') }, [
          gauge(res.score, prev, 'רמת ההבנה בנושא'),
          el('div', { class: 'rk-verdict' }, [
            el('h3', {}, res.pass ? 'הנושא הוכח' : 'עוד לא'),
            el('p', {}, res.holesFixed + ' מתוך ' + res.holesTotal + ' טעויות תוקנו · ' + res.quizOk + ' מתוך ' + res.quizTotal + ' בבוחן המחברת'),
            el('p', { class: 'rk-small' }, res.pass ? 'תיקנתם את רוב הטעויות של ריקי, והיא עברה את הבוחן רק ממה שרשמה מכם.' : 'כדי להוכיח צריך לתקן ' + pct(PASS.holes) + '% מהטעויות לפחות, ושריקי תעבור ' + pct(PASS.quiz) + '% מהבוחן רק מהמחברת שלה.')
          ])
        ]));
        box.appendChild(el('h3', { class: 'rk-h' }, 'הטעויות של ריקי'));
        holes.forEach(function (h) {
          box.appendChild(el('div', { class: 'rk-hole' + (h.closed ? ' ok' : '') }, [el('i', { 'aria-hidden': 'true' }, h.closed ? '✓' : '·'), el('div', {}, [
            el('span', {}, 'ריקי חשבה: ' + h.belief),
            h.closed ? el('q', {}, h.quote) : el('span', { class: 'rk-fix' }, ['לא תוקן. הנכון: ' + h.fix + ' ', el('a', { href: sectionHref(S.c, h.anchor) }, 'לסעיף בפרק')])
          ])]));
        });
        box.appendChild(el('h3', { class: 'rk-h' }, 'ריקי נבחנת מהמחברת שלה'));
        quiz.forEach(function (q) {
          box.appendChild(el('div', { class: 'rk-hole' + (q.ok ? ' ok' : ' no') }, [el('i', { 'aria-hidden': 'true' }, q.ok ? '✓' : '✗'), el('div', {}, [
            el('span', {}, q.q), el('span', { class: 'rk-small' }, 'ריקי: ' + (q.riki || '(אין במחברת)')),
            q.ok ? null : el('span', { class: 'rk-fix' }, ['התשובה: ' + q.a + ' ', el('a', { href: sectionHref(S.c, q.anchor) }, 'לסעיף בפרק')])
          ])]));
        });
        var words = el('div', { class: 'rk-panel' });
        if (r.worked) words.appendChild(el('p', {}, [el('b', {}, 'מה עבד: '), r.worked]));
        if (r.missing) words.appendChild(el('p', {}, [el('b', {}, 'מה חסר: '), r.missing]));
        if (r.next) words.appendChild(el('p', {}, [el('b', {}, 'הצעד הבא: '), r.next]));
        if (words.childNodes.length) box.appendChild(words);
        var gl = gapLinks(res.gaps); if (gl) box.appendChild(gl);
        box.appendChild(endActions());
      }).catch(function (e) {
        box.innerHTML = '';
        box.appendChild(el('p', { class: 'note warn' }, errText(e)));
        box.appendChild(el('p', { class: 'rk-small' }, 'השיחה שלכם שמורה בדף הזה. אפשר לנסות שוב את הבדיקה.'));
        box.appendChild(el('div', { class: 'rk-actions' }, [el('button', { class: 'btn', type: 'button', onclick: function () { box.innerHTML = ''; box.appendChild(el('p', { class: 'rk-thinking' }, ['בודק שוב', el('i'), el('i'), el('i')])); run(); } }, 'לבדוק שוב'),
          el('button', { class: 'btn ghost', type: 'button', onclick: reportSelf }, 'לבדוק את עצמי במקום')]));
      });
    }
    run();
  }

  /* self-check: the learner compares their own words with the right explanation, then tries Riki's quiz from memory */
  function reportSelf() {
    S.mode = 'self';
    reportHead('בודקים את עצמכם: ליד כל טעות של ריקי מופיע מה עניתם לה ומה ההסבר הנכון.');
    var marks = {}, quizMarks = {};
    var holesBox = el('div'), quizBox = el('div'), done = el('button', { class: 'btn', type: 'button', disabled: '' }, 'לסיכום');
    function ready() { done.disabled = Object.keys(marks).length < S.holes.length || Object.keys(quizMarks).length < S.t.quiz.length; }
    function choice(store, id, opts) {
      var row = el('div', { class: 'rk-marks', role: 'group' }), bs = [];
      opts.forEach(function (o) { var b = el('button', { class: 'sim-btn', type: 'button', 'aria-pressed': 'false', onclick: function () { store[id] = o[1]; bs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); ready(); } }, o[0]); bs.push(b); row.appendChild(b); });
      return row;
    }
    S.holes.forEach(function (h) {
      var said = (S.asked.filter(function (a) { return a.hole === h.id; })[0] || {}).a;
      if (!said && S.transcript.length) said = S.transcript.filter(function (x) { return x.who === 'me'; }).map(function (x) { return x.text; }).join(' / ').slice(0, 400);
      holesBox.appendChild(el('div', { class: 'rk-hole' }, [el('i', { 'aria-hidden': 'true' }, '?'), el('div', {}, [
        el('span', {}, 'ריקי חשבה: ' + h.belief),
        said ? el('q', {}, said) : el('span', { class: 'rk-small' }, '(לא עניתם על זה)'),
        el('span', { class: 'rk-fix' }, ['ההסבר הנכון: ' + h.fix + ' ', el('a', { href: sectionHref(S.c, h.anchor) }, 'לסעיף בפרק')]),
        el('span', { class: 'rk-small' }, 'ההסבר שלכם תיקן את הטעות?'),
        choice(marks, h.id, [['כן', 1], ['חלקית', 0.5], ['לא', 0]])
      ])]));
    });
    S.t.quiz.forEach(function (q) {
      var ans = el('span', { class: 'rk-fix', hidden: '' }, 'התשובה: ' + q.a), row = choice(quizMarks, q.id, [['ידעתי', 1], ['לא ידעתי', 0]]);
      row.hidden = true;
      quizBox.appendChild(el('div', { class: 'rk-hole' }, [el('i', { 'aria-hidden': 'true' }, '?'), el('div', {}, [
        el('span', {}, q.q), el('button', { class: 'sim-btn', type: 'button', onclick: function (e) { ans.hidden = false; row.hidden = false; e.target.remove(); } }, 'לחשוב, ואז להציג תשובה'), ans, row
      ])]));
    });
    root.appendChild(el('h3', { class: 'rk-h' }, 'הטעויות של ריקי'));
    root.appendChild(holesBox);
    root.appendChild(el('h3', { class: 'rk-h' }, 'אם ריקי הייתה נבחנת: מה הייתם עונים לה?'));
    root.appendChild(quizBox);
    root.appendChild(el('div', { class: 'rk-actions' }, [done]));
    ready();
    done.addEventListener('click', function () {
      var hv = S.holes.map(function (h) { return marks[h.id] || 0; }), qv = S.t.quiz.map(function (q) { return quizMarks[q.id] || 0; });
      var hs = hv.length ? hv.reduce(function (a, b) { return a + b; }, 0) / hv.length : 0, qs = qv.length ? qv.reduce(function (a, b) { return a + b; }, 0) / qv.length : 0;
      var res = { score: (hs + qs) / 2, pass: false, holesFixed: hv.filter(function (x) { return x >= 1; }).length, holesTotal: hv.length, quizOk: qv.filter(function (x) { return x >= 1; }).length, quizTotal: qv.length };
      res.gaps = S.holes.filter(function (h) { return (marks[h.id] || 0) < 1; }).map(function (h) { return { kind: 'hole', text: h.belief, anchor: h.anchor }; })
        .concat(S.t.quiz.filter(function (q) { return !quizMarks[q.id]; }).map(function (q) { return { kind: 'quiz', text: q.q, anchor: q.anchor }; }));
      var prevSelf = (load().topics[topicKey(S.c, S.t)] || {}).self;
      record(res);
      reportHead('הערכה עצמית. כשריקי תהיה מחוברת, שופט נפרד יבדוק את ההסבר שלכם, והתוצאה תיכנס לרמת ההבנה.');
      root.appendChild(el('div', { class: 'rk-top' }, [gauge(res.score, prevSelf != null ? prevSelf : null, 'הערכה עצמית בנושא'), el('div', { class: 'rk-verdict' }, [
        el('h3', {}, res.score >= 0.75 ? 'נראה טוב' : 'יש מה לחזק'),
        el('p', {}, res.holesFixed + ' מתוך ' + res.holesTotal + ' טעויות תוקנו לדעתכם · ' + res.quizOk + ' מתוך ' + res.quizTotal + ' שאלות ידעתם')
      ])]));
      var gl = gapLinks(res.gaps); if (gl) root.appendChild(gl);
      root.appendChild(endActions());
    });
  }

  /* ---------- start: #<chapter id>/<topic id> opens that topic directly (the chapter pages link here) ---------- */
  function route() {
    var m = /^#([\w-]+)\/([\w-]+)$/.exec(location.hash || ''), f = m && find(m[1], m[2]);
    if (f) choose(f.c, f.t); else home();
  }
  checkBackend();
  route();
  window.addEventListener('hashchange', route);
})();
