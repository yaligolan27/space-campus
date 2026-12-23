// בדיקות לשירות החשבונות (supabase/functions/account/logic.ts): שם משתמש, סיסמה, מקור הפנייה וסיסמה זמנית.
//   node tools/test_account.mjs        (Node 22.6 ומעלה: הטיפוסים נמחקים בטעינה)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
const src = readFileSync(new URL('../supabase/functions/account/logic.ts', import.meta.url), 'utf8');
const L = await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(src, { mode: 'transform' })));
let n = 0;
const ok = (c, what) => { assert.ok(c, what); n++; };
const code = (b) => { try { L.parse(b); return ''; } catch (e) { return e.code; } };
const up = (username, password = 'orbit-42-moon') => ({ action: 'signup', username, password });

ok(L.parse(up('  Noa.Levi ')).username === 'noa.levi', 'a name is trimmed and lower case');
for (const bad of ['ab', 'נועה', 'a b c', '-noa', 'noa.', 'noa@x.com', 'a'.repeat(31), "noa'--"]) ok(code(up(bad)) === 'name_bad', 'refused name: ' + bad);
for (const [p, c] of [['short7!', 'password_short'], ['12345678', 'password_weak'], ['87654321', 'password_weak'], ['aaaaaaaa', 'password_weak'], ['Password', 'password_weak'],
  ['noalevi12', 'password_weak'], ['א'.repeat(20) + 'בג' + 'x'.repeat(40), 'password_long'], ['סיסמה-טובה', '']]) ok(code(up('noalevi', p)) === c, 'password: ' + p + ' ' + code(up('noalevi', p)));
for (const b of [null, [], {}, { action: 'signup' }, { action: 'reset', user: 'x' }, { action: 'delete' }, { action: 'signup', username: {}, password: 'x' }]) ok(code(b) === 'bad_request', 'malformed');
ok(L.originAllowed('https://space-campus.vercel.app') && !L.originAllowed(null) && !L.originAllowed('https://space-campus.vercel.app.evil.example') && !L.originAllowed('null'), 'only the site calls');
const t = new Set(Array.from({ length: 300 }, L.tempPassword));
ok(t.size === 300 && [...t].every((x) => /^[a-hj-km-np-z2-9]{4}(-[a-hj-km-np-z2-9]{4}){2}$/.test(x) && !L.passwordProblem(x, 'noa')), 'temporary passwords');
const mig = readFileSync(new URL('../supabase/migrations/20261223083000_campus_username_accounts.sql', import.meta.url), 'utf8');
const web = readFileSync(new URL('../campus/auth.js', import.meta.url), 'utf8');
ok(mig.includes('@' + L.DOMAIN) && web.includes("'@" + L.DOMAIN + "'") && mig.includes(L.NAME.source), 'the same address and the same rule for a name in the database, the service and the site');
console.log(`account service: all ${n} checks passed`);
