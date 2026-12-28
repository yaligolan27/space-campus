/* Topic 4: the air on the way. The blue veil and its removal, a real month of clouds, a tower measured by its shadow, and the Sun at 10:30. */
(function () {
  'use strict';
  var K = window.ApolloKit, S = window.Sat3, L = window.Lab, E = window.Eye, D = L.D;

  /* =====================================================================================
     1. The veil of the air over the farm picture.
     ===================================================================================== */
  /* light that the air itself sends to the camera, and the share of the ground's light that gets through. t = dust and haze (optical depth) */
  var RAY = { blue: 0.155, green: 0.09, red: 0.045, nir: 0.017 };
  function air(k, t) { var m = E.band(k)[1] / 550, ta = t * Math.pow(m, -1.2), tr = RAY[k]; return { add: 0.381 * tr + 0.065 * ta, pass: Math.exp(-(0.5 * tr + 0.16 * ta) * 2.22) }; }
  Campus.sim('t4-haze', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), t = 0.3, fix = false, W = 560, H = 350, sheet = E.sheet(W, H), was = '', KEYS = ['blue', 'green', 'red', 'nir'], FIELD = [345, 183], dk = null;
    var s = api.slider({ label: 'אבק ואובך', min: 0, max: 1, step: 0.05, value: t, digits: 2, onInput: function (v) { t = v; } }), tg = api.toggle({ label: 'לתקן את האוויר', value: false, onChange: function (v) { fix = v; } });
    var say = L.say(api); api.note('הערכים של הקרקע אמיתיים (Sentinel-2), והאוויר מחושב במודל פשוט: פיזור של מולקולות, חזק פי 9 בכחול מאשר בתת-אדום, ועוד אבק. התיקון: מוצאים את הפיקסל הכהה ביותר, מניחים שהוא מחזיר רק אחוז אחד, ומחסירים את כל השאר.');
    api.onState(function (q) { if (q.t != null) { t = q.t; s.set(q.t); } if (q.fix != null) { fix = q.fix; tg.set(q.fix); } });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.58, 0.54), sm = G[2], low = cv.low, A = G[0], R = G[1], o = E.farm(function () { api.redraw(); }), v = {}; ctx.clearRect(0, 0, cv.w, cv.h); var P = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, W, H, 'fill', 0.82, 0.3); if (!o) { E.wait(ctx, A, C); return; }
      if (!dk) { dk = {}; KEYS.forEach(function (k) { dk[k] = E.at(o, k, 162, 21, 2); }); } KEYS.forEach(function (k) { var a = air(k, t), g = E.at(o, k, FIELD[0], FIELD[1], 3); v[k] = { g: g * a.pass, a: a.add, cut: a.add + (dk[k] - 0.01) * a.pass, true: g }; });
      if (was !== t + '/' + fix) { was = t + '/' + fix; E.fill(sheet, function (i, q) { ['red', 'green', 'blue'].forEach(function (k, j) { var a = v[k].a, p = v[k].g / v[k].true, x = o[k][i] * p + a - (fix ? v[k].cut : 0); q[j] = E.tone(x, 0.28); }); }); }
      E.show(ctx, sheet.c, P); E.mark(ctx, P.X(FIELD[0]), P.Y(FIELD[1]), C.you, 'שדה'); L.pill(ctx, fix ? 'אחרי תיקון' : 'מה שהמצלמה מקבלת', P.box.x + P.box.w - 8, 18, fix ? C.c : C.text, { align: 'right', h: 22 });
      var x = R.x + (sm ? 10 : 16), w = R.w - (sm ? 20 : 30), y0 = R.y + (sm ? 12 : low ? 18 : 34), rh = sm ? 21 : low ? 35 : 46, bw = w - (sm ? 92 : 0), ix = function (a, b) { return (a - b) / (a + b); };
      if (!sm) K.text(ctx, 'האור שמגיע מהשדה הירוק', x + w, y0 - 12, C.text, K.LABEL, 'right', true); var top = 0.3;
      KEYS.forEach(function (k, i) { var y = y0 + (sm ? 0 : low ? 10 : 16) + i * rh, a = Math.max(0, v[k].a - (fix ? v[k].cut : 0)), g = Math.max(0, v[k].g - (fix ? Math.max(0, v[k].cut - v[k].a) : 0)), sc = k === 'nir' ? 0.7 : top, X1 = x + bw, wg = bw * Math.min(1, g / sc), wa = bw * Math.min(1, a / sc); if (sm) X1 = x + w - 92; K.text(ctx, E.band(k)[2], x + w, sm ? y + 4 : y, E.band(k)[3], K.SMALL, 'right', true); var yb = sm ? y - 3 : y + 12, hb = sm ? 13 : 12; L.rect(ctx, x, yb, X1 - x, hb, 'rgba(255,255,255,0.06)'); L.rect(ctx, X1 - wg, yb, wg, hb, E.band(k)[3]); L.rect(ctx, X1 - wg - wa, yb, wa, hb, 'rgba(235,240,250,0.85)'); if (!sm) K.text(ctx, a > 0.0005 ? E.pct(a / (a + g)) + ' מהאוויר' : 'רק מהקרקע', x, y, C.muted, K.SMALL, 'left', true); });
      var Y = y0 + 4 * rh + (sm ? 6 : low ? 14 : 26); L.legend(ctx, [['#5fd584', 'מהקרקע'], ['rgba(235,240,250,0.85)', 'מהאוויר עצמו']], x + w, Y, x, C); var bl = v.blue.a / (v.blue.a + v.blue.g), nT = ix(v.nir.true, v.red.true), nM = fix ? ix(v.nir.g + v.nir.a - v.nir.cut, v.red.g + v.red.a - v.red.cut) : ix(v.nir.g + v.nir.a, v.red.g + v.red.a); 
      if (sm) L.rows(ctx, x, Y + 22, w, [['מדד הצמחייה: נמדד מול אמיתי', K.fmt(nM, 2) + ' מול ' + K.fmt(nT, 2), Math.abs(nM - nT) < 0.03 ? C.c : C.b]], C); else L.rows(ctx, x, Y + (low ? 22 : 32), w, [['מדד הצמחייה שנמדד', K.fmt(nM, 2), Math.abs(nM - nT) < 0.03 ? C.c : C.b], ['המדד האמיתי', K.fmt(nT, 2)]], C, low ? 20 : 25);
      say(fix ? 'אחרי התיקון המדד הוא <b>' + K.fmt(nM, 2) + '</b>, קרוב לאמיתי, ' + K.fmt(nT, 2) + '.' : 'בכחול, <b>' + E.pct(bl) + '</b> מהאור שמגיע מהשדה הוא בכלל אור של האוויר. המדד שנמדד: ' + K.fmt(nM, 2) + ', והאמיתי: ' + K.fmt(nT, 2) + '.');
    });
  });

  /* =====================================================================================
     2. A real month of clouds: July 2023 from MODIS on Terra. Share of cloud over the middle of each picture.
     ===================================================================================== */
  var SKY = { nile: ['הדלתא של הנילוס', 0, [2, 1, 3, 11, 76, 16, 18, 11, 17, 4, 5, 0, 1, 1, 3, 1, 20, 1, 1, 20, 1, 2, 1, 0, 3, 1, 3, 1, 2, 1]], kansas: ['קנזס', 1, [0, 1, 0, 1, 99, 100, 100, 88, 2, 40, 3, 1, 99, 7, 0, 1, 1, 6, 44, 58, 100, 0, 0, 1, 39, 13, 1, 56, 1, 0]], paris: ['פריז', 2, [95, 90, 60, 94, 90, 67, 72, 0, 99, 68, 2, 89, 100, 20, 90, 90, 68, 13, 92, 96, 46, 88, 100, 90, 100, 63, 100, 100, 100, 91]], delhi: ['דלהי, במונסון', 3, [100, 100, 100, 87, 100, 100, 100, 100, 100, 96, 90, 100, 100, 100, 100, 99, 100, 100, 98, 57, 84, 100, 88, 66, 100, 100, 100, 97, 100, 100]] };
  Campus.sim('t4-clouds', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), p = 'kansas', n = 5, f = 0;
    var cp = api.choice({ label: 'מקום', options: Object.keys(SKY).map(function (k) { return { value: k, label: SKY[k][0].split(',')[0].replace('הדלתא של הנילוס', 'הנילוס') }; }), value: p, onChange: function (v) { p = v; } }), sn = api.slider({ label: 'הלוויין עובר כל', min: 1, max: 16, step: 1, value: n, digits: 0, unit: 'ימים', onInput: function (v) { n = v; f = Math.min(f, n - 1); } }), sf = api.slider({ label: 'היום הראשון', min: 1, max: 5, step: 1, value: 1, digits: 0, onInput: function (v) { f = Math.min(v, n) - 1; } });
    var say = L.say(api); api.note('צילומים אמיתיים, אחד ליום, 1 עד 30 ביולי 2023 (MODIS בלוויין Terra). יום נחשב נקי כשעננים מכסים עד חמישית מהאזור שבמרכז.');
    api.onState(function (q) { if (q.p) { p = q.p; cp.set(q.p); } if (q.n) { n = q.n; sn.set(q.n); } if (q.f != null) { f = q.f; sf.set(q.f + 1); } });
    api.onDraw(function () {
      var ctx = cv.ctx, sm = L.small(cv), im = S.shot('see-days', function () { api.redraw(); }), q = SKY[p], cols = sm ? 6 : 8, rows = Math.ceil(30 / cols), bot = sm ? 62 : 96, cw = Math.min((cv.w - 10) / cols, (cv.h - bot - (sm ? 2 : 34)) / rows / 0.75), ch = cw * 0.75, x0 = cv.w - (cv.w - cols * cw) / 2, y0 = sm ? 2 : 32, i, ok = 0, all = 0, clear = 0, gap = 0, long = 0; ctx.clearRect(0, 0, cv.w, cv.h); if (!im) { E.wait(ctx, L.all(cv), C); return; }
      if (!sm) K.text(ctx, q[0] + ', יולי 2023: צילום אחד לכל יום', cv.w - 14, 14, C.text, K.LABEL, 'right', true);
      for (i = 0; i < 30; i++) {
        var x = x0 - (i % cols + 1) * cw, y = y0 + Math.floor(i / cols) * ch, on = i >= f && (i - f) % n === 0, good = q[2][i] <= 20; if (good) clear++; if (on) { all++; if (good) { ok++; long = Math.max(long, gap); gap = 0; } } gap++;
        ctx.save(); ctx.globalAlpha = on ? 1 : 0.26; ctx.drawImage(im, (i % 10) * 80, q[1] * 180 + Math.floor(i / 10) * 60, 80, 60, x + 2, y + 2, cw - 4, ch - 4); ctx.restore(); if (on) { ctx.save(); ctx.strokeStyle = good ? C.c : C.b; ctx.lineWidth = sm ? 2 : 3; ctx.strokeRect(x + 2, y + 2, cw - 4, ch - 4); ctx.restore(); } L.pill(ctx, String(i + 1), x + cw - 5, y + (sm ? 11 : 14), '#FFFFFF', { align: 'right', h: sm ? 14 : 17, font: sm ? '10px sans-serif' : undefined });
      }
      long = Math.max(long, gap); var Y = y0 + rows * ch + (sm ? 14 : 20), w = sm ? cv.w - 24 : (cv.w - 90) / 2, share = clear / 30, wait = share > 0 ? n / share : 0; L.meter(ctx, sm ? 12 : cv.w - 28 - w, Y, w, 'תמונות נקיות מתוך ' + all + ' מעברים', String(ok), ok / Math.max(1, all), ok ? C.c : C.b, C); L.meter(ctx, sm ? 12 : 28, sm ? Y + 30 : Y, w, 'בממוצע, תמונה נקייה כל', wait ? (E.n(wait, 1) === '1' ? 'יום' : E.n(wait, wait < 9.95 ? 1 : 0) + ' ימים') : 'לא היה יום נקי', wait ? wait / 30 : 1, wait && wait <= 10 ? C.c : C.b, C, 10 / 30);
      if (!sm) K.text(ctx, 'ימים נקיים בחודש: ' + clear + ' מתוך 30', cv.w / 2, Y + 48, C.muted, K.SMALL, 'center', true);
      say(q[0] + ': ' + all + ' מעברים, ' + (ok ? 'ומהם <b>' + ok + '</b> תמונות נקיות. ' : 'ו<b>אף תמונה</b> לא יצאה נקייה. ') + (wait ? 'בממוצע תמונה נקייה כל <b>' + E.n(wait, wait < 9.95 ? 1 : 0) + '</b> ימים.' : 'בכל החודש לא היה יום נקי.'));
    });
  });

  /* =====================================================================================
     3. How tall is a tower that is seen from above.
     ===================================================================================== */
  var TOWERS = { jacinto: { pic: 'see-shadow', base: [420, 270], start: [330, 222], el: 45.5, h: 172.9, name: 'אנדרטה ליד יוסטון', by: 'אנדרטת סן חסינטו בטקסס, 14.9.2022' }, dc: { pic: 'see-tower', base: [347, 232], start: [290, 168], el: 52.4, h: 169, name: 'וושינגטון', by: 'אנדרטת וושינגטון, 1.9.2023' } };
  Campus.sim('t4-shadow', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.6), k = 'jacinto', tip = TOWERS.jacinto.start.slice(), box = null, W = 720, H = 480;
    var ch = api.choice({ label: 'המגדל', options: Object.keys(TOWERS).map(function (q) { return { value: q, label: TOWERS[q].name }; }), value: k, onChange: function (v) { if (v !== k) tip = TOWERS[v].start.slice(); k = v; } });
    var say = L.say(api); api.note('צילומי אוויר אמיתיים (USDA NAIP), חצי מטר לפיקסל. גובה השמש חושב מהתאריך ומהכיוון של הצל. הגובה הרשמי מופיע כשהמדידה שלכם קרובה.');
    api.onState(function (q) { if (q.k) { ch.set(q.k); tip = TOWERS[k].start.slice(); } if (q.tip) tip = q.tip.slice(); }); api.keeps(function () { return tip; }, function (v) { tip = v; });      /* the point that a hand drags goes along to the whole screen */
    api.grab(cv, [{ at: function () { return box ? [box.X(tip[0]), box.Y(tip[1])] : null; }, set: function (x, y) { if (box) tip = [box.PX(K.clamp(x, box.box.x + 4, box.box.x + box.box.w - 4)), box.PY(K.clamp(y, box.box.y + 4, box.box.y + box.box.h - 4))]; api.redraw(); }, r: 28 }], { hint: 'גררו לקצה הצל' });
    api.onDraw(function () {
      var ctx = cv.ctx, G = L.split(cv, 0.62, 0.6), sm = G[2], low = cv.low, A = G[0], R = G[1], q = TOWERS[k], im = S.shot(q.pic, function () { api.redraw(); }); ctx.clearRect(0, 0, cv.w, cv.h); box = E.place(sm ? A : { x: 0, y: 0, w: A.w - 6, h: cv.h }, W, H, 'fill', k === 'dc' ? 0.4 : 0.35, k === 'dc' ? 0.15 : 0.35); if (!im) { E.wait(ctx, A, C); return; } E.show(ctx, im, box);
      var len = Math.hypot(tip[0] - q.base[0], tip[1] - q.base[1]) * 0.5, tall = len * Math.tan(q.el * D), close = Math.abs(tall / q.h - 1) < 0.035, X = box.X(tip[0]), Y = box.Y(tip[1]), bx = box.X(q.base[0]), by = box.Y(q.base[1]); K.line(ctx, bx, by, X, Y, 'rgba(0,0,0,0.6)', 5); K.line(ctx, bx, by, X, Y, C.you, 2.5); K.dot(ctx, bx, by, 5, C.a); E.mark(ctx, X, Y, C.you, K.fmt(len, 0) + ' מטר', false, box.box); L.bar(ctx, box.box.x + 14, box.box.y + box.box.h - 14, 0.5 / box.k, 70, '#FFFFFF');
      /* the triangle of the tower, the shadow and the ray of the Sun */
      var gy = sm ? R.y + R.h - 34 : R.y + R.h * (low ? 0.55 : 0.6), gx = R.x + R.w - (sm ? 128 : 40), sc = sm ? Math.min(0.56, (gy - R.y - 24) / 190) : Math.min((R.w - 100) / 200, (gy - (low ? 48 : 56)) / 190), x2 = gx - len * sc, th = tall * sc; K.line(ctx, sm ? R.x + 8 : R.x + 10, gy, R.x + R.w - 8, gy, '#5d7a4d', 3); K.line(ctx, gx, gy, x2, gy, '#0a0d12', 7); K.line(ctx, gx, gy, x2, gy, C.you, 2.5); K.line(ctx, gx, gy, gx, gy - th, C.a, sm ? 4 : 6); K.line(ctx, gx, gy - th, x2, gy, 'rgba(255,214,110,0.8)', 1.5, [5, 4]); K.arrow(ctx, gx + (sm ? 30 : 28) * Math.cos(q.el * D), gy - th - (sm ? 30 : 28) * Math.sin(q.el * D), gx + 5, gy - th - 5, '#ffd66e', 2);
      ctx.save(); ctx.strokeStyle = '#ffd66e'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x2, gy, 24, -q.el * D, 0); ctx.stroke(); ctx.restore();
      if (sm) { var tx = R.x + R.w - 8; K.text(ctx, 'גובה המגדל', tx, R.y + 16, C.muted, K.SMALL, 'right', true); K.text(ctx, K.fmt(tall, 0) + ' מטר', tx, R.y + 36, close ? C.c : C.a, K.LABEL, 'right', true); K.text(ctx, 'צל ' + K.fmt(len, 0) + ' מטר, שמש בגובה ' + K.fmt(q.el, 1) + ' מעלות', cv.w / 2, R.y + R.h - 14, C.text, K.SMALL, 'center', true); }
      else { K.text(ctx, 'השמש בגובה ' + K.fmt(q.el, 1) + ' מעלות', R.x + R.w - 14, 22, '#ffd66e', K.SMALL, 'right', true); K.text(ctx, 'צל: ' + K.fmt(len, 0) + ' מטר', (gx + x2) / 2, gy + 20, C.you, K.SMALL, 'center', true); L.rows(ctx, R.x + 14, gy + (low ? 44 : 58), R.w - 28, [['גובה = צל כפול ' + K.fmt(Math.tan(q.el * D), 2), K.fmt(tall, 0) + ' מטר', close ? C.c : C.a]], C); K.text(ctx, close ? 'הגובה הרשמי: ' + E.n(q.h, 1) + ' מטר' : 'גררו את הנקודה עד קצה הצל', R.x + R.w - 14, gy + (low ? 65 : 90), close ? C.c : C.muted, K.SMALL, 'right', true); K.text(ctx, low ? q.by.split(',')[0] : q.by, R.x + R.w - 14, cv.h - 12, C.muted, K.SMALL, 'right', true); }
      say('צל של ' + K.fmt(len, 0) + ' מטר, והשמש בגובה ' + K.fmt(q.el, 1) + ' מעלות: המגדל בגובה <b>' + K.fmt(tall, 0) + '</b> מטר.' + (close ? ' הגובה הרשמי: ' + E.n(q.h, 1) + '.' : ''));
    });
  });

  /* =====================================================================================
     4. The same village at the same hour, in other months: why the clock of the orbit matters.
     ===================================================================================== */
  var MON = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  Campus.sim('t4-season', function (host, api) {
    var C = api.colors, cv = L.canvas(api, 0.62), la = 32, m = 12, h = 10.5;
    var sm1 = api.slider({ label: 'חודש', min: 1, max: 12, step: 1, value: m, format: function (v) { return MON[Math.round(v) - 1]; }, onInput: function (v) { m = v; } }), sl = api.slider({ label: 'קו רוחב', min: -60, max: 60, step: 1, value: la, format: function (v) { return Math.abs(v) + ' ' + (v >= 0 ? 'צפון' : 'דרום'); }, onInput: function (v) { la = v; } }), chh = api.choice({ label: 'שעה מקומית', options: [{ value: '8', label: '8:00' }, { value: '10.5', label: '10:30' }, { value: '13.5', label: '13:30' }], value: '10.5', onChange: function (v) { h = +v; } });
    var say = L.say(api), view = L.view(api, cv, { yaw: -70, pitch: 40, dist: 22, fov: 34, at: [0, 0, -1], upz: 1, min: 8, max: 88 }); api.note('השעה היא שעת השמש במקום. האור על הקרקע חושב מגובה השמש בלבד, בלי אוויר ובלי עננים. אפשר לסובב את הכפר.');
    api.onState(function (q) { if (q.m) { m = q.m; sm1.set(q.m); } if (q.la != null) { la = q.la; sl.set(q.la); } if (q.h) { h = q.h; chh.set(String(q.h)); } });
    S.shot('village-ground', api.redraw); S.shot('village-skins', api.redraw);
    api.onDraw(function () {
      if (S.hasGL() && (!S.shot('village-ground') || !S.shot('village-skins'))) cv.ctx.canvas.waits = true;
      var ctx = cv.ctx, G = L.split(cv, 0.56, 0.58), sm = G[2], low = cv.low, A = G[0], R = G[1], cam = view(A, { dist: A.w < A.h ? 30.5 : 25 }), day = (m - 0.5) * 30.44, el = E.sun(la, day, h), d = 23.44 * Math.sin((day - 80.5) / 365.25 * 2 * Math.PI) * D, H = (h - 12) * 15 * D, az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(la * D) - Math.tan(d) * Math.cos(la * D)) + Math.PI, up = Math.max(0, Math.sin(el * D)); ctx.clearRect(0, 0, cv.w, cv.h);
      S.draw(ctx, { cam: cam, items: E.town(), sun: el > 0.5 ? [Math.cos(el * D) * Math.sin(az), Math.cos(el * D) * Math.cos(az), Math.sin(el * D)] : [0, 0, 1], shine: 0.15, amb: el > 0.5 ? 0.3 : 0.12, shadow: el > 0.5 ? 9.5 : 0, around: [0, 0, 0] }); if (!sm) L.pill(ctx, 'קו רוחב ' + Math.abs(la) + ' ' + (la >= 0 ? 'צפון' : 'דרום') + ', ' + MON[m - 1], A.x + A.w / 2, 18, C.text, { h: 22 });
      var P = L.graph(ctx, sm ? { x: R.x, y: R.y, w: R.w, h: R.h } : low ? { x: R.x + 4, y: 0, w: R.w - 8, h: cv.h - 70 } : { x: R.x + 4, y: 34, w: R.w - 12, h: cv.h * 0.54 }, { x: [0.5, 12.5], y: [0, 90], xt: [1, 4, 7, 10], yt: sm || low ? [0, 30, 60, 90] : [0, 15, 30, 45, 60, 75, 90], fx: function (v) { return MON[v - 1]; }, fy: function (v) { return v + '°'; }, yn: sm ? '' : 'גובה השמש מעל האופק', pad: sm ? [36, 8, 12, 20] : [40, 26, 12, 26] }, C);
      [8, 10.5, 13.5].forEach(function (z) { L.curve(ctx, L.trace(P, function (v) { return Math.max(0, E.sun(la, (v - 0.5) * 30.44, z)); }, 0.5, 12.5, 80), z === h ? C.you : 'rgba(255,255,255,0.22)', z === h ? 3 : 1.5, z === h ? null : [4, 4]); }); K.line(ctx, P.x0, P.Y(20), P.x1, P.Y(20), 'rgba(255,141,122,0.6)', 1.5, [6, 4]); if (!sm) K.text(ctx, 'מתחת ל-20 מעלות כמעט לא מצלמים', P.x1 - 4, P.Y(20) + 12, '#ff8d7a', K.SMALL, 'right', true); K.dot(ctx, P.X(m), P.Y(Math.max(0, el)), 6, C.you);
      var sh = el > 1 ? 10 / Math.tan(el * D) : 999; if (!sm) L.rows(ctx, R.x + 14, low ? cv.h - 56 : cv.h * 0.54 + 66, R.w - 28, [['גובה השמש', el > 0 ? K.fmt(el, 0) + ' מעלות' : 'מתחת לאופק', C.you], ['צל של בית בגובה 10 מטר', sh < 200 ? K.fmt(sh, 0) + ' מטר' : 'ארוך מאוד'], ['אור על הקרקע, מול שמש בזנית', E.pct(up)]], C, low ? 21 : 26); else L.pill(ctx, el > 0 ? 'גובה השמש ' + K.fmt(el, 0) + ' מעלות' : 'השמש מתחת לאופק', A.x + A.w - 8, A.y + 16, C.you, { align: 'right', h: 21 });
      say(el > 0 ? 'השמש בגובה <b>' + K.fmt(el, 0) + '</b> מעלות. הקרקע מקבלת <b>' + K.fmt(100 * up, 0) + '%</b> מהאור של שמש מעל הראש, ובית של 10 מטר מטיל צל של ' + (sh < 200 ? K.fmt(sh, 0) : 'מאות') + ' מטר.' : 'השמש מתחת לאופק. אין מה לצלם.');
    });
  });
})();
