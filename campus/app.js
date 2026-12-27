/* Small helpers shared by the account page, the attendance page and the commanders' system.
   Everything on these pages is built from DOM nodes (never from HTML strings with people's text in them). */
var App = (function () {
  'use strict';
  var A = window.CampusAuth;

  function h(tag, attrs, kids) {
    var n = document.createElement(tag), k;
    for (k in (attrs || {})) {
      if (attrs[k] == null || attrs[k] === false) continue;
      if (k === 'html') n.innerHTML = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (k === 'value') n.value = attrs[k];
      else if (k === 'checked' || k === 'disabled' || k === 'selected' || k === 'hidden' || k === 'open' || k === 'required') { if (attrs[k]) n[k] = true; }
      else n.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    add(n, kids);
    return n;
  }
  /* children may be nodes, text, or lists of them (nested lists are fine); empty values are skipped */
  function add(n, c) {
    if (c == null || c === false || c === '') return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(n, x); }); return; }
    n.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); return n; }

  var toastT = 0;
  function toast(msg, kind) {
    var t = document.getElementById('toast'); if (!t) return;
    t.textContent = msg; t.className = 'toast on' + (kind ? ' ' + kind : '');
    clearTimeout(toastT); toastT = setTimeout(function () { t.className = 'toast'; }, kind === 'bad' ? 6000 : 3200);
  }
  function oops(e) { console.error(e); toast((e && e.text) || A.explain(e), 'bad'); }

  /* Runs an action from a button: the button is disabled while it runs, a failure is shown as a message. */
  function run(btn, fn) {
    if (btn && btn.disabled) return Promise.resolve();
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
    var done = function () { if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); } };
    var p;
    try { p = Promise.resolve(fn()); } catch (e) { p = Promise.reject(e); }
    return p.then(function (v) { done(); return v; }, function (e) { done(); oops(e); });
  }

  /* ---------- dates (the course lives on Israel time) ---------- */
  var WD = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'], WDS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
  function dayOf(iso) { var p = String(iso).slice(0, 10).split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function addDays(isoDay, n) { var d = dayOf(isoDay); d.setUTCDate(d.getUTCDate() + n); return iso(d); }
  function fmtDay(isoDay, long) {
    if (!isoDay) return '';
    var d = dayOf(isoDay);
    return (long ? 'יום ' + WD[d.getUTCDay()] + ', ' : WDS[d.getUTCDay()] + ' ') + d.getUTCDate() + '.' + (d.getUTCMonth() + 1);
  }
  function fmtTime(ts) { if (!ts) return ''; try { return new Date(ts).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jerusalem' }); } catch (e) { return ''; } }
  function fmtStamp(ts) {
    if (!ts) return '';
    try { return new Date(ts).toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric', timeZone: 'Asia/Jerusalem' }) + ' ' + fmtTime(ts); } catch (e) { return ''; }
  }
  /* by the calendar, not by hours: in the morning, what was sent last night was sent yesterday */
  function ilDay(ts) { try { return new Date(ts).toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' }); } catch (e) { return iso(new Date(ts)); } }
  function ago(ts) {
    if (!ts) return '';
    var d = Math.round((dayOf(ilDay(Date.now())) - dayOf(ilDay(ts))) / 86400000);
    return d <= 0 ? 'היום' : d === 1 ? 'אתמול' : 'לפני ' + days(d);
  }
  function days(n) { return n === 1 ? 'יום אחד' : n === 2 ? 'יומיים' : n + ' ימים'; }
  function dur(sec) { var m = Math.round((sec || 0) / 60); return m < 60 ? m + ' דק׳' : Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2) + ' ש׳'; }
  function pct(x) { return Math.round((+x || 0) * 100); }
  function initials(name) { var p = String(name || '').trim().split(/\s+/); return ((p[0] || '').charAt(0) + (p.length > 1 ? p[p.length - 1].charAt(0) : '')) || '·'; }

  /* ---------- a form built from a field list (the same lists the admins edit: form:profile, form:enroll) ---------- */
  var uid = 0;
  function field(def, value) {
    var id = 'f' + (++uid), input, t = def.type || 'text';
    if (t === 'select') {
      input = h('select', { id: id, class: 'in' }, [h('option', { value: '' }, 'בחירה…')].concat((def.options || []).map(function (o) { return h('option', { value: o, selected: String(value) === o }, o); })));
    } else if (t === 'textarea') {
      input = h('textarea', { id: id, class: 'in', rows: '3', maxlength: def.max || 400 }); input.value = value == null ? '' : String(value);
    } else {
      input = h('input', { id: id, class: 'in', type: t === 'number' ? 'number' : (def.input || 'text'), inputmode: t === 'number' ? 'numeric' : def.inputmode, autocomplete: def.autocomplete || 'off',
        min: t === 'number' ? def.min : null, max: t === 'number' ? def.max : null, maxlength: t === 'number' ? null : (def.max || 120), dir: def.dir, placeholder: def.placeholder });
      input.value = value == null ? '' : String(value);
    }
    if (def.help) input.setAttribute('aria-describedby', id + 'h');
    var err = h('div', { class: 'f-err', id: id + 'e', hidden: true });
    var node = h('div', { class: 'f-row' }, [
      h('label', { for: id }, [def.label, def.required ? h('span', { class: 'req', 'aria-hidden': 'true' }, '*') : null]),
      input, def.help ? h('div', { class: 'f-help', id: id + 'h' }, def.help) : null, err]);
    input.addEventListener('input', function () { mark(''); });
    function mark(msg) { err.hidden = !msg; err.textContent = msg || ''; if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    return { key: def.key, def: def, node: node, input: input, mark: mark, get: function () { return input.value.trim(); } };
  }
  /* to a field that something is missing in: its name and the words on what is missing are seen too, below the bar */
  function toField(f) { f.input.focus({ preventScroll: true }); f.node.scrollIntoView({ block: 'nearest' }); }
  function form(defs, values) {
    var fields = (defs || []).map(function (d) { return field(d, values ? values[d.key] : null); });
    return {
      fields: fields,
      nodes: fields.map(function (f) { return f.node; }),
      /* returns the answers, or null after marking what is missing */
      read: function () {
        var out = {}, bad = null;
        fields.forEach(function (f) {
          var v = f.get(), d = f.def;
          f.mark('');
          if (!v) { if (d.required) { f.mark('שדה חובה'); bad = bad || f; } return; }
          if (d.type === 'number') {
            var n = +v;
            if (!isFinite(n) || n !== Math.floor(n) || (d.min != null && n < d.min) || (d.max != null && n > d.max)) {
              f.mark('מספר שלם' + (d.min != null && d.max != null ? ' בין ' + d.min + ' ל-' + d.max : '')); bad = bad || f; return;
            }
            out[d.key] = n;
          } else out[d.key] = v;
        });
        if (bad) { toField(bad); return null; }
        return out;
      },
      mark: function (key, msg) { fields.forEach(function (f) { if (f.key === key) { f.mark(msg); toField(f); } }); }
    };
  }
  /* shows a server-side validation error next to its field when it names one */
  function formError(e, forms) {
    var k = A.fieldOf(e), hit = false;
    if (k) [].concat(forms).forEach(function (f) { if (f && f.fields.some(function (x) { return x.key === k; })) { f.mark(k, e.text || A.explain(e)); hit = true; } });
    if (!hit) oops(e);
  }

  /* ---------- sign-in card ---------- */
  function signInCard(o) {
    var btn = h('button', { class: 'btn', type: 'button', html: A.G_ICON + '<span>כניסה עם Google</span>' });
    var note = h('p', { class: 'f-help', hidden: true }, 'הכניסה עם Google עוד לא הופעלה במערכת. כשהיא תופעל, הכפתור יעבוד.');
    btn.addEventListener('click', function () { run(btn, function () { return A.signIn(); }); });
    A.googleReady().then(function (on) { if (!on) { btn.disabled = true; note.hidden = false; } });
    /* o.onUser: the page also takes a user name and a password. The place stays empty until it is known that this way is on. */
    var user = o.onUser ? h('div', { class: 'si-user' }) : null;
    var foot = o.foot ? h('p', { class: 'f-help' }, o.foot) : null;
    if (user) A.userReady().then(function (on) { if (!on) return; user.appendChild(userForm(o.onUser)); if (foot && o.footUser) foot.textContent = o.footUser; });
    /* inside another app Google does not let anyone in: the line under the title says what does work there */
    var text = h('p', {}, o.text);
    if (A.embedded && A.embedded()) {
      text.textContent = 'הקישור נפתח בתוך אפליקציה אחרת, ושם Google חוסם את הכניסה. פותחים את העמוד בדפדפן.';
      if (user) A.userReady().then(function (on) { if (on) text.textContent = 'הקישור נפתח בתוך אפליקציה אחרת, ושם Google חוסם את הכניסה. פותחים את העמוד בדפדפן, או נכנסים עם שם משתמש.'; });
    }
    return h('section', { class: 'card signin' }, [h('h1', {}, o.title), text, btn, note, user, foot]);
  }

  /* a password field with a button that shows what was typed (there is no second field to type it again) */
  function passField(label, auto) {
    var inp = h('input', { class: 'in', type: 'password', name: 'password', dir: 'ltr', placeholder: label, 'aria-label': label, autocomplete: auto, maxlength: 72, autocapitalize: 'none', spellcheck: 'false' });
    var eye = h('button', { class: 'pw-eye', type: 'button', 'aria-pressed': 'false', 'aria-label': 'להציג את הסיסמה' }, 'הצגה');
    eye.addEventListener('click', function () { var on = inp.type === 'password'; inp.type = on ? 'text' : 'password'; eye.textContent = on ? 'הסתרה' : 'הצגה'; eye.setAttribute('aria-pressed', String(on)); inp.focus(); });
    return { node: h('div', { class: 'pw' }, [inp, eye]), input: inp };
  }

  /* A user name and a password: signing in, and with one press on the line below the same two fields open a new account. */
  function userForm(done) {
    var making = false;
    var name = h('input', { class: 'in', name: 'username', dir: 'ltr', placeholder: 'שם משתמש', 'aria-label': 'שם משתמש', autocomplete: 'username', maxlength: 30, autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false' });
    var pw = passField('סיסמה', 'current-password');
    var lead = h('p', { class: 'f-help' }), msg = h('p', { class: 'f-msg bad', role: 'alert', hidden: true });
    var go = h('button', { class: 'btn', type: 'submit' }), turn = h('button', { class: 'si-turn', type: 'button' });
    var f = h('form', { novalidate: true }, [lead, name, pw.node, msg, go, turn]);
    function bad(text, input) { msg.textContent = text; msg.hidden = !text; if (input) { input.setAttribute('aria-invalid', 'true'); input.focus(); } }
    function clean() { bad(''); [name, pw.input].forEach(function (x) { x.removeAttribute('aria-invalid'); }); }
    function paint() {
      lead.textContent = making ? 'שם משתמש באנגלית, וסיסמה באורך 8 תווים לפחות' : 'או עם שם משתמש';
      go.textContent = making ? 'יצירת חשבון' : 'כניסה';
      turn.textContent = making ? 'כבר יש לי חשבון' : 'ליצור חשבון חדש';
      pw.input.setAttribute('autocomplete', making ? 'new-password' : 'current-password');
    }
    turn.addEventListener('click', function () { making = !making; clean(); paint(); name.focus(); });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault(); clean();
      var n = name.value.trim(), p = pw.input.value;
      if (!A.isUser(A.addr(n))) return bad(making || !n ? A.explain({ message: 'account: name_bad' }) : A.explain({ message: 'Invalid login credentials' }), name);
      if (!p) return bad('חסרה סיסמה.', pw.input);
      if (making && p.length < 8) return bad(A.explain({ message: 'account: password_short' }), pw.input);
      run(go, function () {
        return (making ? A.signUpUser(n, p) : A.signInUser(n, p)).then(done, function (e) { bad(e.text, /password/.test(e.message) ? pw.input : /name_/.test(e.message) ? name : null); });
      });
    });
    paint();
    return f;
  }

  /* ---------- confirm dialog ---------- */
  function ask(o) {
    return new Promise(function (res) {
      var d = h('dialog', { class: 'dlg' }), input = null, result = null;
      if (o.input) { input = h(o.input === 'area' ? 'textarea' : 'input', { class: 'in', maxlength: o.max || 300, placeholder: o.placeholder || '' }); }
      var ok = h('button', { class: 'btn', type: 'button' }, o.ok || 'אישור'), no = h('button', { class: 'btn ghost', type: 'button' }, o.no || 'ביטול');
      /* o.check() may return false to keep the dialog open (a missing field) */
      ok.addEventListener('click', function () { if (o.check && o.check() === false) return; result = input ? { text: input.value.trim() } : true; d.close(); });
      no.addEventListener('click', function () { d.close(); });
      d.addEventListener('close', function () { d.remove(); res(result); });
      d.appendChild(h('h2', {}, o.title)); if (o.text) d.appendChild(h('p', {}, o.text));
      if (o.body) d.appendChild(o.body);
      if (input) d.appendChild(h('div', { class: 'f-row', style: 'margin-bottom:14px' }, [o.label ? h('label', {}, o.label) : null, input]));
      d.appendChild(h('div', { class: 'f-actions' }, [ok, no]));
      document.body.appendChild(d);
      if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    });
  }

  var ENR = {
    requested: ['ממתינה לאישור', 'gold'], approved: ['אושרה', 'ok'], rejected: ['לא אושרה', 'bad'],
    withdrawn: ['בוטלה', ''], removed: ['הוסרה על ידי סגל הקורס', 'bad'], staff: ['בסגל הקורס', 'ok']
  };
  /* the role someone asks for in a join request (campus.enrollments.requested_role) */
  var ROLE = { trainee: 'חניך/ה', commander: 'מפקד/ת', lecturer: 'מרצה', lead: 'מפקד/ת בכיר/ה' };
  var ROLE_HELP = { trainee: 'לומד/ת בקורס', commander: 'מפקד/ת אישי/ת של חניכים', lecturer: 'מעביר/ה שיעורים בקורס', lead: 'סגל הפיקוד של הקורס' };
  var ATT = { present: 'נוכח/ת', late: 'איחור', absent: 'חיסור', excused: 'מוצדק' };
  var ATT_CHIP = { present: 'ok', late: 'warn', absent: 'bad', excused: 'info' };
  var NOTE = { note: 'הערה', exemption: 'פטור', permit: 'אישור', event: 'אירוע' };
  var NOTE_CHIP = { note: '', exemption: 'info', permit: 'gold', event: 'warn' };
  var STAFF = { admin: 'מנהל/ת', lead: 'סגל בכיר', commander: 'מפקד/ת אישי/ת', lecturer: 'מרצה' };

  return {
    A: A, h: h, clear: clear, toast: toast, oops: oops, run: run, ask: ask, form: form, field: field, formError: formError, signInCard: signInCard, passField: passField,
    dayOf: dayOf, addDays: addDays, fmtDay: fmtDay, fmtTime: fmtTime, fmtStamp: fmtStamp, ago: ago, days: days, dur: dur, pct: pct, initials: initials,
    WD: WD, WDS: WDS, ENR: ENR, ATT: ATT, ATT_CHIP: ATT_CHIP, NOTE: NOTE, NOTE_CHIP: NOTE_CHIP, STAFF: STAFF, ROLE: ROLE, ROLE_HELP: ROLE_HELP
  };
})();
