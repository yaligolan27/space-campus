/* Space engineering, chapter 6, topic 2: an antenna, to gather instead of shouting. Power that thins out with the distance, a dish that
   gathers it into a beam, a narrow beam that must be pointed, and decibels.
   Needs sims/00-scene.js (Sat3), sims/00-tools.js (Lab), sims/01-link.js (Link) and the course kit. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, N = window.Link, D = L.D;
  function tiny(w) { return w >= 1e-3 ? K.fmt(w * 1e3, 1) + ' מיליוואט' : w >= 1e-6 ? K.fmt(w * 1e6, 1) + ' מיקרו-ואט' : w >= 1e-9 ? K.fmt(w * 1e9, w * 1e9 < 10 ? 1 : 0) + ' ננו-ואט' : w >= 0.95e-12 ? K.fmt(w * 1e12, w * 1e12 < 10 ? 1 : 0) + ' פיקו-ואט' : K.fmt(w * 1e12, w * 1e12 < 0.01 ? 5 : 2) + ' פיקו-ואט'; }
  N.tiny = tiny;

  /* =====================================================================================
     1. The same power over a sheet that grows with the distance.
     ===================================================================================== */
  Campus.sim('t2-spread', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), d = 2155, t = 0;
    var s = L.log(api, { label: 'מרחק', min: 700, max: 400000, value: 2155, format: function (v) { return K.fmt(v, 0) + ' ק"מ'; }, onInput: function (v) { d = v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: -62, pitch: 20, dist: 11.5, fov: 34, at: [2.4, 0, 0], min: -10, max: 70 });
    api.note('האנטנה כאן פולטת שווה לכל הכיוונים, 10 ואט. היריעה מצוירת תמיד באותו גודל, והמשבצות עליה קטנות ככל שמתרחקים: כל משבצת היא השטח שמילא את כל היריעה ב-700 ק"מ.');
    api.onState(function (q) { if (q.d) { d = q.d; s.set(d); } });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, cv.low ? 0.58 : 0.64, 0.68, 100), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), k = d / 700, F = 10 / (4 * Math.PI * d * d * 1e6), i, j, X = 5.2, h = 1.75;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.6 });
      /* shells that leave the satellite */
      for (i = 0; i < 4; i++) { var u = (t * 0.22 + i / 4) % 1, r = 0.8 + u * 4.4; ctx.save(); ctx.globalAlpha = 0.35 * (1 - u); L.ring3(ctx, cam, [0, 0, 0], [1, 0, 0], r * 0.36, 0, 360, C.a, 1.5); ctx.restore(); }
      S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 20 }), [0, 0, 0], null, 0.8), sun: [-0.5, -0.6, -0.6], shine: 0.5, amb: 0.3, shadow: 0 });
      /* the sheet */
      function p(a, b) { return cam.at([X, a * h, b * h]); } var c4 = [p(-1, -1), p(1, -1), p(1, 1), p(-1, 1)], o = cam.at([0.45, 0, 0]);
      ctx.save(); ctx.fillStyle = 'rgba(120,184,250,' + K.clamp(0.42 / Math.pow(k, 0.45), 0.05, 0.42) + ')'; ctx.beginPath(); c4.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill(); ctx.restore();
      c4.forEach(function (q) { K.line(ctx, o[0], o[1], q[0], q[1], 'rgba(120,184,250,0.5)', 1.3); });
      if (k < 60) for (i = 0; i <= Math.ceil(k); i++) { var a = Math.min(1, -1 + 2 * i / k), al = 'rgba(190,220,255,' + K.clamp(1.6 / Math.sqrt(k), 0.12, 0.75) + ')'; var q0 = p(a, -1), q1 = p(a, 1), q2 = p(-1, a), q3 = p(1, a); K.line(ctx, q0[0], q0[1], q1[0], q1[1], al, 1); K.line(ctx, q2[0], q2[1], q3[0], q3[1], al, 1); }
      /* one cell in the color of what is caught */
      var e = Math.min(2, 2 / k), a0 = k < 1.5 ? -1 : -1 + 2 * Math.floor(k / 2) / k, b0 = a0, m = [p(a0, b0), p(a0 + e, b0), p(a0 + e, b0 + e), p(a0, b0 + e)]; ctx.save(); ctx.fillStyle = C.you; ctx.globalAlpha = 0.85; ctx.beginPath(); m.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill(); ctx.restore(); if (k > 25) K.ring(ctx, m[0][0], m[0][1], 11, C.you, 2);
      var z = p(0, 1.16); L.pill(ctx, 'אותו הספק, על ' + (k < 1.02 ? 'משבצת אחת' : N.times(k * k) + ' משבצות'), A.x + A.w * 0.5, A.y + A.h - (sm ? 12 : 24), C.a, { 'in': A });
      var P = { x: R.x + (sm ? 14 : 20), w: R.w - (sm ? 28 : 40) }, y = R.y + (sm ? 14 : 70);
      if (!sm) { K.text(ctx, K.fmt(d, 0) + ' ק"מ', R.x + R.w / 2, R.y + 34, C.text, 'bold 24px Assistant, Heebo, sans-serif', 'center', true); }
      L.rows(ctx, P.x, y + (sm ? 0 : 14), P.w, [['לעומת 700 ק"מ', k < 1.05 ? 'אותו דבר' : 'פי ' + N.times(k * k) + ' פחות', C.b], ['על מטר רבוע אחד', tiny(F), C.you], ['זמן מעוף של אות', d / N.C < 1 ? K.fmt(d / N.C * 1000, 0) + ' אלפיות שנייה' : K.fmt(d / N.C, 1) + ' שניות', C.text]], C, cv.low ? 34 : sm ? 24 : 34);
      if (!sm) { var g = L.graph(ctx, { x: R.x + 4, y: R.y + R.h * 0.5, w: R.w - 14, h: R.h * 0.44 }, { x: [700, 400000], y: [1e-6, 1], xlog: 1, ylog: 1, xt: [1000, 10000, 100000], yt: [1, 0.01, 0.0001], fx: function (v) { return K.fmt(v); }, fy: function (v) { return v === 1 ? '1' : '1/' + K.fmt(1 / v); }, xn: 'מרחק, ק"מ', yn: 'כמה נשאר', pad: [54, 26, 10, 36] }, C); L.curve(ctx, L.trace(g, function (x) { return Math.pow(700 / x, 2); }, 700, 400000, 2), C.a, 2); K.dot(ctx, g.X(d), g.Y(1 / k / k), 6, C.you); }
      say('במרחק ' + K.fmt(d, 0) + ' ק"מ' + (k < 1.02 ? ', ישר מעל התחנה, על' : ' אותו הספק מתפזר על שטח גדול פי <b>' + N.times(k * k) + '</b>. על') + ' מטר רבוע נופלים <b>' + tiny(F) + '</b>.');
    });
  });

  /* =====================================================================================
     2. A dish gathers the power into a beam.
     ===================================================================================== */
  Campus.sim('t2-dish', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), m = 0.3, f = 8.2, t = 0;
    var s = L.log(api, { label: 'קוטר הצלחת', min: 0.1, max: 1.5, value: 0.3, format: function (v) { return K.fmt(v * 100, 0) + ' ס"מ'; }, onInput: function (v) { m = v; } });
    var c = api.choice({ label: 'תדר', options: [{ value: '2.2', label: '2.2 ג\'יגה-הרץ' }, { value: '8.2', label: '8.2 ג\'יגה-הרץ' }, { value: '26', label: '26 ג\'יגה-הרץ' }], value: '8.2', onChange: function (v) { f = +v; } });
    var say = L.say(api), Z = 3.4, view = L.view(api, cv, { yaw: 62, pitch: 22, dist: 31, fov: 34, at: [0, 0, 5.6], min: 2, max: 70 });
    api.note('הלוויין מצוייר גדול פי מאות אלפים, והוא מביט ישר למטה מ-700 ק"מ. הכתם על הקרקע הוא המקום שבו מתקבלת לפחות חצי מהעוצמה שבמרכז. הצלחת ביחס ללוויין בגודל אמיתי.');
    api.onState(function (q) { if (q.m) { m = q.m; s.set(m); } if (q.f) { f = q.f; c.set(String(f)); } });
    L.alive(api, function (dt) { t += dt; });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.58, 0.62), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), b = N.beam(m, f), g = N.gain(m, f), x = N.un(g), km = 2 * 700 * Math.tan(Math.min(b, 120) / 2 * D), E = S.earthUnder(34, 42, 190, 700), it, k;
      ctx.clearRect(0, 0, cv.w, cv.h); S.stars(ctx, cam, { a: 0.5 });
      it = S.move(S.sat({ wing: 20, hide: { dish: 1 } }).concat([{ id: 'dish', m: 'dish', M: S.mat([0.33, -0.3, 0.76], null, m / 2), sz: [m / 2, m / 2, m / 2], c: '#f4f6fa', r: 0.45, metal: 0.1 }, { id: 'dish', m: 'rod', M: S.mat([0.33, -0.3, 0.68], null, [0.04, 0.04, 0.14]), sz: [0.04, 0.04, 0.14], c: '#9aa3b0', metal: 0.8, r: 0.35 }]), [0, 0, 0], null, Z);
      N.clip(ctx, A, function () {
        S.draw(ctx, { cam: cam, items: [E], sun: [0.4, 0.5, -0.76], shadow: 0, amb: 0.1 });
        var a = cam.at(S.scale([0.33, -0.3, 0.78], Z)), ring = N.spot([0, 0, 1], Math.min(b, 120) / 2).map(function (p) { return cam.at(p); }); N.cone(ctx, a, ring, '120,200,255', K.clamp(0.6 + g / 45, 0.6, 1.4));
        S.draw(ctx, { cam: cam, items: it, sun: [0.4, 0.5, -0.76], shine: 0.5, amb: 0.3 });
        var z = [0, 0], n = 0; ring.forEach(function (p) { if (p) { z[0] += p[0]; z[1] = Math.max(z[1], p[1]); n++; } }); L.pill(ctx, 'כתם של ' + K.fmt(km, 0) + ' ק"מ', z[0] / n, z[1] + 16, '#bfe6ff', { 'in': A });
      }); N.fade(ctx, A, sm ? 14 : 44);
      /* the pattern: how much goes out at every angle */
      var P = L.graph(ctx, { x: R.x + 4, y: R.y + (sm ? 0 : 30), w: R.w - 12, h: sm ? R.h - 2 : R.h * 0.5 }, { x: [-40, 40], y: [-5, 48], xt: sm ? [-30, 0, 30] : [-40, -20, 0, 20, 40], yt: sm ? [0, 20, 40] : [0, 10, 20, 30, 40], fx: function (v) { return N.sgn(v) + '°'; }, fy: function (v) { return v; }, yn: sm ? null : 'הגבר בדציבלים', xn: sm ? null : 'זווית מהמרכז', pad: [30, sm ? 8 : 26, 10, sm ? 20 : 36] }, C);
      function pat(v) { var u = 3.2 * v / b, j = Math.abs(u) < 0.02 ? 1 : Math.pow(2 * J1(u) / u, 2); return g + N.db(Math.max(j, 1e-6)); } var pts = L.trace(P, pat, -40, 40, 260); L.area(ctx, pts, P.y1, 'rgba(120,200,255,0.22)'); L.curve(ctx, pts, C.a, 2); K.line(ctx, P.x0, P.Y(0), P.x1, P.Y(0), C.b, 1.5, [5, 4]); if (!sm) K.text(ctx, 'בלי צלחת', P.x1 - 4, P.Y(0) - 10, C.b, K.SMALL, 'right', true);
      if (!sm) L.rows(ctx, R.x + 22, R.y + R.h * 0.66, R.w - 44, [['רוחב האלומה', K.fmt(b, b < 10 ? 1 : 0) + '°', C.text], ['הגבר', 'פי ' + N.times(x) + ' (' + K.fmt(g, 0) + ' דציבלים)', C.a], ['10 ואט נשמעים כמו', K.fmt(10 * x, 0) + ' ואט', C.you], ['כוונון נדרש, בערך', K.fmt(b / 5, b / 5 < 1 ? 1 : 1) + '°', C.b]], C, 27); else L.pill(ctx, 'פי ' + N.times(x) + ', אלומה ' + K.fmt(b, b < 10 ? 1 : 0) + '°', P.x0 + 8, P.y0 + 14, C.you, { align: 'left', h: 20 });
      say('צלחת של ' + K.fmt(m * 100, 0) + ' ס"מ מרכזת את ההספק <b>פי ' + N.times(x) + '</b> לתוך אלומה של <b>' + K.fmt(b, b < 10 ? 1 : 0) + ' מעלות</b>. על הקרקע זה כתם של ' + K.fmt(km, 0) + ' ק"מ.');
    });
    function J1(x) { var a = Math.abs(x), y, r; if (a < 8) { y = x * x; return x * (72362614232 + y * (-7895059235 + y * (242396853.1 + y * (-2972611.439 + y * (15704.4826 - y * 30.16036606))))) / (144725228442 + y * (2300535178 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))))); } y = 64 / (a * a); r = Math.sqrt(0.636619772 / a) * (Math.cos(a - 2.356194491) * (1 + y * 0.00183105) - 8 / a * Math.sin(a - 2.356194491) * 0.04687499995); return x < 0 ? -r : r; }
  });

  /* =====================================================================================
     3. The narrow beam has to be pointed, while the camera looks elsewhere.
     ===================================================================================== */
  Campus.sim('t2-point', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), at = -170, how = 'fix', run = false, MAX = 62;
    var s = api.slider({ label: 'זמן במעבר', min: -280, max: 280, step: 2, value: -170, format: function (v) { return N.sgn(v) + ' שניות'; }, onInput: function (v) { at = v; run = false; } });
    var c = api.choice({ label: 'האנטנה', options: [{ value: 'fix', label: 'קבועה למטה' }, { value: 'turn', label: 'מסתובבת' }, { value: 'wide', label: 'רחבה' }], value: 'fix', onChange: function (v) { how = v; } });
    api.button('מעבר שלם', function () { if (L.STILL) { s.set(at < 0 ? 0 : at < 170 ? 170 : -170); return; } at = -280; run = true; });      /* less motion: the next of three moments */
    var say = L.say(api), Z = 5, view = L.view(api, cv, { yaw: 112, pitch: 27, dist: 58, fov: 40, at: [2, 0, 8], min: 4, max: 75 });
    api.note('הלוויין מצויר גדול בהרבה. הגוף של הלוויין ממשיך להביט ישר למטה, כי המצלמה עובדת. הצלחת היא של 30 ס"מ, והאלומה שלה 8.5 מעלות. האנטנה הרחבה מפזרת לכל כדור הארץ שמתחת.');
    api.onState(function (q) { run = false; if (q.how) { how = q.how; c.set(how); } if (q.at != null) { at = q.at; s.set(at); } });
    L.alive(api, function (dt) { if (!run) return false; at = Math.min(280, at + dt * 70); s.roll(Math.round(at)); if (at >= 280) run = false; });
    function level(h, v) { var o = N.over(MAX, v, 15, 46, 190), e = N.pass(MAX, v).el; if (e < 0) return -99; var g = h === 'wide' ? N.WIDE - Math.max(0, (o.dish[1] - 60) * 0.4) : N.gain(0.3) - (h === 'turn' ? 0.2 : N.off(o.dish[1], 0.3)); return N.link({ p: 10, g: g, el: e }).bit; }
    var memo = {}; function curve(h) { if (!memo[h]) { memo[h] = []; for (var v = -280; v <= 280; v += 5) memo[h].push([v, level(h, v)]); } return memo[h]; }
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.6, 0.64), A = G[0], R = G[1], sm = L.small(cv), cam = view(A), o = N.over(MAX, at, 15, 46, 190), dish = how === 'turn' ? o.dish : [0, 0], dir = how === 'turn' ? o.to : [0, 0, 1], lv = level(how, at), ok = lv >= N.NEED;
      ctx.clearRect(0, 0, cv.w, cv.h);
      N.clip(ctx, A, function () {
        S.stars(ctx, cam, { a: 0.5 }); S.draw(ctx, { cam: cam, items: [o.earth], sun: [0.3, 0.6, -0.74], shadow: 0, amb: 0.12 });
        var ring = N.spot(dir, how === 'wide' ? 58 : N.beam(0.3) / 2).map(function (p) { return cam.at(p); }), a = cam.at(S.scale([0.33, -0.3, 0.8], Z)); N.cone(ctx, a, ring, how === 'wide' ? '255,196,110' : '120,200,255', how === 'wide' ? 0.5 : 1.3);
        S.draw(ctx, { cam: cam, items: S.move(S.sat({ wing: 25, dish: dish, hide: how === 'wide' ? { dish: 1 } : null }), [0, 0, 0], null, Z), sun: [0.3, 0.6, -0.74], shine: 0.5, amb: 0.3 });
        var p = cam.at(o.at); if (p) { K.line(ctx, a[0], a[1], p[0], p[1], ok ? 'rgba(110,230,170,0.9)' : 'rgba(255,255,255,0.4)', 1.6, [6, 5]); K.ring(ctx, p[0], p[1], 9, ok ? C.c : C.d, 2.5); K.dot(ctx, p[0], p[1], 4, ok ? C.c : C.d); L.pill(ctx, 'התחנה', p[0], p[1] - 21, ok ? C.c : C.d, { 'in': A, h: 20 }); }
      }); N.fade(ctx, A, sm ? 14 : 44);
      var P = L.graph(ctx, { x: R.x + 2, y: R.y + (sm ? 0 : 34), w: R.w - 10, h: sm ? R.h - 2 : R.h * 0.56 }, { x: [-280, 280], y: [-6, 40], xt: sm ? [-240, 0, 240] : [-240, -120, 0, 120, 240], yt: [0, 10, 20, 30], fx: function (v) { return N.sgn(v); }, yn: sm ? null : 'האות מעל הרעש, בדציבלים', xn: sm ? null : 'שניות מהרגע הקרוב ביותר', pad: [30, sm ? 8 : 26, 10, sm ? 20 : 36] }, C);
      L.rect(ctx, P.x0, P.Y(N.NEED), P.x1 - P.x0, P.y1 - P.Y(N.NEED), 'rgba(255,110,140,0.12)');
      ['fix', 'turn', 'wide'].forEach(function (h) { L.curve(ctx, curve(h).map(function (q) { return P.at(q[0], q[1]); }), h === 'wide' ? C.b : h === 'turn' ? C.c : C.a, h === how ? 3 : 1.4, h === how ? null : [4, 4]); });
      K.line(ctx, P.X(at), P.y0, P.X(at), P.y1, 'rgba(255,255,255,0.35)', 1); K.dot(ctx, P.X(at), P.Y(lv), 6, C.you); if (cv.low) K.text(ctx, 'אין קשר', P.X(0), P.y1 - 10, C.d, K.SMALL, 'center', true); else L.pill(ctx, 'מתחת לזה אין קשר', at > 0 ? P.x0 + 8 : P.x1 - 8, P.Y(N.NEED) + 13, C.d, { align: at > 0 ? 'left' : 'right', h: 19 });
      var sec = curve(how).filter(function (q) { return q[1] >= N.NEED; }).length * 5;
      if (!sm) L.rows(ctx, R.x + 22, R.y + R.h * 0.73, R.w - 44, [['הצלחת צריכה להביט', K.fmt(o.dish[1], 0) + '° הצידה', C.text], ['האות עכשיו', lv < -20 ? 'אין' : N.sgn(lv, 0) + ' דציבלים', ok ? C.c : C.d], ['קשר לאורך המעבר', N.n(sec / 60, 1) + ' דקות', C.you]], C, 27);
      say((how === 'fix' ? 'צלחת קבועה: ' : how === 'turn' ? 'צלחת שמסתובבת: ' : 'אנטנה רחבה: ') + (ok ? 'יש קשר, ' : 'אין קשר, ') + 'והאות ' + (lv < -20 ? 'לא מגיע' : (Math.abs(lv) < 1.5 ? 'דציבל אחד ' : K.fmt(Math.abs(lv), 0) + ' דציבלים ') + (lv < 0 ? 'מתחת לרעש' : 'מעל הרעש')) + '. לאורך כל המעבר: <b>' + N.n(sec / 60, 1) + ' דקות</b> של קשר.');
    });
  });

  /* =====================================================================================
     4. Decibels: multiply by adding. Squares inside squares, every twenty steps are a hundred times more.
     ===================================================================================== */
  Campus.sim('t2-db', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), a = 26, b = 0;
    function dB(v) { return N.n(v, 1); }      /* 25.6, and 26 when it is whole */
    var s1 = api.slider({ label: 'הגבר ראשון', min: 0, max: 50, step: 1, value: 26, format: dB, unit: ' דציבלים', onInput: function (v) { a = v; } });
    var s2 = api.slider({ label: 'הגבר שני', min: 0, max: 50, step: 1, value: 0, format: dB, unit: ' דציבלים', onInput: function (v) { b = v; } });
    var say = L.say(api); api.note('מספר הנקודות הוא פי כמה האות מתחזק. הריבוע הגדול הוא כל הנקודות יחד, והריבועים שבתוכו הם 1, 100, 10,000 וכן הלאה. בכל 10 דציבלים יש פי עשר נקודות.');
    api.onState(function (q) { if (q.a != null) { a = q.a; s1.roll(a); } if (q.b != null) { b = q.b; s2.roll(b); } api.redraw(); });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.5, 0.6, 126), A = G[0], R = G[1], sm = L.small(cv), t = a + b, n = N.un(t), side = Math.min(A.w, A.h) - (sm ? 16 : 44), x0 = A.x + (A.w - side) / 2, y0 = A.y + (A.h - side) / 2, sq = Math.sqrt(n), cell = side / sq, i, j, k;
      ctx.clearRect(0, 0, cv.w, cv.h); L.round(ctx, x0, y0, side, side, 6, 'rgba(255,211,107,0.05)');
      if (cell > 3.4) { var m = Math.ceil(sq - 0.001), c0 = 0; ctx.save(); ctx.fillStyle = C.you; for (j = 0; j < m; j++) for (i = 0; i < m; i++) { if (c0++ >= Math.round(n)) break; var u = side / m; ctx.beginPath(); ctx.arc(x0 + (i + 0.5) * u, y0 + side - (j + 0.5) * u, Math.max(0.9, u * 0.3), 0, 7); ctx.fill(); } ctx.restore(); }
      else { ctx.save(); ctx.fillStyle = 'rgba(255,211,107,0.55)'; ctx.fillRect(x0, y0, side, side); ctx.restore(); }
      for (k = 5; k >= 0; k--) { var w = side * Math.pow(10, k) / sq; if (w > side * 0.985 || w < 2.5) continue; L.rect(ctx, x0, y0 + side - w, w, w, k % 2 ? 'rgba(120,184,250,0.28)' : 'rgba(110,230,170,0.24)', 'rgba(255,255,255,0.8)'); if (w >= 14) L.pill(ctx, N.times(Math.pow(100, k)), w > 60 ? x0 + w / 2 : x0 + w + 6, w > 60 ? y0 + side - w / 2 : y0 + side - Math.max(12, w / 2), '#fff', { h: 20, align: w > 60 ? 'center' : 'left' }); }
      if (cell <= 3.4) L.pill(ctx, N.times(n) + ' נקודות', x0 + side / 2, y0 + side * 0.4, '#fff', { font: K.LABEL, h: 26 });
      var X = R.x + (sm ? 14 : 24), W = R.w - (sm ? 28 : 52), y = R.y + (sm ? 12 : 50);
      if (!sm) { K.text(ctx, 'פי ' + N.times(n), R.x + R.w / 2, y, C.you, 'bold 30px Assistant, Heebo, sans-serif', 'center', true); K.text(ctx, dB(t) + ' דציבלים', R.x + R.w / 2, y + 34, C.text, K.LABEL, 'center', true); y += 84; }
      L.rows(ctx, X, y, W, [['ההגבר הראשון', 'פי ' + N.times(N.un(a)), C.a], ['ההגבר השני', 'פי ' + N.times(N.un(b)), C.a], ['יחד: מכפילים', 'פי ' + N.times(n), C.you], ['או מחברים', dB(a) + ' ועוד ' + dB(b) + ' הם ' + dB(t), C.c]], C, cv.low ? 34 : sm ? 22 : 30);
      if (!sm) { var yy = y + 150; [[3, 'פי 2'], [10, 'פי 10'], [20, 'פי 100'], [26, 'הצלחת שלנו'], [50, 'התחנה']].forEach(function (q, i) { var bx = X + W - i * (W / 5); K.text(ctx, String(q[0]), bx - W / 10, yy, t === q[0] ? C.you : C.text, K.LABEL); K.text(ctx, q[1], bx - W / 10, yy + 19, C.muted, K.SMALL, 'center', true); }); }
      say((t === 1 ? '<b>דציבל אחד</b> הוא' : '<b>' + dB(t) + ' דציבלים</b> הם') + ' פי <b>' + N.times(n) + '</b>. ' + (b ? 'מכפילים ' + N.times(N.un(a)) + ' ב-' + N.times(N.un(b)) + ', או פשוט מחברים ' + dB(a) + ' ועוד ' + dB(b) + '.' : 'כל עוד 10 דציבלים הם עוד פי עשר.'));
    });
  });
})();
