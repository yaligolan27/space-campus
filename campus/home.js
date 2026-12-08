/* Campus home page: course cards with live progress read from the browser's storage. No network. */
(function () {
  'use strict';
  var DATA = JSON.parse(document.getElementById('home-data').textContent), mem = {};
  function get(key, d) { try { var v = localStorage.getItem(key); if (v != null) return JSON.parse(v); } catch (e) {} return key in mem ? mem[key] : d; }
  function set(key, v) { mem[key] = v; try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag), k;
    for (k in (attrs || {})) { if (k === 'html') n.innerHTML = attrs[k]; else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]); else if (attrs[k] != null) n.setAttribute(k, attrs[k]); }
    [].concat(kids == null ? [] : kids).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function passed(id) { var x = get('campus:' + id + ':exam', null); return !!(x && x.passed) || !!get('campus:' + id + ':rv', null); }
  function today(cid) { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000) + get('campus:course:' + cid + ':dayOffset', 0); }
  function streak(cid) {                                            /* a day counts after the day's full review session (course page) */
    var a = get('campus:course:' + cid + ':act', { days: {}, xp: 0 }), srs = get('campus:course:' + cid + ':srs', null), saved = get('campus:course:' + cid + ':streak', null), t = today(cid), n = 0, days = 0, d;
    if (srs && srs.days) days = Object.keys(srs.days).length;
    if (saved && saved.day <= t) { n = saved.n; for (d = saved.day + 1; d < t; d++) { var w = ((d + 4) % 7 + 7) % 7; if (w !== 5 && w !== 6) { n = 0; break; } } }
    return { streak: n, days: days, xp: a.xp || 0 };
  }

  /* gate */
  var gate = document.getElementById('gate');
  var ss = null; try { ss = window.sessionStorage; } catch (e) {}
  /* the entrance gate opens once per visit (browser session), or always with ?gate */
  if (/[?&]gate\b/.test(location.search) || !(ss ? ss.getItem('campus:gate') : get('campus:gate', 0))) gate.classList.add('open');
  function passGate() { set('campus:gate', 1); try { ss && ss.setItem('campus:gate', '1'); } catch (e) {} }
  document.getElementById('gate-go').addEventListener('click', function () { passGate(); gate.classList.remove('open'); });
  var gv = document.getElementById('gate-video'); if (gv) gv.addEventListener('click', passGate);

  /* course cards */
  var grid = document.getElementById('cgrid'), current = null;
  DATA.courses.forEach(function (c) {
    var live = !!c.href, chs = c.chapters || [], done = chs.filter(function (h) { return passed(h.id); }).length;
    var next = chs.filter(function (h) { return h.built && !passed(h.id); })[0];
    if (live && !current) current = c;
    var img = el('span', { class: 'ccard-img', style: 'background-image:url(' + c.photo + ')' }, [el('span', { class: 'tag' }, live ? 'עכשיו' : 'בקרוב'), el('span', { class: 'ccard-cr' }, c.photoCredit || '')]);
    var body = el('span', { class: 'ccard-b' });
    if (c.add) body.appendChild(el('span', { class: 'ccard-add' }, c.add));
    body.appendChild(el('span', { class: 'ccard-n' }, c.name));
    if (c.what) body.appendChild(el('p', { class: 'ccard-what' }, c.what));
    if (live) {
      var dots = el('span', { class: 'dots' });
      chs.forEach(function (h) { dots.appendChild(el('i', { class: passed(h.id) ? 'done' : (next && h.id === next.id ? 'cur' : ''), title: 'פרק ' + h.n })); });
      body.appendChild(dots);
      body.appendChild(el('span', { class: 'ccard-p', html: '<b>' + chs.length + '</b> פרקים · <b>' + done + '</b> הושלמו · ' + chs.filter(function (h) { return h.built; }).length + ' זמינים' }));
      if (next) body.appendChild(el('span', { class: 'ccard-next' }, [el('small', {}, 'הבא'), 'פרק ' + next.n + ': ' + next.title]));
      body.appendChild(el('span', { class: 'ccard-go' }, done || get('campus:course:' + c.id + ':last', null) ? 'להמשיך ←' : 'להתחיל ←'));
    } else body.appendChild(el('span', { class: 'ccard-p' }, c.note || 'התוכן של הקורס הזה עוד לא הועבר לכאן.'));
    grid.appendChild(el(live ? 'a' : 'div', { class: 'ccard' + (live ? ' cur' : ' locked'), href: live ? c.href : null }, [img, body]));
  });
  var navPath = document.getElementById('nav-path');
  if (current) navPath.href = current.href; else navPath.style.display = 'none';

  /* "me" view */
  function drawMe() {
    var box = document.getElementById('me-grid'), cid = current ? current.id : 'apollo', s = streak(cid);
    var done = current ? current.chapters.filter(function (h) { return passed(h.id); }).length : 0;
    box.innerHTML = '';
    [[s.streak, 'ימי רצף'], [s.days, 'ימי למידה בסך הכול'], [s.xp, 'נקודות'], [done, 'פרקים שעברת']].forEach(function (r) { box.appendChild(el('div', { class: 'card stat' }, [el('b', {}, String(r[0])), el('span', {}, r[1])])); });
    var demo = document.getElementById('me-demo'); demo.innerHTML = 'איפוס: ';
    var armed = false, b = el('button', { class: 'sim-btn', type: 'button', onclick: function () {
      if (!armed) { armed = true; b.textContent = 'לחיצה נוספת מוחקת את כל ההתקדמות בדפדפן הזה'; return; }
      try { Object.keys(localStorage).filter(function (k) { return k.indexOf('campus:') === 0; }).forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
      location.reload();
    } }, 'מחיקת ההתקדמות שלי');
    demo.appendChild(b);
  }
  function route() {
    var me = location.hash === '#me';
    document.getElementById('v-me').hidden = !me; document.getElementById('v-courses').hidden = me;
    document.getElementById('nav-me')[me ? 'setAttribute' : 'removeAttribute']('aria-current', 'page');
    document.getElementById('nav-courses')[me ? 'removeAttribute' : 'setAttribute']('aria-current', 'page');
    if (me) drawMe();
  }
  window.addEventListener('hashchange', route); route();
})();
