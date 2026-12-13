/* Daily review engine of the course page (stage 4 design, approved by the user on 2026-12-08 after the working demo).
   - Unit of memory: an atom (one idea). Its clock starts the day its topic quiz is passed.
   - Ladder counted from that day: 3, 7, 14, 30 days, then 90 and 180 (maintenance).
   - The question deepens per station: stage 1 recall-then-choose, 2 application / numeric, 3 explanation in words, 4 transfer.
   - One mixed daily session of about 12 items (up to 20 when much is due), at most 2 explanation items.
   - After a correct answer: knew / hesitated / guessed. A guess never promotes. A miss brings the idea back tomorrow;
     two misses in a row drop it one station. A missed item returns once at the end of the session.
   - The streak counts a day only after the day's full session. Friday and Saturday never break it.
     Freezes: start with 1, earn 1 per 7 counted days, hold at most 2; a missed weekday uses one.
   State lives in the browser under campus:course:<course>:srs (the backend sync mirrors keys as they are).
   A session in progress is kept under campus:course:<course>:sessNow, so it can be resumed later the same day (also from another page).
   Extra practice of one chapter (the practice page) never moves the schedule and never counts for the streak; its log entries carry x: 1. */
(function () {
  'use strict';
  var C = window.COURSE, el = Campus.el, shuffle = Campus.shuffle, raw = Campus.raw;
  var STATIONS = [3, 7, 14, 30, 90, 180], TARGET = 12, CAP = 20, MAX_OPEN = 2;
  function wd(d) { return ((d + 4) % 7 + 7) % 7; }                 /* 0 = Sunday */
  function isRest(d) { return wd(d) >= 5; }
  function load() { var s = Campus.cstore.get('srs', null); if (!s || s.v !== 1) s = { v: 1, atoms: {}, days: {}, log: [] }; return s; }
  function save(s) { Campus.cstore.set('srs', s); }

  /* ---------- index: atoms and review items per chapter ---------- */
  var ITEMS = [], BY_ATOM = {}, ATOM = {}, BY_ID = {};
  C.chapters.forEach(function (c) {
    if (!c.built) return;
    (c.review.items || []).forEach(function (id) {
      var q = c.questions[id]; if (!q || !q.atoms || !q.atoms.length) return;
      var it = { id: c.id + '/' + id, q: q, c: c, stage: (q.review && q.review.stage) || 1, atoms: q.atoms, topic: q.topic };
      ITEMS.push(it); BY_ID[it.id] = it;
      q.atoms.forEach(function (a, i) {
        (BY_ATOM[a] = BY_ATOM[a] || []).push(it);
        if (i === 0 && !ATOM[a]) ATOM[a] = { id: a, c: c, topic: q.topic };
      });
    });
  });

  /* topics whose quiz was passed open their atoms; the day is recorded the first time we see it */
  function sync(s) {
    var t = Campus.today(), changed = false;
    C.chapters.forEach(function (c) {
      if (!c.built) return;
      var done = raw.get('campus:' + c.id + ':done', {});
      Object.keys(ATOM).forEach(function (a) {
        var A = ATOM[a]; if (A.c !== c || !done[A.topic] || s.atoms[a]) return;
        s.atoms[a] = { lvl: 0, learned: t, due: t + STATIONS[0], last: t, fails: 0, seen: 0 }; changed = true;
      });
    });
    if (changed) save(s);
    return s;
  }

  /* ---------- streak ---------- */
  function streak(s) {
    var t = Campus.today(), keys = Object.keys(s.days).map(Number).sort(function (a, b) { return a - b; });
    var out = { n: 0, best: 0, freezes: 1, today: !!s.days[t], t: t, days: s.days, frozen: {} };
    if (!keys.length) return out;
    var run = 0, earned = 0, d;
    for (d = keys[0]; d < t; d++) {
      if (s.days[d]) { run++; earned++; if (earned % 7 === 0) out.freezes = Math.min(2, out.freezes + 1); }
      else if (!isRest(d)) { if (out.freezes > 0) { out.freezes--; out.frozen[d] = 1; } else run = 0; }
      out.best = Math.max(out.best, run);
    }
    if (s.days[t]) run++;
    out.n = run; out.best = Math.max(out.best, run);
    return out;
  }

  /* ---------- memory estimate (for the map's strength bar) ---------- */
  function recall(st, t) { var half = [4, 8, 16, 32, 90, 200, 400][Math.min(st.lvl, 6)]; return Math.pow(0.5, Math.max(0, t - st.last) / half); }
  function chapterInfo(c, s) {
    var t = Campus.today(), ids = Object.keys(ATOM).filter(function (a) { return ATOM[a].c === c; }), on = ids.filter(function (a) { return s.atoms[a]; });
    if (!on.length) return { total: ids.length, open: 0 };
    var lv = on.map(function (a) { return s.atoms[a].lvl; }), minL = Math.min.apply(null, lv);
    var due = on.filter(function (a) { return s.atoms[a].due <= t; }).length, next = Math.min.apply(null, on.map(function (a) { return s.atoms[a].due; }));
    var str = on.reduce(function (x, a) { return x + recall(s.atoms[a], t); }, 0) / on.length;
    return { total: ids.length, open: on.length, minLvl: on.length === ids.length ? minL : 0, due: due, next: next, strength: str,
      perStation: [1, 2, 3, 4].map(function (n) { return on.filter(function (a) { return s.atoms[a].lvl >= n; }).length; }) };
  }

  /* ---------- building today's session ---------- */
  function pick(a, wantStage, used, openLeft) {
    var list = (BY_ATOM[a] || []).filter(function (it) { return !used[it.id] && (it.q.type !== 'open' || openLeft > 0); });
    if (!list.length) return null;
    var exact = list.filter(function (it) { return it.stage === wantStage; });
    if (exact.length) return shuffle(exact)[0];
    list.sort(function (x, y) { return Math.abs(x.stage - wantStage) - Math.abs(y.stage - wantStage) || (y.stage <= wantStage) - (x.stage <= wantStage); });
    return list[0];
  }
  function order(entries) {                                         /* two easy items first, explanations spread out, a two-idea item last */
    entries = shuffle(entries).sort(function (x, y) { return x.it.stage - y.it.stage; });
    var head = entries.slice(0, 2), tail = shuffle(entries.slice(2));
    for (var k = 0; k < tail.length; k++) if (tail[k].it.atoms.length > 1) { tail.push(tail.splice(k, 1)[0]); break; }
    return head.concat(tail);
  }
  function build(s) {
    var sv = saved(); if (sv) return sv;
    var t = Campus.today(), learned = Object.keys(s.atoms).filter(function (a) { return ATOM[a]; });
    if (!learned.length) return null;
    var due = learned.filter(function (a) { return s.atoms[a].due <= t; }).sort(function (x, y) { return s.atoms[x].due - s.atoms[y].due; });
    var take = due.length <= CAP ? due : due.slice(0, TARGET + 4), used = {}, open = MAX_OPEN, entries = [];
    take.forEach(function (a) {
      var st = s.atoms[a], it = pick(a, Math.min(4, st.lvl + 1), used, open); if (!it) return;
      used[it.id] = 1; if (it.q.type === 'open') open--;
      entries.push({ it: it, atom: a, kind: 'due' });
    });
    if (entries.length < TARGET) {                                  /* fill with the weakest learned ideas: practice that never promotes */
      var rest = learned.filter(function (a) { return due.indexOf(a) < 0; }).sort(function (x, y) { return recall(s.atoms[x], t) - recall(s.atoms[y], t); });
      for (var i = 0; i < rest.length && entries.length < TARGET; i++) {
        var st2 = s.atoms[rest[i]], it2 = pick(rest[i], Math.max(1, st2.lvl), used, open); if (!it2) continue;
        used[it2.id] = 1; if (it2.q.type === 'open') open--;
        entries.push({ it: it2, atom: rest[i], kind: 'fill' });
      }
    }
    return { day: t, entries: order(entries), due: due.length, fill: entries.filter(function (e) { return e.kind === 'fill'; }).length };
  }

  /* extra practice of one chapter: its weakest learned ideas first, about 10 questions, kind 'fill' (never promotes) */
  function buildExtra(s, cid, n) {
    var t = Campus.today(), want = n || 10, used = {}, open = 1, entries = [], round;
    var ids = Object.keys(s.atoms).filter(function (a) { return ATOM[a] && ATOM[a].c.id === cid; })
      .sort(function (x, y) { return recall(s.atoms[x], t) - recall(s.atoms[y], t); });
    if (!ids.length) return null;
    for (round = 0; round < 3 && entries.length < want; round++) {
      ids.forEach(function (a) {
        if (entries.length >= want) return;
        var it = pick(a, Math.max(1, Math.min(4, s.atoms[a].lvl + round)), used, open); if (!it) return;
        used[it.id] = 1; if (it.q.type === 'open') open--;
        entries.push({ it: it, atom: a, kind: 'fill' });
      });
    }
    return entries.length ? { day: t, entries: order(entries), due: 0, fill: entries.length, extra: cid } : null;
  }

  /* ---------- a session in progress (only the daily session is kept) ---------- */
  function ser(e) { return { id: e.it.id, a: e.atom, k: e.kind }; }
  function des(list) { return (list || []).map(function (x) { return BY_ID[x.id] ? { it: BY_ID[x.id], atom: x.a, kind: x.k } : null; }).filter(Boolean); }
  function saved() {
    var v = Campus.cstore.get('sessNow', null);
    if (!v || v.day !== Campus.today()) return null;
    var q = des(v.q), again = des(v.again);
    if (!q.length && !again.length) return null;
    return { day: v.day, entries: q, due: v.due || 0, fill: v.fill || 0, resume: { again: again, total: v.total, idx: v.idx, res: v.res, up: v.up } };
  }

  /* ---------- outcomes ---------- */
  function sched(st, t, hesitated) {                                /* st.lvl is the station just passed (1..6) */
    if (st.lvl >= STATIONS.length) { st.due = t + 180; return; }
    var gap = STATIONS[st.lvl] - STATIONS[st.lvl - 1];
    st.due = hesitated ? t + Math.ceil(gap / 2) : Math.max(st.learned + STATIONS[st.lvl], t + Math.ceil(gap * 0.6));
  }
  function apply(s, e, out, t) {
    (e.it.atoms.length > 1 && e.kind === 'due' ? e.it.atoms : [e.atom]).forEach(function (a) {
      var st = s.atoms[a]; if (!st) return;
      st.seen++; st.last = t;
      if (out === 'knew' || out === 'hes') {
        st.fails = 0;
        if (e.kind === 'due' && st.due <= t) { st.lvl++; sched(st, t, out === 'hes'); }
      } else {
        st.fails++; if (st.fails >= 2) { st.lvl = Math.max(0, st.lvl - 1); st.fails = 0; }
        st.due = t + 1;
      }
    });
  }

  /* ---------- the session screen ---------- */
  var KIND = { 1: 'נזכרים ובוחרים', 2: 'יישום', 3: 'הסבר במילים', 4: 'חיבור בין רעיונות' };
  function run(sess, modal, onClose, opts) {
    opts = opts || {};
    var extra = !!sess.extra, rs = sess.resume || {}, card = modal.querySelector('.modal-card'), s = load(), queue = sess.entries.slice(), total = rs.total || queue.length,
      again = (rs.again || []).slice(), res = rs.res || { knew: 0, hes: 0, guess: 0, miss: 0 }, up = rs.up || 0, idx = rs.idx || 0, steps = idx, cur = null;
    function persist() {                                            /* what is left, including the question on screen if it was not answered yet */
      if (extra) return;
      var q = queue.slice(), ag = again.slice();
      if (cur) (cur.retry ? ag : q).unshift(cur.e);
      Campus.cstore.set('sessNow', { day: sess.day, q: q.map(ser), again: ag.map(ser), total: total, idx: idx, res: res, up: up, due: sess.due, fill: sess.fill });
    }
    function close() { modal.classList.remove('open'); modal.classList.remove('sess-open'); if (Campus.study) Campus.study(null); onClose(); }
    function top(label) {
      var bar = el('div', { class: 'rs-top' }, [el('span', {}, label), el('button', { class: 'rs-x', type: 'button', 'aria-label': 'לצאת מהמפגש', onclick: close }, '✕')]);
      return [bar, el('div', { class: 'rs-prog' }, el('i', { style: 'width:' + Math.min(100, Math.round(100 * steps / (steps + queue.length + again.length + 1))) + '%' }))];
    }
    function step() {
      var e = queue.shift(), retry = false;
      if (!e && again.length) { e = again.shift(); retry = true; }
      if (!e) { cur = null; return end(); }
      cur = { e: e, retry: retry }; persist();
      card.innerHTML = '';
      top(retry ? 'שוב, לסגור את הפער' : (extra ? 'תרגול נוסף · ' : '') + 'שאלה ' + (idx + 1) + ' מתוך ' + total).forEach(function (n) { card.appendChild(n); });
      var it = e.it, q = it.q;
      card.appendChild(el('div', { class: 'rs-meta' }, [el('span', { class: 'rs-kind s' + it.stage }, KIND[it.stage] || 'שליפה'), el('span', {}, 'פרק ' + it.c.n + ' · ' + it.c.title), e.kind === 'fill' ? el('span', { class: 'rs-fill', title: 'תרגול שלא משנה את לוח החזרות' }, 'חיזוק') : null].filter(Boolean)));
      var next = el('button', { class: 'btn', type: 'button', hidden: '' }, 'הבא'), conf = el('div', { class: 'rs-conf', hidden: '' }), settled = false;
      function settle(out) {
        if (settled) return; settled = true;
        if (!retry) { res[out === 'hes' ? 'hes' : out]++; var before = (s.atoms[e.atom] || {}).lvl; apply(s, e, out, sess.day); if ((s.atoms[e.atom] || {}).lvl > before) up++; save(s); }
        if ((out === 'miss' || out === 'guess') && !retry) again.push(e);
        cur = null; steps++; if (!retry) idx++; persist();
        conf.hidden = true; next.hidden = false; next.focus();
      }
      var qbox = Campus.renderQuestion(q, 'instant', function (ok, qq, grade) {
        if (q.type === 'open') return settle(grade === 'partial' ? 'hes' : ok ? 'knew' : 'miss');
        if (!ok) return settle('miss');
        if (retry) return settle('knew');
        conf.hidden = false;
      }, retry ? 'שליפה חוזרת' : 'שליפה מהזיכרון');
      card.appendChild(qbox);
      /* stage 1 MCQ: options stay hidden until the learner has tried to recall */
      var opts = qbox.querySelector('.q-opts');
      if (opts && it.stage === 1 && !retry) {
        opts.hidden = true;
        var reveal = el('div', { class: 'rs-recall' }, [el('p', {}, 'קודם לנסות להיזכר בראש, בלי אפשרויות. ואז:'), el('button', { class: 'btn ghost', type: 'button', onclick: function () { opts.hidden = false; reveal.remove(); } }, 'חשבתי על תשובה, להציג אפשרויות')]);
        qbox.insertBefore(reveal, opts);
      }
      var idk = el('button', { class: 'rs-idk', type: 'button' }, 'אין לי מושג');
      idk.addEventListener('click', function () {
        if (settled) return;
        qbox.querySelectorAll('button,input,textarea').forEach(function (b) { b.disabled = true; });
        if (opts) { opts.hidden = false; var r = qbox.querySelector('.rs-recall'); if (r) r.remove(); }
        var fb = qbox.querySelector('.q-fb'), right = (q.options || []).filter(function (o) { return o.correct; })[0];
        fb.innerHTML = '<span class="no">בסדר, זה בדיוק הזמן ללמוד.</span> ' + (right ? 'התשובה: ' + right.text + '. ' : q.type === 'numeric' ? 'התשובה: ' + q.answer + ' ' + (q.unit || '') + '. ' : q.model ? '<b>תשובה לדוגמה:</b> ' + q.model + ' ' : '') + (q.explanation || '') + (q.anchor && q._href ? ' <a href="' + q._href + '#' + q.anchor + '">להסבר בפרק ←</a>' : '');
        idk.remove(); settle('miss');
      });
      [['knew', 'ידעתי'], ['hes', 'התלבטתי'], ['guess', 'ניחשתי']].forEach(function (r) { conf.appendChild(el('button', { class: 'sim-btn', type: 'button', onclick: function () { settle(r[0]); } }, r[1])); });
      card.appendChild(el('div', { class: 'rs-actions' }, [idk, conf, next]));
      conf.insertBefore(el('span', {}, 'כמה בטוח היית?'), conf.firstChild);
      next.addEventListener('click', step);
    }
    function end() {
      var t = sess.day, first = res.knew + res.hes;
      if (extra) return endExtra(first);
      Campus.cstore.set('sessNow', null);
      s = load(); s.days[t] = 1; s.log.unshift({ d: t, n: total, ok: first, up: up }); if (s.log.length > 60) s.log.length = 60; save(s);
      var st = streak(s); Campus.cstore.set('streak', { n: st.n, best: st.best, day: t });
      Campus.bump(3, first * 10 + 20);
      var tomorrow = Object.keys(s.atoms).filter(function (a) { return s.atoms[a].due <= t + 1; }).length;
      card.innerHTML = '';
      card.appendChild(el('div', { class: 'rs-done' }, [
        el('div', { class: 'flame big' }, [String(st.n), el('small', {}, st.n === 1 ? 'יום ברצף' : 'ימים ברצף')]),
        el('h3', {}, 'המפגש של היום הושלם'),
        el('p', {}, first + ' מתוך ' + total + ' נשלפו נכון בפעם הראשונה' + (up ? ', ו-' + up + (up === 1 ? ' רעיון עלה תחנה.' : ' רעיונות עלו תחנה.') : '.')),
        el('p', { class: 'rs-small' }, (res.miss + res.guess ? 'מה שפספסת או ניחשת יחזור מחר. ' : '') + (tomorrow ? 'מחר מחכים ' + tomorrow + ' רעיונות לחזרה.' : 'מחר יש מפגש חיזוק קצר.') + (st.freezes ? ' יש לך ' + (st.freezes === 1 ? 'הקפאה אחת' : st.freezes + ' הקפאות') + ' ליום שתפספס.' : '')),
        el('button', { class: 'btn', type: 'button', onclick: close }, opts.back || 'חזרה למפת הקורס')
      ]));
    }
    function endExtra(first) {
      s = load(); s.log.unshift({ d: sess.day, n: total, ok: first, up: 0, x: 1 }); if (s.log.length > 60) s.log.length = 60; save(s);
      Campus.bump(0, first * 5);
      var missed = res.miss + res.guess;
      card.innerHTML = '';
      card.appendChild(el('div', { class: 'rs-done' }, [
        el('div', { class: 'rs-score' }, [String(first), el('small', {}, 'מתוך ' + total)]),
        el('h3', {}, 'התרגול הנוסף הושלם'),
        el('p', {}, first + ' מתוך ' + total + ' נשלפו נכון בפעם הראשונה.'),
        el('p', { class: 'rs-small' }, (missed ? (missed === 1 ? 'רעיון אחד שפספסת או ניחשת יחזור' : missed + ' רעיונות שפספסת או ניחשת יחזרו') + ' מחר במפגש היומי. ' : '') + 'תרגול נוסף לא מזיז את לוח החזרות ולא נספר ברצף.'),
        el('button', { class: 'btn', type: 'button', onclick: close }, opts.back || 'סיום')
      ]));
    }
    modal.classList.add('open'); modal.classList.add('sess-open'); if (Campus.study) Campus.study('review'); step();
  }

  window.CampusReview = { load: load, save: save, sync: sync, build: build, buildExtra: buildExtra, saved: saved, run: run, streak: streak, chapterInfo: chapterInfo, recall: recall, isRest: isRest,
    STATIONS: STATIONS, TARGET: TARGET, atomCount: function () { return Object.keys(ATOM).length; }, atomsOf: function (cid) { return Object.keys(ATOM).filter(function (a) { return ATOM[a].c.id === cid; }); } };
})();
