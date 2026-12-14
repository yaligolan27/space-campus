/* מסך תוצרי הפרקים  [ליבה: לכל קורס, דיגיטלי או פרונטלי]
   לכל פרק של כל קורס: פודקאסט (קובץ שמע + הזמנים שבהם מתחיל כל נושא), מצגת (PDF שהופך כאן לתמונות, כדי שתיפתח גם בטלפון)
   וקישור למחברת המשותפת. מעל כל פרק יש "דף הפקה": מה מפיקים ב-NotebookLM, באילו הגדרות ובאיזו הנחיה.

   מה שייחודי לקורס (למי פונים, איזה מסמך מקור שייך לכל פרק) מגיע מ-courses/<קורס>/media.json, דרך production.json.
   ההרשאות נאכפות בבסיס הנתונים ובאחסון: מי שאינו מנהל לא שומר ולא מעלה דבר, גם אם הגיע לדף הזה. */
(function () {
  'use strict';
  var A = window.CampusAuth, M = window.CampusMedia;
  var SITE = '../';
  var FREE_BYTES = 1024 * 1024 * 1024;      /* האחסון בחבילה החינמית */
  var MAX_FILE = 50 * 1024 * 1024;          /* קובץ אחד, באותה חבילה */
  var PAGE_WIDTH = 1600, MAX_PAGES = 80;
  var KINDS = { podcast: 'פודקאסט', slides: 'מצגת', notebook: 'מחברת' };
  var QS = new URLSearchParams(location.search);
  var state = { me: null, courses: [], course: '', sheet: null, media: {}, open: '', missing: false, drafts: {} };

  // ---------------------------------------------------------------- כלים קטנים
  function $(id) { return document.getElementById(id); }
  function add(el, kids) {
    (Array.isArray(kids) ? kids : [kids]).forEach(function (k) {
      if (k == null || k === false) return;
      if (Array.isArray(k)) return add(el, k);
      el.appendChild(typeof k === 'object' ? k : document.createTextNode(String(k)));
    });
    return el;
  }
  function h(tag, attrs) {
    var el = document.createElement(tag), k;
    for (k in (attrs || {})) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'on') { for (var e in v) el.addEventListener(e, v[e]); }
      else if (k === 'text') el.textContent = v;
      else if (k in el && k !== 'list' && typeof v !== 'string') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    return add(el, Array.prototype.slice.call(arguments, 2));
  }
  function btn(label, cls, fn, attrs) { return h('button', Object.assign({ class: cls, type: 'button', on: { click: fn } }, attrs || {}), label); }
  function size(bytes) {
    if (!bytes) return '';
    return bytes >= 1048576 ? (bytes / 1048576).toFixed(bytes >= 10485760 ? 0 : 1) + 'MB' : Math.max(1, Math.round(bytes / 1024)) + 'KB';
  }
  function day(iso) {
    var d = iso ? new Date(iso) : null;
    return d && !isNaN(d) ? d.toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric', year: 'numeric' }) : '';
  }
  function ext(file) {
    var m = /\.([a-z0-9]{2,5})$/i.exec(file.name || '');
    var e = m ? m[1].toLowerCase() : '';
    return /^(m4a|mp3|wav|aac|ogg|webm|mp4|pdf|png|jpe?g|webp)$/.test(e) ? e : '';
  }
  var AUDIO_TYPE = { m4a: 'audio/mp4', mp4: 'audio/mp4', mp3: 'audio/mpeg', wav: 'audio/wav', aac: 'audio/aac', ogg: 'audio/ogg', webm: 'audio/webm' };
  var toastTimer = 0;
  function toast(text) {
    var t = $('toast'); t.textContent = text; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 5000);
  }
  function chapter(id) { return ((state.sheet && state.sheet.chapters) || []).filter(function (c) { return c.id === id; })[0] || null; }
  function dataOf(id, kind) { return (state.media[id] || {})[kind] || null; }
  /* מה שנשמר, בלי השדה שהשרת מוסיף */
  function clean(data) { var o = Object.assign({}, data || {}); delete o.updated_at; return o; }

  // ---------------------------------------------------------------- כניסה
  function gate(title, text, actions, fine) {
    $('app').hidden = true; $('gate').hidden = false;
    $('gate-title').textContent = title; $('gate-text').textContent = text;
    var a = $('gate-actions'); a.textContent = ''; add(a, actions || []);
    $('gate-fine').textContent = fine || '';
  }
  function signInFailed(e) { $('gate-fine').textContent = (e && e.text) || (A && A.explain && A.explain(e)) || 'ההתחברות נכשלה.'; }
  function otherAccount() { return btn('כניסה עם חשבון אחר', 'btn ghost', function () { A.signIn({ other: true }).catch(signInFailed); }); }
  function retryBtn() { return btn('ניסיון נוסף', 'btn', function () { location.reload(); }); }
  function start() {
    if (!A || !M) return gate('אין חיבור', 'הדף הזה עובד רק כחלק מהאתר, כי הכניסה והאחסון מגיעים ממנו.', []);
    A.me().then(function (m) {
      if (!m) {
        return gate('תוצרי הפרקים', 'הכניסה למנהלים בלבד.', [btn('כניסה עם Google', 'btn', function () { A.signIn().catch(signInFailed); })],
          'זו אותה כניסה של האתר. ההרשאה נבדקת בשרת: מי שאינו מנהל לא יכול לשמור או להעלות דבר.');
      }
      state.me = m;
      if (m.profile && m.profile.status === 'blocked') return gate('הגישה נחסמה', 'הגישה של החשבון ' + m.email + ' נחסמה.', [otherAccount()]);
      if (!m.is_admin) {
        return gate('אין הרשאה', 'העלאת תוצרים פתוחה למנהלים בלבד. החשבון ' + (m.email || '') + ' אינו מוגדר כמנהל.',
          [otherAccount(), h('a', { class: 'btn ghost', href: SITE + 'account/index.html' }, 'לאזור האישי')]);
      }
      return enter();
    }).catch(function (e) {
      gate('אין חיבור', 'לא הצלחנו להגיע לשרת. ייתכן שאין רשת.', [retryBtn()], (e && e.message) || '');
    });
  }
  function getJSON(url) {
    return fetch(url, { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }
  function enter() {
    return getJSON(SITE + 'courses/courses.json').then(function (c) {
      state.courses = (c && c.courses) || [];
      var want = QS.get('course');
      state.course = (state.courses.filter(function (x) { return x.id === want; })[0] || state.courses[0] || {}).id || '';
      if (!state.course) throw new Error('no courses');
      return loadCourse();
    }).then(function () {
      $('gate').hidden = true; $('app').hidden = false;
      window.addEventListener('hashchange', fromHash);
      fromHash();
    }).catch(function (e) {
      gate('אין נתונים', 'רשימת הפרקים לא נטענה. אם האתר רק עכשיו התעדכן, ניסיון נוסף בעוד דקה יעזור.', [retryBtn()], (e && e.message) || '');
    });
  }
  function loadCourse() {
    return getJSON(SITE + 'courses/' + state.course + '/production.json').then(function (sheet) {
      state.sheet = sheet;
      return M.load(state.course).then(function (m) { state.media = m; state.missing = false; }, function (e) {
        state.media = {};
        state.missing = /PGRST202|PGRST106/.test(String(e.code)) || /could not find the function/i.test(e.message || '');
        if (!state.missing) throw e;
      });
    }).then(render);
  }
  function fromHash() {
    var id = decodeURIComponent((location.hash || '').slice(1));
    if (id && !chapter(id)) id = '';
    if (id === state.open) return;
    state.open = id; render();
    if (id) { var el = $('ch-' + id); if (el) el.scrollIntoView({ block: 'start', behavior: 'auto' }); }
  }
  function setOpen(id) {
    stopAudio();
    state.open = state.open === id ? '' : id;
    history.replaceState(null, '', location.pathname + location.search + (state.open ? '#' + state.open : ''));
    render();
  }

  // ---------------------------------------------------------------- המסך
  function render() {
    renderCourses(); renderUsage(); renderNotice();
    var list = $('list'); list.textContent = '';
    ((state.sheet && state.sheet.chapters) || []).forEach(function (ch) { list.appendChild(chapterItem(ch)); });
    if (!list.children.length) list.appendChild(h('li', { class: 'empty' }, 'בקורס הזה עוד אין פרקים כתובים.'));
  }
  function renderCourses() {
    var box = $('courses'); box.textContent = '';
    if (state.courses.length < 2) return;
    add(box, h('div', { class: 'seg', role: 'group', 'aria-label': 'קורס' }, state.courses.map(function (c) {
      return btn(c.name, '', function () {
        if (c.id === state.course) return;
        stopAudio(); state.course = c.id; state.open = ''; state.drafts = {};
        loadCourse().catch(function (e) { toast(M.explain(e)); });
      }, { 'aria-pressed': String(c.id === state.course) });
    })));
  }
  function renderUsage() {
    var bytes = 0, files = 0;
    Object.keys(state.media).forEach(function (id) {
      ['podcast', 'slides'].forEach(function (k) { var d = state.media[id][k]; if (d && d.bytes) { bytes += d.bytes; files++; } });
    });
    var u = $('usage'); u.textContent = '';
    if (!files) return;
    var part = Math.min(1, bytes / FREE_BYTES);
    add(u, ['באחסון: ' + size(bytes) + ' מתוך 1GB שבחבילה החינמית',
      h('span', { class: 'meter' + (part > .8 ? ' warn' : ''), role: 'img', 'aria-label': Math.round(part * 100) + ' אחוז מהאחסון בשימוש' }, h('i', { style: 'width:' + Math.max(1, Math.round(part * 100)) + '%' }))]);
  }
  function renderNotice() {
    var n = $('notice'); n.textContent = ''; n.hidden = !state.missing;
    if (state.missing) add(n, [h('b', null, 'האחסון של תוצרי הפרקים עוד לא הותקן בבסיס הנתונים. '),
      'אפשר לקרוא כאן את דפי ההפקה ולהתחיל להפיק. ההעלאה תיפתח אחרי ההתקנה.']);
  }
  function chip(kind, d) {
    var has = !!d, warn = has && kind === 'podcast' && !(d.topics || []).length;
    return h('span', { class: 'chip' + (warn ? ' warn' : has ? ' ok' : '') },
      has ? h('span', { 'aria-hidden': 'true' }, '✓ ') : null, KINDS[kind],
      h('span', { class: 'vh' }, has ? (warn ? ': הועלה, בלי זמני נושאים' : ': הועלה') : ': חסר'),
      warn ? h('span', { 'aria-hidden': 'true' }, ' · בלי נושאים') : null);
  }
  function chapterItem(ch) {
    var open = state.open === ch.id, m = state.media[ch.id] || {};
    var li = h('li', { class: 'm-ch' + (open ? ' open' : ''), id: 'ch-' + ch.id });
    add(li, h('h2', { class: 'm-ch-h' }, h('button', { type: 'button', 'aria-expanded': String(open), 'aria-controls': 'ed-' + ch.id, on: { click: function () { setOpen(ch.id); } } },
      h('span', { class: 'ch-n', 'aria-hidden': 'true' }, ch.n), h('span', { class: 'm-ch-t' }, h('span', { class: 'vh' }, 'פרק ' + ch.n + ': '), ch.title),
      h('span', { class: 'm-chips' }, chip('podcast', m.podcast), chip('slides', m.slides), chip('notebook', m.notebook)))));
    if (open) add(li, h('div', { class: 'm-ed', id: 'ed-' + ch.id }, sheetBox(ch),
      h('div', { class: 'm-cards' }, card(ch, 'podcast'), card(ch, 'slides'), card(ch, 'notebook'))));
    return li;
  }
  function redraw(ch, kind) {
    var old = document.querySelector('#ed-' + ch.id + ' [data-kind="' + kind + '"]');
    if (kind === 'podcast') stopAudio();
    if (old) old.replaceWith(card(ch, kind));
    var head = document.querySelector('#ch-' + ch.id + ' .m-chips');
    if (head) { var m = state.media[ch.id] || {}; head.textContent = ''; add(head, [chip('podcast', m.podcast), chip('slides', m.slides), chip('notebook', m.notebook)]); }
    renderUsage();
  }
  function setData(ch, kind, data) {
    state.media[ch.id] = state.media[ch.id] || {};
    if (data) state.media[ch.id][kind] = Object.assign({}, data, { updated_at: new Date().toISOString() });
    else delete state.media[ch.id][kind];
    delete state.drafts[ch.id + ':' + kind];
    redraw(ch, kind);
  }

  // ---------------------------------------------------------------- דף ההפקה
  function prompts(ch) {
    var s = state.sheet, who = s.audience || ('לומדים בקורס ' + s.name);
    var topics = ch.topics.map(function (t, i) { return (i + 1) + '. ' + t.title; }).join('\n');
    return {
      podcast: 'הפודקאסט מיועד ל' + who + ', שלומדים את הפרק "' + ch.title + '" בפעם הראשונה. דברו בעברית פשוטה וברורה.\n'
        + 'פתחו בשאלה המנחה של הפרק' + (ch.question ? ': ' + ch.question : '.') + '\n'
        + 'עברו על הנושאים בסדר הזה, נושא אחרי נושא, בלי לדלג ובלי לחזור אחורה:\n' + topics + '\n'
        + 'בכל מעבר לנושא חדש אמרו במפורש את שם הנושא, למשל: "הנושא הבא: ...". כך המאזינים יודעים איפה הם נמצאים.\n'
        + 'הסבירו כל מושג בפעם הראשונה שהוא מופיע, והשתמשו במונחים העבריים שבמילון המונחים. הביאו את הדוגמאות שבטקסט ואת המספרים מהטבלה "מספרים שכדאי לזכור", ואל תוסיפו עובדות או מספרים שאינם במסמך. הקדישו זמן לטעויות הנפוצות ולתיקון שלהן. אל תקריאו נוסחאות סימן אחרי סימן, אלא הסבירו במילים מה הן אומרות. המסמך מזכיר הדגמות אינטראקטיביות ושאלות בדיקה: השתמשו ברעיון שהן מסבירות, אבל אל תפנו את המאזינים אליהן ואל תזכירו מסכים או כפתורים.\n'
        + 'סיימו בסיכום קצר שעונה על השאלה המנחה.',
      slides: 'מצגת סיכום בעברית ל' + who + ', על הפרק "' + ch.title + '". שקף פתיחה עם שם הפרק והשאלה המנחה שלו. אחריו שקף אחד לכל נושא, בסדר הזה:\n' + topics + '\n'
        + 'אחריהם שקף "מספרים שכדאי לזכור", שקף "טעויות נפוצות", ושקף סיכום שעונה על השאלה המנחה. בכל שקף כותרת שהיא טענה אחת ברורה, ולכל היותר ארבע נקודות קצרות. השתמשו רק במונחים, במספרים ובנוסחאות שבמסמך, ואל תוסיפו מידע ממקור אחר. כל הטקסט בעברית, מימין לשמאל. מונח באנגלית מופיע רק בסוגריים, ליד המונח העברי.'
    };
  }
  function copyBox(label, text) {
    var ta = h('textarea', { class: 'm-copy', readOnly: true, rows: 6, dir: 'rtl', 'aria-label': label }); ta.value = text;
    var b = btn('להעתיק', 'btn ghost sm', function () {
      var done = function () { b.textContent = 'הועתק ✓'; setTimeout(function () { b.textContent = 'להעתיק'; }, 2500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { ta.select(); });
      else { ta.select(); try { document.execCommand('copy'); done(); } catch (e) { /* נשאר מסומן להעתקה ביד */ } }
    });
    return h('div', { class: 'm-copy-box' }, h('div', { class: 'm-copy-head' }, h('b', null, label), b), ta);
  }
  function sheetBox(ch) {
    var s = state.sheet, p = prompts(ch), name = (s.notebook_name || s.name) + ' · פרק ' + ch.n + ': ' + ch.title;
    var key = 'campus-media-sheet-open', open = false;
    try { open = localStorage.getItem(key) !== '0' && !((state.media[ch.id] || {}).podcast && (state.media[ch.id] || {}).slides && (state.media[ch.id] || {}).notebook); } catch (e) { open = true; }
    var d = h('details', { class: 'm-sheet', open: open, on: { toggle: function () { try { localStorage.setItem(key, d.open ? '1' : '0'); } catch (e) { /* מצב פרטי */ } } } },
      h('summary', null, 'דף הפקה: מה מפיקים ב-NotebookLM לפרק הזה'),
      h('ol', { class: 'm-steps' },
        h('li', null, h('b', null, 'מחברת לפרק. '), 'ב-NotebookLM (אצל Google הוא נקרא עכשיו Gemini Notebook) יוצרים מחברת חדשה בשם ',
          h('span', { class: 'm-q' }, name), ch.source ? [' ומעלים אליה מקור אחד בלבד: ', h('span', { class: 'm-file-name', dir: 'auto' }, ch.source), '.'] : ' ומעלים אליה את מסמך המקור של הפרק.',
          ' שפת הפלט: עברית (Settings ← Output Language).'),
        h('li', null, h('b', null, 'פודקאסט. '), 'בחלונית Studio בוחרים Audio Overview. פורמט: Deep Dive. שפה: עברית. אורך: Default. מדביקים את ההנחיה, מפיקים, ומורידים את הקובץ (m4a).',
          copyBox('ההנחיה לפודקאסט', p.podcast)),
        h('li', null, h('b', null, 'מצגת. '), 'בחלונית Studio בוחרים Slide Deck, שפת פלט עברית, ומדביקים את ההנחיה. כדאי להפעיל Review outline notes לפני Generate now. מורידים כ-PDF (תפריט שלוש הנקודות).',
          copyBox('ההנחיה למצגת', p.slides)),
        h('li', null, h('b', null, 'מפת הפרק. '), 'בחלונית Studio בוחרים Mind Map. אין צורך בהנחיה ואין מה להוריד: המפה נשארת במחברת, והלומדים פותחים אותה שם ושואלים עליה שאלות.'),
        h('li', null, h('b', null, 'בדיקה. '), 'משווים כל מספר שנאמר בפודקאסט או מופיע במצגת לטבלה "מספרים שכדאי לזכור" שבמסמך המקור, ועוברים על הכתיב ועל כיוון הטקסט בשקפים.'),
        h('li', null, h('b', null, 'שיתוף המחברת. '), 'כפתור Share, ואז גישה לכל מי שיש לו את הקישור, בהרשאת צפייה (Viewer). משתפים את המחברת המלאה, לא "צ\'ט בלבד", כדי שהמפה והתוצרים ייראו. מעתיקים את הקישור. לפני ההדבקה כאן כדאי לפתוח אותו בחלון פרטי עם חשבון Google אחר, ולוודא שהמפה נפתחת ושאפשר לשאול שאלה.'),
        h('li', null, h('b', null, 'העלאה, כאן למטה. '), 'מעלים את קובץ הפודקאסט ומסמנים מתי מתחיל כל נושא, מעלים את ה-PDF של המצגת, ומדביקים את הקישור למחברת. שם הקובץ לא משנה. מה שנשמר מופיע בפרק מיד.')),
      h('p', { class: 'm-fine' }, 'תזכורת: למחברת ב-Google מעלים רק את מסמך המקור הבלתי מסווג של הפרק, ושום דבר אחר.'));
    return d;
  }

  // ---------------------------------------------------------------- כרטיס של תוצר
  function card(ch, kind) {
    var d = dataOf(ch.id, kind), c = h('section', { class: 'card m-card', 'data-kind': kind, 'aria-label': KINDS[kind] + ', פרק ' + ch.n });
    var status = h('p', { class: 'm-status', role: 'status', 'aria-live': 'polite' });
    var ctx = { ch: ch, kind: kind, card: c, status: status, bar: null };
    add(c, h('h3', null, KINDS[kind] === 'מחברת' ? 'מחברת לשאלות ולמפת הפרק' : KINDS[kind]));
    if (kind === 'podcast') podcastCard(ctx, d);
    else if (kind === 'slides') slidesCard(ctx, d);
    else notebookCard(ctx, d);
    add(c, status);
    if (state.missing) c.querySelectorAll('input,button,textarea').forEach(function (x) { if (!x.closest('.m-copy-box')) x.disabled = true; });
    return c;
  }
  function busy(ctx, on) {
    ctx.card.classList.toggle('busy', !!on);
    ctx.card.querySelectorAll('input,button').forEach(function (x) { x.disabled = !!on; });
  }
  function progress(ctx, part, text) {
    if (!ctx.bar) { ctx.bar = h('div', { class: 'meter m-progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'התקדמות ההעלאה' }, h('i')); ctx.card.insertBefore(ctx.bar, ctx.status); }
    var pc = Math.round(Math.max(0, Math.min(1, part)) * 100);
    ctx.bar.firstChild.style.width = pc + '%'; ctx.bar.setAttribute('aria-valuenow', pc);
    if (text) ctx.status.textContent = text;
  }
  function failed(ctx, e) {
    busy(ctx, false);
    if (ctx.bar) { ctx.bar.remove(); ctx.bar = null; }
    ctx.status.className = 'm-status bad';
    ctx.status.textContent = (e && e.text) || M.explain(e);
  }
  function fileButton(label, accept, multiple, onPick, cls) {
    var input = h('input', { type: 'file', accept: accept, multiple: !!multiple, class: 'vh', on: { change: function () {
      var files = Array.prototype.slice.call(input.files || []); input.value = '';
      if (files.length) onPick(files);
    } } });
    return h('label', { class: (cls || 'btn') + ' m-pick' }, input, h('span', null, label));
  }
  function linkForm(ctx, placeholder, label, makeData) {
    var input = h('input', { type: 'url', class: 'm-in', dir: 'ltr', placeholder: placeholder, 'aria-label': label, autocomplete: 'off', spellcheck: 'false' });
    var d = dataOf(ctx.ch.id, ctx.kind);
    if (d && d.url) input.value = d.url;
    var form = h('form', { class: 'm-row', on: { submit: function (e) {
      e.preventDefault();
      var url = input.value.trim();
      if (!/^https:\/\/\S+$/.test(url)) { ctx.status.className = 'm-status bad'; ctx.status.textContent = 'צריך כתובת מלאה שמתחילה ב-https.'; input.focus(); return; }
      busy(ctx, true);
      M.save(state.course, ctx.ch.id, ctx.kind, makeData(url)).then(function (saved) {
        setData(ctx.ch, ctx.kind, saved); toast(savedText(ctx.kind));
      }).catch(function (err) { failed(ctx, err); });
    } } }, input, h('button', { class: 'btn sm', type: 'submit' }, 'לשמור'));
    return form;
  }
  function savedText(kind) {
    return kind === 'podcast' ? 'הפודקאסט נשמר. הוא כבר מופיע בפרק.' : kind === 'slides' ? 'המצגת נשמרה. היא כבר מופיעה בפרק.' : 'הקישור למחברת נשמר. הוא כבר מופיע בפרק.';
  }
  /* מחיקה בשתי לחיצות, בלי חלון קופץ */
  function deleteButton(ctx, doneText) {
    var armed = 0, b = btn('למחוק', 'm-del', function () {
      if (!armed) {
        b.textContent = 'בטוח? ללחוץ שוב כדי למחוק'; b.classList.add('armed');
        armed = setTimeout(function () { armed = 0; b.textContent = 'למחוק'; b.classList.remove('armed'); }, 5000);
        return;
      }
      clearTimeout(armed); busy(ctx, true);
      M.remove(state.course, ctx.ch.id, ctx.kind).then(function () { setData(ctx.ch, ctx.kind, null); toast(doneText); })
        .catch(function (e) { failed(ctx, e); });
    });
    return b;
  }
  function meta(parts) { return h('p', { class: 'm-meta' }, parts.filter(Boolean).join(' · ')); }

  // ---------------------------------------------------------------- פודקאסט
  var audio = null;
  function stopAudio() { if (audio) { try { audio.pause(); } catch (e) { /* כבר נעצר */ } audio = null; } }
  function duration(file) {
    return new Promise(function (res) {
      var a = new Audio(), url = URL.createObjectURL(file), done = function (v) { URL.revokeObjectURL(url); res(v); };
      a.preload = 'metadata';
      a.onloadedmetadata = function () { done(isFinite(a.duration) ? Math.round(a.duration) : 0); };
      a.onerror = function () { done(0); };
      setTimeout(function () { done(0); }, 8000);
      a.src = url;
    });
  }
  function uploadPodcast(ctx, file) {
    var e = ext(file);
    if (!AUDIO_TYPE[e]) return failed(ctx, { text: 'צריך קובץ שמע: m4a (כמו ש-NotebookLM מוריד), mp3 או wav.' });
    if (file.size > MAX_FILE) return failed(ctx, { text: 'הקובץ שוקל ' + size(file.size) + '. אפשר להעלות עד 50MB לקובץ.' });
    var old = dataOf(ctx.ch.id, 'podcast'), path = M.pathFor(state.course, ctx.ch.id, 'podcast') + '.' + e;
    ctx.status.className = 'm-status'; busy(ctx, true); progress(ctx, 0, 'מעלה את הקובץ…');
    duration(file).then(function (sec) {
      return M.upload(path, file, { type: AUDIO_TYPE[e], onProgress: function (p) { progress(ctx, p, 'מעלה את הקובץ… ' + Math.round(p * 100) + '%'); } }).then(function () {
        var data = { path: path, bytes: file.size, name: file.name };
        if (sec) data.seconds = sec;
        if (old && (old.topics || []).length) data.topics = old.topics.filter(function (t) { return !sec || t.t < sec; });
        return M.save(state.course, ctx.ch.id, 'podcast', data).catch(function (err) { return M.removeFiles([path]).then(function () { throw err; }); });
      });
    }).then(function (saved) {
      setData(ctx.ch, 'podcast', saved);
      toast(old && (old.topics || []).length ? 'הקובץ הוחלף. כדאי לבדוק שזמני הנושאים עדיין מתאימים.' : 'הפודקאסט נשמר. נשאר לסמן מתי מתחיל כל נושא.');
    }).catch(function (err) { failed(ctx, err); });
  }
  function podcastCard(ctx, d) {
    var c = ctx.card;
    add(c, h('p', { class: 'sub' }, 'קובץ שמע אחד לפרק. בעמוד הפרק הוא מתנגן בנגן, עם רשימת נושאים שאפשר לקפוץ ביניהם.'));
    if (!d) {
      add(c, [h('div', { class: 'm-actions' }, fileButton('לבחור קובץ שמע', 'audio/*,.m4a,.mp3,.wav', false, function (f) { uploadPodcast(ctx, f[0]); })),
        h('p', { class: 'm-fine' }, 'm4a כמו ש-NotebookLM מוריד, או mp3. עד 50MB.'),
        h('details', { class: 'm-alt' }, h('summary', null, 'הקובץ מאוחסן במקום אחר? אפשר לשמור קישור'),
          linkForm(ctx, 'https://…/podcast.m4a', 'קישור ישיר לקובץ השמע', function (url) { return { url: url }; }),
          h('p', { class: 'm-fine' }, 'קישור כזה פתוח לכל מי שמחזיק בו. קובץ שמועלה כאן נשאר מאחורי הכניסה.'))]);
      return;
    }
    add(c, meta([d.name || (d.url ? 'קישור חיצוני' : 'קובץ שמע'), d.seconds ? 'אורך ' + M.clock(d.seconds) : '', size(d.bytes), day(d.updated_at) ? 'עודכן ' + day(d.updated_at) : '']));
    var a = h('audio', { controls: true, preload: 'none', class: 'm-audio', 'aria-label': 'האזנה לפודקאסט של פרק ' + ctx.ch.n });
    add(c, a);
    M.resolve('podcast', d).then(function (r) { a.src = r.file; }, function () { ctx.status.className = 'm-status bad'; ctx.status.textContent = 'הקובץ לא נמצא באחסון. כדאי להעלות אותו שוב.'; });
    a.addEventListener('play', function () { audio = a; });
    add(c, topicsEditor(ctx, d, a));
    add(c, h('div', { class: 'm-actions end' }, fileButton('להחליף קובץ', 'audio/*,.m4a,.mp3,.wav', false, function (f) { uploadPodcast(ctx, f[0]); }, 'btn ghost sm'), deleteButton(ctx, 'הפודקאסט נמחק מהפרק.')));
  }
  function topicRows(ch, d) {
    var key = ch.id + ':podcast';
    if (state.drafts[key]) return state.drafts[key];
    var rows;
    if ((d.topics || []).length) rows = d.topics.map(function (t) { return { time: M.clock(t.t), n: t.n, id: t.id || '' }; });
    else rows = [{ time: '0:00', n: 'פתיחה', id: '' }].concat(ch.topics.map(function (t) { return { time: '', n: t.title, id: t.id }; })).concat([{ time: '', n: 'סיכום', id: '' }]);
    return (state.drafts[key] = rows);
  }
  function topicsEditor(ctx, d, a) {
    var rows = topicRows(ctx.ch, d), list = h('ol', { class: 'm-trows' }), box = h('div', { class: 'm-topics' });
    function draw() {
      list.textContent = '';
      rows.forEach(function (r, i) {
        var time = h('input', { type: 'text', class: 'm-in t-time', dir: 'ltr', inputMode: 'numeric', placeholder: 'דק:שנ', value: r.time, 'aria-label': 'מתי מתחיל הנושא ' + (r.n || (i + 1)) + ', בדקות ושניות',
          on: { input: function () { r.time = time.value; time.removeAttribute('aria-invalid'); } } });
        var name = h('input', { type: 'text', class: 'm-in t-name', value: r.n, maxLength: 160, 'aria-label': 'שם הנושא ' + (i + 1), on: { input: function () { r.n = name.value; } } });
        add(list, h('li', null, time, name,
          btn('עכשיו', 'btn ghost sm', function () { r.time = M.clock(Math.floor(a.currentTime || 0)); time.value = r.time; time.removeAttribute('aria-invalid'); }, { title: 'לקבוע את הזמן לנקודה שבה הנגן נמצא עכשיו', 'aria-label': 'לקבוע את ' + (r.n || 'הנושא') + ' לזמן הנוכחי בנגן' }),
          btn('▶', 'm-ico', function () { var t = M.seconds(r.time); if (isNaN(t)) return; a.currentTime = t; a.play().catch(function () {}); }, { 'aria-label': 'לנגן מתחילת ' + (r.n || 'הנושא') }),
          btn('✕', 'm-ico', function () { rows.splice(i, 1); draw(); }, { 'aria-label': 'להסיר את ' + (r.n || 'הנושא') + ' מהרשימה' })));
      });
    }
    draw();
    function save() {
      var out = [], last = -1, bad = -1;
      rows.forEach(function (r, i) {
        if (bad >= 0 || !String(r.time).trim() || !String(r.n).trim()) return;
        var t = M.seconds(r.time);
        if (isNaN(t) || t <= last || (d.seconds && t >= d.seconds)) { bad = i; return; }
        last = t; out.push(r.id ? { t: t, n: r.n.trim(), id: r.id } : { t: t, n: r.n.trim() });
      });
      if (bad >= 0) {
        var inp = list.querySelectorAll('.t-time')[bad];
        if (inp) { inp.setAttribute('aria-invalid', 'true'); inp.focus(); }
        ctx.status.className = 'm-status bad';
        ctx.status.textContent = 'הזמן של "' + rows[bad].n + '" לא מתאים: כותבים דקות ושניות (למשל 4:30), כל נושא מתחיל אחרי הקודם, ולפני סוף הקובץ.';
        return;
      }
      var skipped = rows.filter(function (r) { return String(r.n).trim() && !String(r.time).trim(); }).length;
      busy(ctx, true);
      M.save(state.course, ctx.ch.id, 'podcast', Object.assign(clean(d), { topics: out })).then(function (saved) {
        setData(ctx.ch, 'podcast', saved);
        toast(out.length + ' נושאים נשמרו.' + (skipped ? ' ' + skipped + ' בלי זמן לא יסומנו בנגן.' : ''));
      }).catch(function (e) { failed(ctx, e); });
    }
    return add(box, [h('h4', null, 'מתי מתחיל כל נושא'),
      h('p', { class: 'm-fine' }, 'מנגנים את הפודקאסט, וכשהמגישים עוברים לנושא לוחצים "עכשיו" בשורה שלו. אפשר גם להקליד זמן, למשל 4:30. נושא בלי זמן לא יסומן בנגן.'),
      list,
      h('div', { class: 'm-actions' }, btn('להוסיף נושא', 'btn ghost sm', function () { rows.push({ time: '', n: '', id: '' }); draw(); var n = list.querySelectorAll('.t-name'); n[n.length - 1].focus(); }),
        btn('לשמור את הנושאים', 'btn sm', save))]);
  }

  // ---------------------------------------------------------------- מצגת
  var pdfjs = null;
  function loadPdfjs() {
    if (!pdfjs) pdfjs = import('./vendor/pdfjs/pdf.min.mjs').then(function (lib) {
      lib.GlobalWorkerOptions.workerSrc = new URL('vendor/pdfjs/pdf.worker.min.mjs', location.href).href;
      return lib;
    });
    return pdfjs;
  }
  function toBlob(canvas) {
    return new Promise(function (res, rej) {
      canvas.toBlob(function (b) {
        if (b && b.type === 'image/webp') return res(b);
        canvas.toBlob(function (j) { j ? res(j) : rej(new Error('image failed')); }, 'image/jpeg', 0.88);     /* דפדפן שלא שומר webp */
      }, 'image/webp', 0.86);
    });
  }
  function drawTo(width, height, paint) {
    var scale = Math.min(1, PAGE_WIDTH / width), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(width * scale)); c.height = Math.max(1, Math.round(height * scale));
    return Promise.resolve(paint(c, scale)).then(function () { return toBlob(c); }).then(function (b) { c.width = c.height = 0; return b; });
  }
  /* PDF -> תמונה לכל עמוד */
  function pagesOfPdf(file, onPage) {
    return Promise.all([loadPdfjs(), file.arrayBuffer()]).then(function (r) {
      return r[0].getDocument({ data: r[1] }).promise;
    }).then(function (doc) {
      if (doc.numPages > MAX_PAGES) throw { text: 'במצגת ' + doc.numPages + ' עמודים. אפשר להעלות עד ' + MAX_PAGES + '.' };
      var out = [], i = 1;
      function next() {
        if (i > doc.numPages) return out;
        return doc.getPage(i).then(function (page) {
          var base = page.getViewport({ scale: 1 }), scale = PAGE_WIDTH / base.width, vp = page.getViewport({ scale: scale }), c = document.createElement('canvas');
          c.width = Math.round(vp.width); c.height = Math.round(vp.height);
          return page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise.then(function () { return toBlob(c); }).then(function (b) {
            c.width = c.height = 0; out.push(b); onPage(i, doc.numPages); i++;
            return next();
          });
        });
      }
      return next();
    });
  }
  function pagesOfImages(files, onPage) {
    files = files.slice().sort(function (a, b) { return a.name.localeCompare(b.name, undefined, { numeric: true }); });
    if (files.length > MAX_PAGES) return Promise.reject({ text: 'נבחרו ' + files.length + ' תמונות. אפשר להעלות עד ' + MAX_PAGES + '.' });
    var out = [], i = 0;
    function next() {
      if (i >= files.length) return out;
      return createImageBitmap(files[i]).then(function (bmp) {
        return drawTo(bmp.width, bmp.height, function (c) { c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); });
      }).then(function (b) { out.push(b); i++; onPage(i, files.length); return next(); });
    }
    return Promise.resolve(next());
  }
  function uploadSlides(ctx, files) {
    var pdf = files.length === 1 && (ext(files[0]) === 'pdf' || files[0].type === 'application/pdf') ? files[0] : null;
    var images = files.filter(function (f) { return /^image\/(png|jpeg|webp)$/.test(f.type); });
    if (!pdf && images.length !== files.length) return failed(ctx, { text: 'צריך קובץ PDF אחד (כך NotebookLM מוריד מצגת), או תמונות של השקפים. קובץ PowerPoint לא נפתח בדפדפן: מורידים מ-NotebookLM כ-PDF.' });
    var base = M.pathFor(state.course, ctx.ch.id, 'slides'), done = [], total = 0;
    ctx.status.className = 'm-status'; busy(ctx, true); progress(ctx, 0, 'מכין את השקפים…');
    var making = pdf ? pagesOfPdf(pdf, function (i, n) { progress(ctx, 0.4 * i / n, 'מכין את השקפים… ' + i + ' מתוך ' + n); })
      : pagesOfImages(images, function (i, n) { progress(ctx, 0.4 * i / n, 'מכין את השקפים… ' + i + ' מתוך ' + n); });
    making.then(function (blobs) {
      if (!blobs.length) throw { text: 'לא נמצאו עמודים בקובץ.' };
      var i = 0, extra = pdf && pdf.size <= MAX_FILE ? 1 : 0;
      function next() {
        if (i >= blobs.length) return null;
        var b = blobs[i], p = base + '/' + String(i + 1).padStart(2, '0') + (b.type === 'image/webp' ? '.webp' : '.jpg');
        return M.upload(p, b, { type: b.type }).then(function () {
          done.push(p); total += b.size; i++;
          progress(ctx, 0.4 + 0.6 * i / (blobs.length + extra), 'מעלה שקף ' + i + ' מתוך ' + blobs.length + '…');
          return next();
        });
      }
      return Promise.resolve(next()).then(function () {
        var data = { pages: done.slice(), name: (pdf || files[0]).name };
        if (!extra) return data;
        var pp = base + '/deck.pdf';
        progress(ctx, 0.97, 'מעלה את ה-PDF להורדה…');
        return M.upload(pp, pdf, { type: 'application/pdf' }).then(function () { done.push(pp); total += pdf.size; data.pdf = pp; return data; });
      });
    }).then(function (data) {
      data.bytes = total;
      return M.save(state.course, ctx.ch.id, 'slides', data);
    }).then(function (saved) {
      setData(ctx.ch, 'slides', saved); toast(savedText('slides'));
    }).catch(function (err) {
      if (!(err && (err.text || err.code))) try { console.warn('slides:', err); } catch (e) { /* אין קונסולה */ }
      M.removeFiles(done).then(function () { failed(ctx, err && (err.text || err.code) ? err : { text: 'הקובץ לא נפתח. כדאי לוודא שזה PDF תקין ולנסות שוב.' }); });
    });
  }
  function slidesCard(ctx, d) {
    var c = ctx.card;
    add(c, h('p', { class: 'sub' }, 'מצגת הסיכום של הפרק. ה-PDF הופך כאן לתמונות, כדי שהמצגת תיפתח בתוך הפרק גם בטלפון.'));
    var pick = function (cls, label) { return fileButton(label, '.pdf,application/pdf,image/png,image/jpeg,image/webp', true, function (f) { uploadSlides(ctx, f); }, cls); };
    if (!d) {
      add(c, [h('div', { class: 'm-actions' }, pick('btn', 'לבחור PDF של המצגת')),
        h('p', { class: 'm-fine' }, 'PDF כמו ש-NotebookLM מוריד, עד 50MB ועד ' + MAX_PAGES + ' שקפים. אפשר גם לבחור תמונות של השקפים.'),
        h('details', { class: 'm-alt' }, h('summary', null, 'המצגת מאוחסנת במקום אחר? אפשר לשמור קישור'),
          linkForm(ctx, 'https://…', 'קישור למצגת', function (url) { return { url: url }; }),
          h('p', { class: 'm-fine' }, 'מצגת בקישור נפתחת בלשונית חדשה, מחוץ לקמפוס.'))]);
      return;
    }
    if (d.url) {
      add(c, [meta(['קישור חיצוני', day(d.updated_at) ? 'עודכן ' + day(d.updated_at) : '']),
        h('p', null, h('a', { href: d.url, target: '_blank', rel: 'noopener noreferrer', dir: 'ltr', class: 'm-url' }, d.url))]);
    } else {
      add(c, meta([d.name || 'מצגת', (d.pages || []).length + ' שקפים', size(d.bytes), day(d.updated_at) ? 'עודכן ' + day(d.updated_at) : '']));
      var strip = h('div', { class: 'm-thumbs scroll-x', tabIndex: 0, role: 'region', 'aria-label': 'השקפים של פרק ' + ctx.ch.n });
      add(c, strip);
      M.resolve('slides', d).then(function (r) {
        r.pages.forEach(function (u, i) { strip.appendChild(h('img', { src: u, alt: 'שקף ' + (i + 1), loading: 'lazy', decoding: 'async' })); });
        if (r.pdf) add(c.querySelector('.m-actions'), h('a', { class: 'btn ghost sm', href: r.pdf, target: '_blank', rel: 'noopener' }, 'לפתוח את ה-PDF'));
      }, function () { ctx.status.className = 'm-status bad'; ctx.status.textContent = 'השקפים לא נמצאו באחסון. כדאי להעלות את המצגת שוב.'; });
    }
    add(c, h('div', { class: 'm-actions end' }, pick('btn ghost sm', 'להחליף מצגת'), deleteButton(ctx, 'המצגת נמחקה מהפרק.')));
  }

  // ---------------------------------------------------------------- מחברת
  function notebookCard(ctx, d) {
    var c = ctx.card;
    add(c, [h('p', { class: 'sub' }, 'קישור למחברת המשותפת של הפרק ב-NotebookLM. שם הלומדים פותחים את מפת הפרק ושואלים שאלות על החומר.'),
      linkForm(ctx, 'https://notebooklm.google.com/notebook/…', 'הקישור למחברת המשותפת', function (url) { return { url: url }; }),
      h('p', { class: 'm-fine' }, 'מתקבל רק קישור של Google (notebooklm.google.com או notebook.google.com). לפני המעבר הלומדים רואים הבהרה: המחברת נפתחת אצל Google, צריך חשבון Google אישי, והשאלות נשלחות ל-Google ולא נשמרות אצלנו.')]);
    if (d) add(c, [meta([day(d.updated_at) ? 'עודכן ' + day(d.updated_at) : '']),
      h('div', { class: 'm-actions end' }, h('a', { class: 'btn ghost sm', href: d.url, target: '_blank', rel: 'noopener noreferrer' }, 'לפתוח לבדיקה ↗'), deleteButton(ctx, 'הקישור למחברת נמחק מהפרק.'))]);
  }

  start();
})();
