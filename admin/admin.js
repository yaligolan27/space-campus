// לוח הבקרה למפתחים של קמפוס חלל.
// קורא שתי פונקציות מהבאקאנד (campus.admin_dashboard, campus.admin_health), שמחזירות נתונים רק למנהל פעיל,
// ומציג אותן בארבעה מסכים: סקירה, למידה, לומדים, תקינות.
// כל טקסט שמגיע מהנתונים נכנס לדף כטקסט בלבד (textContent), אף פעם לא כ-HTML.
(function () {
  'use strict';

  var CFG = window.CAMPUS_BACKEND || {};
  var params = new URLSearchParams(location.search);
  var DEMO = params.has('demo') || !CFG.url || !CFG.key;
  var TZ = 'Asia/Jerusalem';
  var DB_LIMIT = 500 * 1048576;          // מגבלת הנפח בתוכנית החינמית של Supabase
  var REFRESH_MS = 5 * 60 * 1000;
  var C = { s1: '#45a8e0', s2: '#ea7636', s3: '#32b789', s4: '#a585e6' };

  var state = { tab: params.get('tab') || 'overview', days: 30, data: null, loading: false, filter: 'all', query: '', sort: { key: 'last_active', dir: -1 }, openErr: null, user: null };
  var sb = null;
  var $ = function (id) { return document.getElementById(id); };

  // ---------------------------------------------------------------- עזרים
  function h(tag, attrs) {
    var el = document.createElement(tag);
    build(el, attrs, arguments);
    return el;
  }
  function s(tag, attrs) {
    var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    build(el, attrs, arguments);
    return el;
  }
  function build(el, attrs, args) {
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.setAttribute('class', v);
      else if (k === 'on') Object.keys(v).forEach(function (ev) { el.addEventListener(ev, v[ev]); });
      else if (k === 'style') el.setAttribute('style', v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < args.length; i++) add(el, args[i]);
  }
  function add(el, kid) {
    if (kid === null || kid === undefined || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { add(el, k); }); return; }
    el.appendChild(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  var nf = new Intl.NumberFormat('he-IL');
  function n(v) { return v === null || v === undefined ? '–' : nf.format(v); }
  function pct(v, digits) { return v === null || v === undefined || isNaN(v) ? '–' : (v * 100).toFixed(digits || 0) + '%'; }
  function ltr(t) { return '\u2066' + t + '\u2069'; }   // מבודד טקסט לטיני או מספרי בתוך שורה עברית
  function bytes(b) { return b === null || b === undefined ? '–' : ltr(b >= 1048576 ? (b / 1048576).toFixed(b >= 10485760 ? 0 : 1) + ' MB' : Math.round(b / 1024) + ' KB'); }
  function dShort(iso) { var p = String(iso).slice(0, 10).split('-'); return +p[2] + '/' + +p[1]; }
  function dTime(iso) {
    if (!iso) return '–';
    var o = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: TZ, day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date(iso)).forEach(function (x) { o[x.type] = x.value; });
    return ltr(o.day + '/' + o.month + ' ' + o.hour + ':' + o.minute);
  }
  function hm(iso) { return ltr(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso))); }
  function ago(iso) {
    if (!iso) return 'אף פעם';
    var m = Math.max(0, (Date.now() - new Date(iso).getTime()) / 60000);
    if (m < 2) return 'עכשיו';
    if (m < 60) return 'לפני ' + Math.round(m) + ' דקות';
    if (m < 120) return 'לפני שעה';
    if (m < 1440) return 'לפני ' + Math.round(m / 60) + ' שעות';
    if (m < 2880) return 'אתמול';
    return 'לפני ' + Math.round(m / 1440) + ' ימים';
  }
  function daysSince(iso) { return iso ? (Date.now() - new Date(iso).getTime()) / 86400000 : Infinity; }
  function plural(count, one, many) { return count === 1 ? one : n(count) + ' ' + many; }
  var DOW = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  var SRC = { lesson: 'שיעור', quiz: 'בוחן', review: 'חזרה יומית', mini: 'חזרה קצרה', exam: 'מבחן' };
  var RATING = { 1: 'שכחתי', 2: 'קשה', 3: 'טוב', 4: 'קל' };
  var ROLE = { student: 'חניך', instructor: 'מדריך', admin: 'מנהל' };
  var AUDIT = { signup_pending: 'נרשם וממתין לאישור', invite_created: 'נוספה הזמנה', invite_deleted: 'נמחקה הזמנה', invite_accepted: 'מוזמן נכנס למערכת', profile_access_changed: 'שונתה הרשאה' };

  // ---------------------------------------------------------------- חלון מידע צף
  var tip = $('tip');
  document.addEventListener('pointermove', function (e) {
    var t = e.target.closest ? e.target.closest('[data-tip]') : null;
    if (!t) { tip.hidden = true; return; }
    tip.textContent = t.getAttribute('data-tip');
    tip.hidden = false;
    var w = tip.offsetWidth, hh = tip.offsetHeight;
    var x = Math.min(window.innerWidth - w - 8, Math.max(8, e.clientX + 14));
    var y = e.clientY + 18 + hh > window.innerHeight ? e.clientY - hh - 12 : e.clientY + 18;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  });
  document.addEventListener('pointerleave', function () { tip.hidden = true; });
  window.addEventListener('scroll', function () { tip.hidden = true; }, true);

  // ---------------------------------------------------------------- גרפים
  function niceMax(v) {
    if (v <= 4) return 4;
    var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 4 ? 4 : m <= 5 ? 5 : m <= 8 ? 8 : 10) * p;
  }
  function frame(height, max, fmtY, min) {
    var W = 720, L = 36, R = 8, T = 10, B = 22;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + height, role: 'img' });
    var ih = height - T - B, iw = W - L - R;
    min = min || 0;
    for (var i = 0; i <= 4; i += 2) {
      var v = min + (max - min) * i / 4, y = T + ih - ih * i / 4;
      svg.appendChild(s('line', { x1: L, x2: W - R, y1: y, y2: y, class: i === 0 ? 'axis-l' : 'grid-l' }));
      svg.appendChild(s('text', { x: L - 6, y: y + 4, 'text-anchor': 'end' }, fmtY ? fmtY(v) : n(Math.round(v))));
    }
    return { svg: svg, L: L, T: T, iw: iw, ih: ih, H: height, y: function (v) { return T + ih - ih * (v - min) / (max - min); } };
  }
  function xLabels(f, data, slot) {
    var every = Math.max(1, Math.ceil(data.length / 8));
    data.forEach(function (d, i) {
      if ((data.length - 1 - i) % every) return;
      f.svg.appendChild(s('text', { x: f.L + slot * (i + 0.5), y: f.H - 6, 'text-anchor': 'middle' }, dShort(d.date)));
    });
  }
  // עמודות לאורך זמן, סדרה אחת
  function barChart(data, opt) {
    var max = niceMax(Math.max.apply(null, data.map(function (d) { return d.v; }).concat([1])));
    var f = frame(opt.height || 190, max);
    var slot = f.iw / data.length, bw = Math.max(2, Math.min(22, slot - 2));
    data.forEach(function (d, i) {
      var x = f.L + slot * i + (slot - bw) / 2, y = f.y(d.v), base = f.y(0), r = Math.min(4, bw / 2, base - y);
      var g = s('g', { class: 'slot', 'data-tip': d.tip });
      g.appendChild(s('rect', { class: 'hit', x: f.L + slot * i, y: f.T, width: slot, height: f.ih }));
      if (d.v > 0) g.appendChild(s('path', { class: 'bar', fill: opt.color, d: 'M' + x + ',' + base + 'V' + (y + r) + 'q0,-' + r + ' ' + r + ',-' + r + 'h' + (bw - 2 * r) + 'q' + r + ',0 ' + r + ',' + r + 'V' + base + 'Z' }));
      f.svg.appendChild(g);
    });
    xLabels(f, data, slot);
    f.svg.setAttribute('aria-label', opt.label);
    return h('div', { class: 'chart' }, f.svg);
  }
  // קו לאורך זמן, סדרה אחת, עם רווחים בימים בלי נתונים
  function lineChart(data, opt) {
    var vals = data.filter(function (d) { return d.v !== null; }).map(function (d) { return d.v; });
    var min = Math.min(0.5, Math.floor(Math.min.apply(null, vals.concat([1])) * 10) / 10);
    var f = frame(opt.height || 190, 1, function (v) { return Math.round(v * 100) + '%'; }, min);
    var slot = f.iw / data.length, path = '', pen = false;
    data.forEach(function (d, i) {
      if (d.v === null) { pen = false; return; }
      path += (pen ? 'L' : 'M') + (f.L + slot * (i + 0.5)).toFixed(1) + ',' + f.y(d.v).toFixed(1);
      pen = true;
    });
    f.svg.appendChild(s('path', { d: path, fill: 'none', stroke: opt.color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
    data.forEach(function (d, i) {
      var cx = f.L + slot * (i + 0.5);
      var g = s('g', { class: 'slot', 'data-tip': d.tip });
      g.appendChild(s('rect', { class: 'hit', x: f.L + slot * i, y: f.T, width: slot, height: f.ih }));
      if (d.v !== null && data.length <= 31) g.appendChild(s('circle', { cx: cx, cy: f.y(d.v), r: 4, fill: opt.color, stroke: '#12192c', 'stroke-width': 2 }));
      f.svg.appendChild(g);
    });
    xLabels(f, data, slot);
    f.svg.setAttribute('aria-label', opt.label);
    return h('div', { class: 'chart' }, f.svg);
  }
  function heatColor(t) {
    if (t <= 0) return 'rgba(255,255,255,.04)';
    var a = [28, 52, 84], b = [69, 168, 224], c = [191, 228, 251], u = t < 0.6 ? t / 0.6 : (t - 0.6) / 0.4, p = t < 0.6 ? a : b, q = t < 0.6 ? b : c;
    return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(p[i] + (q[i] - p[i]) * u); }).join(',') + ')';
  }
  function heatmap(hours) {
    var grid = {}, max = 0;
    hours.forEach(function (x) { grid[x.dow + '-' + x.hour] = x.reviews; max = Math.max(max, x.reviews); });
    var el = h('div', { class: 'heat', role: 'img', 'aria-label': 'מפת חום: שליפות לפי יום בשבוע ושעה' });
    el.appendChild(h('span'));
    for (var hr = 0; hr < 24; hr++) el.appendChild(h('span', { class: 'hh' }, hr % 3 === 0 ? hr : ''));
    for (var d = 0; d < 7; d++) {
      el.appendChild(h('span', { class: 'hl' }, DOW[d]));
      for (var k = 0; k < 24; k++) {
        var v = grid[d + '-' + k] || 0;
        el.appendChild(h('span', { class: 'c', style: 'background:' + heatColor(max ? v / max : 0), 'data-tip': n(v) + ' שליפות\nיום ' + DOW[d] + ', ' + k + ':00 עד ' + (k + 1) + ':00' }));
      }
    }
    return h('div', null, el, h('div', { class: 'heat-key' }, 'פחות', h('i'), 'יותר'));
  }
  // שורות עם פס אופקי. parts: [{v, color, name}]
  function barRow(label, parts, total, value, tipText) {
    var track = h('div', { class: 'track' });
    parts.forEach(function (p) { if (p.v > 0) track.appendChild(h('i', { style: 'width:' + (p.v / total * 100) + '%;background:' + p.color })); });
    return h('div', { class: 'row', 'data-tip': tipText }, h('span', { class: 'rl' }, label), track, h('span', { class: 'rv' }, value));
  }
  function legend(items) {
    return h('div', { class: 'legend' }, items.map(function (i) { return h('span', null, h('i', { style: 'background:' + i[1] }), i[0]); }));
  }
  function card(title, sub) {
    var c = h('section', { class: 'card' }, h('h3', null, title), sub ? h('p', { class: 'sub' }, sub) : null);
    for (var i = 2; i < arguments.length; i++) add(c, arguments[i]);
    return c;
  }
  function empty(text) { return h('div', { class: 'empty' }, text); }
  function kpi(label, value, unit, delta, hero) {
    return h('div', { class: 'card kpi' + (hero ? ' hero' : '') },
      h('span', { class: 'lbl' }, label),
      h('span', { class: 'val' }, value, unit ? h('small', null, unit) : null),
      delta || h('span', { class: 'delta' }, ' '));
  }
  function delta(cur, prev, opt) {
    opt = opt || {};
    if (prev === null || prev === undefined || cur === null || cur === undefined || (!prev && !cur)) return h('span', { class: 'delta' }, opt.none || 'אין נתוני השוואה');
    var diff = opt.points ? (cur - prev) * 100 : prev ? (cur - prev) / prev * 100 : 100;
    var up = diff > 0.5, down = diff < -0.5;
    var txt = (up ? '▲ ' : down ? '▼ ' : '') + Math.abs(diff).toFixed(0) + (opt.points ? ' נק׳' : '%');
    return h('span', { class: 'delta' + (up ? ' up' : down ? ' down' : '') }, h('b', null, up || down ? txt : 'ללא שינוי'), ' מול השבוע הקודם');
  }

  // ---------------------------------------------------------------- ניתוח: בריאות ותובנות
  function dormantOf(d) {
    return d.learners.filter(function (l) { return l.role === 'student' && l.status === 'active' && daysSince(l.last_active) > 7 && daysSince(l.joined_at) > 7; });
  }
  function evalHealth(data) {
    var H = data.health, P = data.ping || {}, issues = [];
    function push(level, title, text) { issues.push({ level: level, title: title, text: text }); }
    if (!H) { push('bad', 'אין תשובה מהבאקאנד', 'לא התקבלו נתוני תקינות. ייתכן שהשרת מושהה או שאין חיבור.'); return { level: 'bad', issues: issues }; }
    var e = H.errors || {}, c = H.checks || {}, db = H.database, conn = H.connections;
    if (P.auth_ok === false) push('bad', 'שירות ההתחברות לא עונה', 'לומדים לא יוכלו להיכנס עד שהשירות יחזור.');
    if (P.rpc_ms > 3000) push('warn', 'הבאקאנד עונה לאט', 'התשובה האחרונה לקחה ' + (P.rpc_ms / 1000).toFixed(1) + ' שניות.');
    if (e.last_1h >= 10) push('bad', n(e.last_1h) + ' תקלות בשעה האחרונה', 'זה קצב חריג. כדאי לפתוח את רשימת התקלות עכשיו.');
    else if (e.last_24h >= 5 && e.last_24h >= 2 * (e.prev_24h || 0)) push('warn', 'קפיצה בתקלות: ' + n(e.last_24h) + ' ביממה האחרונה', 'ביממה שלפניה היו ' + n(e.prev_24h || 0) + '. נפגעו ' + plural(e.users_affected_24h || 0, 'משתמש אחד', 'משתמשים') + '.');
    if (db && db.size_bytes > DB_LIMIT * 0.85) push('bad', 'בסיס הנתונים כמעט מלא', bytes(db.size_bytes) + ' מתוך ' + ltr('500 MB') + ' בתוכנית החינמית.');
    else if (db && db.size_bytes > DB_LIMIT * 0.7) push('warn', 'בסיס הנתונים מתמלא', bytes(db.size_bytes) + ' מתוך ' + ltr('500 MB') + ' בתוכנית החינמית.');
    if (conn && conn.max && conn.total / conn.max > 0.8) push('warn', 'כמעט כל החיבורים תפוסים', n(conn.total) + ' מתוך ' + n(conn.max) + ' חיבורים לבסיס הנתונים.');
    if (conn && conn.waiting_on_lock > 0) push('warn', 'שאילתות ממתינות לנעילה', plural(conn.waiting_on_lock, 'שאילתה אחת תקועה', 'שאילתות תקועות') + ' כרגע.');
    if (db && db.deadlocks > 0) push('warn', 'נרשמו נעילות הדדיות', n(db.deadlocks) + ' מאז איפוס המונים.');
    if (c.users_without_profile > 0) push('bad', 'משתמשים בלי פרופיל', plural(c.users_without_profile, 'משתמש אחד נרשם', 'משתמשים נרשמו') + ' בלי שנוצר להם פרופיל. הם לא יוכלו ללמוד.');
    if (c.reviews_in_future > 0) push('warn', 'תשובות עם תאריך עתידי', n(c.reviews_in_future) + ' שורות ביומן החזרות. כנראה שעון שגוי במכשיר או באג.');
    if (c.passed_without_date > 0) push('warn', 'נושאים שעברו בוחן בלי תאריך', n(c.passed_without_date) + ' שורות. בלי תאריך, שעון החזרות של הנושא לא מתחיל.');
    if (c.reviews_7d > 20 && c.late_sync_7d / c.reviews_7d > 0.2) push('warn', 'הרבה תשובות מסתנכרנות באיחור', pct(c.late_sync_7d / c.reviews_7d) + ' מהתשובות השבוע הגיעו לשרת יותר משעה אחרי שנענו.');
    var level = issues.some(function (i) { return i.level === 'bad'; }) ? 'bad' : issues.length ? 'warn' : 'ok';
    return { level: level, issues: issues };
  }
  function buildInsights(data, health) {
    var d = data.dashboard, t = d.totals, out = [];
    function push(tone, title, text) { out.push({ tone: tone, title: title, text: text }); }
    health.issues.forEach(function (i) { push(i.level, i.title, i.text); });
    if (!t.reviews_total) {
      push('info', 'עדיין אין פעילות למידה', 'ברגע שלומדים יתחילו לענות על שאלות, יופיעו כאן מגמות ותובנות.');
      if (t.pending) push('warn', plural(t.pending, 'משתמש אחד ממתין', 'משתמשים ממתינים') + ' לאישור', 'הם התחברו עם Google אבל המייל שלהם לא ברשימת המוזמנים.');
      return out;
    }
    if (t.pending) push('warn', plural(t.pending, 'משתמש אחד ממתין', 'משתמשים ממתינים') + ' לאישור', 'הם התחברו עם Google אבל המייל שלהם לא ברשימת המוזמנים. הוספה לרשימה מפעילה אותם מיד.');
    if (t.active_prev_7d >= 3) {
      var ch = (t.active_7d - t.active_prev_7d) / t.active_prev_7d;
      if (ch <= -0.2) push('warn', 'פחות לומדים פעילים השבוע', n(t.active_7d) + ' לומדים פעילים, לעומת ' + n(t.active_prev_7d) + ' בשבוע הקודם.');
      else if (ch >= 0.2) push('good', 'יותר לומדים פעילים השבוע', n(t.active_7d) + ' לומדים פעילים, לעומת ' + n(t.active_prev_7d) + ' בשבוע הקודם.');
      var ret = t.retained_7d / t.active_prev_7d;
      push(ret >= 0.8 ? 'good' : ret < 0.6 ? 'warn' : 'info', pct(ret) + ' מהלומדים של השבוע שעבר חזרו גם השבוע',
        n(t.retained_7d) + ' מתוך ' + n(t.active_prev_7d) + '. ' + (ret < 0.6 ? 'שווה לבדוק מה עצר את האחרים.' : 'זה המדד הכי חשוב להרגל למידה.'));
    }
    var dorm = dormantOf(d);
    if (dorm.length) push(dorm.length >= t.students * 0.25 ? 'warn' : 'info', plural(dorm.length, 'חניך אחד לא למד', 'חניכים לא למדו') + ' יותר משבוע',
      dorm.slice(0, 4).map(function (l) { return l.display_name; }).join(', ') + (dorm.length > 4 ? ' ועוד ' + (dorm.length - 4) : '') + '. הרשימה המלאה במסך "לומדים".');
    var risk = d.learners.filter(function (l) { return l.streak_days >= 3 && !l.today_done; });
    if (risk.length) push('info', plural(risk.length, 'רצף אחד', 'רצפים') + ' בסיכון היום', 'לומדים עם רצף של 3 ימים ומעלה שעוד לא תרגלו היום' + (risk.length <= 3 ? ': ' + risk.map(function (l) { return l.display_name; }).join(', ') + '.' : '.'));
    if (t.accuracy_7d !== null && t.reviews_7d >= 30) {
      if (t.accuracy_7d > 0.92) push('info', 'החזרות אולי קלות מדי', 'הדיוק השבוע הוא ' + pct(t.accuracy_7d) + '. למידה יעילה נמצאת בדרך כלל סביב 80 עד 90 אחוז.');
      else if (t.accuracy_7d < 0.65) push('warn', 'הדיוק נמוך השבוע', 'רק ' + pct(t.accuracy_7d) + ' מהתשובות נכונות. ייתכן שהחומר קשה מדי או שהשאלות לא ברורות.');
      if (t.accuracy_prev_7d !== null && Math.abs(t.accuracy_7d - t.accuracy_prev_7d) >= 0.05)
        push(t.accuracy_7d > t.accuracy_prev_7d ? 'good' : 'warn', 'הדיוק ' + (t.accuracy_7d > t.accuracy_prev_7d ? 'עלה' : 'ירד') + ' ב-' + Math.abs((t.accuracy_7d - t.accuracy_prev_7d) * 100).toFixed(0) + ' נקודות', 'מ-' + pct(t.accuracy_prev_7d) + ' בשבוע הקודם ל-' + pct(t.accuracy_7d) + ' השבוע.');
    }
    var hard = d.hard_items.filter(function (i) { return i.accuracy < 0.5 && i.attempts >= 8; });
    if (hard.length) push('warn', plural(hard.length, 'שאלה אחת', 'שאלות') + ' שרוב הלומדים טועים בהן', 'הקשה ביותר: ' + hard[0].item_id + ' (' + pct(hard[0].accuracy) + ' הצלחה ב-' + n(hard[0].attempts) + ' ניסיונות). כדאי לבדוק את הניסוח או את ההסבר בפרק.');
    var stuck = d.topics.filter(function (x) { return x.started >= 5; }).map(function (x) { return { t: x, r: x.passed / x.started }; }).sort(function (a, b) { return a.r - b.r; })[0];
    if (stuck && stuck.r < 0.6) push('warn', 'צוואר בקבוק בנושא ' + stuck.t.topic_id, 'רק ' + n(stuck.t.passed) + ' מתוך ' + n(stuck.t.started) + ' שהתחילו עברו את הבוחן.');
    if (d.hours.length) {
      var byDow = {}, byHour = {}, tot = 0;
      d.hours.forEach(function (x) { byDow[x.dow] = (byDow[x.dow] || 0) + x.reviews; byHour[x.hour] = (byHour[x.hour] || 0) + x.reviews; tot += x.reviews; });
      var best = 0, bestH = 0;
      for (var hr = 0; hr < 22; hr++) { var sum = (byHour[hr] || 0) + (byHour[hr + 1] || 0) + (byHour[hr + 2] || 0); if (sum > best) { best = sum; bestH = hr; } }
      var topDow = Object.keys(byDow).sort(function (a, b) { return byDow[b] - byDow[a]; })[0];
      if (tot >= 30) push('info', 'שעת השיא: ' + bestH + ':00 עד ' + (bestH + 3) + ':00', pct(best / tot) + ' מהלמידה קורית בחלון הזה. היום העמוס ביותר הוא יום ' + DOW[topDow] + '. זה הזמן הנכון לתזכורות, ולא הזמן לעדכוני מערכת.');
    }
    if (t.invites_open >= 3) push('info', n(t.invites_open) + ' מוזמנים עוד לא נכנסו', 'מתוך ' + n(t.invites_total) + ' ברשימת המוזמנים.');
    return out;
  }

  // ---------------------------------------------------------------- מסך: סקירה
  var ICON = { ok: '✓', good: '✓', warn: '!', bad: '✕', info: 'i', na: '–' };
  function statusBar(health) {
    var txt = { ok: ['הכול תקין', 'הבאקאנד עונה, אין תקלות חריגות והנתונים עקביים.'], warn: ['דורש תשומת לב', health.issues.map(function (i) { return i.title; }).join(' · ')], bad: ['יש תקלה', health.issues.filter(function (i) { return i.level === 'bad'; }).map(function (i) { return i.title; }).join(' · ')] }[health.level];
    return h('div', { class: 'status ' + health.level }, h('span', { class: 'dot', 'aria-hidden': 'true' }, ICON[health.level]),
      h('div', null, h('b', null, 'מצב המערכת: ' + txt[0]), h('span', null, txt[1])),
      state.tab !== 'health' ? h('button', { class: 'btn ghost sm', type: 'button', on: { click: function () { setTab('health'); } } }, 'לפרטי התקינות') : null);
  }
  function dailyTable(daily) {
    var rows = daily.slice().reverse().map(function (r) {
      return h('tr', null, h('td', null, dShort(r.date)), h('td', { class: 'num' }, n(r.active_users)), h('td', { class: 'num' }, n(r.reviews)), h('td', { class: 'num' }, r.reviews ? pct(r.correct / r.reviews) : '–'), h('td', { class: 'num' }, n(r.new_users)), h('td', { class: 'num' }, n(r.quiz_passes)));
    });
    return h('details', null, h('summary', { class: 'sm-note', style: 'cursor:pointer;margin-top:10px' }, 'הצגת הנתונים היומיים כטבלה'),
      h('div', { class: 'tbl-wrap', style: 'max-height:320px;overflow:auto' }, h('table', null, h('thead', null, h('tr', null, ['תאריך', 'לומדים פעילים', 'שליפות', 'דיוק', 'משתמשים חדשים', 'בחנים שעברו'].map(function (x, i) { return h('th', { class: i ? 'num' : null }, x); }))), h('tbody', null, rows))));
  }
  function renderOverview(data, health) {
    var d = data.dashboard, t = d.totals, e = (data.health && data.health.errors) || {};
    var ins = buildInsights(data, health);
    var hasData = t.reviews_total > 0;
    return [
      statusBar(health),
      h('div', { class: 'grid g-kpi' },
        kpi('לומדים פעילים היום', n(t.active_today), 'מתוך ' + n(t.students), null, true),
        kpi('לומדים פעילים השבוע', n(t.active_7d), null, delta(t.active_7d, t.active_prev_7d)),
        kpi('שליפות השבוע', n(t.reviews_7d), null, delta(t.reviews_7d, t.reviews_prev_7d)),
        kpi('דיוק השבוע', pct(t.accuracy_7d), null, delta(t.accuracy_7d, t.accuracy_prev_7d, { points: true })),
        kpi('ממתינים לאישור', n(t.pending), null, h('span', { class: 'delta' }, n(t.new_users_7d) + ' הצטרפו השבוע')),
        kpi('תקלות ביממה האחרונה', n(e.last_24h), null, h('span', { class: 'delta' }, 'ביממה שלפניה: ' + n(e.prev_24h)))),
      h('div', { class: 'grid g-2' },
        h('div', { class: 'grid', style: 'margin:0;align-content:start' },
          card('לומדים פעילים בכל יום', 'לומד פעיל הוא מי שענה על שאלה אחת לפחות באותו יום (שעון ישראל).',
            hasData ? barChart(d.daily.map(function (r) { return { date: r.date, v: r.active_users, tip: n(r.active_users) + ' לומדים פעילים\n' + dShort(r.date) + ' · ' + n(r.reviews) + ' שליפות' }; }), { color: C.s1, label: 'לומדים פעילים בכל יום' }) : empty('עדיין אין פעילות להציג.')),
          card('שליפות בכל יום', 'כל תשובה של לומד לשאלה, בשיעור, בבוחן או בחזרה.',
            hasData ? barChart(d.daily.map(function (r) { return { date: r.date, v: r.reviews, tip: n(r.reviews) + ' שליפות\n' + dShort(r.date) + ' · ' + (r.reviews ? pct(r.correct / r.reviews) + ' נכונות' : 'אין נתונים') }; }), { color: C.s3, label: 'שליפות בכל יום' }) : empty('עדיין אין שליפות.'),
            hasData ? dailyTable(d.daily) : null)),
        card('תובנות', 'מה שבולט בנתונים כרגע, מהחשוב לפחות חשוב.',
          h('div', { class: 'insights' }, ins.length ? ins.slice(0, 7).map(function (i) {
            return h('div', { class: 'ins ' + i.tone }, h('span', { class: 'ic', 'aria-hidden': 'true' }, ICON[i.tone]), h('div', null, h('b', null, i.title), h('span', null, i.text)));
          }) : empty('אין כרגע שום דבר חריג.')))),
      h('div', { class: 'grid g-2e' },
        card('דיוק יומי', 'אחוז התשובות הנכונות. היעד ללמידה יעילה הוא בערך 80 עד 90 אחוז.',
          hasData ? lineChart(d.daily.map(function (r) { return { date: r.date, v: r.reviews ? r.correct / r.reviews : null, tip: (r.reviews ? pct(r.correct / r.reviews) + ' תשובות נכונות' : 'אין שליפות') + '\n' + dShort(r.date) + ' · ' + n(r.reviews) + ' שליפות' }; }), { color: C.s4, label: 'דיוק יומי', height: 230 }) : empty('עדיין אין נתונים.')),
        card('מתי לומדים', 'שליפות לפי יום בשבוע ושעה ביממה, בתקופה שנבחרה.', d.hours.length ? heatmap(d.hours) : empty('עדיין אין נתונים.')))
    ];
  }

  // ---------------------------------------------------------------- מסך: למידה
  function renderLearning(data) {
    var d = data.dashboard, t = d.totals;
    var maxStarted = Math.max.apply(null, d.topics.map(function (x) { return x.started; }).concat([1]));
    var active = d.learners.filter(function (l) { return l.role === 'student' && l.status === 'active'; });
    var buckets = [['בלי רצף', 0, 0], ['1 עד 2 ימים', 1, 2], ['3 עד 6', 3, 6], ['7 עד 13', 7, 13], ['14 עד 29', 14, 29], ['30 ומעלה', 30, 1e9]].map(function (b) {
      return { label: b[0], v: active.filter(function (l) { return l.streak_days >= b[1] && l.streak_days <= b[2]; }).length };
    });
    var maxB = Math.max.apply(null, buckets.map(function (b) { return b.v; }).concat([1]));
    var withStreak = active.filter(function (l) { return l.streak_days > 0; });
    var srcTotal = d.sources.reduce(function (a, x) { return a + x.reviews; }, 0) || 1;
    var rateTotal = d.ratings.reduce(function (a, x) { return a + x.reviews; }, 0);
    var maxHardAttempts = 1;
    d.hard_items.forEach(function (i) { maxHardAttempts = Math.max(maxHardAttempts, i.attempts); });
    return [
      h('div', { class: 'grid g-kpi' },
        kpi('נושאים שעברו בוחן', n(t.topics_passed), null, h('span', { class: 'delta' }, n(t.topics_passed_7d) + ' השבוע'), true),
        kpi('סך כל השליפות', n(t.reviews_total), null, h('span', { class: 'delta' }, 'מאז ההתחלה')),
        kpi('זמן תשובה חציוני', t.median_response_ms ? (t.median_response_ms / 1000).toFixed(1) : '–', t.median_response_ms ? 'שניות' : null, h('span', { class: 'delta' }, '30 הימים האחרונים')),
        kpi('לומדים עם רצף', n(withStreak.length), 'מתוך ' + n(active.length), h('span', { class: 'delta' }, 'הרצף הארוך כרגע: ' + n(Math.max.apply(null, active.map(function (l) { return l.streak_days; }).concat([0]))) + ' ימים'))),
      h('div', { class: 'grid g-2' },
        card('התקדמות לפי נושא', 'כמה חניכים התחילו כל נושא, ולאן הגיעו. נושא שהרבה מתחילים ומעטים עוברים הוא צוואר בקבוק.',
          d.topics.length ? [legend([['שולטים בחומר', C.s3], ['עברו בוחן', C.s1], ['באמצע', C.s2]]),
            h('div', { class: 'rows' }, d.topics.map(function (x) {
              return barRow(x.topic_id, [{ v: x.mastered, color: C.s3 }, { v: x.passed - x.mastered, color: C.s1 }, { v: x.started - x.passed, color: C.s2 }], maxStarted, n(x.started),
                x.topic_id + '\n' + n(x.started) + ' התחילו · ' + n(x.passed) + ' עברו בוחן · ' + n(x.mastered) + ' שולטים' + (x.avg_best_score !== null ? '\nציון ממוצע: ' + x.avg_best_score : ''));
            }))] : empty('עדיין אף אחד לא התחיל נושא.')),
        card('התפלגות הרצפים', 'כמה חניכים פעילים נמצאים בכל אורך רצף. יום נספר כשיש בו 3 שליפות לפחות.',
          active.length ? h('div', { class: 'rows' }, buckets.map(function (b) { return barRow(b.label, [{ v: b.v, color: C.s2 }], maxB, n(b.v), n(b.v) + ' חניכים\nרצף: ' + b.label); })) : empty('עדיין אין חניכים פעילים.'))),
      h('div', { class: 'grid' },
        card('השאלות הקשות ביותר', 'שאלות עם 5 ניסיונות לפחות בתקופה שנבחרה, מהדיוק הנמוך לגבוה. שאלה עם דיוק נמוך מאוד היא לרוב שאלה מנוסחת לא טוב, לא חומר קשה.',
          d.hard_items.length ? h('div', { class: 'tbl-wrap' }, h('table', null,
            h('thead', null, h('tr', null, h('th', null, 'שאלה'), h('th', null, 'נושא'), h('th', null, 'דיוק'), h('th', { class: 'num' }, 'ניסיונות'), h('th', { class: 'num' }, 'לומדים'), h('th', { class: 'num' }, 'זמן חציוני'))),
            h('tbody', null, d.hard_items.map(function (i) {
              return h('tr', null, h('td', null, h('code', null, i.item_id)), h('td', null, h('code', null, i.topic_id)),
                h('td', null, h('span', { class: 'mini-bar' }, h('i', { style: 'width:' + (i.accuracy * 100) + '%' })), pct(i.accuracy)),
                h('td', { class: 'num' }, n(i.attempts)), h('td', { class: 'num' }, n(i.learners)), h('td', { class: 'num' }, i.median_ms ? (i.median_ms / 1000).toFixed(1) + '″' : '–'));
            })))) : empty('אין עדיין שאלות עם מספיק ניסיונות.'))),
      h('div', { class: 'grid g-2e' },
        card('מאיפה מגיעות השליפות', 'חלוקת התשובות לפי סוג הפעילות.',
          d.sources.length ? h('div', { class: 'rows' }, d.sources.map(function (x) { return barRow(SRC[x.source] || x.source, [{ v: x.reviews, color: C.s1 }], d.sources[0].reviews, pct(x.reviews / srcTotal), n(x.reviews) + ' שליפות\n' + (SRC[x.source] || x.source) + ' · ' + pct(x.correct / x.reviews) + ' נכונות'); })) : empty('עדיין אין נתונים.')),
        card('איך הלומדים מדרגים את עצמם', 'אחרי כל תשובה הלומד מסמן כמה היא הייתה קלה לו.',
          rateTotal ? h('div', { class: 'rows' }, d.ratings.map(function (x) { return barRow(RATING[x.rating] || x.rating, [{ v: x.reviews, color: C.s4 }], Math.max.apply(null, d.ratings.map(function (r) { return r.reviews; })), pct(x.reviews / rateTotal), n(x.reviews) + ' תשובות\nדירוג: ' + (RATING[x.rating] || x.rating)); })) : empty('עדיין אין דירוגים.')))
    ];
  }

  // ---------------------------------------------------------------- מסך: לומדים
  function renderLearners(data) {
    var d = data.dashboard, t = d.totals;
    var dormIds = {}; dormantOf(d).forEach(function (l) { dormIds[l.id] = 1; });
    var filters = [['all', 'כולם', d.learners.length], ['dormant', 'לא למדו שבוע+', Object.keys(dormIds).length], ['pending', 'ממתינים לאישור', t.pending], ['staff', 'צוות', t.instructors + t.admins]];
    var q = state.query.trim().toLowerCase();
    var rows = d.learners.filter(function (l) {
      if (state.filter === 'dormant' && !dormIds[l.id]) return false;
      if (state.filter === 'pending' && l.status !== 'pending') return false;
      if (state.filter === 'staff' && l.role === 'student') return false;
      return !q || (l.display_name || '').toLowerCase().indexOf(q) >= 0 || (l.email || '').toLowerCase().indexOf(q) >= 0;
    });
    var k = state.sort.key, dir = state.sort.dir;
    rows.sort(function (a, b) {
      var x = a[k], y = b[k];
      if (x === null || x === undefined) return 1; if (y === null || y === undefined) return -1;
      return (x < y ? -1 : x > y ? 1 : 0) * dir;
    });
    function th(label, key, num) {
      return h('th', { class: num ? 'num' : null }, h('button', { type: 'button', 'aria-sort': k === key ? (dir > 0 ? 'ascending' : 'descending') : null, on: { click: function () { state.sort = { key: key, dir: k === key ? -dir : (num || key === 'last_active' ? -1 : 1) }; render(); } } }, label + (k === key ? (dir > 0 ? ' ▲' : ' ▼') : '')));
    }
    function statusChip(l) {
      if (l.status === 'pending') return h('span', { class: 'chip warn' }, '! ממתין לאישור');
      if (l.status === 'blocked') return h('span', { class: 'chip bad' }, '✕ חסום');
      if (l.role !== 'student') return h('span', { class: 'chip' }, ROLE[l.role] || l.role);
      if (dormIds[l.id]) return h('span', { class: 'chip warn' }, '! לא פעיל');
      return h('span', { class: 'chip ok' }, '✓ פעיל');
    }
    var search = h('input', { type: 'search', placeholder: 'חיפוש לפי שם או מייל', value: state.query, 'aria-label': 'חיפוש לומד', on: { input: function (ev) { state.query = ev.target.value; var pos = ev.target.selectionStart; render(); var el = document.querySelector('.toolbar input'); el.focus(); el.setSelectionRange(pos, pos); } } });
    return [
      h('div', { class: 'grid g-kpi' },
        kpi('חניכים', n(t.students), null, h('span', { class: 'delta' }, n(t.instructors) + ' מדריכים · ' + n(t.admins) + ' מנהלים'), true),
        kpi('פעילים ב-30 יום', n(t.active_30d), null, h('span', { class: 'delta' }, n(t.active_7d) + ' מהם השבוע')),
        kpi('לא למדו שבוע ומעלה', n(Object.keys(dormIds).length), null, h('span', { class: 'delta' }, 'חניכים פעילים בלבד')),
        kpi('מוזמנים שעוד לא נכנסו', n(t.invites_open), 'מתוך ' + n(t.invites_total), null)),
      d.cohorts.length ? h('div', { class: 'grid' }, card('מחזורים', 'כמה מחברי כל מחזור למדו בשבוע האחרון.',
        h('div', { class: 'rows' }, d.cohorts.map(function (c) { return barRow(c.name, [{ v: c.active_7d, color: C.s1 }], Math.max(c.members, 1), ltr(n(c.active_7d) + ' / ' + n(c.members)), c.name + '\n' + n(c.active_7d) + ' מתוך ' + n(c.members) + ' למדו השבוע'); })))) : null,
      h('div', { class: 'grid' }, card('כל המשתמשים', 'לחיצה על כותרת עמודה ממיינת לפיה.',
        h('div', { class: 'toolbar' },
          h('div', { class: 'seg', role: 'group', 'aria-label': 'סינון' }, filters.map(function (f) { return h('button', { type: 'button', 'aria-pressed': String(state.filter === f[0]), on: { click: function () { state.filter = f[0]; render(); } } }, f[1] + ' (' + n(f[2]) + ')'); })),
          search),
        rows.length ? h('div', { class: 'tbl-wrap' }, h('table', null,
          h('thead', null, h('tr', null, th('שם', 'display_name'), h('th', null, 'מצב'), th('מחזור', 'cohort'), th('פעילות אחרונה', 'last_active'), th('שליפות, 7 ימים', 'reviews_7d', true), th('דיוק, 30 יום', 'accuracy_30d', true), th('נושאים שעברו', 'topics_passed', true), th('רצף', 'streak_days', true))),
          h('tbody', null, rows.map(function (l) {
            return h('tr', null,
              h('td', null, l.display_name || '(בלי שם)', h('div', { class: 'sm' }, h('span', { class: 'mono' }, l.email || ''))),
              h('td', null, statusChip(l)), h('td', null, l.cohort || '–'),
              h('td', { 'data-tip': l.last_active ? dTime(l.last_active) : 'עוד לא ענה על אף שאלה' }, ago(l.last_active)),
              h('td', { class: 'num' }, n(l.reviews_7d)), h('td', { class: 'num' }, pct(l.accuracy_30d)), h('td', { class: 'num' }, n(l.topics_passed)),
              h('td', { class: 'num', 'data-tip': 'רצף נוכחי: ' + n(l.streak_days) + ' ימים\nהשיא: ' + n(l.longest_streak) + ' ימים' + (l.today_done ? '\nתרגל היום' : '') }, n(l.streak_days)));
          })))) : empty('אין משתמשים שמתאימים לסינון.')))
    ];
  }

  // ---------------------------------------------------------------- מסך: תקינות
  function check(level, title, text, value) {
    return h('div', { class: 'chk ' + level }, h('span', { class: 'ic', 'aria-hidden': 'true' }, ICON[level]), h('div', null, h('b', null, title), text ? h('span', null, text) : null), h('span', { class: 'cv' }, value === undefined ? '' : value));
  }
  function renderHealth(data, health) {
    var H = data.health, P = data.ping || {};
    if (!H) return [statusBar(health)];
    var e = H.errors, c = H.checks, db = H.database, conn = H.connections, ref = CFG.ref;
    var sizeShare = db ? db.size_bytes / DB_LIMIT : 0;
    var zero = function (v) { return v > 0 ? 'warn' : 'ok'; };
    var live = [
      check(P.rpc_ms === undefined ? 'na' : P.rpc_ms > 3000 ? 'warn' : 'ok', 'בסיס הנתונים עונה', 'זמן התשובה לבקשה של הלוח הזה', P.rpc_ms === undefined ? '–' : ltr(n(P.rpc_ms) + ' ms')),
      check(P.auth_ok === undefined ? 'na' : P.auth_ok ? 'ok' : 'bad', 'שירות ההתחברות', P.auth_ok === false ? 'לא עונה. לומדים לא יוכלו להיכנס.' : 'בדיקת דופק לשירות ההתחברות של Supabase', P.auth_ms === undefined ? '–' : ltr(n(P.auth_ms) + ' ms')),
      check(!conn ? 'na' : conn.total / conn.max > 0.8 ? 'warn' : 'ok', 'חיבורים לבסיס הנתונים', conn ? n(conn.active) + ' פעילים כרגע, ' + n(conn.waiting_on_lock) + ' ממתינים לנעילה' : 'לא זמין', conn ? ltr(n(conn.total) + ' / ' + n(conn.max)) : '–'),
      check(!H.auth ? 'na' : 'ok', 'כניסות למערכת', H.auth ? 'כניסה אחרונה: ' + ago(H.auth.last_sign_in) + ' · ' + n(H.auth.signed_in_7d) + ' נכנסו השבוע' : 'לא זמין', H.auth ? n(H.auth.signed_in_24h) + ' היום' : '–')
    ];
    var sanity = [
      check(c.users_without_profile > 0 ? 'bad' : 'ok', 'לכל משתמש יש פרופיל', 'משתמש בלי פרופיל לא יכול ללמוד', n(c.users_without_profile)),
      check(zero(c.reviews_in_future), 'אין תשובות עם תאריך עתידי', 'סימן לשעון שגוי במכשיר או לבאג בסנכרון', n(c.reviews_in_future)),
      check(zero(c.passed_without_date), 'לכל בוחן שעבר יש תאריך', 'בלי תאריך, שעון החזרות של הנושא לא מתחיל', n(c.passed_without_date)),
      check(c.reviews_7d > 20 && c.late_sync_7d / c.reviews_7d > 0.2 ? 'warn' : 'ok', 'תשובות שהגיעו באיחור של שעה ומעלה', 'סנכרון אחרי למידה בלי רשת. אחוז גבוה מרמז על בעיית סנכרון', c.reviews_7d ? pct(c.late_sync_7d / c.reviews_7d) : '–'),
      check(db && db.deadlocks > 0 ? 'warn' : db ? 'ok' : 'na', 'אין נעילות הדדיות', db ? n(db.rollbacks) + ' פעולות בוטלו מתוך ' + n(db.commits + db.rollbacks) : 'לא זמין', db ? n(db.deadlocks) : '–')
    ];
    var errChart = e.daily && e.daily.some(function (r) { return r.errors; })
      ? barChart(e.daily.map(function (r) { return { date: r.date, v: r.errors, tip: n(r.errors) + ' תקלות\n' + dShort(r.date) + ' · ' + n(r.warnings) + ' אזהרות' }; }), { color: '#e0607a', label: 'תקלות בכל יום', height: 160 })
      : empty('לא דווחו תקלות ב-14 הימים האחרונים.');
    function link(label, path) { return h('a', { class: 'btn ghost sm', href: 'https://supabase.com/dashboard/project/' + ref + path, target: '_blank', rel: 'noopener' }, label + ' ↗'); }
    return [
      statusBar(health),
      health.issues.length ? h('div', { class: 'grid' }, card('מה דורש תשומת לב', null, h('div', { class: 'insights' }, health.issues.map(function (i) {
        return h('div', { class: 'ins ' + i.level }, h('span', { class: 'ic', 'aria-hidden': 'true' }, ICON[i.level]), h('div', null, h('b', null, i.title), h('span', null, i.text)));
      })))) : null,
      h('div', { class: 'grid g-2e' },
        card('בדיקות חיות', 'נמדדו ברגע שהדף נטען.', h('div', { class: 'checks' }, live)),
        card('עקביות הנתונים', 'בדיקות שמגלות באגים בקוד שכותב לבסיס הנתונים. כל מספר שאינו אפס שווה בדיקה.', h('div', { class: 'checks' }, sanity))),
      h('div', { class: 'grid g-2' },
        card('תקלות שהאתר דיווח עליהן', n(e.last_24h) + ' ביממה האחרונה · ' + n(e.last_7d) + ' בשבוע · נפגעו ' + plural(e.users_affected_24h, 'משתמש אחד', 'משתמשים') + ' היום', errChart),
        card('נפח בסיס הנתונים', 'התוכנית החינמית של Supabase מוגבלת ל-500 מגה-בייט לכל הפרויקט, כולל הנתונים שאינם של הקמפוס.',
          db ? [h('div', { class: 'kpi', style: 'padding:0' }, h('span', { class: 'val' }, bytes(db.size_bytes), h('small', null, 'מתוך ' + ltr('500 MB') + ' · ' + pct(sizeShare)))),
            h('div', { class: 'meter' + (sizeShare > 0.85 ? ' bad' : sizeShare > 0.7 ? ' warn' : '') }, h('i', { style: 'width:' + Math.min(100, sizeShare * 100) + '%' })),
            h('div', { class: 'tbl-wrap', style: 'margin-top:12px' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'טבלה'), h('th', { class: 'num' }, 'שורות'), h('th', { class: 'num' }, 'נפח'))),
              h('tbody', null, H.tables.slice().sort(function (a, b) { return b.size_bytes - a.size_bytes; }).map(function (tb) { return h('tr', null, h('td', null, h('code', null, tb.table)), h('td', { class: 'num' }, n(tb.rows)), h('td', { class: 'num' }, bytes(tb.size_bytes))); }))))] : empty('לא זמין.'))),
      h('div', { class: 'grid' }, card('תקלות חוזרות', 'אותה תקלה מקובצת לשורה אחת, 7 הימים האחרונים.',
        e.groups.length ? h('div', { class: 'tbl-wrap' }, h('table', null,
          h('thead', null, h('tr', null, h('th', null, 'תקלה'), h('th', null, 'מקור'), h('th', { class: 'num' }, 'פעמים'), h('th', { class: 'num' }, 'משתמשים'), h('th', null, 'נראתה לאחרונה'))),
          h('tbody', null, e.groups.map(function (g) {
            return h('tr', null, h('td', null, h('span', { class: 'chip ' + (g.level === 'warn' ? 'warn' : 'bad') }, g.level === 'warn' ? '! אזהרה' : '✕ תקלה'), ' ', h('span', { dir: 'auto' }, g.message), g.page ? h('div', { class: 'sm' }, h('span', { class: 'mono' }, g.page)) : null),
              h('td', null, g.source), h('td', { class: 'num' }, n(g.count)), h('td', { class: 'num' }, n(g.users)), h('td', { 'data-tip': dTime(g.last_seen) + '\nנראתה לראשונה: ' + dTime(g.first_seen) }, ago(g.last_seen)));
          })))) : empty('אין תקלות בשבוע האחרון.'))),
      h('div', { class: 'grid' }, card('התקלות האחרונות', 'לחיצה על שורה פותחת את הפרטים הטכניים.',
        e.recent.length ? h('div', { class: 'tbl-wrap' }, h('table', null,
          h('thead', null, h('tr', null, h('th', null, 'מתי'), h('th', null, 'תקלה'), h('th', null, 'מקור'), h('th', null, 'משתמש'))),
          h('tbody', null, e.recent.map(function (r) {
            var open = state.openErr === r.id;
            var main = h('tr', { class: 'clickable', tabindex: '0', 'aria-expanded': String(open), on: { click: function () { state.openErr = open ? null : r.id; render(); }, keydown: function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); state.openErr = open ? null : r.id; render(); } } } },
              h('td', { style: 'white-space:nowrap' }, dTime(r.created_at)), h('td', null, h('span', { dir: 'auto' }, r.message)), h('td', null, r.source), h('td', null, r.user_name || '–'));
            if (!open) return main;
            var detail = [r.page ? 'page: ' + r.page : null, r.app_version ? 'version: ' + r.app_version : null, r.user_agent ? 'browser: ' + r.user_agent : null, r.context ? 'context: ' + JSON.stringify(r.context) : null, r.stack ? '\n' + r.stack : null].filter(Boolean).join('\n');
            return [main, h('tr', null, h('td', { colspan: '4' }, h('div', { class: 'stack' }, detail || 'אין פרטים נוספים.')))];
          })))) : empty('עדיין לא דווחה אף תקלה.'))),
      h('div', { class: 'grid g-2e' },
        card('עדכוני מבנה אחרונים', 'המיגרציות האחרונות שהוחלו על בסיס הנתונים.',
          H.migrations && H.migrations.length ? h('div', { class: 'tbl-wrap' }, h('table', null, h('tbody', null, H.migrations.map(function (m) { return h('tr', null, h('td', null, h('code', null, m.name)), h('td', { style: 'white-space:nowrap' }, dTime(m.applied_at))); })))) : empty('לא זמין.'),
          h('p', { class: 'sm-note', style: 'margin-top:10px' }, 'Postgres ' + (H.postgres_version || ''))),
        card('השאילתות האיטיות', 'שאילתות של הקמפוס עם זמן הריצה הממוצע הארוך ביותר.',
          H.slow_queries && H.slow_queries.length ? h('div', { class: 'tbl-wrap' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'שאילתה'), h('th', { class: 'num' }, 'קריאות'), h('th', { class: 'num' }, 'ממוצע'), h('th', { class: 'num' }, 'מקסימום'))),
            h('tbody', null, H.slow_queries.map(function (q) { return h('tr', null, h('td', null, h('code', null, q.query)), h('td', { class: 'num' }, n(q.calls)), h('td', { class: 'num' }, ltr(q.mean_ms + ' ms')), h('td', { class: 'num' }, ltr(q.max_ms + ' ms'))); })))) : empty('אין נתונים זמינים.'))),
      h('div', { class: 'grid g-2e' },
        card('שינויי הרשאות אחרונים', 'מתוך יומן הביקורת: מי נכנס, מי הוזמן ולמי שונתה הרשאה.',
          data.dashboard.audit.length ? h('div', { class: 'tbl-wrap' }, h('table', null, h('tbody', null, data.dashboard.audit.map(function (a) {
            return h('tr', null, h('td', { style: 'white-space:nowrap' }, dTime(a.at)), h('td', null, AUDIT[a.action] || a.action, h('div', { class: 'sm' }, a.target_name || (a.details && a.details.email) || '')), h('td', null, a.actor_name || 'המערכת'));
          })))) : empty('היומן ריק.')),
        card('יומני השרת המלאים', 'שגיאות שרת שלא מגיעות מהאתר (למשל בקשות שנדחו) נמצאות ביומנים של Supabase. הקישורים נפתחים בלוח הבקרה של Supabase ודורשים כניסה לחשבון.',
          ref ? h('div', { class: 'links' }, link('יומן ה-API', '/logs/edge-logs'), link('יומן בסיס הנתונים', '/logs/postgres-logs'), link('יומן ההתחברות', '/logs/auth-logs'), link('דוח ביצועים', '/reports/database'),
            h('a', { class: 'btn ghost sm', href: 'https://status.supabase.com', target: '_blank', rel: 'noopener' }, 'מצב השירות של Supabase ↗')) : empty('לא הוגדר פרויקט.')))
    ];
  }

  // ---------------------------------------------------------------- ציור
  var TITLES = { overview: 'סקירה', learning: 'למידה', learners: 'לומדים', health: 'תקינות' };
  function render() {
    var view = $('view');
    view.classList.toggle('loading', state.loading);
    if (!state.data) return;
    var health = evalHealth(state.data);
    var badge = $('health-badge'), bad = health.issues.length;
    badge.hidden = !bad; badge.textContent = bad; badge.className = 'tb-badge' + (health.level === 'warn' ? ' warn' : '');
    var body = { overview: renderOverview, learning: renderLearning, learners: renderLearners, health: renderHealth }[state.tab](state.data, health);
    view.textContent = '';
    add(view, h('h1', { class: 'page-title' }, TITLES[state.tab]));
    add(view, body);
    $('updated').textContent = 'עודכן ב-' + hm(state.data.dashboard.generated_at);
    // התקופה משפיעה על הגרפים; במסך התקינות היא לא רלוונטית
    $('range').style.visibility = state.tab === 'health' || state.tab === 'learners' ? 'hidden' : 'visible';
    document.querySelector('.filters-l').style.visibility = $('range').style.visibility;
  }
  function setTab(tab) {
    if (!TITLES[tab]) tab = 'overview';
    state.tab = tab;
    Array.prototype.forEach.call(document.querySelectorAll('#tabs .tb-btn'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.tab === tab)); });
    render();
    window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------- טעינת נתונים
  function timed(promise) { var t0 = performance.now(); return promise.then(function (r) { r.ms = Math.round(performance.now() - t0); return r; }); }
  function fetchReal() {
    var auth = timed(fetch(CFG.url + '/auth/v1/health', { headers: { apikey: CFG.key } }).then(function (r) { return { ok: r.ok }; }).catch(function () { return { ok: false }; }));
    return Promise.all([timed(sb.rpc('admin_dashboard', { p_days: state.days })), sb.rpc('admin_health'), auth]).then(function (res) {
      if (res[0].error) throw res[0].error;
      return { dashboard: res[0].data, health: res[1].error ? null : res[1].data, ping: { rpc_ms: res[0].ms, auth_ms: res[2].ms, auth_ok: res[2].ok } };
    });
  }
  function load() {
    state.loading = true; render();
    var p = DEMO ? Promise.resolve(window.CAMPUS_DEMO(state.days)) : fetchReal();
    return p.then(function (data) {
      state.data = data; state.loading = false;
      $('gate').hidden = true; $('app').hidden = false;
      render();
    }).catch(function (err) {
      state.loading = false;
      showError(err);
    });
  }
  function gate(title, text, actions, fine) {
    $('app').hidden = true; $('gate').hidden = false;
    $('gate-title').textContent = title; $('gate-text').textContent = text;
    var a = $('gate-actions'); a.textContent = ''; add(a, actions);
    $('gate-fine').textContent = fine || '';
  }
  function signOutBtn(label) { return h('button', { class: 'btn ghost', type: 'button', on: { click: function () { sb.auth.signOut().then(function () { location.reload(); }); } } }, label || 'יציאה'); }
  function retryBtn() { return h('button', { class: 'btn', type: 'button', on: { click: function () { location.reload(); } } }, 'ניסיון נוסף'); }
  function showError(err) {
    var code = err && err.code, msg = (err && err.message) || String(err);
    if (code === '42501' || /admin only|permission denied/i.test(msg))
      return gate('אין הרשאה', 'החשבון ' + ((state.user && state.user.email) || '') + ' אינו מנהל פעיל בקמפוס. לוח הבקרה פתוח למנהלים בלבד.', signOutBtn('יציאה והחלפת חשבון'));
    if (code === 'PGRST106' || /schema must be one of/i.test(msg))
      return gate('נדרשת הגדרה', 'הסכמה campus עוד לא נחשפה ל-API של Supabase. צריך להוסיף אותה תחת Project Settings ← Data API ← Exposed schemas.', retryBtn(), msg);
    if (code === 'PGRST202' || /could not find the function/i.test(msg))
      return gate('נדרש עדכון', 'הפונקציות של לוח הבקרה עוד לא הותקנו בבסיס הנתונים. הן מותקנות אוטומטית כשהשינוי ממוזג.', retryBtn(), msg);
    if (state.data) { render(); $('updated').textContent = 'הרענון נכשל · ' + msg; return; }
    gate('אין חיבור', 'לא הצלחנו לקבל נתונים מהבאקאנד. ייתכן שאין רשת, או שהפרויקט ב-Supabase מושהה.', retryBtn(), msg);
  }

  // ---------------------------------------------------------------- אתחול
  function wire() {
    $('tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (b) setTab(b.dataset.tab); });
    $('range').addEventListener('click', function (e) {
      var b = e.target.closest('[data-days]'); if (!b) return;
      state.days = +b.dataset.days;
      Array.prototype.forEach.call($('range').children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      load();
    });
    $('refresh').addEventListener('click', load);
    setInterval(function () { if (!document.hidden && state.data) load(); }, REFRESH_MS);
    setTab(state.tab);
  }
  function start() {
    wire();
    if (DEMO) {
      $('demo-banner').hidden = false;
      $('who').textContent = 'מצב הדגמה';
      $('app').hidden = false;
      return load();
    }
    sb = window.supabase.createClient(CFG.url, CFG.key, { db: { schema: 'campus' } });
    $('signout').hidden = false;
    $('signout').addEventListener('click', function () { sb.auth.signOut().then(function () { location.reload(); }); });
    sb.auth.getSession().then(function (res) {
      var session = res.data && res.data.session;
      if (!session) {
        var fine = location.protocol === 'file:' ? 'התחברות עם Google עובדת רק כשהדף מוגש מכתובת אינטרנט, לא מקובץ מקומי.' : 'ההרשאה נבדקת בשרת. מי שאינו מנהל לא מקבל שום נתון.';
        return gate('לוח בקרה', 'הכניסה למנהלי המערכת בלבד.', [
          h('button', { class: 'btn', type: 'button', on: { click: function () { sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }).then(function (r) { if (r.error) $('gate-fine').textContent = 'ההתחברות נכשלה: ' + r.error.message; }); } } }, 'התחברות עם Google'),
          h('a', { class: 'btn ghost', href: '?demo' }, 'הצגה עם נתוני הדגמה')], fine);
      }
      state.user = session.user;
      $('who').textContent = session.user.email || '';
      return load();
    }).catch(showError);
  }
  start();
})();
