/* How much of a course or of a chapter is behind and how much is still ahead, worked out by the checks themselves from the catalog
   and from the learner's record, so that they do not ask the screens' own count (howFar() in maslul/app.js) whether it is right.
   By time: the minutes of every topic, for the part of it that was read, and a minute for every question of the practice exam. A
   chapter whose exam was passed is whole. Every screen that says a percent or a time has to agree with this. */

/* rec: the record of the campus, {topics: {<chapter>: {lessons: {<topic>: {done, parts: {pos}}}, test: {pass}}}}, as text or as it is.
   chapters: of maslul/data/<course>.json. all, left: minutes; n, ex: topics and exams that are left; f: 0 to 1; pc: as it is written, '' for
   nothing and for all of it */
export function farOf(rec, chapters) {
  const topics = (typeof rec === 'string' ? JSON.parse(rec) : rec || {}).topics || {}, a = { all: 0, left: 0, n: 0, ex: 0 };
  for (const c of chapters) {
    const t = topics[c.id] || {}, ls = t.lessons || {}, whole = !!(t.test && t.test.pass);
    a.all += c.test; if (!whole) { a.left += c.test; a.ex++; }
    for (const L of c.lessons) {
      const l = ls[L.id] || {}, read = l.done ? 1 : Math.max(0, ...Object.values((l.parts || {}).pos || {}));
      a.all += L.min; if (!whole && read < 1) { a.left += L.min * (1 - read); a.n++; }
    }
  }
  a.f = 1 - a.left / a.all; a.pc = a.f > 0 && a.f < 1 ? Math.min(99, Math.max(1, Math.round(100 * a.f))) + '%' : '';
  return a;
}

/* a time as the screens write it, read back as minutes: "שעתיים וחצי" is 150. NaN where no time is written */
export function minutesIn(t) {
  t = ' ' + String(t).replace(/[\u00a0\u2060]/g, ' ') + ' ';
  const half = / וחצי/.test(t) ? 30 : 0, h = /(\d+) שעות/.exec(t), m = /(\d+) דקות/.exec(t);
  return h ? 60 * h[1] + half : / שעתיים/.test(t) ? 120 + half : / שעה/.test(t) ? 60 + half : m ? +m[1] : / דקה/.test(t) ? 1 : NaN;
}

/* does the text say a time of m minutes? To five minutes, from an hour on to half an hour, from five hours on in whole hours */
export const says = (t, m) => Math.abs(minutesIn(t) - m) <= (m < 57 ? 2.6 : m < 285 ? 15.1 : 30.1);

/* the record of the in-person system (store: the keys that its chapter pages keep, campus:apollo-NN:…) in the shape of the campus's */
export function sysTopics(store, chapters) {
  const get = (k) => JSON.parse(store[k] || 'null') || {};
  return { topics: Object.fromEntries(chapters.map((c) => {
    const k = 'campus:apollo-' + c.id.slice(2) + ':', read = get(k + 'read'), done = get(k + 'done');
    return [c.id, { test: { pass: !!get(k + 'exam').passed }, lessons: Object.fromEntries(c.lessons.map((L, i) => {
      let f = 0; for (let j = 1; j <= L.steps; j++) f += +read['t' + (i + 1) + '-s' + j] || 0;
      return [L.id, { done: done['t' + (i + 1)], parts: { pos: { read: f / L.steps } } }];
    })) }];
  })) };
}
