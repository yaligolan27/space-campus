/* Space engineering, chapter 6, topic 6: to run a satellite from afar. Six graphs and a fault to find, a command that must pass three gates,
   a day of pictures against a memory, and a satellite that went silent.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-link.js (Link) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, N = window.Link, D = L.D;

  /* =====================================================================================
     1. The console: three orbits of telemetry. Which part is ill?
     ===================================================================================== */
  var T0 = 98.6, SUN = 63.6, END = 295, G6 = [
    { n: 'טעינת הסוללה', u: '%', y: [40, 105], lo: 70, d: 0 }, { n: 'זרם מהכנפיים', u: ' אמפר', y: [-1, 21], d: 1 }, { n: 'חום הסוללה', u: '°', y: [5, 70], lo: 10, hi: 30, d: 0 },
    { n: 'סיבובי גלגל 2', u: ' סל"ד', y: [0, 6200], hi: 5500, d: 0 }, { n: 'זרם של גלגל 2', u: ' אמפר', y: [0, 1.7], hi: 1, d: 2 }, { n: 'שגיאת הכיוון', u: '°', y: [0, 0.13], hi: 0.05, d: 3 }];
  var CASES = { ok: { name: 'יום רגיל' }, a: { from: 110, right: 'wheel', src: 4, why: 'הזרם של גלגל 2 עולה ראשון, ורק אחר כך הכיוון מתקלקל: המסב שלו נשחק.' }, b: { from: 150, right: 'meter', src: 2, why: 'קפיצה ברגע אחד, קו ישר לגמרי, ואף גרף אחר לא זז. סוללה אמיתית לא מתחממת ב-45 מעלות בשנייה: המד התקלקל.' },
    c: { from: 98.6, right: 'wing', src: 1, why: 'הזרם מהכנפיים ירד בחצי, והסוללה לא מספיקה להתמלא: כנף אחת הפסיקה לעקוב אחרי השמש.' }, d: { from: 90, right: 'heater', src: 2, why: 'החימום איטי ורציף, גם בצל, והסוללה מתרוקנת קצת יותר בכל לילה: מחמם נשאר דלוק.' } };
  var DX = { wheel: 'גלגל נשחק', meter: 'מד התקלקל', wing: 'כנף נתקעה', heater: 'מחמם נתקע' };
  function rnd(i, k) { return L.rnd(i, k) - 0.5; }
  function tele(kase, g, m) {
    var ph = m % T0, sh = ph > SUN, orb = Math.floor(m / T0), i = Math.round(m * 2), bad = kase !== 'ok' && m > CASES[kase].from, dt = bad ? m - CASES[kase].from : 0, half = kase === 'c' && bad;
    if (g === 0) { var top = half ? [100, 88, 74][orb] : 100, low = half ? [80, 67, 53][orb] : 80, pr = half || (kase === 'c' && orb > 0) ? [80, 67, 53][Math.max(0, orb - 1)] : 80, ex = kase === 'd' && bad ? 3 : 0; if (orb === 0) pr = 80; return sh ? top - (top - low + ex) * (ph - SUN) / (T0 - SUN) : Math.min(top, pr + (top - pr) * ph / (half ? SUN : 48)); }
    if (g === 1) return sh ? 0 + 0.1 * rnd(i, 1) : (half ? 8.7 : 17.4) * Math.min(1, ph / 1.5) * (1 - 0.03 * Math.pow(ph / 30 - 1, 2)) + 0.3 * rnd(i, 2);
    if (g === 2) { if (kase === 'b' && bad) return 62; var base = 17 + 3 * Math.sin((ph / T0 - 0.35) * 2 * Math.PI) + 0.5 * rnd(i, 3); return base + (kase === 'd' && bad ? 26 * (1 - Math.exp(-dt / 170)) : 0); }
    if (g === 3) return 1800 + 900 * Math.sin(m / T0 * 2 * Math.PI) + 5 * m + 40 * rnd(i, 4) - (kase === 'a' && dt > 60 ? 500 * Math.abs(rnd(Math.round(m / 3), 9)) * Math.min(1, (dt - 60) / 60) : 0);
    if (g === 4) return 0.36 + 0.06 * rnd(i, 5) + (kase === 'a' && bad ? 0.0052 * dt * (1 + 0.5 * rnd(i, 6)) : 0);
    return 0.018 + 0.014 * rnd(i, 7) + (kase === 'a' && dt > 85 ? 0.0006 * (dt - 85) * (1.3 + rnd(i, 8)) : 0);
  }
  Campus.sim('t6-console', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.64), kase = 'a', dx = '', done = {}, now = END, run = false;
    var c = api.choice({ label: 'מקרה', options: [{ value: 'ok', label: 'יום רגיל' }, { value: 'a', label: '1' }, { value: 'b', label: '2' }, { value: 'c', label: '3' }, { value: 'd', label: '4' }], value: 'a', onChange: function (v) { kase = v; dx = ''; x.set(''); start(); } });
    var x = api.choice({ label: 'האבחון', options: Object.keys(DX).map(function (k) { return { value: k, label: DX[k] }; }), value: '', onChange: function (v) { dx = v; if (kase !== 'ok' && v === CASES[kase].right) done[kase] = 1; } });
    var say = L.say(api); api.note('שלוש הקפות של טלמטריה, 295 דקות. הקווים המקווקווים הם הגבולות: מי שחוצה אותם מדליק נורה במרכז הבקרה. הנתונים כאן נוצרו לתרגיל.');
    api.onState(function (q) { if (q.kase) { kase = q.kase; c.set(kase); } dx = q.dx || ''; x.set(dx); if (dx && kase !== 'ok' && dx === CASES[kase].right) done[kase] = 1; now = END; run = false; });
    function start() { if (L.STILL) { now = END; return; } now = 40; run = true; }
    L.alive(api, function (dt) { if (!run) return false; now += dt * 62; if (now >= END) { now = END; run = false; } });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), cols = sm ? 2 : 3, rows = sm ? 3 : 2, foot = sm ? 30 : 40, gw = cv.w / cols, gh = (cv.h - foot) / rows, right = kase !== 'ok' && dx === CASES[kase].right;
      ctx.clearRect(0, 0, cv.w, cv.h);
      G6.forEach(function (g, i) {
        var cx = cols - 1 - i % cols, cy = Math.floor(i / cols), r = { x: cx * gw + 4, y: cy * gh + (sm ? 1 : 4), w: gw - 8, h: gh - (sm ? 4 : 10) }, v = tele(kase, i, now), out = (g.hi != null && v > g.hi) || (g.lo != null && v < g.lo), P = L.graph(ctx, { x: r.x, y: r.y + (sm ? 14 : 22), w: r.w, h: r.h - (sm ? 14 : 22) }, { x: [0, END], y: g.y, pad: [4, 2, 4, 3] }, C), pts = [], m, hot = right && i === CASES[kase].src;
        for (m = 0; m < 3; m++) L.rect(ctx, P.X(m * T0 + SUN), P.y0, P.X((m + 1) * T0) - P.X(m * T0 + SUN), P.y1 - P.y0, 'rgba(90,130,210,0.10)');
        [g.lo, g.hi].forEach(function (z) { if (z != null) K.line(ctx, P.x0, P.Y(z), P.x1, P.Y(z), 'rgba(255,120,140,0.65)', 1, [5, 4]); });
        for (m = 0; m <= now; m += sm ? 2 : 1) pts.push([P.X(m), P.Y(tele(kase, i, m))]); L.curve(ctx, pts, out ? C.d : hot ? C.you : C.a, sm ? 1.5 : 1.8); if (pts.length) K.dot(ctx, pts[pts.length - 1][0], pts[pts.length - 1][1], 3, out ? C.d : C.text);
        K.text(ctx, g.n, r.x + r.w - 2, r.y + (sm ? 6 : 10), hot ? C.you : C.muted, K.SMALL, 'right', true); K.text(ctx, /^[%°]/.test(g.u) ? '\u2066' + K.fmt(v, g.d) + g.u + '\u2069' : '\u2066' + K.fmt(Math.abs(v) < 0.06 ? 0 : v, g.d).replace(/^0\.0$/, '0') + '\u2069' + g.u, r.x + 4, r.y + (sm ? 6 : 10), out ? C.d : C.text, sm ? K.SMALL : K.LABEL, 'left', true);
        if (out || hot) L.round(ctx, r.x, r.y + (sm ? 14 : 22), r.w, r.h - (sm ? 14 : 22), 4, null, out ? C.d : C.you, 1.6);
      });
      var txt = kase === 'ok' ? 'הרצועות הכהות הן הצל. כך נראה יום שבו הכול תקין' : !dx ? 'איזה גרף השתנה ראשון?' : right ? 'נכון: ' + DX[dx] : 'לא מתאים למה שרואים כאן'; L.pill(ctx, txt, cv.w / 2, cv.h - foot / 2 + 2, kase === 'ok' || !dx ? C.text : right ? C.c : C.d, { font: sm ? K.SMALL : K.LABEL, h: sm ? 22 : 26, 'in': L.all(cv) });
      var k = Object.keys(done).length; say((kase === 'ok' ? 'כך נראה יום רגיל. ' : right ? CASES[kase].why + ' ' : dx ? 'לא: אילו ' + DX[dx] + ', המדדים היו נראים אחרת. ' : 'מקרה ' + { a: 1, b: 2, c: 3, d: 4 }[kase] + ' מחכה לאבחון. ') + 'נכון עד עכשיו: <b>' + k + '</b> מתוך 4.');
    });
  });

  /* =====================================================================================
     2. A command on its way: three gates, and each one stops another mistake.
     ===================================================================================== */
  var FAULT = {
    none: { txt: 'TURN 30', turn: 30, out: 'הלוויין הסתובב 30 מעלות, כמו שרצינו' }, bit: { txt: 'TURN 30', got: 'TURN 70', at: 5, gate: 1, turn: 70, out: 'ביט אחד התהפך: 30 הפך ל-70, והלוויין מביט הצידה' },
    typo: { txt: 'TURN 130', gate: 0, turn: 130, out: 'ספרה מיותרת: הכנפיים איבדו את השמש, והסוללה מתרוקנת' }, time: { txt: 'TURN 30', gate: 2, turn: 30, blur: true, out: 'פקודה נכונה ברגע הלא נכון: הלוויין הסתובב באמצע צילום' } };
  Campus.sim('t6-command', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), f = 'bit', on = [false, false, false], u = L.STILL ? 1 : 0, run = !L.STILL;
    var c = api.choice({ label: 'מה השתבש', options: [{ value: 'none', label: 'כלום' }, { value: 'bit', label: 'ביט התהפך בדרך' }, { value: 'typo', label: 'טעות הקלדה' }, { value: 'time', label: 'רגע לא נכון' }], value: 'bit', onChange: function (v) { f = v; go(); } });
    var NAMES = ['הדמיה על הקרקע', 'סכום ביקורת', 'כללי הגנה בלוויין'], T = NAMES.map(function (n, i) { return api.toggle({ label: n, value: false, onChange: function (v) { on[i] = v; go(); } }); }); api.button('לשלוח שוב', go);
    var say = L.say(api); api.note('הפקודה כאן היא מילה קצרה כדי שיהיה אפשר לראות אותה. פקודה אמיתית היא רצף של מספרים, והיא עוברת עוד בדיקות. סכום הביקורת כאן הוא סכום כל האותיות, חלקי 256, השארית.');
    api.onState(function (q) { if (q.f) { f = q.f; c.set(f); } if (q.on) { on = q.on.slice(); T.forEach(function (t, i) { t.set(!!on[i]); }); } go(); if (q.end) u = 1; });
    api.keeps(function () { return [u, run]; }, function (v) { u = v[0]; run = v[1]; }, true);
    var spot = []; api.drag(cv, { low: true, start: function (x, y) { return spot.some(function (q, i) { if (Math.abs(x - q[0]) > q[2] || Math.abs(y - q[1]) > q[3]) return false; T[i].set(!on[i]); return true; }); } });      /* a press on a gate opens or shuts it */
    function go() { u = L.STILL ? 1 : 0; run = !L.STILL; }
    L.alive(api, function (dt) { if (!run) return false; u += dt / 3.6; if (u >= 1) { u = 1; run = false; } });
    function sum(s) { var k = 0; s.split('').forEach(function (z) { k += z.charCodeAt(0); }); return k % 256; }
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), F = FAULT[f], stop = F.gate != null && on[F.gate] ? F.gate : -1, gx = sm ? [0.2, 0.42, 0.62] : [0.17, 0.4, 0.58], W = cv.w, H = cv.h, y = H * (sm ? 0.56 : 0.54), xs = W * 0.8, end = stop < 0 ? xs - (sm ? 34 : 70) : W * gx[stop] - 16, x0 = W * 0.06, X = x0 + (end - x0) * L.ease(Math.min(1, u / 0.72)), past = X > W * 0.31, arrived = u > 0.72, k, txt = past && F.got ? F.got : F.txt;
      ctx.clearRect(0, 0, W, H); var g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#18283a'); g.addColorStop(0.3, '#0e1a33'); g.addColorStop(0.6, '#070b17'); g.addColorStop(1, '#05070e'); ctx.fillStyle = g; ctx.fillRect(0, y - H * 0.2, W, H * 0.4);
      /* the satellite at the end of the way */
      var hit = arrived && stop < 0, turn = hit ? F.turn * L.ease((u - 0.72) / 0.28) : 0, bw = sm ? W * 0.36 : W * 0.34, cam = S.orbitCam({ x: xs - bw / 2, y: y - H * 0.24, w: bw, h: H * 0.48, yaw: 62, pitch: 16, dist: sm ? 5.6 : 5, fov: 34, at: [0, 0, 0.1] }); N.clip(ctx, { x: 0, y: y - H * 0.2, w: W, h: H * 0.4 }, function () { S.stars(ctx, cam, { a: 0.5 }); });
      S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 0 }), [0, 0, 0], S.turn([1, 0, 0], turn)), sun: [0.3, 0.2, -0.93], shine: 0.5, amb: 0.24 });
      /* the gates */
      gx.forEach(function (v, i) { var gxp = W * v, a = on[i], hot = stop === i && arrived; spot[i] = [gxp, y + 8, Math.min(W * 0.1, 44), H * 0.17 + 18]; ctx.save(); ctx.globalAlpha = a ? 1 : 0.7; ctx.setLineDash(a ? [] : [4, 5]); K.line(ctx, gxp, y - H * 0.17, gxp, y + H * 0.17, hot ? C.you : a ? C.c : '#9aa6b8', a ? 4 : 2, a ? null : [4, 5]); ctx.restore(); var nm = sm ? ['הדמיה', 'סכום', 'כללים'][i] : NAMES[i]; K.text(ctx, nm, gxp, y + Math.max(H * 0.17 + 14, H * 0.2 + 11), a ? C.c : C.muted, K.SMALL, 'center', true); });      /* its name under the dark band, not on its edge */
      N.ripple(ctx, W * 0.24, y, Math.max(W * 0.24 + 10, Math.min(X, end)), y, 'rgba(120,184,250,0.35)', { len: 22, amp: 5, w: 1.5 }); L.round(ctx, X - 17, y - 12, 34, 24, 6, stop >= 0 && arrived ? C.you : past && F.got ? C.d : f === 'typo' ? C.d : C.a); K.text(ctx, 'CMD', X, y + 0.5, '#0a111e', K.NUMS);
      /* the letters, with their bits */
      var L0 = txt.split(''), n = L0.length, cw = Math.min(sm ? 27 : 44, (W - 20) / (n + 3)), bx = (W - cw * (n + 2.6)) / 2, by = sm ? 6 : 18; L0.forEach(function (ch, i) { var x = bx + i * cw, bad = (F.got && past && i === F.at) || (f === 'typo' && i === 5); L.round(ctx, x + 2, by, cw - 4, sm ? 24 : 34, 4, bad ? 'rgba(255,110,140,0.32)' : 'rgba(120,184,250,0.16)', bad ? C.d : 'rgba(255,255,255,0.18)', 1); K.text(ctx, ch, x + cw / 2, by + (sm ? 12.5 : 17.5), bad ? '#ffd0d8' : '#fff', 'bold ' + (sm ? 14 : 19) + 'px Assistant, sans-serif'); var code = ch.charCodeAt(0), was = F.txt.charCodeAt(i); for (k = 0; k < 8; k++) { var b = code >> (7 - k) & 1, fl = F.got && past && i === F.at && (was >> (7 - k) & 1) !== b; K.dot(ctx, x + cw / 2 + (k - 3.5) * (sm ? 2.9 : 4.5), by + (sm ? 31 : 44), fl ? (sm ? 2.6 : 3.6) : (sm ? 1.3 : 1.9), fl ? C.d : b ? '#9cc4ff' : 'rgba(255,255,255,0.2)'); } });
      var cx = bx + (n + 0.5) * cw, s0 = sum(F.txt), s1 = sum(txt); L.round(ctx, cx, by, cw * 2, sm ? 24 : 34, 4, on[1] ? 'rgba(110,230,170,0.16)' : 'rgba(255,255,255,0.05)', on[1] ? C.c : 'rgba(255,255,255,0.15)', 1); K.text(ctx, on[1] ? String(s0) : '', cx + cw, by + (sm ? 12.5 : 17.5), C.c, 'bold ' + (sm ? 13 : 17) + 'px Assistant, sans-serif'); K.text(ctx, sm ? 'סכום' : 'סכום ביקורת', cx + cw, by + (sm ? 32 : 46), C.muted, K.SMALL, 'center', true);
      if (on[1] && past && F.got) L.pill(ctx, 'הלוויין סכם ' + s1 + ', ולא ' + s0, W * 0.5, by + (sm ? 52 : 74), C.d, { h: 21, 'in': L.all(cv) });
      var msg = !arrived ? 'הפקודה בדרך' : stop === 0 ? 'נעצרה בהדמיה: הלוויין הווירטואלי איבד את השמש' : stop === 1 ? 'נעצרה: הסכום לא מתאים, הלוויין מבקש שוב' : stop === 2 ? 'נעצרה: הלוויין לא מסתובב באמצע צילום' : F.out, ok = stop >= 0 || f === 'none'; L.pill(ctx, msg, W / 2, H - (sm ? 14 : 22), !arrived ? C.text : ok ? C.c : C.d, { font: sm ? K.SMALL : K.LABEL, h: sm ? 22 : 26, 'in': L.all(cv) });
      say(!arrived ? 'הפקודה בדרך ללוויין.' : stop >= 0 ? 'השער "<b>' + NAMES[stop] + '</b>" תפס את התקלה.' : f === 'none' ? 'הפקודה הגיעה שלמה, <b>והלוויין ביצע אותה</b>.' : '<b>התקלה הגיעה ללוויין.</b> ' + F.out + '.');
    });
  });

  /* =====================================================================================
     3. Two days of pictures: what is taken against what comes down.
     ===================================================================================== */
  var CAP = 1000; Campus.sim('t6-plan', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), mins = 15, st = 1, z = 3, at = 14, memo = {};
    var s = api.slider({ label: 'צילום בכל הקפה', min: 0, max: 35, step: 1, value: 15, digits: 0, unit: ' דקות', onInput: function (v) { mins = v; } });
    var c = api.choice({ label: 'תחנות', options: [{ value: '1', label: 'סבאלברד' }, { value: '2', label: 'שני קטבים' }], value: '1', onChange: function (v) { st = +v; } });
    var d = api.choice({ label: 'דחיסה', options: [{ value: '3', label: 'פי 3' }, { value: '6', label: 'פי 6' }], value: '3', onChange: function (v) { z = +v; } });
    var w = api.slider({ label: 'שעה', min: 0, max: 48, step: 0.1, value: 14, format: function (v) { return K.fmt(v, 1); }, onInput: function (v) { at = v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 108, pitch: 25, dist: 52, fov: 40, at: [0, 0, 9], min: 4, max: 75 }); api.note('זיכרון של 1,000 ג\'יגה-ביט, 125 ג\'יגה-בייט. המצלמה מייצרת 778 מגה-ביט בשנייה לפני הדחיסה, והשידור יורד ב-400. הצילום הוא תמיד בצד המואר של ההקפה.');
    api.onState(function (q) { if (q.m != null) { mins = q.m; s.set(mins); } if (q.st) { st = q.st; c.set(String(st)); } if (q.z) { z = q.z; d.set(String(z)); } if (q.at != null) { at = q.at; w.set(at); } });
    var DAY = [null, null, null]; function passes(n) { return DAY[n] || (DAY[n] = N.day(n === 2 ? [[15.4, 78.2], [2.5, -72]] : [[15.4, 78.2]], 10, 0).list); }
    function plan() { var key = mins + '/' + st + '/' + z; if (memo.key === key) return memo; var m = 0, lost = 0, made = 0, down = 0, p = [], ls = passes(st), on = new Uint8Array(1441), k; ls.forEach(function (l) { l.forEach(function (q) { for (k = Math.round(q.t / 60); k < (q.t + q.len) / 60; k++) on[Math.min(1440, k)] = 1; }); }); for (k = 0; k <= 2880; k++) { var ph = k % 98.6, lit = Math.abs(ph - 31.8) < mins / 2, send = on[k % 1440], add = lit ? 0.778 * 60 / z : 0, out = send ? Math.min(m + add, 24) : 0; made += add; m += add - out; down += out; if (m > CAP) { lost += m - CAP; m = CAP; } p.push({ m: m, lit: lit, send: !!send && out > 0, pass: !!send }); } memo = { key: key, p: p, lost: lost, made: made, down: down, top: Math.max.apply(null, p.map(function (q) { return q.m; })), end: m }; return memo; }
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), G = L.split(cv, 0.4, 0.42), A = G[0], R = G[1], cam = view(A), o = plan(), i = Math.round(at * 60), q = o.p[i], tt = (at * 3600) % 86400, u = tt * N.W, g0 = N.track(u % 360, -24.65 * Math.floor(u / 360)), g1 = N.track((u + 1) % 360, -24.65 * Math.floor((u + 1) / 360)), az = Math.atan2((g1[0] - g0[0]) * Math.cos(g0[1] * D), g1[1] - g0[1]) / D, k;
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, A, function () {
        S.stars(ctx, cam, { a: 0.5 }); S.draw(ctx, { cam: cam, items: [S.earthUnder(g0[0], g0[1], az, N.H)], sun: q.lit || (i % 98.6) < SUN ? [0.3, 0.5, -0.8] : [0.2, 0.6, 0.75], shadow: 0, amb: 0.14 });
        var Z = 4.6, a = cam.at([0, 0, 3]); if (q.lit) N.cone(ctx, a, N.spot([0, 0, 1], 9).map(function (p) { return cam.at(p); }), '255,214,110', 1.1); if (q.send) { var v = S.unit([0.75, -0.3, 0.7]); N.cone(ctx, cam.at([1.5, -1.4, 3.4]), N.spot(v, 5).map(function (p) { return cam.at(p); }), '110,230,170', 1.3); }
        S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 20, dish: q.send ? [-22, 48] : [0, 0] }), [0, 0, 0], null, Z), sun: [0.3, 0.5, -0.8], shine: 0.5, amb: 0.3 }); L.pill(ctx, q.lit && q.send ? 'מצלם ומשדר' : q.lit ? 'מצלם' : q.send ? 'משדר לתחנה' : 'שומר בזיכרון, ומחכה', A.x + A.w / 2, A.y + A.h - (sm ? 13 : 24), q.send ? C.c : q.lit ? C.you : C.text, { 'in': A });
      }); N.fade(ctx, A, sm ? 10 : 24);
      var P = L.graph(ctx, { x: R.x, y: R.y + (sm ? 2 : 28), w: R.w - 8, h: R.h * (sm ? 1 : 0.66) - (sm ? 4 : 28) }, { x: [0, 48], y: [0, 1150], xt: sm ? [0, 24, 48] : [0, 12, 24, 36, 48], yt: [0, 500, 1000], xn: sm ? null : 'שעות', xu: 'שעות', yn: 'בזיכרון, בג\'יגה-ביט', pad: sm ? [42, 26, 10, 22] : null }, C), pts = [];
      for (k = 0; k <= 2880; k++) if (o.p[k].pass) L.rect(ctx, P.X(k / 60), P.y0, P.X((k + 1) / 60) - P.X(k / 60) + 0.4, P.y1 - P.y0, 'rgba(110,230,170,0.20)'); for (k = 0; k <= 2880; k += 4) pts.push([P.X(k / 60), P.Y(o.p[k].m)]); var full = o.lost > 1; L.area(ctx, pts, P.Y(0), full ? 'rgba(255,110,140,0.18)' : 'rgba(120,184,250,0.18)'); L.curve(ctx, pts, full ? C.d : C.a, 2.2); K.line(ctx, P.x0, P.Y(CAP), P.x1, P.Y(CAP), C.d, 1.6, [6, 5]); L.pill(ctx, 'הזיכרון מלא', P.x0 + 6, P.Y(CAP) + (sm ? 14 : -13), C.d, { align: 'left', h: 19 }); K.line(ctx, P.X(at), P.y0, P.X(at), P.y1, 'rgba(255,255,255,0.4)', 1); K.dot(ctx, P.X(at), P.Y(q.m), 5.5, C.you);
      var share = o.made ? o.down / o.made * 100 : 100, pics = Math.round((o.made - o.lost) / 2 / (6.9 / z)); if (sm) L.pill(ctx, full ? 'אבדו ' + N.n(o.lost / o.made * 100, 0) + '%' : 'הכול נשמר', P.x1 - 6, P.y1 - 14, full ? C.d : C.c, { align: 'right', h: 21 });
      else L.rows(ctx, R.x + 30, R.y + R.h * 0.66 + 30, R.w - 62, [['תמונות ביום', K.fmt(pics), C.text], ['הזיכרון בשיא', N.n(o.top, 0) + ' מתוך 1,000', full ? C.d : C.c], ['תמונות שאבדו', full ? N.n(o.lost / o.made * 100, 0) + '%' : 'אף אחת', full ? C.d : C.c]], C, 27);
      say(mins + ' דקות צילום בכל הקפה, ' + (st === 1 ? 'תחנה אחת' : 'שתי תחנות') + ', דחיסה פי ' + z + ': <b>' + K.fmt(pics) + '</b> תמונות ביום. הזיכרון מגיע ל-<b>' + N.n(o.top, 0) + '</b> מתוך 1,000, ' + (full ? 'ואובדות <b>' + N.n(o.lost / o.made * 100, 0) + '%</b> מהתמונות.' : 'ואובדות <b>0%</b> מהתמונות.'));
    });
  });

  /* =====================================================================================
     4. A satellite that tumbles: which antenna, and how slowly to speak.
     ===================================================================================== */
  Campus.sim('t6-silent', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), how = 'dish', b = 4e8, t = 6, SPIN = 4, AX = S.unit([0.45, 1, 0.3]), TO = S.apply(S.turn(AX, 98), S.apply(S.turn([1, 0, 0], 1.2), [0, 0, 1]));
    var s = L.log(api, { label: 'קצב', min: 1000, max: 4e8, value: 4e8, format: function (v) { return N.rate(v); }, onInput: function (v) { b = v; } });
    var c = api.choice({ label: 'האנטנה', options: [{ value: 'dish', label: 'צלחת' }, { value: 'one', label: 'רחבה אחת' }, { value: 'two', label: 'שתי רחבות' }], value: 'dish', onChange: function (v) { how = v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: 34, pitch: 20, dist: 8.6, fov: 38, at: [0.4, -0.3, 0.3], min: -20, max: 70 }); api.note('הלוויין מתהפך סיבוב שלם ב-90 שניות, 10 מעלות מעל האופק של התחנה, עם משדר של 10 ואט. שתי אנטנות רחבות מביטות לשני צדדים הפוכים, וכל אחת מקבלת חצי מההספק. הגוף עצמו חוסם כל אנטנה מאחור.');
    api.onState(function (q) { if (q.how) { how = q.how; c.set(how); } if (q.b) { b = q.b; s.set(b); } if (q.t != null) t = q.t; }); L.alive(api, function (dt) { t = (t + dt * 5) % 90; });
    api.keeps(function () { return t; }, function (v) { t = v; }, true);
    var base = N.link({ p: 10, g: 0, el: 10 }).c; function Q(z) { return S.turn(AX, z * SPIN); }
    function gain(z) { var q = Q(z), a = S.dot(S.apply(q, [0, 0, 1]), TO), th = Math.acos(K.clamp(a, -1, 1)) / D; function wide(x) { return 5 - Math.min(15, 12 * Math.pow(x / 80, 2)) - (x > 105 ? 20 : 0); } if (how === 'dish') return N.gain(0.3) - N.off(th, 0.3) - (th > 100 ? 20 : 0); return how === 'one' ? wide(th) : Math.max(wide(th), wide(180 - th)) - 3; }
    function best(z) { return N.un(base + gain(z) - N.NEED - 3); }
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), G = L.split(cv, 0.46, 0.5), A = G[0], R = G[1], cam = view(A), k, on = 0, long = 0, gap = 0, ok = best(t) >= b, q = Q(t);
      for (k = 0; k < 360; k++) { if (best(k / 4) >= b) { on++; long = Math.max(long, gap); gap = 0; } else gap++; } long = Math.max(long, gap); var first = 0; for (k = 0; k < 360 && best(k / 4) < b; k++) first++; if (on) long = Math.max(long, gap + first); var pc = on / 3.6;
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, A, function () {
        S.stars(ctx, cam, { a: 0.6 }); function lobe(z, half, col, l, k) { var o = S.apply(q, [how === 'dish' ? 0.33 : 0, how === 'dish' ? -0.3 : 0, z * 0.75]), a = cam.at(o), ring = [], i, u = S.apply(q, [1, 0, 0]), v = S.apply(q, [0, 1, 0]), n = S.apply(q, [0, 0, z]); for (i = 0; i < 40; i++) { var g = i * 9 * D; ring.push(cam.at(S.add(S.add(S.add(o, n, l * Math.cos(half * D)), u, l * Math.sin(half * D) * Math.cos(g)), v, l * Math.sin(half * D) * Math.sin(g)))); } if (a) N.cone(ctx, a, ring, col, k); }
        if (how === 'dish') lobe(1, 5, '120,200,255', 5.5, 1.5); else { lobe(1, 62, '255,196,110', 2.3, 0.7); if (how === 'two') lobe(-1, 62, '255,196,110', 2.3, 0.7); }
        S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 20, hide: how === 'dish' ? null : { dish: 1 } }), [0, 0, 0], q), sun: [0.35, 0.55, -0.75], shine: 0.4, amb: 0.3 }); var e = S.scale(TO, 2.2), f = S.scale(TO, 3.4); S.arrow(ctx, cam, e, f, ok ? C.c : C.d, 3); var p = cam.at(S.scale(TO, 3.75)); if (p) L.pill(ctx, 'התחנה', p[0], p[1], ok ? C.c : C.d, { 'in': A, h: 20 });
        L.pill(ctx, ok ? 'שומעים אותו' : 'שקט', sm ? A.x + 60 : A.x + A.w / 2, sm ? A.y + 16 : A.y + A.h - 24, ok ? C.c : C.d, { 'in': A, font: K.LABEL, h: 24 });
      }); N.fade(ctx, A, sm ? 10 : 24);
      var P = L.graph(ctx, { x: R.x, y: R.y + (sm ? 2 : 28), w: R.w - 8, h: R.h * (sm ? 1 : 0.66) - (sm ? 4 : 28) }, { x: [0, 90], y: [1e3, 1e11], ylog: 1, xt: [0, 30, 60, 90], yt: [1e4, 1e6, 1e8, 1e10], fy: function (v) { return { 1e4: '10k', 1e6: '1M', 1e8: '100M', 1e10: '10G' }[v]; }, xn: sm ? null : 'שניות בסיבוב אחד', xu: 'שניות', yn: 'הקצב שאפשר לקבל ברגע הזה, בביטים בשנייה', pad: sm ? [42, 26, 10, 22] : null }, C);
      for (k = 0; k < 180; k++) if (best(k / 2) >= b) L.rect(ctx, P.X(k / 2), P.y0, P.X((k + 1) / 2) - P.X(k / 2) + 0.5, P.y1 - P.y0, 'rgba(110,230,170,0.16)'); L.curve(ctx, L.trace(P, best, 0, 90, 300), C.a, 2.4); K.line(ctx, P.x0, P.Y(b), P.x1, P.Y(b), C.you, 2, [6, 5]); K.dot(ctx, P.X(t), P.Y(best(t)), 6, ok ? C.c : C.d); K.line(ctx, P.X(t), P.y0, P.X(t), P.y1, 'rgba(255,255,255,0.3)', 1);
      if (sm) L.pill(ctx, 'שומעים ' + N.n(pc, 0) + '% מהזמן', P.x1 - 6, P.y0 + 12, pc > 99 ? C.c : pc > 40 ? C.b : C.d, { align: 'right', h: 21 }); else L.rows(ctx, R.x + 30, R.y + R.h * 0.66 + 32, R.w - 62, [['שומעים את הלוויין', N.n(pc, 0) + '% מהזמן', pc > 99 ? C.c : pc > 40 ? C.b : C.d], ['השקט הארוך ביותר', long ? N.n(Math.min(90, long / 4), 0) + ' שניות' : 'אין', long ? C.d : C.c]], C, 30);
      say({ dish: 'עם צלחת', one: 'עם אנטנה רחבה אחת', two: 'עם שתי אנטנות רחבות' }[how] + ', בקצב של ' + N.rate(b) + ', ' + (on === 360 ? 'שומעים את הלוויין <b>כל הזמן</b>.' : on ? 'שומעים את הלוויין <b>' + N.n(pc, 0) + '%</b> מהזמן.' : 'לא שומעים את הלוויין <b>בכלל</b>.'));
    });
  });
})();
