/* An account with a user name and a password, beside Google: opening one, signing in, a wrong password, changing it, a password
   that an admin resets, a role by user name, and what is refused. In a real browser against the local stand-in
   (tools/dev_backend.mjs with a fresh database, as tools/e2e_accounts.mjs): node tools/e2e_username.mjs [--shots <dir>] */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const WEB = arg('web', 'http://127.0.0.1:8787'), API = arg('api', 'http://127.0.0.1:8788'), SHOTS = arg('shots', '');
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
let pass = 0; const fails = [], problems = [];
const ok = (c, what, more) => { if (c) { pass++; console.log('  ✓ ' + what); } else { fails.push(what); console.log('  ✗ ' + what + (more ? ' · ' + more : '')); } };
const dev = async (path, body) => (await fetch(API + path, { method: 'POST', body: JSON.stringify(body) })).json();
const browser = await chromium.launch();
async function open(o = {}) {
  const context = await browser.newContext(Object.assign({ locale: 'he-IL', viewport: o.phone ? { width: o.phone, height: 780 } : { width: 1280, height: 860 }, deviceScaleFactor: SHOTS ? 2 : 1 }, o.phone ? { isMobile: true, hasTouch: true } : {}, o.agent ? { userAgent: o.agent } : {}));
  await context.route('https://*.supabase.co/**', async (route) => {
    const q = route.request(), u = new URL(q.url()), h = Object.assign({}, q.headers());
    delete h.host; delete h['content-length'];
    const r = await fetch(API + u.pathname + u.search, { method: q.method(), headers: h, body: ['GET', 'HEAD', 'OPTIONS'].includes(q.method()) ? undefined : q.postDataBuffer(), redirect: 'manual' });
    await route.fulfill({ status: r.status, headers: Object.fromEntries(r.headers), body: Buffer.from(await r.arrayBuffer()) });
  });
  if (o.session) await context.addInitScript((s) => { if (!localStorage.getItem('sb-nnwacphiiwauzytzhsgw-auth-token')) localStorage.setItem('sb-nnwacphiiwauzytzhsgw-auth-token', JSON.stringify(s)); }, o.session);
  const page = await context.newPage(); page.setDefaultTimeout(12000);
  page.on('pageerror', (e) => problems.push(e.message));
  return { context, page };
}
const shot = (p, name) => (SHOTS ? p.screenshot({ path: join(SHOTS, name + '.png') }) : null);
const fits = async (p, what) => ok(await p.evaluate(() => document.documentElement.scrollWidth <= Math.min(innerWidth, screen.width) + 1), what + ': no sideways scrolling');
const fill = async (p, name, pw) => { await p.fill('.si-user [name=username]', name); await p.fill('.si-user [name=password]', pw); await p.click('.si-user .btn'); };
const home = async (p) => { await p.waitForURL(/\/maslul\//); await p.locator('#app:not([aria-busy]) main h1').first().waitFor(); };

try {
  console.log('1. the way in is off: nothing about it shows');
  await dev('/dev/user-names', { on: false });
  const O = await open(), po = O.page;
  await po.goto(WEB + '/account/'); await po.locator('.door .btn').waitFor(); await po.waitForTimeout(500);
  ok(await po.locator('.si-user form').count() === 0, 'sign-in screen: only Google');
  await po.goto(WEB + '/welcome/'); await po.waitForTimeout(700);
  ok(await po.locator('.named').count() === 0, 'entry page: only Google');
  /* the person pressed "cancel" at Google, or Google answered with an error: the address says so in one of these two forms */
  for (const back of ['#error=access_denied&error_code=access_denied&error_description=The+user+denied+access', '?error=server_error&error_description=Unable+to+exchange+external+code']) {
    await po.goto('about:blank'); await po.goto(WEB + '/account/' + back); await po.locator('.door .btn').waitFor(); await po.waitForTimeout(500);
    ok(/הכניסה עם Google לא הושלמה/.test(await po.locator('.door .signin').innerText()), 'back from Google with no sign-in: the screen says so (' + back.slice(0, 7) + ')');
    ok(po.url() === WEB + '/account/', 'and the address is clean', po.url());
  }
  await po.reload(); await po.locator('.door .btn').waitFor();
  ok(!/לא הושלמה/.test(await po.locator('.door .signin').innerText()), 'once: the next visit is an ordinary one');
  await O.context.close();

  console.log('2. it is on: opening an account');
  await dev('/dev/user-names', { on: true });
  const N = await open(), p = N.page;
  await p.goto(WEB + '/welcome/'); await p.locator('.first .named').waitFor(); await p.waitForTimeout(900); await shot(p, 'entry-1280');
  await p.click('.first .named'); await p.locator('.si-user form').waitFor();
  ok(/\/account\//.test(p.url()), 'the entry page leads to the sign-in screen');
  await p.waitForTimeout(900); await shot(p, 'signin-1280'); await fits(p, 'sign-in 1280');
  await fill(p, 'noa.levi', 'orbit-42-moon');
  await p.locator('.si-user [role=alert]:visible').waitFor();
  ok(/לא נכונים/.test(await p.locator('.si-user [role=alert]').innerText()), 'a name that does not exist: the same answer as a wrong password');
  await p.click('.si-turn');
  ok(await p.getAttribute('.si-user [name=password]', 'autocomplete') === 'new-password' && /יצירת חשבון/.test(await p.innerText('.si-user .btn')), 'one press turns the same fields into a new account');
  await fill(p, 'נועה', 'orbit-42-moon');
  ok(/אותיות באנגלית/.test(await p.locator('.si-user [role=alert]').innerText()), 'a name in Hebrew: what a name may hold');
  await fill(p, 'noa.levi', 'short');
  ok(/8 תווים/.test(await p.locator('.si-user [role=alert]').innerText()), 'a short password is refused');
  await fill(p, 'noa.levi', '12345678');
  await p.waitForFunction(() => /קלה מדי/.test(document.querySelector('.si-user [role=alert]').textContent));
  ok(true, 'a password that is easy to guess is refused'); await shot(p, 'signup-error-1280');
  await fill(p, 'Noa.Levi', 'orbit-42-moon');
  await home(p); ok(true, 'the account opens and goes straight into the campus, with no form on the way');
  await p.goto(WEB + '/account/'); await p.locator('#password').waitFor();
  const mine = await p.locator('#app').innerText();
  ok(/noa\.levi/.test(mine) && !/campus\.invalid/.test(await p.content()), 'the account page shows the user name, never the inner address');
  await shot(p, 'account-1280');
  await p.click('#password button'); await p.fill('#password .in', 'comet-77-tail'); await p.click('#password [type=submit]');
  await p.locator('#password button', { hasText: 'החלפת סיסמה' }).waitFor(); ok(true, 'the password is changed');
  await p.goto(WEB + '/maslul/#/settings'); await p.locator('details.fold', { hasText: 'הפרטים שלי' }).locator('summary').click(); await p.locator('#myAcct .me-id').waitFor(); await p.waitForTimeout(300);
  const said = await p.locator('body').innerText();
  ok(/noa\.levi/.test(said) && !/campus\.invalid/.test(said), 'the settings show the user name, and not the inner address');
  await N.context.close();

  console.log('3. on phones: signing in');
  for (const w of [390, 360]) {
    const M = await open({ phone: w }), m = M.page;
    await m.goto(WEB + '/account/'); await m.locator('.si-user form').waitFor(); await m.waitForTimeout(900);
    await fits(m, 'sign-in ' + w); await shot(m, 'signin-' + w);
    ok(await m.evaluate(() => [...document.querySelectorAll('.si-user input,.si-user button')].filter((b) => getComputedStyle(b).visibility === 'visible').every((b) => b.getBoundingClientRect().height >= 43.5)), 'every field and button is big enough for a finger, ' + w);
    ok(await m.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.si-user .in')).fontSize) >= 16), 'an iPhone does not zoom into a field, ' + w);
    if (w === 390) {
      await fill(m, 'noa.levi', 'orbit-42-moon'); await m.locator('.si-user [role=alert]:visible').waitFor(); await shot(m, 'wrong-390');
      ok(true, 'the old password does not work any more');
      await fill(m, 'noa.levi', 'comet-77-tail'); await home(m); ok(true, 'the new one does');
      /* the in-person course: the commanders have to know who is asking, and an account like this has no other name yet */
      await m.setViewportSize({ width: 360, height: 640 }); await m.goto(WEB + '/account/#join'); await m.locator('#join form').waitFor(); await fits(m, 'the account page, 360');
      const jn = m.locator('#join .in'); ok(await jn.count() === 1 && await jn.inputValue() === '', 'a request to join the in-person course asks for a full name, and for nothing else but the role');
      await m.click('#join [type=submit]'); ok(/שדה חובה/.test(await m.locator('#join .f-err').innerText()), 'it is not sent without one'); await shot(m, 'join-360');
      for (const [width, height] of [[360, 640], [1342, 640]]) {
        await m.setViewportSize({ width, height }); await m.locator('#join [type=submit]').scrollIntoViewIfNeeded(); await m.waitForTimeout(700); await m.click('#join [type=submit]'); await m.waitForTimeout(700);
        const at = await m.evaluate(() => [document.querySelector('#join .f-row').getBoundingClientRect(), document.querySelector('.topbar').getBoundingClientRect()].map((r) => [Math.round(r.top), Math.round(r.bottom)]));
        ok(at[0][0] >= at[1][1] && at[0][1] <= height, 'the screen goes up to the empty field, and its name stands below the bar, ' + width, JSON.stringify(at));
      }
      await m.setViewportSize({ width: 360, height: 640 });
      await jn.fill('נועה לוי'); await m.click('#join [type=submit]'); await m.locator('.enr').waitFor();
      ok(/נועה/.test(await m.locator('.hello h1').innerText()) && /מחכה לאישור/.test(await m.locator('.enr').innerText()), 'the name is kept in the account, and the request waits');
      await m.locator('.enr button', { hasText: 'לעדכן את הבקשה' }).click(); await m.locator('#join form').waitFor();
      ok(await m.locator('#join .in').count() === 0, 'from then on it is not asked again');
    } else {
      await m.click('.si-turn'); await fill(m, 'noa.levi', 'another-88-star'); await m.locator('.si-user [role=alert]:visible').waitFor();
      ok(/כבר תפוס/.test(await m.locator('.si-user [role=alert]').innerText()), 'a name that is taken');
      await m.goto(WEB + '/welcome/'); await m.locator('.first .named').waitFor(); await m.waitForTimeout(700); await fits(m, 'entry ' + w); await shot(m, 'entry-' + w);
    }
    await M.context.close();
  }

  /* Google refuses to sign in inside the browser of another app (Instagram, Telegram and the like) and shows a page in English. So
     there the entry page does not go to Google by itself, and the sign-in screen says what to do. Safari and Chrome see no change */
  const PHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)', DROID = 'Mozilla/5.0 (Linux; Android 15; Pixel 9';
  for (const [name, agent, inside] of [['Instagram, iPhone', PHONE + ' Mobile/15E148 Instagram 360.0.0.0', true], ['an Android app', DROID + '; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36', true],
    ['Safari, iPhone', PHONE + ' Version/18.2 Mobile/15E148 Safari/604.1', false], ['Chrome, Android', DROID + ') AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36', false]]) {
    const G = await open({ phone: 390, agent }), g = G.page; let google = false;
    await G.context.route(/\/auth\/v1\/authorize|accounts\.google\.com/, (r) => { google = true; return r.fulfill({ status: 200, contentType: 'text/html', body: 'google' }); });
    await g.goto(WEB + '/account/'); await g.locator('.si-user form').waitFor();
    ok(/בדפדפן/.test(await g.locator('.door .signin > p').first().innerText()) === inside, name + ': the sign-in screen ' + (inside ? 'says to open the page in the browser' : 'says nothing about it')); if (inside) { await g.waitForTimeout(800); await fits(g, name); await shot(g, 'inapp-' + name.split(/\W/)[0]); }
    await g.goto(WEB + '/welcome/'); await g.waitForTimeout(500); await g.click('.first .go'); await g.waitForURL((u) => !/welcome/.test(u.pathname));
    ok(google !== inside, name + ': the entry page ' + (inside ? 'leads to the sign-in screen, not to Google' : 'goes straight to Google'), g.url());
    await G.context.close();
  }

  console.log('4. an admin');
  const admin = await dev('/dev/session', { email: 'yahli@example.com', name: 'מנהל בדוי' });
  const A = await open({ session: admin }), a = A.page;
  await a.goto(WEB + '/account/'); await home(a);
  await a.goto(WEB + '/maslul/#/manage/people');
  const row = a.locator('.mng-p[data-person]', { hasText: 'noa.levi' }).first(); await row.waitFor();
  ok(!/campus\.invalid/.test(await a.locator('#mng').innerText()), 'the people screen shows the user name, never the inner address');
  /* what is done to an account is on its own screen (#/manage/person/<id>) */
  const other = a.locator('.mng-p[data-person]', { hasNotText: 'noa.levi' }).first(), reset = a.locator('#prActs [data-act=pw-reset]');
  await other.click(); await a.locator('#prActs').waitFor(); const google = await reset.count();
  await a.goBack(); await row.waitFor(); await row.click(); await a.locator('#prActs').waitFor();
  ok(!google && await reset.count() === 1, 'only an account with a password can have it reset');
  ok(!/campus\.invalid/.test(await a.locator('#mng').innerText()), 'the screen of the account shows the user name, never the inner address');
  await reset.click(); await a.waitForTimeout(300); await reset.click();
  const note = a.locator('.mng-note'); await note.waitFor();
  const temp = (/[a-z2-9]{4}-[a-z2-9]{4}-[a-z2-9]{4}/.exec(await note.innerText()) || [])[0];
  ok(!!temp, 'the admin sees a temporary password, once', await note.innerText()); await a.waitForTimeout(500); await shot(a, 'reset-1280');
  await a.goto(WEB + '/maslul/#/sys/staff/requests'); const asks = a.locator('.stf', { hasText: 'ממתינות להחלטה' }); await asks.waitFor();
  ok(/נועה לוי/.test(await asks.innerText()) && /noa\.levi/.test(await asks.innerText()), 'the commanders read the full name beside the user name');
  await a.goto(WEB + '/maslul/#/manage/access'); await a.locator('form[data-form=admin]').waitFor();
  await a.fill('form[data-form=admin] [name=email]', 'nobody.here'); await a.click('form[data-form=admin] [type=submit]'); await a.click('form[data-form=admin] [type=submit]');
  await a.waitForFunction(() => /לא קיים/.test(document.querySelector('#mng').innerText)).then(() => ok(true, 'a role for a user name that does not exist is refused'), () => ok(false, 'a role for a user name that does not exist is refused'));
  await a.fill('form[data-form=commander] [name=email]', 'noa.levi'); await a.click('form[data-form=commander] [type=submit]');
  await a.locator('[data-cmd="noa.levi@campus.invalid"]').waitFor(); ok(true, 'a commander is appointed by user name');

  /* the registration is by approval: the account waits, an admin reads who it is, and the page that waited goes on by itself */
  const mode = (v) => a.evaluate((v) => window.CampusAuth.rpc('admin_set_setting', { p_key: 'registration_mode', p_value: v }), v);
  await mode('approval');
  await a.goto(WEB + '/maslul/#/manage/people'); await a.fill('#mngQ', 'נועה');      /* the management stands open meanwhile, in the middle of a search */
  const W = await open({ phone: 390 }), w = W.page;
  await w.goto(WEB + '/account/'); await w.locator('.si-user form').waitFor(); await w.click('.si-turn'); await fill(w, 'gal.waits', 'orbit-42-moon');
  await w.locator('#pending form').waitFor(); ok(/מחכה לאישור/.test(await w.innerText('#pending')), 'by approval: a new account waits, and the page says so'); await fits(w, 'an account that waits, 390'); await shot(w, 'waits-390');
  await w.fill('#pending .in', 'גל ברק'); await w.click('#pending [type=submit]'); await w.locator('#pending form').waitFor({ state: 'detached' }); await shot(w, 'waits-named-390');
  const before = await a.locator('#mngWait').count();
  await a.evaluate(() => { const now = Date.now; Date.now = () => now.call(Date) + 6e4; document.dispatchEvent(new Event('visibilitychange')); });      /* a minute later */
  await a.locator('#mngWait').waitFor();
  ok(!before && await a.inputValue('#mngQ') === 'נועה' && await a.locator('#bar [href="#/manage"] .badge').first().textContent() === '1', 'the management that stood open hears by itself of the account that waits, and what was being written stays');
  ok(/גל ברק/.test(await a.innerText('#mngWait')) && /gal\.waits/.test(await a.innerText('#mngWait')), 'the admin reads the full name beside the user name');
  await a.click('#mngWait [data-act=user-status][data-v=active]'); await a.locator('#mngWait').waitFor({ state: 'detached' });
  await w.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await home(w); ok(true, 'approved: the page that waited opens the campus by itself');
  await mode('open'); await W.context.close();
  await A.context.close();

  console.log('5. after the reset, and what is refused');
  const R = await open(), r = R.page;
  await r.goto(WEB + '/account/'); await r.locator('.si-user form').waitFor();
  await fill(r, 'noa.levi', 'comet-77-tail'); await r.locator('.si-user [role=alert]:visible').waitFor(); ok(true, 'the password from before the reset is closed');
  await fill(r, 'noa.levi', temp); await home(r); ok(true, 'the temporary one works');
  const who = await r.evaluate(() => window.CampusAuth.me().then((m) => m.profile.id));
  const e = await r.evaluate((id) => window.CampusAuth.resetPassword(id).then(() => 'reset', (x) => x.text), who);
  ok(/אין לך הרשאה/.test(e), 'an account that is not an admin cannot reset a password', e);
  await R.context.close();
} catch (e) { fails.push('stopped: ' + String(e && e.message || e).split('\n')[0]); console.log(e); } finally { await dev('/dev/user-names', { on: false }).catch(() => {}); await browser.close(); }
[...new Set(problems)].forEach((x) => console.log('  ! ' + x));
console.log(`\nuser name and password: ${pass} checks passed, ${fails.length} failed` + (problems.length ? `, ${problems.length} page errors` : ''));
process.exit(fails.length || problems.length ? 1 : 0);
