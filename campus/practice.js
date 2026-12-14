/* The daily practice page of a course (site/<course>/practice/): the home of the spaced review in campus/review.js.
   Today's session (start, resume, done), the streak with the last two weeks and the freezes, a 10-day forecast,
   memory per chapter with extra practice of one chapter, recent sessions, a daily calendar reminder, and how the method works.
   State is the same browser state the course page and the chapters use (campus:course:<course>:*); nothing new is invented here. */
(function () {
  'use strict';
  var C = window.COURSE, el = Campus.el, raw = Campus.raw, R = window.CampusReview;
  /* links in course-data.js are relative to the course folder, and this page sits one folder deeper */
  C.chapters.forEach(function (c) {
    if (c.href) c.href = '../' + c.href;
    var qs = c.questions || {};
    Object.keys(qs).forEach(function (k) { if (qs[k] && qs[k]._href) qs[k]._href = '../' + qs[k]._href; });
  });
  (C.parts || []).forEach(function (p) { if (p.exam && p.exam.href) p.exam.href = '../' + p.exam.href; });
  Campus.boot({ meta: { id: 'practice-' + C.id, course_id: C.id }, questions: {} });

  var root = document.getElementById('practice'), modal = document.getElementById('modal');
  var DAYS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
  var KINDS = ['נזכרים ובוחרים', 'יישום', 'הסבר במילים', 'חיבור בין רעיונות'];
  function wd(d) { return ((d + 4) % 7 + 7) % 7; }                 /* 0 = Sunday. Day 0 (1 Jan 1970) was a Thursday. */
  function inDays(n) { return n <= 0 ? 'היום' : n === 1 ? 'מחר' : n === 2 ? 'בעוד יומיים' : 'בעוד ' + n + ' ימים'; }
  function ago(n) { return n <= 0 ? 'היום' : n === 1 ? 'אתמול' : n === 2 ? 'שלשום' : 'לפני ' + n + ' ימים'; }
  function nDays(n) { return n === 1 ? 'יום אחד' : n === 2 ? 'יומיים' : n + ' ימים'; }
  function minutes(n) { return Math.max(3, Math.round(n * 0.45)); }
  var P = {
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
    snow: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>'
  };
  function ic(name, size) { return el('span', { class: 'ic', 'aria-hidden': 'true', html: '<svg width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + P[name] + '</svg>' }); }
  function card(cls, title, hint) {
    var c = el('section', { class: 'card pr-card ' + cls });
    if (title) c.appendChild(el('div', { class: 'pr-ch' }, [el('h2', {}, title), hint ? el('span', { class: 'pr-hint' }, hint) : null].filter(Boolean)));
    return c;
  }

  /* ---------- running a session ---------- */
  modal.addEventListener('click', function (e) { if (e.target === modal && !modal.classList.contains('sess-open')) { modal.classList.remove('open'); draw(); } });
  function start(sess) {
    if (!sess) return;
    document.documentElement.classList.add('pr-lock');
    R.run(sess, modal, draw, { back: 'חזרה לדף התרגול' });
  }
  function fresh() { return R.sync(R.load()); }
  function firstOpenChapter() {
    var list = C.chapters.filter(function (c) { return c.built; });
    for (var i = 0; i < list.length; i++) {
      var done = raw.get('campus:' + list[i].id + ':done', {});
      if ((list[i].topics || []).some(function (x) { return !done[x.id]; })) return list[i];
    }
    return list[0] || null;
  }

  /* ---------- today's mission ---------- */
  function cta(s, st, sess, t) {
    var box = el('section', { class: 'card pr-cta' }), learned = Object.keys(s.atoms).length;
    function eyebrow(txt, cls, icon) { box.appendChild(el('span', { class: 'pr-eyebrow' + (cls ? ' ' + cls : '') }, [icon ? ic(icon, 14) : null, txt].filter(Boolean))); }
    if (sess && sess.resume) {
      var left = sess.entries.length + sess.resume.again.length;
      eyebrow('מפגש באמצע');
      box.appendChild(el('h1', { html: 'נשארו <b>' + left + '</b> ' + (left === 1 ? 'שאלה' : 'שאלות') }));
      box.appendChild(el('p', {}, (sess.resume.idx ? sess.resume.idx + ' מתוך ' + sess.resume.total + ' כבר נענו, והתשובות נשמרו. ' : '') + 'רק מפגש שלם נספר ברצף.'));
      box.appendChild(el('button', { class: 'btn pr-go', type: 'button', onclick: function () { start(R.build(fresh())); } }, [ic('play', 16), 'להמשיך']));
      return box;
    }
    if (!learned) {
      var ch = firstOpenChapter();
      box.classList.add('start');
      eyebrow('נקודת ההתחלה');
      box.appendChild(el('h1', {}, 'החזרות מתחילות אחרי הנושא הראשון'));
      box.appendChild(el('p', {}, 'בסוף כל נושא בפרק יש מבחן תרגול קצר. מהיום שעוברים אותו, הרעיונות של הנושא נכנסים לכאן וחוזרים אחרי 3, 7, 14 ו-30 ימים. כל יום מחכה כאן מפגש אחד של כ-12 שאלות, כחמש דקות.'));
      if (ch) box.appendChild(el('a', { class: 'btn pr-go', href: ch.href }, 'ללמוד את פרק ' + ch.n));
      return box;
    }
    if (st.today) {
      var tomorrow = Object.keys(s.atoms).filter(function (a) { return s.atoms[a].due <= t + 1; }).length;
      box.classList.add('done');
      eyebrow('הושלם', 'ok', 'check');
      box.appendChild(el('h1', {}, 'המפגש של היום מאחוריך'));
      box.appendChild(el('p', {}, 'הרצף עומד על ' + nDays(st.n) + '. ' + (tomorrow ? 'מחר ' + (tomorrow === 1 ? 'מחכה רעיון אחד' : 'מחכים ' + tomorrow + ' רעיונות') + ' לחזרה.' : 'מחר המפגש יחזק את הרעיונות החלשים ביותר.') + ' אפשר גם לתרגל פרק מסוים, למטה.'));
      box.appendChild(el('button', { class: 'btn ghost', type: 'button', onclick: function () { start(R.build(fresh())); } }, 'עוד סבב, בשביל הכיף'));
      return box;
    }
    var n = sess.entries.length, rest = R.isRest(t), dueN = sess.entries.filter(function (e) { return e.kind === 'due'; }).length, fillN = n - dueN;
    if (rest) box.classList.add('rest');
    eyebrow(rest ? 'יום מנוחה' : 'המשימה של היום');
    box.appendChild(el('h1', { html: '<b>' + n + '</b> שאלות · כ-<b>' + minutes(n) + '</b> דקות' }));
    var chips = el('div', { class: 'pr-chips' });
    if (dueN) chips.appendChild(el('span', { class: 'pr-chip due', title: 'רעיונות שהגיע זמן החזרה שלהם' }, [el('b', {}, String(dueN)), ' חזרות בזמן']));
    if (fillN) chips.appendChild(el('span', { class: 'pr-chip', title: 'רעיונות חלשים שמשלימים את המפגש. לא משנים את לוח החזרות.' }, [el('b', {}, String(fillN)), ' חיזוק']));
    if (sess.due > dueN) chips.appendChild(el('span', { class: 'pr-chip', title: 'יותר מדי חזרות ליום אחד: השאר עוברות למחר' }, [el('b', {}, String(sess.due - dueN)), ' יחכו למחר']));
    box.appendChild(chips);
    box.appendChild(el('p', {}, rest ? 'שישי ושבת לא שוברים את הרצף. אפשר לתרגל בכל זאת, וזה ייספר.' : (dueN ? '' : 'אין היום רעיון שהגיע זמנו, אז המפגש מחזק את הרעיונות החלשים ביותר. ') + 'רק מפגש שלם נספר ברצף.'));
    box.appendChild(el('button', { class: 'btn pr-go', type: 'button', onclick: function () { start(R.build(fresh())); } }, [ic('play', 16), rest ? 'לתרגל בכל זאת' : 'להתחיל']));
    return box;
  }

  /* ---------- numbers at a glance ---------- */
  function stats(s, st, infos) {
    var open = 0, w = 0;
    infos.forEach(function (x) { if (x.i.open) { open += x.i.open; w += x.i.strength * x.i.open; } });
    var ready = open ? Math.round(100 * w / open) : null;
    return el('section', { class: 'pr-stats' }, [
      el('div', { class: 'card pr-stat fl' }, [el('b', {}, [ic('flame', 22), String(st.n)]), el('span', {}, st.n === 1 ? 'יום ברצף' : 'ימים ברצף'), el('small', {}, 'שיא ' + st.best)]),
      el('div', { class: 'card pr-stat', title: 'הערכה של כמה מהרעיונות שנכנסו לחזרות אפשר לשלוף היום מהזיכרון. יורדת עם הזמן ועולה אחרי כל חזרה.' }, [el('b', {}, ready == null ? '–' : ready + '%'), el('span', {}, 'כשירות'), el('small', {}, 'זמין לשליפה היום')]),
      el('div', { class: 'card pr-stat' }, [el('b', {}, [String(open), el('small', {}, 'מתוך ' + R.atomCount())]), el('span', {}, 'רעיונות בחזרות'), el('small', {}, 'נכנסים אחרי מבחן תרגול')])
    ]);
  }

  /* ---------- streak: last two weeks and freezes ---------- */
  function streakCard(s, st, t) {
    var c = card('pr-streak', 'הרצף', 'שישי ושבת לא שוברים רצף'), keys = Object.keys(s.days).map(Number), first = keys.length ? Math.min.apply(null, keys) : null, w0 = t - wd(t);
    function strip(start, label) {
      var row = el('div', { class: 'pr-week', role: 'list', 'aria-label': label });
      for (var i = 0; i < 7; i++) {
        var d = start + i, k;
        if (s.days[d]) k = 'done'; else if (d > t) k = 'fut'; else if (d === t) k = 'today'; else if (first == null || d < first) k = 'pre';
        else if (st.frozen[d]) k = 'freeze'; else if (R.isRest(d)) k = 'rest'; else k = 'miss';
        var sym = k === 'done' ? ic('check', 15) : k === 'freeze' ? ic('snow', 15) : k === 'miss' ? ic('x', 13) : null;
        var name = { done: 'תרגול', freeze: 'הקפאה שמרה על הרצף', miss: 'פספוס', rest: 'מנוחה', today: 'היום', fut: '', pre: '' }[k];
        row.appendChild(el('span', { class: 'pr-wd ' + k + (d === t ? ' now' : '') + (i >= 5 ? ' we' : ''), role: 'listitem', title: name, 'aria-label': 'יום ' + DAYS[i] + (name ? ': ' + name : '') }, [el('small', {}, DAYS[i]), el('i', {}, sym ? [sym] : [])]));
      }
      return el('div', { class: 'pr-wrow' }, [el('span', { class: 'pr-wl' }, label), row]);
    }
    c.appendChild(strip(w0 - 7, 'שבוע שעבר'));
    c.appendChild(strip(w0, 'השבוע'));
    c.appendChild(el('div', { class: 'pr-legend' }, [
      el('span', {}, [el('i', { class: 'd done' }), 'תרגול']), el('span', {}, [el('i', { class: 'd freeze' }), 'הקפאה']),
      el('span', {}, [el('i', { class: 'd rest' }), 'מנוחה']), el('span', {}, [el('i', { class: 'd miss' }), 'פספוס'])]));
    var fz = el('div', { class: 'pr-frz' }, [el('span', { class: 'pr-frz-ic' }, [0, 1].map(function (i) { var x = ic('snow', 20); if (i < st.freezes) x.classList.add('on'); return x; })),
      el('p', {}, (st.freezes ? 'יש לך ' + (st.freezes === 1 ? 'הקפאה אחת' : 'שתי הקפאות') + '. ' : 'אין כרגע הקפאות. ') + 'הקפאה נשרפת לבד ביום חול שמפספסים, והרצף נשמר. מקבלים אחת על כל 7 ימי תרגול, עד שתיים.')]);
    c.appendChild(fz);
    return c;
  }

  /* ---------- forecast: ideas due in the next 10 days ---------- */
  function forecast(s, t) {
    var c = card('pr-fc', 'מה מחכה ב-10 הימים הקרובים'), days = [], mx = 1, i;
    for (i = 0; i < 10; i++) {
      var d = t + i, n = Object.keys(s.atoms).filter(function (a) { return i === 0 ? s.atoms[a].due <= d : s.atoms[a].due === d; }).length;
      days.push([d, n]); mx = Math.max(mx, n);
    }
    var bars = el('div', { class: 'pr-bars', role: 'img', 'aria-label': 'מספר הרעיונות לחזרה בכל אחד מעשרת הימים הקרובים: ' + days.map(function (x) { return x[1]; }).join(', ') });
    days.forEach(function (x, k) {
      bars.appendChild(el('div', { class: 'pr-bar' + (k === 0 ? ' now' : '') + (R.isRest(x[0]) ? ' we' : '') }, [
        el('b', {}, x[1] ? String(x[1]) : ''), el('i', { style: 'height:' + Math.round(4 + 64 * x[1] / mx) + 'px' }), el('span', {}, k === 0 ? 'היום' : DAYS[wd(x[0])])]));
    });
    c.appendChild(bars);
    c.appendChild(el('p', { class: 'pr-dim' }, 'כמה רעיונות מגיעים לחזרה בכל יום. כשיש פחות מ-' + R.TARGET + ', המפגש מתמלא ברעיונות החלשים ביותר. כשיש הרבה, חלק עובר למחר.'));
    return c;
  }

  /* ---------- memory per chapter, with extra practice ---------- */
  function board(s, infos, t) {
    var c = card('pr-board', 'הזיכרון לפי פרק', 'תחנות: יום 3 · 7 · 14 · 30'), list = el('div', { class: 'pr-rows' });
    infos.forEach(function (x) {
      var ch = x.c, i = x.i, on = i.open > 0, sub;
      if (!on) sub = 'עוד לא בחזרות. נכנס אחרי מבחן התרגול הראשון של הפרק.';
      else if (i.due) sub = (i.due === 1 ? 'רעיון אחד מחכה' : i.due + ' רעיונות מחכים') + ' לחזרה היום';
      else sub = 'החזרה הבאה ' + inDays(i.next - t);
      if (on && i.open < i.total) sub += ' · ' + i.open + ' מתוך ' + i.total + ' רעיונות בחזרות';
      var pips = el('span', { class: 'pr-pips', 'aria-label': on ? 'תחנות שעברו: ' + i.perStation.map(function (k, j) { return 'יום ' + R.STATIONS[j] + ' ' + k + ' מתוך ' + i.total; }).join(', ') : 'עוד לא בחזרות' });
      [0, 1, 2, 3].forEach(function (j) {
        var k = on ? i.perStation[j] : 0, full = on && i.open === i.total && k === i.total;
        pips.appendChild(el('i', { class: full ? 'on' : k ? 'part' : '', title: 'יום ' + R.STATIONS[j] + (on ? ': ' + k + ' מתוך ' + i.total + ' רעיונות עברו' : '') }));
      });
      var row = el('div', { class: 'pr-row' + (on ? ' on' : '') + (i.due ? ' due' : '') }, [
        el('a', { class: 'pr-num', href: ch.href, title: 'לפרק ' + ch.n }, String(ch.n)),
        el('span', { class: 'pr-main' }, [el('a', { href: ch.href }, ch.title), el('small', {}, sub)]),
        pips,
        on ? el('span', { class: 'pr-mem', title: 'חוזק הזיכרון: יורד עם הזמן ועולה אחרי חזרה' }, el('i', { style: 'width:' + Math.round(i.strength * 100) + '%' })) : el('span', { class: 'pr-mem off' }),
        on ? el('button', { class: 'btn ghost sm pr-extra', type: 'button', 'aria-label': 'תרגול נוסף של פרק ' + ch.n, onclick: function () { start(R.buildExtra(fresh(), ch.id)); } }, 'לתרגל') : el('span', { class: 'pr-extra-ph' })
      ]);
      if (on && i.minLvl >= 4) row.querySelector('.pr-main small').appendChild(el('span', { class: 'pr-star' }, ' · ★ שליטה'));
      list.appendChild(row);
    });
    c.appendChild(list);
    var soon = C.chapters.filter(function (ch) { return !ch.built; }).length;
    c.appendChild(el('p', { class: 'pr-dim' }, '"לתרגל" פותח כעשר שאלות על הרעיונות החלשים של הפרק, למשל לפני מבחן. זה לא מזיז את לוח החזרות ולא נספר ברצף.' + (soon ? ' עוד ' + soon + ' פרקים ייכנסו כשיעלו לקורס.' : '')));
    return c;
  }

  /* ---------- recent sessions ---------- */
  function recent(s, t) {
    var c = card('pr-recent', 'המפגשים האחרונים'), log = (s.log || []).slice(0, 6);
    if (!log.length) { c.appendChild(el('p', { class: 'pr-dim' }, 'כאן יופיעו המפגשים שלך: כמה שאלות, כמה נשלפו נכון בפעם הראשונה וכמה רעיונות עלו תחנה.')); return c; }
    var ul = el('ul', { class: 'pr-log' });
    log.forEach(function (x) {
      var pct = x.n ? Math.round(100 * x.ok / x.n) : 0;
      ul.appendChild(el('li', {}, [el('span', { class: 'pr-when' }, ago(t - x.d)), el('span', { class: 'pr-what' }, [el('b', {}, x.ok + '/' + x.n), ' נכון בפעם הראשונה' + (x.up ? ' · ' + (x.up === 1 ? 'רעיון אחד עלה תחנה' : x.up + ' עלו תחנה') : '')]),
        x.x ? el('span', { class: 'pr-tagx' }, 'תרגול נוסף') : null, el('span', { class: 'pr-pct', style: '--p:' + pct + '%' }, pct + '%')].filter(Boolean)));
    });
    c.appendChild(ul);
    return c;
  }

  /* ---------- daily reminder in the learner's own calendar (no server, no notifications permission) ---------- */
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()); }
  function reminderCard() {
    var c = card('pr-remind', 'תזכורת יומית'), at = Campus.cstore.get('remindAt', '20:00');
    var url = location.href.split('#')[0] + '#start';
    var title = 'תרגול יומי · ' + C.name, body = 'כחמש דקות של שליפה מהזיכרון, כדי שהחומר יישאר. לפתוח את המפגש של היום:\n' + url;
    c.appendChild(el('p', {}, 'הרגל נבנה מאותה שעה בכל יום. בוחרים שעה ומוסיפים ליומן אירוע חוזר של 10 דקות בימים א׳ עד ה׳, עם קישור ישר למפגש.'));
    var inp = el('input', { type: 'time', value: at, 'aria-label': 'שעת התזכורת', dir: 'ltr' });
    var g = el('a', { class: 'btn ghost sm', target: '_blank', rel: 'noopener' }, 'ליומן גוגל');
    var f = el('button', { class: 'btn ghost sm', type: 'button' }, 'קובץ ליומן (אייפון, אאוטלוק)');
    function when() {
      var m = /^(\d{1,2}):(\d{2})/.exec(inp.value || at) || [0, 20, 0], h = +m[1], mi = +m[2], now = new Date(), d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, mi);
      if (d <= now) d.setDate(d.getDate() + 1);
      var e = new Date(d.getTime() + 10 * 60000);
      return { s: ymd(d) + 'T' + two(h) + two(mi) + '00', e: ymd(e) + 'T' + two(e.getHours()) + two(e.getMinutes()) + '00' };
    }
    function update() {
      var w = when(), tz = 'Asia/Jerusalem';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) {}
      g.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&details=' + encodeURIComponent(body) +
        '&dates=' + w.s + '/' + w.e + '&ctz=' + encodeURIComponent(tz) + '&recur=' + encodeURIComponent('RRULE:FREQ=DAILY;BYDAY=SU,MO,TU,WE,TH');
    }
    inp.addEventListener('change', function () { if (inp.value) Campus.cstore.set('remindAt', inp.value); update(); });
    inp.addEventListener('input', update);
    f.addEventListener('click', function () {
      var w = when(), stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
      function esc(x) { return x.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;'); }
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Campus//Daily practice//HE', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
        'UID:practice-' + C.id + '-' + stamp + '@campus', 'DTSTAMP:' + stamp, 'DTSTART:' + w.s, 'DTEND:' + w.e, 'RRULE:FREQ=DAILY;BYDAY=SU,MO,TU,WE,TH',
        'SUMMARY:' + esc(title), 'DESCRIPTION:' + esc(body), 'URL:' + url,
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(title), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
      var a = el('a', { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })), download: 'daily-practice.ics' });
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    });
    update();
    c.appendChild(el('div', { class: 'pr-rrow' }, [el('label', {}, [ic('bell', 16), 'שעה', inp]), g, f]));
    return c;
  }

  /* ---------- how it works ---------- */
  function how() {
    var c = card('pr-how', 'איך זה עובד');
    var lad = el('ol', { class: 'pr-ladder', 'aria-label': 'סולם החזרות' });
    [['0', 'מבחן התרגול', 'השעון מתחיל'], ['3', 'יום 3', KINDS[0]], ['7', 'יום 7', KINDS[1]], ['14', 'יום 14', KINDS[2]], ['30', 'יום 30', KINDS[3]], ['90', '90 ו-180', 'תחזוקה']].forEach(function (x, i) {
      lad.appendChild(el('li', { class: i === 0 ? 'zero' : i === 5 ? 'keep' : '' }, [el('i', {}, i === 0 ? '✓' : x[0]), el('b', {}, x[1]), el('span', {}, x[2])]));
    });
    c.appendChild(lad);
    c.appendChild(el('ul', { class: 'pr-rules' }, [
      'כל רעיון חוזר אחרי 3, 7, 14 ו-30 ימים מהיום שעברת את מבחן התרגול של הנושא, ואחר כך ביום 90 וביום 180. בכל תחנה השאלה מעמיקה.',
      'קודם מנסים להיזכר בלי לראות אפשרויות. הניסיון להיזכר הוא מה שמחזק את הזיכרון, יותר מקריאה חוזרת.',
      'אחרי תשובה נכונה מסמנים: ידעתי, התלבטתי או ניחשתי. ניחוש לא מקדם, והתלבטות מקרבת את החזרה הבאה.',
      'רעיון שפספסת חוזר מחר. שני פספוסים ברצף מורידים אותו תחנה אחת.',
      'יום נספר ברצף אחרי מפגש שלם של כ-' + R.TARGET + ' שאלות, כחמש דקות. מפגש שנקטע נשמר, ואפשר להמשיך אותו באותו יום.'
    ].map(function (x) { return el('li', {}, x); })));
    return c;
  }

  /* ---------- demo controls (same as the course page) ---------- */
  function demo() {
    var d = el('details', { class: 'pr-demo' }, el('summary', {}, 'בקרת בדיקה'));
    var row = el('div', { class: 'pr-demo-row' });
    row.appendChild(el('button', { class: 'sim-btn', type: 'button', onclick: function () { Campus.cstore.set('dayOffset', Campus.cstore.get('dayOffset', 0) + 1); draw(); } }, 'קפוץ יום קדימה'));
    row.appendChild(el('button', { class: 'sim-btn', type: 'button', onclick: function () {
      var c = firstOpenChapter(); if (!c) return;
      var dn = raw.get('campus:' + c.id + ':done', {}); (c.topics || []).forEach(function (x) { dn[x.id] = 1; }); raw.set('campus:' + c.id + ':done', dn);
      raw.set('campus:' + c.id + ':exam', { score: 1, best: 1, day: Campus.today(), passed: true }); draw();
    } }, 'סמן שעברתי את הפרק הבא'));
    row.appendChild(el('span', {}, 'היום בבדיקה: +' + Campus.cstore.get('dayOffset', 0) + ' ימים'));
    d.appendChild(row);
    return d;
  }

  /* ---------- page ---------- */
  function draw() {
    document.documentElement.classList.remove('pr-lock');
    var s = fresh(), t = Campus.today(), st = R.streak(s), sess = R.build(s), open = !!document.querySelector('.pr-demo[open]');
    Campus.cstore.set('streak', { n: st.n, best: st.best, day: st.today ? t : t - 1 });   /* the home pages read this */
    var infos = C.chapters.filter(function (c) { return c.built; }).map(function (c) { return { c: c, i: R.chapterInfo(c, s) }; });
    root.innerHTML = '';
    root.appendChild(el('header', { class: 'pr-head' }, [el('span', { class: 'pr-kicker' }, C.name + ' · ' + (C.add || '')), el('h1', {}, 'תרגול יומי'),
      el('p', {}, 'כמה דקות ביום של שליפה מהזיכרון, כדי שמה שלמדת יישאר גם בעוד חודש.')]));
    var grid = el('div', { class: 'pr-grid' }), a = el('div', { class: 'pr-col' }), b = el('div', { class: 'pr-col' });
    function put(col, node, o) { node.style.order = o; col.appendChild(node); }
    put(a, cta(s, st, sess, t), 1);
    put(b, stats(s, st, infos), 2);
    put(b, streakCard(s, st, t), 3);
    put(b, forecast(s, t), 4);
    put(a, board(s, infos, t), 5);
    put(b, recent(s, t), 6);
    put(b, reminderCard(), 7);
    put(a, how(), 8);
    grid.appendChild(a); grid.appendChild(b); root.appendChild(grid);
    if (/[?&]demo\b/.test(location.search)) { var dm = demo(); if (open) dm.open = true; root.appendChild(dm); }
    return { s: s, st: st, sess: sess };
  }
  var first = draw();
  /* the calendar reminder links to #start: open today's session right away */
  if (location.hash === '#start') {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (first.sess && (!first.st.today || first.sess.resume)) start(first.sess);
  }
})();
