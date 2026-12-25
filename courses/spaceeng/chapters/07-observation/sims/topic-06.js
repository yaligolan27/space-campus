/* Topic 6: to see without the Sun. A real fire through its smoke, how a radar sees, a real flood under the clouds, and an antenna that is
   built by flying. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, E = window.Eye, D = L.D;

  /* =====================================================================================
     1. A real fire: natural colours against short-wave infrared, and where a hot body shines.
     ===================================================================================== */
  /* light of a black body: W for a square metre, a unit of solid angle and a micrometre. um: wavelength, T: kelvin */
  function body(um, T) { return 1.191e8 / Math.pow(um, 5) / (Math.exp(Math.min(700, 14388 / um / T)) - 1); }
  function sunlit(um) { return body(um, 5772) * 6.8e-5 / Math.PI * 0.15 * 0.7; }      /* sunlight that a dark ground sends back */
  Campus.sim('t6-fire', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), x = 0.5, T = 700, box = null;
    var st = api.slider({ label: 'חום של הלהבה', min: 20, max: 1100, step: 10, value: T, digits: 0, unit: '°', onInput: function (v) { T = v; } });
    var say = L.say(api); api.note('שריפת דיקסי בקליפורניה, 23 ביולי 2021 (Sentinel-2). מימין לקו: פסים בתת-אדום הקצר, 2.2 ו-0.86 מיקרון, ואור אדום. החישוב מניח גוף שחור, שמש בגובה 45 מעלות וקרקע שמחזירה 15%.');
    api.onState(function (q) { if (q.x != null) x = q.x; if (q.t != null) { T = q.t; st.set(q.t); } });
    api.grab(cv, [{ at: function () { return box ? [box.x + box.w * x, box.y + box.h / 2] : null; }, set: function (X) { if (box) x = K.clamp((X - box.x) / box.w, 0.02, 0.98); api.redraw(); }, r: 34 }], { hint: 'גררו את הקו' });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.56, 0.55), sm = G[2], low = cv.low, gb = cv.h * (low ? 0.54 : 0.6), A = G[0], R = G[1], im = S.shot('see-fire', function () { api.redraw(); }); ctx.clearRect(0, 0, cv.w, cv.h); var P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, 640, 400, 'fill', 0.62, 0.5); box = P.box; if (!im) { E.wait(ctx, A, C); return; }
      var X = box.x + box.w * x; E.show(ctx, im, P, true, [0, 0, 640, 400]); ctx.save(); ctx.beginPath(); ctx.rect(X, box.y, box.x + box.w - X, box.h); ctx.clip(); E.show(ctx, im, P, true, [0, 400, 640, 400]); ctx.restore(); E.curtain(ctx, P, X);
      if (x > 0.2) L.pill(ctx, 'מה שהעין רואה', X - 12, box.y + 18, C.text, { align: 'right', h: 21, 'in': box }); if (x < 0.8) L.pill(ctx, 'תת-אדום קצר', X + 12, box.y + 18, C.b, { align: 'left', h: 21, 'in': box }); L.bar(ctx, box.x + 14, box.y + box.h - 14, 75 / P.k, 70, '#FFFFFF');
      var kel = T + 273, pk = 2898 / kel, sh = sunlit(2.2) / body(2.2, kel), part = sh * 400, Q = L.graph(ctx, sm ? { x: R.x, y: R.y, w: R.w, h: R.h } : { x: R.x, y: 0, w: R.w, h: gb }, { x: [0.4, 20], y: [0.01, 1e5], xlog: true, ylog: true, xt: [0.5, 1, 2, 5, 10, 20], yt: [], fx: function (v) { return String(v); }, xn: sm ? '' : 'אורך הגל, מיקרון', yn: sm ? '' : 'עוצמת האור', pad: sm ? [10, 20, 10, 20] : [14, low ? 22 : 30, 12, 40] }, C);
      ctx.save(); ctx.beginPath(); ctx.rect(Q.x0, Q.y0, Q.x1 - Q.x0, Q.y1 - Q.y0); ctx.clip(); [[0.4, 0.7, 'rgba(120,190,255,0.22)'], [2.1, 2.3, 'rgba(255,150,90,0.35)']].forEach(function (b) { ctx.fillStyle = b[2]; ctx.fillRect(Q.X(b[0]), Q.y0, Q.X(b[1]) - Q.X(b[0]), Q.y1 - Q.y0); });
      function path(f) { var o = [], u, y; for (u = 0.4; u <= 20; u *= 1.05) { y = f(u); if (y > 0.011 && y < 9e4) o.push([Q.X(u), Q.Y(y)]); } return o; } L.curve(ctx, path(sunlit), C.you, 2, [5, 4]); L.curve(ctx, path(function (u) { return body(u, 293); }), C.a, 2, [5, 4]); L.curve(ctx, path(function (u) { return body(u, kel); }), C.b, 3); ctx.restore();
      if (pk < 19) { var ym = body(pk, kel); K.dot(ctx, Q.X(pk), Q.Y(K.clamp(ym, 0.011, 9e4)), 5, C.b); if (!low) L.pill(ctx, 'השיא: ' + K.fmt(pk, 1) + ' מיקרון', Q.X(pk), Q.Y(K.clamp(ym, 0.011, 9e4)) - 15, C.b, { h: 19, 'in': { x: Q.x0, y: Q.y0, w: Q.x1 - Q.x0, h: Q.y1 - Q.y0 } }); }
      K.text(ctx, 'אור העין', Math.max(Q.X(0.53), Q.x0 + 3 + L.wide(ctx, 'אור העין', K.SMALL) / 2), low ? Q.y0 - 10 : Q.y1 - 10, '#9fd0ff', K.SMALL, 'center', true); K.text(ctx, '2.2', Q.X(2.2), Q.y1 - 10, '#ffb68a', K.SMALL, 'center', true);
      var how = part > 400 ? 'לא מורגש' : part >= 10 ? K.fmt(part, 0) + ' מ"ר' : part >= 0.95 ? K.fmt(part, 1) + ' מ"ר' : K.fmt(part, 2) + ' מ"ר';
      if (!sm) { L.legend(ctx, [[C.b, 'הלהבה'], [C.you, 'אור שמש שחוזר'], [C.a, 'קרקע ב-20°']], R.x + R.w - 12, gb + (low ? 10 : 16), R.x, C); L.rows(ctx, R.x + 14, gb + (low ? 50 : 66), R.w - 26, [['השיא של הלהבה', K.fmt(pk, 1) + ' מיקרון', C.b], ['אש שמכפילה את האור בפיקסל', how, part <= 400 ? C.c : C.muted]], C, low ? 21 : 27); K.text(ctx, low ? 'פיקסל של 20 מטר, בפס של 2.2 מיקרון' : 'פיקסל של 20 על 20 מטר, בפס של 2.2 מיקרון', R.x + R.w - 12, gb + (low ? 94 : 122), C.muted, K.SMALL, 'right', true); }
      say('גוף בחום של ' + T + ' מעלות זורח הכי חזק ב-<b>' + K.fmt(pk, 1) + '</b> מיקרון. ' + (part > 400 ? 'בפס של 2.2 מיקרון הוא לא מורגש ליד אור השמש.' : 'מספיקים <b>' + how.replace(' מ"ר', '</b> מ"ר') + ' בוערים כדי להכפיל את האור של פיקסל של 20 מטר.'));
    });
  });

  /* =====================================================================================
     2. The echo: what a surface does with a pulse that comes from the side.
     ===================================================================================== */
  var WAVES = { '3.1': 3.1, '5.5': 5.5, '24': 24 };
  Campus.sim('t6-echo', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), g = 2, w = '5.5', house = false, night = false, time = 0.62;
    var sg = L.log(api, { label: 'גובה הבליטות', min: 1, max: 60, value: 2, unit: 'מ"מ', format: function (v) { return E.n(v, v < 9.95 ? 1 : 0); }, onInput: function (v) { g = v; } }), cw = api.choice({ label: 'אורך הגל', options: ['3.1', '5.5', '24'].map(function (k) { return { value: k, label: k + ' ס"מ' }; }), value: w, onChange: function (v) { w = v; } }), th = api.toggle({ label: 'קיר של בית', value: false, onChange: function (v) { house = v; } }), tn = api.toggle({ label: 'לילה ועננים', value: false, onChange: function (v) { night = v; } });
    var say = L.say(api); api.note('מודל פשוט: פני שטח נחשבים חלקים כשהבליטות קטנות משמינית אורך הגל (חלקי קוסינוס הזווית, 35 מעלות). עוצמת ההד בסולם דציבל, כמו בתמונות של Sentinel-1.');
    api.onState(function (q) { if (q.g) { g = q.g; sg.set(q.g); } if (q.w) { w = String(q.w); cw.set(w); } if (q.house != null) { house = q.house; th.set(q.house); } if (q.night != null) { night = q.night; tn.set(q.night); } });
    L.alive(api, function (dt) { time = (time + dt * 0.24) % 1; });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), lam = WAVES[w], lim = lam * 10 / 8 / Math.cos(35 * D), r = g / lim, rough = 1 / (1 + Math.pow(1 / r, 2.2)), db = house ? 2 : -24 + 17.5 * rough, W = cv.w, H = cv.h, gy = H * (sm ? 0.66 : 0.7), x0 = W * (sm ? 0.44 : 0.42), sx = W * 0.1, sy = H * 0.12, dx = x0 - sx, dy = gy - sy, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, u = time; ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = night ? '#070b14' : '#12304d'; ctx.fillRect(0, 0, W, gy); if (night) { for (var q = 0; q < 40; q++) K.dot(ctx, L.rnd(q, 1) * W, L.rnd(q, 2) * gy * 0.42, 0.8, 'rgba(255,255,255,0.6)'); } else { K.dot(ctx, W * (sm ? 0.6 : 0.62), H * 0.12, sm ? 10 : 15, '#ffd66e'); }
      if (night) { ctx.fillStyle = 'rgba(150,164,186,0.55)'; [[0.3, 0.43, 1], [0.42, 0.4, 1.25], [0.56, 0.44, 1.1], [0.7, 0.41, 1.2], [0.84, 0.44, 1]].forEach(function (c) { [[0, 0, 1], [-0.7, 0.2, 0.7], [0.7, 0.2, 0.75]].forEach(function (b) { ctx.beginPath(); ctx.arc(W * c[0] + b[0] * 30 * c[2], H * c[1] + b[1] * 26, 21 * c[2] * b[2] * (sm ? 0.6 : 1), 0, 7); ctx.fill(); }); }); }
      /* the ground, its bumps drawn five times larger than the wave beside it */
      ctx.fillStyle = house ? '#434954' : r < 1 ? '#1d4a6d' : '#5b4c34'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, gy); var i, amp = Math.min(sm ? 7 : 11, g * (sm ? 0.3 : 0.5)); for (i = 0; i <= W; i += 4) ctx.lineTo(i, gy - amp * (0.5 + 0.5 * Math.sin(i * 0.19 + 2 * Math.sin(i * 0.043)) * Math.cos(i * 0.071)) + amp * 0.5); ctx.lineTo(W, gy); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      if (house) { var hx = x0 + (sm ? 26 : 46), hw = sm ? 44 : 78, hh = sm ? 46 : 84; L.rect(ctx, hx, gy - hh, hw, hh, '#b9a690'); ctx.fillStyle = '#8c5a44'; ctx.beginPath(); ctx.moveTo(hx - 6, gy - hh); ctx.lineTo(hx + hw / 2, gy - hh - (sm ? 16 : 28)); ctx.lineTo(hx + hw + 6, gy - hh); ctx.closePath(); ctx.fill(); }
      /* the satellite */
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(-0.5); ctx.fillStyle = '#d9b45a'; ctx.fillRect(-7, -8, 14, 16); ctx.fillStyle = '#4f79c9'; ctx.fillRect(-27, -3, 18, 6); ctx.fillRect(9, -3, 18, 6); ctx.fillStyle = '#dfe6ef'; ctx.fillRect(-15, 9, 30, 4); ctx.restore();
      var gold = 'rgba(255,207,107,', teal = 'rgba(110,220,190,'; function fronts(ax, ay, vx, vy, from, a, col, wd) { for (var k = 0; k < 4; k++) { var s = from - k * 9; if (s < 0) continue; var cx = ax + vx * s, cy = ay + vy * s, h = wd * (0.4 + 0.6 * Math.min(1, s / 120)); ctx.strokeStyle = col + a * (1 - k * 0.2) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx - vy * h, cy + vx * h); ctx.lineTo(cx + vy * h, cy - vx * h); ctx.stroke(); } }
      K.line(ctx, sx, sy, x0, gy, gold + '0.25)', 1.5, [5, 5]); var L1 = len, back = Math.pow(10, (db + 24) / 26) / 10; if (u < 0.42) fronts(sx, sy, ux, uy, u / 0.42 * L1, 0.95, gold, sm ? 16 : 26);
      else {
        var s = (u - 0.42) / 0.5 * L1, fade = Math.max(0, 1 - (u - 0.42) / 0.58 * 0.6);
        if (house) fronts(x0, gy, -ux, -uy, Math.min(s, L1), fade, teal, sm ? 15 : 24);      /* two bounces send the pulse back the way it came */
        else {
          var away = Math.min(s, (W - x0) / ux * 0.98); if (rough < 0.92) fronts(x0, gy, ux, -uy, away, fade * (1 - rough), gold, sm ? 16 : 26);
          if (rough > 0.05) { for (var a = -165; a <= -15; a += 15) { var c = Math.cos(a * D), n = Math.sin(a * D), e = 1 - 0.55 * Math.abs(Math.cos(a * D + (90 - 55) * D)); ctx.strokeStyle = teal + fade * rough * 0.75 * e + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x0, gy, Math.min(s, L1) * 0.96, (a - 6) * D, (a + 6) * D); ctx.stroke(); } }
          K.line(ctx, x0, gy, x0 - ux * L1 * 0.98, gy - uy * L1 * 0.98, teal + 0.6 * rough + ')', 1 + 3 * rough);
        }
      }
      if (house) { K.line(ctx, x0 - (sm ? 20 : 34), gy - (sm ? 32 : 50) * uy / ux * 0.72, x0, gy, gold + '0.9)', 2); K.line(ctx, x0, gy, hx, gy - (hx - x0) * uy / ux, gold + '0.9)', 2); K.arrow(ctx, hx, gy - (hx - x0) * uy / ux, hx - (sm ? 34 : 60) * ux, gy - (hx - x0) * uy / ux - (sm ? 34 : 60) * uy, '#6edcbe', 2.5); }
      else { var al = sm ? 46 : 84; K.arrow(ctx, x0, gy, x0 + ux * al * (1.05 - rough * 0.75), gy - uy * al * (1.05 - rough * 0.75), gold + '0.95)', 2.5); if (rough > 0.12) K.arrow(ctx, x0, gy, x0 - ux * al * rough, gy - uy * al * rough, '#6edcbe', 2.5); }
      /* the pixel */
      var shade = K.clamp((db + 26) / 30, 0.02, 1), bx = sm ? 48 : 92, px = W - bx - (sm ? 10 : 22), py = sm ? 34 : H * 0.23, v = Math.round(255 * Math.pow(shade, 0.8)); L.rect(ctx, px, py, bx, bx, 'rgb(' + v + ',' + v + ',' + v + ')', 'rgba(255,255,255,0.6)'); K.text(ctx, sm ? 'הפיקסל' : 'הפיקסל בתמונה', px + bx / 2, py - 11, C.text, K.SMALL, 'center', true); K.text(ctx, db < -19 ? 'שחור' : db < -13 ? 'כהה' : db < -4 ? 'אפור' : 'לבן בוהק', px + bx / 2, py + bx + 15, C.you, sm ? K.SMALL : K.LABEL, 'center', true);
      var ty = gy + (sm ? 20 : 30), name = house ? 'שתי קפיצות: מהקרקע אל הקיר, ומשם ישר בחזרה' : r < 0.7 ? 'חלק בעיני המכ"ם: הפולס קופץ הלאה' : r < 1.6 ? 'בין חלק למחוספס' : 'מחוספס: הפולס מתפזר, וחלק ממנו חוזר'; K.text(ctx, name, W / 2, ty, C.text, sm ? K.SMALL : K.LABEL, 'center', true); K.text(ctx, 'הגבול בין חלק למחוספס: ' + E.n(lim, lim < 9.95 ? 1 : 0) + ' מ"מ', W / 2, ty + (sm ? 21 : 30), C.muted, K.SMALL, 'center', true); if (night) L.pill(ctx, 'לילה, עננים, ושום דבר לא השתנה', W / 2, sm ? 16 : 22, C.c, { h: 21 });
      say((house ? 'הפולס קופץ פעמיים וחוזר ישר אל הלוויין. ' : r < 0.7 ? 'המשטח חלק בשביל גל של ' + w + ' ס"מ, וכמעט כל הפולס קופץ הלאה. ' : 'המשטח מחוספס, והפולס מתפזר לכל הכיוונים. ') + 'עוצמת ההד: ' + (db < 0 ? 'מינוס ' : '') + '<b>' + K.fmt(Math.abs(db), 0) + '</b> דציבל.');
    });
  });

  /* =====================================================================================
     3. A real flood under the clouds: Porto Alegre, 11 May 2024, against an ordinary day.
     ===================================================================================== */
  Campus.sim('t6-flood', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), t = -15, show = 'new', W = 480, H = 346, sheet = E.sheet(W, H), was = '', km = 0.0642 * 0.0642, hist = null, N = W * H, res = [0, 0, 0], im8 = null;
    var st = api.slider({ label: 'כהה מזה נחשב מים', min: -24, max: -6, step: 0.5, value: t, format: function (v) { return 'מינוס ' + E.n(-v, 1); }, onInput: function (v) { t = v; } }), cs = api.choice({ label: 'מה רואים', options: [{ value: 'eye', label: 'מצלמה' }, { value: 'radar', label: 'מכ"ם' }, { value: 'new', label: 'מים חדשים' }], value: show, onChange: function (v) { show = v; } });
    var say = L.say(api); api.note('פורטו אלגרה, ברזיל. המצלמה: Sentinel-2, 11 במאי 2024. המכ"ם: Sentinel-1 באותו יום, ושנה אחריו באותו מסלול, 12 במאי 2025, כיום רגיל. השטח: 31 על 22 ק"מ. המספרים בדציבל.');
    api.onState(function (q) { if (q.t != null) { t = q.t; st.set(q.t); } if (q.show) { show = q.show; cs.set(q.show); } });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.6, 0.6), sm = G[2], low = cv.low, A = G[0], R = G[1], r = E.read('see-radar', function () { api.redraw(); }), eye = S.shot('see-flood', function () { api.redraw(); }); ctx.clearRect(0, 0, cv.w, cv.h); var P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, W, H, 'fill', 0.45, 0.5); if (!r || !eye) { E.wait(ctx, A, C); return; }
      var i, a, b; if (!hist) { hist = [new Float32Array(52), new Float32Array(52)]; im8 = [new Uint8Array(N), new Uint8Array(N)]; for (i = 0; i < N; i++) { im8[0][i] = r.d[4 * i]; im8[1][i] = r.d[4 * (N + i)]; hist[0][Math.floor(im8[0][i] / 5)]++; hist[1][Math.floor(im8[1][i] / 5)]++; } }
      var key = t + show; if (was !== key) { was = key; var lim = (t + 30) / 35 * 255; res = [0, 0, 0]; for (i = 0; i < N; i++) { a = im8[0][i] < lim; b = im8[1][i] < lim; if (a) res[0]++; if (b) res[1]++; if (b && !a) res[2]++; var g = Math.min(255, im8[1][i] * 1.25), z = 4 * i; if (show === 'new' && b && !a) { sheet.d[z] = 60; sheet.d[z + 1] = 190; sheet.d[z + 2] = 255; } else if (show === 'new' && b) { sheet.d[z] = 24; sheet.d[z + 1] = 62; sheet.d[z + 2] = 120; } else { sheet.d[z] = sheet.d[z + 1] = sheet.d[z + 2] = g; } } sheet.done(); }
      if (show === 'eye') E.show(ctx, eye, P, true, [0, 346, 480, 346]); else E.show(ctx, sheet.c, P, true); L.pill(ctx, show === 'eye' ? 'מצלמה, 11 במאי 2024: רק עננים' : show === 'radar' ? 'מכ"ם, אותו היום' : 'כחול בהיר: מים שלא היו שם', P.box.x + P.box.w - 8, 18, show === 'eye' ? C.b : C.you, { align: 'right', h: 22 }); L.bar(ctx, P.box.x + 14, P.box.y + P.box.h - 14, 64.2 / P.k, 70, '#FFFFFF');
      var Q = L.graph(ctx, sm ? { x: R.x, y: R.y, w: R.w * 0.62, h: R.h } : { x: R.x, y: low ? 0 : 14, w: R.w, h: cv.h * 0.54 }, { x: [-26, 2], y: [0, 14], xt: sm ? [-20, -10, 0] : [-25, -20, -15, -10, -5, 0], fx: function (v) { return v ? '\u2212' + String(-v) : '0'; }, xn: sm ? '' : 'עוצמת ההד, דציבל', yn: sm ? '' : 'כמה פיקסלים', pad: sm ? [8, 6, 8, 20] : [14, 28, 12, 40] }, C), old = [], now = []; for (i = 5; i < 46; i++) { var d = -30 + (5 * i + 2) / 255 * 35; old.push([Q.X(d), Q.Y(Math.min(14, 100 * hist[0][i] / N))]); now.push([Q.X(d), Q.Y(Math.min(14, 100 * hist[1][i] / N))]); }
      ctx.fillStyle = 'rgba(60,190,255,0.12)'; ctx.fillRect(Q.x0, Q.y0, Q.X(t) - Q.x0, Q.y1 - Q.y0); L.curve(ctx, old, 'rgba(255,255,255,0.5)', 1.5, [4, 4]); L.curve(ctx, now, C.a, 2.5); K.line(ctx, Q.X(t), Q.y0, Q.X(t), Q.y1, C.you, 2.5);
      var A3 = res.map(function (v) { return v * km; });
      if (sm) { var X = R.x + R.w * 0.64, w = R.w * 0.36 - 8; K.text(ctx, 'מים חדשים', X + w, R.y + 22, C.muted, K.SMALL, 'right', true); K.text(ctx, L.num(A3[2]) + ' קמ"ר', X + w, R.y + 44, C.a, K.LABEL, 'right', true); K.text(ctx, 'ביום רגיל: ' + L.num(A3[0]), X + w, R.y + 70, C.muted, K.SMALL, 'right', true); }
      else { L.legend(ctx, [[C.a, 'בהצפה'], ['rgba(255,255,255,0.6)', 'ביום רגיל']], R.x + R.w - 12, cv.h * 0.54 + (low ? 14 : 32), R.x, C); L.rows(ctx, R.x + 14, cv.h * 0.54 + (low ? 42 : 68), R.w - 26, [['מים ביום רגיל', L.num(A3[0]) + ' קמ"ר'], ['מים בהצפה', L.num(A3[1]) + ' קמ"ר'], ['מים חדשים', L.num(A3[2]) + ' קמ"ר', C.a]], C, low ? 22 : 27); }
      say('כל מה שכהה ממינוס ' + E.n(-t, 1) + ' דציבל נחשב מים. ביום רגיל ' + L.num(A3[0]) + ' קמ"ר, ובהצפה ' + L.num(A3[1]) + '. מים חדשים: <b>' + L.num(A3[2]) + '</b> קמ"ר.');
    });
  });

  /* =====================================================================================
     4. An antenna that is built by flying.
     ===================================================================================== */
  Campus.sim('t6-aperture', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), LAM = 0.0555, a = 12.3, n = 12, h = 700, SEP = 24, cur = [], was = '';
    var sn = L.log(api, { label: 'קטע שמחברים', min: 12, max: 12000, value: 12, format: function (v) { return v < 995 ? E.n(v, 0) + ' מטר' : K.fmt(v / 1000, 1) + ' ק"מ'; }, onInput: function (v) { n = v; } }), sa = api.slider({ label: 'אורך האנטנה', min: 3, max: 15, step: 0.1, value: a, digits: 1, unit: 'מטר', onInput: function (v) { a = v; } }), ch = api.choice({ label: 'גובה', options: [{ value: '500', label: '500 ק"מ' }, { value: '700', label: '700 ק"מ' }, { value: '1000', label: '1,000 ק"מ' }], value: '700', onChange: function (v) { h = +v; } });
    var say = L.say(api); api.note('גל של 5.55 ס"מ ואנטנה של 12.3 מטר, כמו ב-Sentinel-1. שתי ספינות קטנות במרחק 24 מטר זו מזו. עיבוד מלא של כל ההדים, בלי רעש ובלי תנועה של הספינות.');
    api.onState(function (q) { if (q.n) { n = q.n; sn.set(q.n); } if (q.a) { a = q.a; sa.set(q.a); } if (q.h) { h = q.h; ch.set(String(q.h)); } });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), W = cv.w, H = cv.h, far = h * 1000 / Math.cos(33 * D), foot = LAM * far / a, use = Math.min(n, foot), res = use <= a ? foot : Math.max(a / 2, LAM * far / 2 / use), full = n >= foot * 0.999, top = H * (sm ? 0.5 : 0.52), x0 = W / 2; ctx.clearRect(0, 0, W, H);
      /* the flight: the ship stays inside the beam along the whole gold line */
      var y1 = sm ? 26 : 40, yg = top - (sm ? 16 : 26), scale = Math.min(W * 0.86 / 8000, W * 0.86 / (foot * 1.15)), half = foot / 2 * scale, hu = Math.max(use / 2 * scale, 1.5), k; ctx.fillStyle = '#123a5c'; ctx.fillRect(0, yg, W, sm ? 12 : 18); K.line(ctx, W * 0.03, y1, W * 0.97, y1, 'rgba(255,255,255,0.25)', 1.5); K.line(ctx, x0 - half, y1, x0 + half, y1, 'rgba(255,207,107,0.35)', 7); K.line(ctx, x0 - hu, y1, x0 + hu, y1, C.you, 7);
      ctx.save(); ctx.fillStyle = 'rgba(255,207,107,0.10)'; ctx.beginPath(); ctx.moveTo(x0 - hu, y1); ctx.lineTo(x0 + hu, y1); ctx.lineTo(x0, yg); ctx.closePath(); ctx.fill(); ctx.restore(); var m = Math.min(13, Math.max(1, Math.round(hu / 9))); for (k = 0; k < m; k++) { var X = m === 1 ? x0 : x0 - hu + 2 * hu * k / (m - 1); K.line(ctx, X, y1 + 4, x0, yg, 'rgba(255,207,107,0.35)', 1); ctx.fillStyle = '#d9b45a'; ctx.fillRect(X - 4, y1 - 4, 8, 8); ctx.fillStyle = '#4f79c9'; ctx.fillRect(X - 13, y1 - 1.5, 8, 3); ctx.fillRect(X + 5, y1 - 1.5, 8, 3); } K.dot(ctx, x0 - 3, yg, 3.5, '#ffffff'); K.dot(ctx, x0 + 3, yg, 3.5, '#ffffff');
      L.pill(ctx, 'הספינות בתוך האלומה לאורך ' + (foot < 995 ? E.n(foot, 0) + ' מטר' : K.fmt(foot / 1000, 1) + ' ק"מ') + ' של טיסה', x0, y1 - (sm ? 15 : 22), C.text, { h: 19 }); if (!sm) L.pill(ctx, 'מחברים ' + (use < 995 ? E.n(use, 0) + ' מטר' : K.fmt(use / 1000, 1) + ' ק"מ'), x0, y1 + 24, C.you, { h: 19 });
      /* what comes out: the line of the picture across the two ships */
      var P = L.graph(ctx, sm ? { x: 0, y: top + 4, w: W * 0.62, h: H - top - 4 } : { x: 0, y: top + 6, w: W * 0.58, h: H - top - 6 }, { x: [-60, 60], y: [0, 1.25], xt: [-40, -20, 0, 20, 40], fx: function (v) { return E.n(Math.abs(v)); }, xn: sm ? '' : 'מטרים לאורך הטיסה', yn: '', pad: sm ? [8, 6, 8, 20] : [16, 16, 14, 38] }, C), sinc = function (v) { v = v / res; if (Math.abs(v) < 1e-4) return 1; v = Math.sin(Math.PI * v) / Math.PI / v; return v; }, val = function (s) { var p = sinc(s - SEP / 2), q = sinc(s + SEP / 2); return p * p + q * q; }, pts = L.trace(P, val, -60, 60, 240), max = 0, v; for (v = -60; v <= 60; v += 0.5) max = Math.max(max, val(v)); pts = L.trace(P, function (s) { return val(s) / max; }, -60, 60, 240); L.area(ctx, pts, P.y1, 'rgba(110,170,255,0.10)'); L.curve(ctx, pts, C.a, 3); [-SEP / 2, SEP / 2].forEach(function (s) { K.line(ctx, P.X(s), P.y1, P.X(s), P.y1 - 9, '#FFFFFF', 3); });
      var two = val(0) / max < 0.8, R = sm ? { x: W * 0.64, w: W * 0.36 - 8, y: top + 16 } : { x: W * 0.6, w: W * 0.4 - 16, y: top + 22 }, rs = res < 995 ? E.n(res, res < 99.5 ? 1 : 0) + ' מטר' : K.fmt(res / 1000, 1) + ' ק"מ'; L.pill(ctx, two ? 'שתי ספינות' : 'כתם אחד', (P.x0 + P.x1) / 2, P.y0 + 12, two ? C.c : C.b, { h: 20 });
      if (sm) { K.text(ctx, 'הפרט הקטן ביותר', R.x + R.w, R.y + 8, C.muted, K.SMALL, 'right', true); K.text(ctx, rs, R.x + R.w, R.y + 31, two ? C.c : C.b, K.LABEL, 'right', true); K.text(ctx, 'חצי אנטנה: ' + K.fmt(a / 2, 1), R.x + R.w, R.y + 62, C.muted, K.SMALL, 'right', true); }
      else { L.rows(ctx, R.x, R.y, R.w, [['כתם האלומה על הקרקע', K.fmt(foot / 1000, 1) + ' ק"מ'], ['הפרט הקטן ביותר', rs, two ? C.c : C.b], ['חצי מאורך האנטנה', K.fmt(a / 2, 1) + ' מטר']], C, 28); K.text(ctx, full ? 'זה המקסימום: חצי מהאנטנה האמיתית,' : 'ככל שמחברים יותר הדים,', R.x + R.w, R.y + 100, C.muted, K.SMALL, 'right', true); K.text(ctx, full ? 'מכל גובה.' : 'רואים פרטים קטנים יותר.', R.x + R.w, R.y + 120, C.muted, K.SMALL, 'right', true); }
      say('האלומה מכסה <b>' + K.fmt(foot / 1000, 1) + '</b> ק"מ על הקרקע. אחרי חיבור ההדים, הפרט הקטן ביותר הוא <b>' + rs.replace(' ', '</b> ') + ', ורואים ' + (two ? 'שתי ספינות.' : 'כתם אחד.'));
    });
  });
})();
