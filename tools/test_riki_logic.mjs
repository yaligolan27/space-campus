// בדיקות ללוגיקה של שירות ריקי (supabase/functions/riki/logic.ts), בלי רשת ובלי מפתח.
// הרצה: node tools/test_riki_logic.mjs   (Node 22.18 ומעלה מריץ TypeScript ישירות)
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import * as L from '../supabase/functions/riki/logic.ts';

const data = JSON.parse(readFileSync(new URL('../site/apollo/riki/data.json', import.meta.url), 'utf8'));
let n = 0;
const ok = (what, fn) => { fn(); n++; console.log('ok:', what); };
const throwsCode = (fn, code) => { try { fn(); } catch (e) { assert.equal(e.code, code); return; } assert.fail('expected ' + code); };

const dev = 'ab12cd34ef56ab12cd34ef56';
const base = { action: 'turn', course: 'apollo', device: dev, chapter: 'apollo-01', topic: 't1', persona: 'new', message: 'מהירות היא וקטור' };

ok('בקשה תקינה עוברת', () => {
  const r = L.parseRequest({ ...base, history: [{ who: 'riki', text: 'היי' }, { who: 'x', text: 'זבל' }], notebook: ['א', ''] });
  assert.equal(r.history.length, 1); assert.deepEqual(r.notebook, ['א']);
});
ok('status בלי פרטי נושא', () => { assert.equal(L.parseRequest({ action: 'status', course: 'apollo', device: dev }).action, 'status'); });
ok('פעולה לא מוכרת נדחית', () => throwsCode(() => L.parseRequest({ ...base, action: 'drop' }), 'bad_request'));
ok('מזהה מכשיר לא תקין נדחה', () => throwsCode(() => L.parseRequest({ ...base, device: 'nope' }), 'bad_request'));
ok('מזהה מכשיר כבר לא חובה (התקרות לפי החשבון)', () => { const { device, ...rest } = base; assert.equal(L.parseRequest(rest).device, ''); });
ok('כתובות הנתונים: לפי הסדר, רק https, והקורס מוחלף', () => {
  assert.deepEqual(L.dataUrls(' https://a.example/{course}/riki/data.json , ftp://x/y, http://evil.example/z ,https://b.example/{course}.json', 'apollo'),
    ['https://a.example/apollo/riki/data.json', 'https://b.example/apollo.json']);
  assert.deepEqual(L.dataUrls('http://127.0.0.1:8790/{course}/riki/data.json', 'apollo'), ['http://127.0.0.1:8790/apollo/riki/data.json']);
  assert.deepEqual(L.dataUrls('', 'apollo'), []);
  // אישור הכניסה של מי שפנה נשלח רק לכתובות של האתר עצמו (ולמחשב המקומי בבדיקות), ולעולם לא לאתר אחר
  for (const own of ['https://space-campus.vercel.app/apollo/riki/data.json', 'https://apollo-course-il.vercel.app/apollo/riki/data.json', 'http://127.0.0.1:8790/apollo/riki/data.json'])
    assert.deepEqual(L.dataHeaders(own, 'tok'), { accept: 'application/json', authorization: 'Bearer tok' });
  for (const other of ['https://space-campus-x.vercel.app/a.json', 'https://space-campus.vercel.app.evil.example/a.json', 'https://space-campus.vercel.app@evil.example/a.json',
    'https://evil.example/https://space-campus.vercel.app/a.json', 'http://space-campus.vercel.app/a.json', 'https://yaligolan27.github.io/space-campus/apollo/riki/data.json', 'https://space-campus.vercel.app'])
    assert.deepEqual(L.dataHeaders(other, 'tok'), { accept: 'application/json' }, other);
  assert.deepEqual(L.dataHeaders('https://space-campus.vercel.app/a.json', ''), { accept: 'application/json' });
});
ok('הודעה ארוכה מדי נדחית', () => throwsCode(() => L.parseRequest({ ...base, message: 'א'.repeat(1300) }), 'too_long'));
ok('היסטוריה ארוכה מדי נדחית', () => throwsCode(() => L.parseRequest({ ...base, history: Array(41).fill({ who: 'me', text: 'x' }) }), 'too_long'));
ok('מחברת ארוכה מדי נדחית', () => throwsCode(() => L.parseRequest({ ...base, notebook: Array(21).fill('x') }), 'too_long'));
ok('הודעה ריקה נדחית', () => throwsCode(() => L.parseRequest({ ...base, message: '   ' }), 'bad_request'));

const x = L.lookup(data, L.parseRequest(base));
ok('הנושא והדמות נמצאים, 3 טעויות לדמות', () => { assert.equal(x.topic.id, 't1'); assert.equal(x.holes.length, 3); });
ok('נושא לא קיים: unknown_topic', () => throwsCode(() => L.lookup(data, L.parseRequest({ ...base, topic: 't99' })), 'unknown_topic'));
ok('דמות לא קיימת נדחית', () => throwsCode(() => L.lookup(data, L.parseRequest({ ...base, persona: 'boss' })), 'bad_request'));

ok('ההנחיה לריקי כוללת טעויות, דמות וכללי פרטיות', () => {
  const s = L.rikiSystem(x);
  assert.ok(s.includes(x.holes[0].belief) && s.includes(x.persona.who) && s.includes('מסווגים'));
  assert.ok(!s.includes(x.holes[0].fix), 'התיקון לא נחשף לריקי');
});
ok('הודעות: מתחילות במשתמש, מתחלפות, המחברת בהודעה האחרונה', () => {
  const m = L.turnMessages([{ who: 'riki', text: 'שאלה' }, { who: 'me', text: 'א' }, { who: 'me', text: 'ב' }, { who: 'riki', text: 'ג' }], ['רשמתי'], 'הסבר');
  assert.equal(m[0].role, 'user');
  for (let i = 1; i < m.length; i++) assert.notEqual(m[i].role, m[i - 1].role);
  assert.ok(m.at(-1).content.includes('רשמתי') && m.at(-1).content.endsWith('הסבר') && m.at(-1).role === 'user');
});
ok('ציטוט נבדק מול מילות הלומד בלבד', () => {
  assert.ok(L.quoteOk('גם שינוי כיוון, הוא תאוצה!', 'אז ככה: גם שינוי כיוון הוא תאוצה, כי מהירות היא וקטור'));
  assert.ok(!L.quoteOk('תאוצה', 'תאוצה'), 'ציטוט קצר מדי');
  assert.ok(!L.quoteOk('התאוצה פונה פנימה', 'התאוצה פונה החוצה'));
});

const hist = [{ who: 'riki', text: 'אם המהירות קבועה אין תאוצה, נכון?' }, { who: 'me', text: 'לא. מהירות היא וקטור, ולכן גם שינוי של הכיוון בלבד הוא תאוצה.' }];
ok('פסק דין: ציטוט מומצא לא סוגר טעות, "לא כתוב לי" לא נחשב', () => {
  const v = L.verdict(x, hist,
    { answers: ['ההעתק', L.NOT_IN_NOTEBOOK, 'למעלה', '...'] },
    { holes: [{ id: x.holes[0].id, closed: true, quote: 'גם שינוי של הכיוון בלבד הוא תאוצה' }, { id: x.holes[1].id, closed: true, quote: 'מילים שהלומד לא אמר' }], worked: 'w', missing: 'm', next: 'n' },
    { ok: [true, true, true, false] });
  assert.equal(v.holesFixed, 1); assert.equal(v.holes[1].closed, false); assert.equal(v.holes[1].quote, '');
  assert.equal(v.quizOk, 2); assert.equal(v.quiz[1].ok, false);
  assert.equal(v.score, Math.round((0.5 * 1 / 3 + 0.5 * 2 / 4) * 100) / 100); assert.equal(v.pass, false);
  assert.equal(v.holes[0].anchor, x.holes[0].anchor); assert.ok(v.quiz[0].a);
});
ok('פסק דין: 2/3 טעויות ו-3/4 בוחן עוברים', () => {
  const v = L.score(data, [{ closed: true }, { closed: true }, { closed: false }], [{ ok: true }, { ok: true }, { ok: true }, { ok: false }]);
  assert.equal(v.pass, true); assert.equal(v.score, 0.71);
});
ok('שיחה ריקה: 0 בלי קריאות', () => { const v = L.emptyVerdict(x); assert.equal(v.score, 0); assert.equal(v.pass, false); });
ok('תשובת מודל: JSON תקין, ניקוי', () => {
  assert.deepEqual(L.cleanTurn(L.parseJSON('{"say":" שלום ","note":"","emotion":"weird"}')), { say: 'שלום', note: '', emotion: 'curious' });
  throwsCode(() => L.parseJSON('לא JSON'), 'upstream');
  throwsCode(() => L.cleanTurn({ say: '' }), 'upstream');
});
ok('עלות: Opus 5.5 עם מטמון', () => {
  const c = L.costUSD('claude-opus-5-5', { input_tokens: 1000, output_tokens: 500, cache_read_input_tokens: 2000, cache_creation_input_tokens: 0 });
  assert.equal(c.input, 3000); assert.ok(Math.abs(c.usd - (1000 * 4 + 500 * 20 + 2000 * 0.2) / 1e6) < 1e-12);
  assert.ok(L.costUSD('claude-unknown', { input_tokens: 1e6 }).usd === 4, 'דגם לא מוכר מתומחר כמו Opus');
});
ok('קודי תקרה', () => {
  assert.equal(L.quotaError(5), null);
  assert.deepEqual([-1, -2, -3, -4].map((c) => L.quotaError(c).code), ['quota_device', 'quota_ip', 'quota_day', 'quota_month']);
});
ok('CORS: האתרים שלנו כן, אחרים לא', () => {
  for (const o of ['https://yaligolan27.github.io', 'https://apollo-course-il.vercel.app', 'https://space-campus.vercel.app', 'https://space-campus-git-x-team.vercel.app', 'http://localhost:8000', 'null', null])
    assert.ok(L.originAllowed(o), String(o));
  for (const o of ['https://evil.example', 'https://yaligolan27.github.io.evil.example', 'https://vercel.app'])
    assert.ok(!L.originAllowed(o), o);
  assert.ok(L.originAllowed('https://campus.example', ['https://campus.example']));
});
ok('כל נושא בנתונים: לכל דמות יש טעויות, ויש בוחן', () => {
  for (const c of data.chapters.filter((c) => c.built)) for (const t of c.topics) {
    assert.ok(t.quiz.length >= 2, t.id);
    for (const p of data.personas) assert.ok(L.lookup(data, { ...base, chapter: c.id, topic: t.id, persona: p.id }).holes.length >= 1, c.id + '/' + t.id + '/' + p.id);
  }
});

/* the short talk with a character on the screen (action: talk) */
const chat = { action: 'talk', course: 'apollo', agent: 'gabai', message: 'למה לוויין לא נופל?', chapter: 'apollo-01', topic: 't1', screen: 'שיעור: וקטורים', mood: 'רגוע', said: ['נכון. כמעט התרגשתי.'] };
ok('שיחה קצרה: בקשה תקינה, בלי נושא ובלי אישיות של תלמידה', () => {
  const r = L.parseRequest({ ...chat, history: [{ who: 'me', text: 'היי' }, { who: 'riki', text: 'שלום' }, { who: 'x', text: 'זבל' }, { who: 'gabai', text: '' }] });
  assert.equal(r.talk.agent, 'gabai'); assert.equal(r.talk.history.length, 2); assert.equal(r.topic, 't1');
  const { chapter, topic, ...home } = chat;
  assert.equal(L.talkTopic(data, L.parseRequest(home)), null);
  assert.equal(L.parseRequest({ ...chat, chapter: '../x' }).chapter, '');
});
ok('שיחה קצרה: דמות לא מוכרת, הודעה ריקה, ארוכה או היסטוריה ארוכה נדחות', () => {
  throwsCode(() => L.parseRequest({ ...chat, agent: 'nova' }), 'bad_request');
  throwsCode(() => L.parseRequest({ ...chat, message: ' ' }), 'bad_request');
  throwsCode(() => L.parseRequest({ ...chat, message: 'א'.repeat(501) }), 'too_long');
  throwsCode(() => L.parseRequest({ ...chat, history: Array(41).fill({ who: 'me', text: 'x' }) }), 'too_long');
});
ok('שיחה קצרה: כל דמות בתפקיד שלה, והכללים בשתיהן', () => {
  const r = L.talkSystem('riki'), g = L.talkSystem('gabai');
  assert.match(r, /את ריקי/); assert.match(g, /אתה גבאי/); assert.doesNotMatch(r, /אתה גבאי/);
  for (const s of [r, g]) { assert.match(s, /מסווגים/); assert.match(s, /לא הוראות/); assert.match(s, /1201/); }
  assert.equal(L.talkSystem('riki'), r);          // קבוע, ולכן נשמר במטמון
});
ok('שיחה קצרה: ההודעות מתחלפות, הדמות השנייה נשמעת בשמה, והעובדות של הנושא בהודעה האחרונה', () => {
  const r = L.parseRequest({ ...chat, history: [{ who: 'me', text: 'היי' }, { who: 'riki', text: 'שלום' }, { who: 'gabai', text: 'ערב טוב' }, { who: 'me', text: 'מה נשמע' }] });
  const t = L.talkTopic(data, r), m = L.talkMessages(r.talk, t);
  assert.equal(m[0].role, 'user'); for (let i = 1; i < m.length; i++) assert.notEqual(m[i].role, m[i - 1].role);
  assert.ok(m.some((x) => x.role === 'user' && x.content.includes('ריקי אמר/ה: שלום'))); assert.ok(m.some((x) => x.role === 'assistant' && x.content === 'ערב טוב'));
  const last = m[m.length - 1].content;
  assert.ok(last.includes(chat.message) && last.includes('מה שנכון בנושא') && last.includes(t.holes[0].fix.slice(0, 20)) && last.includes('כמעט התרגשתי'));
  assert.doesNotMatch(L.talkMessages({ ...r.talk, said: [] }, null).at(-1).content, /מה שנכון|לא לחזור/);
});
ok('שיחה קצרה: תשובה עם הבעה או תנועה לא מוכרת מתוקנת, ותשובה ריקה נדחית', () => {
  assert.deepEqual(L.cleanTalk({ say: ' שלום ', en: 'Hi', face: 'evil', act: 'explode' }), { say: 'שלום', en: 'Hi', re: '', face: 'happy', act: 'none' });
  throwsCode(() => L.cleanTalk({ say: '' }), 'upstream');
});

console.log(`\nALL ${n} RIKI LOGIC TESTS PASSED`);
