// Engine of the stage 4 demo: scheduling, daily session, streak, time machine.
const KEY = 'campus-stage4-demo-v1';
const GAP = [3, 4, 7, 16, 60, 90];          // gap before review 1..6 (days 3, 7, 14, 30, 90, 180)
const STATIONS = [3, 7, 14, 30, 90, 180];
const TARGET = 12, CAP = 20, REPAIR_EXTRA = 6, DIAG_AFTER = 14, DIAG_N = 10;
const DOW = [`ראשון`, `שני`, `שלישי`, `רביעי`, `חמישי`, `שישי`, `שבת`];

// ---------- indexes
const TOPIC = {}, CHAP = {}, ATOM_TOPIC = {}, ATOM_CHAP = {}, TOPIC_ORDER = [], ALL_ATOMS = [];
COURSE.chapters.forEach(c => { CHAP[c.id] = c; c.topics.forEach(t => { TOPIC[t.id] = t; t.chap = c.id; TOPIC_ORDER.push(t.id);
  t.atoms.forEach(a => { ATOM_TOPIC[a] = t.id; ATOM_CHAP[a] = c.id; ALL_ATOMS.push(a); }); }); });
const ITEM = {}, ITEMS_BY_ATOM = {};
ITEMS.forEach(it => { ITEM[it.id] = it; it.a.forEach(a => (ITEMS_BY_ATOM[a] = ITEMS_BY_ATOM[a] || []).push(it)); });

let S = null;
let rnd = Math.random;
function seeded(seed) { let a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const dow = d => ((d - 1) % 7 + 7) % 7;
const isRest = d => dow(d) >= 5;
const dayName = d => `יום ${DOW[dow(d)]}`;
function nDays(n) { return n === 1 ? `יום אחד` : n === 2 ? `יומיים` : `${n} ימים`; }
function nIdeas(n) { return n === 1 ? `רעיון אחד` : `${n} רעיונות`; }
function inDays(n) { return n <= 0 ? `היום` : n === 1 ? `מחר` : n === 2 ? `בעוד יומיים` : `בעוד ${n} ימים`; }

function fresh() {
  return { v: 2, day: 1, atoms: {}, topics: {}, days: {}, log: [], hist: {}, lastActive: 0, gate: true, intro: false,
    streak: { n: 0, best: 0, freezes: 1, since: 0, broken: null, field: false },
    session: null, sum: null, stats: { n: 0, right: 0 } };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage may be unavailable */ } }
function load() { try { const raw = localStorage.getItem(KEY); if (raw) { const s = JSON.parse(raw); if (s && s.v === 2 && s.atoms && s.streak) { S = s; return true; } } } catch (e) { /* ignore */ } return false; }
function log(t, k) { S.log.unshift({ d: S.day, t, k: k || '' }); if (S.log.length > 80) S.log.length = 80; }

// ---------- memory model
function recall(a, d) { const st = S.atoms[a]; if (!st) return 0; d = d || S.day;
  return Math.exp(-Math.max(0, d - st.last) / ((st.stab || 3) * 9.5)) * (st.extra ? 0.72 : 1); }
function altitude(a, d) { const st = S.atoms[a]; if (!st) return 0; d = d || S.day;
  const base = 0.25 + 0.75 * Math.min(st.lvl, 4) / 4, over = Math.max(0, d - st.due);
  return base * (over ? Math.exp(-over / (GAP[Math.min(st.lvl, 5)] * 1.5 + 4)) : 1) * (st.extra ? 0.92 : 1); }
function band(alt) { return alt < 0.53 ? 'LEO' : alt < 0.9 ? 'MEO' : 'GEO'; }
function readiness() { const ids = Object.keys(S.atoms); if (!ids.length) return null;
  return Math.round(100 * ids.reduce((s, a) => s + recall(a), 0) / ids.length); }
function chapStats(cid) {
  const c = CHAP[cid], atoms = [], learned = [];
  c.topics.forEach(t => t.atoms.forEach(a => { atoms.push(a); if (S.atoms[a]) learned.push(a); }));
  const topicsDone = c.topics.filter(t => S.topics[t.id]).length;
  const alt = learned.length ? learned.reduce((s, a) => s + altitude(a), 0) / learned.length : 0;
  const st = [1, 2, 3, 4].map(k => { const n = learned.filter(a => S.atoms[a].lvl >= k).length;
    return { n, of: atoms.length, done: topicsDone === c.topics.length && n >= Math.ceil(atoms.length * 0.8) }; });
  let next = null; learned.forEach(a => { const s = S.atoms[a]; if (next === null || s.due < next) next = s.due; });
  const due = learned.filter(a => S.atoms[a].due <= S.day && S.atoms[a].learned < S.day).length;
  return { c, atoms, learned, topicsDone, alt, band: learned.length ? band(alt) : '', st, next, due,
    ready: learned.length ? Math.round(100 * learned.reduce((s, a) => s + recall(a), 0) / learned.length) : null };
}
function nextTopic() { return TOPIC_ORDER.find(t => !S.topics[t]) || null; }

// ---------- learning a topic (the clock starts when the topic quiz is passed)
function learnTopic(tid, weak) {
  const t = TOPIC[tid], d = S.day; weak = weak || [];
  const hadSession = !!sessionMode();
  S.topics[tid] = d;
  t.atoms.forEach(a => { const w = weak.includes(a);
    S.atoms[a] = { lvl: 0, last: d, due: w ? d + 1 : d + GAP[0], base: d + GAP[0], stab: w ? 1 : GAP[0], extra: w, fails: 0, learned: d }; });
  S.lastActive = d;
  log(`נלמד הנושא "${t.title}". השעון התחיל: חזרה ראשונה ביום ${d + GAP[0]}.` + (weak.length ? ` ${weak.length === 1 ? `רעיון אחד שסומן כקשה יחזור` : `${weak.length} רעיונות שסומנו כקשים יחזרו`} כבר מחר.` : ''), 'learn');
  if (!hadSession && S.days[d] !== 'done') countDay('quiz');
}

// ---------- daily session
function learnedBefore(d) { return Object.keys(S.atoms).filter(a => S.atoms[a].learned < d); }
function sessionMode() {
  const d = S.day;
  if (!learnedBefore(d).length) return null;
  if (S.lastActive && d - S.lastActive >= DIAG_AFTER) return 'diag';
  if (S.streak.broken && d - S.streak.broken.day <= 2) return 'repair';
  return 'day';
}
function pickItem(a, kind, used, noOpen) {
  const st = S.atoms[a], stage = Math.min(st.lvl + 1, 4);
  const all = (ITEMS_BY_ATOM[a] || []).filter(it => !(noOpen && it.t === 'open'));
  const seen = it => S.hist[it.id] || 0, free = l => l.filter(it => !used[it.id]);
  let pool;
  if (kind === 'fill') { pool = free(all.filter(it => it.s <= Math.max(1, Math.min(st.lvl, 4))));
    if (!pool.length) pool = free(all).sort((x, y) => x.s - y.s).slice(0, 1); }
  else if (st.extra) pool = free(all.filter(it => it.s <= Math.min(stage, 3)));
  else if (st.lvl >= 4) pool = all.filter(it => it.s >= 2);
  else { pool = all.filter(it => it.s === stage);
    if (!pool.length && noOpen) { pool = all.filter(it => it.s === 4); if (!pool.length) pool = all.filter(it => it.s < stage).sort((x, y) => y.s - x.s).slice(0, 1); } }
  if (!pool.length) pool = free(all);
  if (!pool.length) return null;
  if (kind === 'fill') { const stale = it => (S.day - seen(it) >= 5 ? 0 : 1); return shuffle(pool).sort((x, y) => stale(x) - stale(y) || y.s - x.s || seen(x) - seen(y))[0]; }
  return shuffle(pool).sort((x, y) => (used[y.id] ? 1 : 0) - (used[x.id] ? 1 : 0) || seen(x) - seen(y))[0];
}
function buildSession(mode, opts) {
  const d = S.day, ids = learnedBefore(d); if (!ids.length) return null;
  const target = mode === 'repair' ? TARGET + REPAIR_EXTRA : mode === 'diag' ? DIAG_N : TARGET;
  const cap = mode === 'diag' ? DIAG_N : Math.max(CAP, target);
  const entries = [], covered = {}, used = {}, count = {};
  const maxOpen = mode === 'repair' ? 3 : mode === 'diag' ? 1 : 2; let openN = 0;
  const add = (a, kind) => {
    let it = pickItem(a, kind, used, false);
    if (it && it.t === 'open' && !used[it.id] && openN >= maxOpen) it = pickItem(a, kind, used, true) || it;
    if (!it) return false;
    if (used[it.id]) { const e = used[it.id]; if (!e.atoms.includes(a)) e.atoms.push(a); covered[a] = 1; return false; }
    const e = { atoms: [a], kind, item: it.id, tries: 0, out: null };
    if (it.t === 'open') openN++;
    entries.push(e); used[it.id] = e; covered[a] = 1; count[a] = (count[a] || 0) + 1; return true;
  };
  const overdue = a => (d - S.atoms[a].due) / (S.atoms[a].stab || 3);
  let due = ids.filter(a => S.atoms[a].due <= d).sort((x, y) => (S.atoms[y].extra ? 1 : 0) - (S.atoms[x].extra ? 1 : 0) || overdue(y) - overdue(x));
  if (mode === 'diag') { // spread the check over the chapters, strongest ideas first
    const by = {}; due.forEach(a => (by[ATOM_CHAP[a]] = by[ATOM_CHAP[a]] || []).push(a));
    Object.values(by).forEach(l => l.sort((x, y) => S.atoms[y].lvl - S.atoms[x].lvl));
    const rr = []; let more = true; while (more) { more = false; Object.values(by).forEach(l => { if (l.length) { rr.push(l.shift()); more = true; } }); }
    due = rr;
  }
  const nDue = due.length;
  for (const a of due) { if (entries.length >= cap) break; if (!covered[a]) add(a, S.atoms[a].extra ? 'extra' : 'due'); }
  const left = () => ids.filter(a => !covered[a]);
  if (entries.length < target) for (const a of left().filter(a => !S.atoms[a].extra && S.atoms[a].due - d <= Math.min(2, Math.floor((S.atoms[a].stab || 3) * 0.15))).sort((x, y) => S.atoms[x].due - S.atoms[y].due)) {
    if (entries.length >= target) break; add(a, 'early'); }
  if (entries.length < target) for (const a of left().sort((x, y) => recall(x) - recall(y))) { if (entries.length >= target) break; add(a, 'fill'); }
  if (entries.length < target) for (const a of ids.slice().sort((x, y) => recall(x) - recall(y))) {
    if (entries.length >= target) break; if ((count[a] || 0) < 2) add(a, 'fill'); }
  const q = arrange(entries);
  const nt = nextTopic();
  if (nt && mode !== 'diag' && !(opts && opts.noPeek)) { const it = (ITEMS_BY_ATOM[TOPIC[nt].atoms[0]] || []).find(i => i.s === 1 && i.t === 'mcq');
    if (it) q.push({ atoms: [], kind: 'peek', item: it.id, tries: 0, out: null }); }
  return { mode, q, i: 0, total: entries.length, nDue: Math.min(nDue, cap), left: Math.max(0, nDue - cap), results: [],
    start: { n: S.streak.n, ready: readiness() } };
}
function arrange(entries) {
  let rest = shuffle(entries); const out = [];
  const easy = rest.filter(e => ITEM[e.item].t !== 'open').sort((x, y) => ITEM[x.item].s - ITEM[y.item].s).slice(0, 2);
  easy.forEach(e => { out.push(e); rest.splice(rest.indexOf(e), 1); });
  const ch = e => e.atoms.length ? ATOM_CHAP[e.atoms[0]] : '';
  while (rest.length) {
    const last = out.length ? ch(out[out.length - 1]) : '';
    let k = rest.findIndex(e => ch(e) !== last && !(out.length < 3 && ITEM[e.item].t === 'open'));
    if (k < 0) k = rest.findIndex(e => ch(e) !== last); if (k < 0) k = 0;
    out.push(rest.splice(k, 1)[0]);
  }
  return out;
}
function sched(st, d, gap) { st.last = d; st.due = d + gap; st.stab = gap; }
function applyOutcome(e, out) {
  const d = S.day, res = [];
  e.atoms.forEach(a => {
    const st = S.atoms[a], before = st.lvl; let what;
    const gapOf = l => GAP[Math.min(l, 5)];
    if (out === 'wrong') {
      st.fails = (st.fails || 0) + 1; what = 'again';
      if (st.fails >= 2 && st.lvl > 0 && e.kind !== 'fill') { st.lvl--; st.fails = 0; what = 'down'; }
      if (!st.extra || e.kind !== 'extra') st.base = e.kind === 'fill' ? Math.max(st.due, d + 2) : d + 1 + Math.max(2, Math.round(gapOf(st.lvl) / 2));
      st.extra = true; sched(st, d, 1);
    } else if (e.kind === 'fill') { st.last = d; what = 'kept';
    } else if (st.extra) { st.extra = false; sched(st, d, Math.max(1, (st.base || d + 2) - d)); what = 'back';
    } else if (out === 'guess') { sched(st, d, Math.max(1, Math.round(gapOf(st.lvl) / 2))); what = 'guess';
    } else { st.lvl++; st.fails = 0; let g = gapOf(st.lvl); if (out === 'hes') g = Math.max(2, Math.round(g * 2 / 3)); sched(st, d, g); what = 'up'; }
    res.push({ a, kind: e.kind, out, what, before, lvl: st.lvl, due: st.due });
  });
  S.stats.n++; if (out !== 'wrong') S.stats.right++;
  return res;
}
// first answer on an entry: schedule; a wrong answer returns later in the same session
function resolveEntry(out) {
  const ses = S.session, e = ses.q[ses.i];
  if (!e.retry) { e.out = out; S.hist[e.item] = S.day;
    if (e.kind !== 'peek' && ses.mode !== 'sample') ses.results.push(...applyOutcome(e, out));
    else if (ses.mode === 'sample') ses.results.push({ sample: 1, out }); }
  if (out === 'wrong' && e.kind !== 'peek' && ses.mode !== 'sample' && e.tries < 2 && ITEM[e.item].t !== 'open') ses.q.push({ atoms: e.atoms, kind: e.kind, item: e.item, tries: e.tries + 1, retry: true, out: null });
  ses.i++;
  if (ses.i >= ses.q.length) { finishSession(); return true; }
  return false;
}
function forecast(day) { return Object.keys(S.atoms).filter(a => S.atoms[a].due <= day).length; }
function finishSession() {
  const ses = S.session, d = S.day; S.session = null;
  if (ses.mode === 'sample') { S.sum = { mode: 'sample', n: ses.results.length, right: ses.results.filter(r => r.out !== 'wrong').length }; return; }
  const res = ses.results, first = ses.q.filter(e => !e.retry && e.kind !== 'peek');
  const right = first.filter(e => e.out !== 'wrong').length;
  let spread = 0;
  if (ses.mode === 'diag') { const rest = Object.keys(S.atoms).filter(a => S.atoms[a].due <= d && S.atoms[a].last < d);
    rest.forEach((a, i) => { S.atoms[a].due = d + 1 + (i % 10); }); spread = rest.length; }
  const wasDone = S.days[d] === 'done';
  const prevBroken = S.streak.broken ? S.streak.broken.prev : 0;
  if (!wasDone) countDay(ses.mode === 'repair' ? 'repair' : 'session');
  S.lastActive = d;
  const ups = res.filter(r => r.what === 'up').length, again = res.filter(r => r.what === 'again' || r.what === 'down').length;
  S.sum = { mode: ses.mode, n: first.length, right, results: res, spread, repaired: ses.mode === 'repair' && !wasDone ? prevBroken : 0,
    n0: ses.start.n, n1: S.streak.n, r0: ses.start.ready, r1: readiness(), tomorrow: forecast(d + 1), peek: ses.q.some(e => e.kind === 'peek') };
  log(`${ses.mode === 'diag' ? `בדיקת מערכות` : ses.mode === 'repair' ? `מפגש תיקון` : `מפגש יומי`}: ${first.length} שאלות, ${right} נכונות בניסיון ראשון.` +
    (ups ? ` ${ups === 1 ? `רעיון אחד עלה` : `${ups} רעיונות עלו`} שלב.` : '') + (again ? ` ${again === 1 ? `רעיון אחד יחזור` : `${again} רעיונות יחזרו`} מחר.` : '') +
    (spread ? ` ${nIdeas(spread)} נוספים פוזרו על עשרת הימים הבאים.` : ''), 'session');
}

// ---------- streak
function countDay(how) {
  const d = S.day, k = S.streak; if (S.days[d] === 'done') return;
  S.days[d] = 'done';
  if (how === 'repair' && k.broken) { k.n = k.broken.prev + 1 + k.n; log(`הרצף תוקן: ${k.n} ימים.`, 'streak'); k.broken = null; }
  else k.n++;
  k.best = Math.max(k.best, k.n);
  k.since = (k.since || 0) + 1;
  if (k.since >= 7) { k.since = 0; if (k.freezes < 2) { k.freezes++; log(`שבעה ימי תרגול ברצף: התקבלה הקפאה.`, 'streak'); } }
}
function closeDay() {
  const d = S.day, k = S.streak;
  if (S.days[d] !== 'done') {
    if (isRest(d)) S.days[d] = 'rest';
    else if (k.field) S.days[d] = 'field';
    else if (!learnedBefore(d).length) S.days[d] = 'none';
    else if (k.n > 0 && k.freezes > 0) { k.freezes--; S.days[d] = 'freeze'; log(`${dayName(d)} עבר בלי מפגש. הקפאה שמרה על רצף של ${nDays(k.n)}.`, 'streak'); }
    else { S.days[d] = 'miss'; if (k.n > 0) { k.broken = { day: d, prev: k.n }; log(`${dayName(d)} עבר בלי מפגש ובלי הקפאה: רצף של ${nDays(k.n)} נשבר. אפשר לתקן אותו ביומיים הקרובים.`, 'streak'); k.n = 0; k.since = 0; } }
  }
  S.day = d + 1; S.session = null; S.sum = null;
  if (k.broken && S.day - k.broken.day > 2) k.broken = null;
}

// ---------- simulated learner (time machine and the opening scenario)
function autoSession(skill) {
  const mode = sessionMode(); if (!mode || S.days[S.day] === 'done') return false;
  S.session = buildSession(mode, { noPeek: true });
  const ses = S.session;
  while (S.session) { const e = ses.q[ses.i]; let out = 'knew';
    if (!e.retry) { const raw = a => Math.exp(-Math.max(0, S.day - S.atoms[a].last) / ((S.atoms[a].stab || 3) * 9.5));
      const p = Math.min(0.97, Math.max(0.35, Math.min(...e.atoms.map(raw)) * (skill || 0.97) - (ITEM[e.item].t === 'open' ? 0.06 : 0)));
      const r = rnd(); out = r > p ? 'wrong' : r < p * 0.7 ? 'knew' : r < p * 0.93 ? 'hes' : 'guess'; }
    resolveEntry(out); }
  S.sum = null; return true;
}
function skipDays(n) { const from = S.day; for (let i = 0; i < n; i++) closeDay();
  log(`קפיצה בזמן: ${nDays(n)} בלי תרגול (מיום ${from} ליום ${S.day}).`, 'time'); }
function simulateDays(n) {
  const from = S.day; let ses = 0;
  for (let i = 0; i < n; i++) {
    if (!isRest(S.day) && !S.streak.field) { if (autoSession()) ses++;
      const nt = nextTopic(); if (nt && (!Object.keys(S.topics).length || S.day - Math.max(...Object.values(S.topics)) >= 2)) learnTopic(nt, []); }
    closeDay();
  }
  log(`הדמיה: ${nDays(n)} של תרגול יומי (מיום ${from} ליום ${S.day}), ${ses} מפגשים.`, 'time');
}
function scenario(seed) {
  S = fresh(); rnd = seeded(seed || 20261207);
  const plan = { 1: ['c1t1'], 2: ['c1t2'], 3: ['c1t3', ['weightless']], 4: ['c1t4'], 5: ['c2t1', ['kepler-2']], 8: ['c2t2'], 9: ['c3t1'] };
  for (let d = 1; d < 16; d++) {
    if (d !== 15 && !isRest(d)) { autoSession(0.99); if (plan[d]) learnTopic(plan[d][0], plan[d][1] || []); }
    closeDay();
  }
  rnd = Math.random; S.intro = false; save();
}
function startFresh() { S = fresh(); S.intro = true; rnd = Math.random; save(); }
