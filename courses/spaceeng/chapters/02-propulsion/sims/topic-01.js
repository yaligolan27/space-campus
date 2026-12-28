/* Chapter 2, topic 1: how a rocket pushes with nothing to push against.
   The jobs of propulsion, and impulse. The throwing cart (momentum) and thrust from mass flow and exhaust speed: c1-topic-01.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02;

  /* =====================================================================================
     1. The jobs of propulsion in the life of a satellite: a real photograph of every job, and under it two rulers. On one stands how much the job changes the speed, beside speeds that everybody knows; on the
     other the force it needs, beside the weight of things that everybody knows. The pictures: tools/figures3d/photos.py, `jobs` and `things`.
     ===================================================================================== */
  /* n = the job on its photograph, s = on the slider; v = the change of speed, from and to (m/s); f = the force, from and to (N); y = in one year; say = in words; pic = its photograph, see = what it shows,
     at = the point of it that stays in the middle when it is cut (shares of its width and height) */
  var JOBS = [
    { n: 'שיגור למסלול נמוך', s: 'שיגור', v: [9300, 9700], f: [1e6, 4e7], pic: 'launch', at: [0.5, 0.55], see: 'Artemis I, 2022', say: 'המשגר עושה את זה בכ-10 דקות, ושורף בהן את רוב הדלק של המשימה כולה.' },
    { n: 'הדרך אל GEO', s: 'הדרך אל GEO', v: [1500, 1800], f: [0.2, 500], pic: 'rise', at: [0.5, 0.43], see: 'Intelsat VI עם מנוע חדש, 1992', say: 'מנוע של כמה מאות ניוטונים מסיים תוך ימים. מנוע חשמלי חלש מגיע לאותו מקום אחרי חודשים.' },
    { n: 'תיקון אחרי ההפרדה', s: 'תיקון מסלול', v: [5, 50], f: [1, 25], pic: 'free', at: [0.5, 0.3], see: 'Palapa B1 יוצא ממעבורת החלל, 1983', say: 'המשגר אף פעם לא מדויק לגמרי. כמה דחיפות קטנות מביאות את הלוויין למסלול שתכננו.' },
    { n: 'שמירה על המקום ב-GEO', s: 'שמירה ב-GEO', v: [45, 55], f: [0.05, 25], y: true, pic: 'stay', at: [0.5, 0.41], see: 'הדמיה, מול צילום של כדור הארץ מ-GEO', say: 'השמש והירח מסיטים את המסלול, ולאורך כל השנה מחזירים אותו. לזה הולך רוב הדלק של לוויין תקשורת שכבר הגיע למקומו.' },
    { n: 'שמירה על הגובה', s: 'שמירה על הגובה', v: [1, 100], f: [0.01, 25], y: true, pic: 'drag', at: [0.52, 0.62], see: 'Dragon מרימה את תחנת החלל, 2025', say: 'האוויר הדליל מאט את הלוויין והוא יורד. בגובה 800 ק"מ כמעט לא מרגישים את זה, ובגובה 400 ק"מ צריך לתקן הרבה.' },
    { n: 'התחמקות מהתנגשות', s: 'התחמקות', v: [0.1, 1], f: [0.01, 25], pic: 'dodge', at: [0.56, 0.52], see: 'הנזק לתחנת מיר מהתנגשות ב-1997', say: 'דחיפה קטנה כמה שעות מראש. עד המפגש היא מזיזה את הלוויין בקילומטרים.' },
    { n: 'סיבוב הלוויין', s: 'סיבוב הלוויין', v: [0.01, 0.5], f: [0.001, 10], pic: 'turn', at: [0.5, 0.42], see: 'Dragon ליד תחנת החלל, 2023', say: 'מנועים קטנים מסובבים את הלוויין ועוצרים אותו. זו בקרת המצב, והמסלול כמעט לא משתנה.' },
    { n: 'פינוי בסוף החיים', s: 'פינוי', v: [10, 200], f: [0.05, 500], pic: 'burn', at: [0.55, 0.6], see: 'Cygnus נשרפת באטמוספרה, 2014', say: 'במסלול נמוך מאטים, והלוויין יורד ונשרף באטמוספרה. ב-GEO מספיקים כ-11 מ\'/ש כדי לעלות אל מסלול קברות.' }
  ];
  /* a ruler: its name, short and long; its two ends (powers of ten); the unit; what stands on it: how much, which picture of `things`, its name, and its full name for when the job reaches it */
  var SPEED = { t: ['שינוי המהירות', 'שינוי המהירות, לצד מהירויות מוכרות'], lo: -2, hi: 3.99, u: 'מ\'/ש', on: [[0.1, 0, 'צב'], [1.4, 1, 'הליכה'], [30, 2, 'מכונית'], [250, 3, 'מטוס', 'מטוס נוסעים'], [1600, 4, 'חללית', 'חללית סביב הירח'], [7600, 5, 'לוויין', 'לוויין במסלול']] },
      FORCE = { t: ['הכוח', 'הכוח, לצד משקלים מוכרים'], lo: -3, hi: 7.6, u: 'ניוטון', on: [[0.002, 6, 'דבורה'], [0.05, 7, 'דף נייר'], [1, 8, 'תפוח'], [40, 0, 'צב'], [15000, 2, 'מכונית'], [3.5e6, 3, 'מטוס', 'מטוס ג\'מבו']] };
  Campus.sim('t1-jobs', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, C = api.colors, cv = L.canvas(api, K.narrow() ? 0.9 : 0.62), F = 'px "Noto Sans Hebrew", sans-serif', sel = 0, next = -1, now = null, hot = null, album = H.album(api, cv, 'job');
    var sl = api.slider({ label: 'העבודה', min: 0, max: JOBS.length - 1, step: 1, value: 0, format: function (v) { return JOBS[Math.round(v)].s; }, onInput: function (v) { sel = Math.round(v); } });
    var out = api.readout();
    api.note('אלה טווחים טיפוסיים. כל קו קטן על הסרגל גדול פי 10 מהקודם. המהירויות בקירוב, במטרים לשנייה: צב 0.1, הליכה 1.4, מכונית 30, מטוס נוסעים 250, חללית סביב הירח 1,600, לוויין במסלול נמוך 7,600. המשקלים בקירוב: דבורה 0.2 גרם, דף נייר 5 גרם, תפוח 100 גרם, צב 4 ק"ג, מכונית 1.5 טון, מטוס ג\'מבו עמוס 350 טון.');
    api.onState(function (s) { if (s.sel != null) sl.set(s.sel); });
    api.drag(cv, { tap: true, start: function (x, y) { if (hot && x >= hot.x && x <= hot.x + hot.w && y <= hot.y + hot.h) sl.set((sel + 1) % JOBS.length); return false; } });
    api.loop(function (dt) {
      if (!now) return; var u = 1 - Math.exp(-Math.min(dt, 0.05) / 0.16), go = false; goal().forEach(function (v, k) { var d = v - now[k]; if (Math.abs(d) > 0.004) { now[k] += d * u; go = true; } else now[k] = v; });
      if (album.step(dt)) go = true; if (go) api.redraw();
    });
    /* what glides from job to job: the ends of the two ranges, and how bright everything on the rulers is */
    function goal() {
      var j = JOBS[sel], out = [], ends = [j.v, j.f]; ends.forEach(function (r) { out.push(Math.log10(r[0]), Math.log10(r[1])); });
      [SPEED, FORCE].forEach(function (g, i) {
        var a = Math.log10(ends[i][0]), b = Math.log10(ends[i][1]), far = g.on.map(function (t) { var x = Math.log10(t[0]); return Math.max(a - x, x - b, 0); }), near = Math.min.apply(null, far);
        far.forEach(function (d) { out.push(d < 0.1 || d === near && near > 0.1 ? 1 : 0); });
      }); return out;
    }
    function num(v) { return v >= 1e6 ? K.fmt(v / 1e6, 0) : K.fmt(v, v < 0.01 ? 3 : v < 0.1 ? 2 : v < 1 ? 1 : 0); }
    function range(r, u) { return num(r[0]) + ' עד ' + num(r[1]) + (r[1] >= 1e6 ? ' מיליון ' : ' ') + u; }
    /* Where everything stands: in a wide place the photograph stands beside the rulers, with its words under it; else above them, with its words on it. */
    function place() {
      var w = cv.w, h = cv.h, side = w / h >= 1.5, f = K.clamp(Math.round(Math.min(w / 31, h / 23)), 12, 16), t = { side: side, f: f }, P, x0, wr, y0, hr;
      if (side) { var pw = Math.round(w * (w < 520 ? 0.41 : 0.45)); P = { x: w - pw - 2, y: 2, w: pw, h: Math.min(h - f * 4.2, pw * 1.12) }; x0 = 4; wr = P.x - 16 - x0; hr = h / 2; y0 = 0; }
      else { hr = K.clamp(h * 0.232, f * 2.55 + 2 * 17, 168); P = { x: 0, y: 0, w: w, h: Math.round(h - 2 * hr - f * 0.5) }; x0 = w > 700 ? 14 : 8; wr = w - 2 * x0; y0 = P.h + f * 0.5; }
      t.P = P; t.rows = [SPEED, FORCE].map(function (g, i) { return { g: g, x: x0, y: y0 + i * hr, w: wr, h: hr }; });
      /* the pictures on the rulers are as large as the row and the gaps between them allow */
      var r = 60; t.rows.forEach(function (q) { var k = 0, i, g = q.g, m; for (; k < 4; k++) { m = unit(q, r); for (i = 1; i < g.on.length; i++) r = Math.min(r, Math.log10(g.on[i][0] / g.on[i - 1][0]) * m * 0.62); } r = Math.min(r, (q.h - f * (wr > 480 ? 4 : 2.95) - 9) / 2); });
      t.r = Math.max(9, r); t.val = wr > 480;
      if (side) { var need = 2 * t.r + 9 + f * (t.val ? 4 : 2.95), gap = K.clamp((h - 2 * need) / 3, 6, 60); y0 = Math.max(0, (Math.min(h, P.h + f * 3.4) - 2 * need - gap) / 2); t.rows.forEach(function (q, i) { q.y = y0 + i * (need + gap); q.h = need; }); }
      t.long = t.rows.every(function (q, i) { return JOBS.every(function (j) { return L.wide(cv.ctx, q.g.t[1], '600 ' + f + F) + L.wide(cv.ctx, words(j, i), '700 ' + f + F) + 14 < q.w; }); }); return t;
    }
    function unit(q, r) { var g = q.g, last = Math.log10(g.on[g.on.length - 1][0]); return Math.min((q.w - r - 6) / (g.hi - g.lo), (q.w - 2 * r) / (last - g.lo)); }      /* pixels for every power of ten */
    function words(j, i) { return range(i ? j.f : j.v, i ? FORCE.u : SPEED.u) + (j.y && !i ? ' בשנה' : ''); }
    /* one ruler: the range of the job on it, and the familiar things at their places */
    function ruler(ctx, t, q, i, j) {
      var g = q.g, f = t.f, r = t.r, one = '600 ' + f + F, bold = '700 ' + f + F, y = q.y + q.h - f * (t.val ? 2.55 : 1.5), m = unit(q, r), X = function (p) { return q.x + r + (p - g.lo) * m; }, a = X(now[2 * i]), b = X(now[2 * i + 1]), lit = now.slice(4 + 6 * i, 10 + 6 * i), end = goal().slice(4 + 6 * i, 10 + 6 * i), k, x;
      var ty = y - 2 * r - 9 - f * 0.75; K.text(ctx, g.t[t.long ? 1 : 0], q.x + q.w, ty, C.text, one, 'right', true); K.text(ctx, words(j, i), q.x, ty, C.you, bold, 'left', true);
      for (k = Math.ceil(g.lo); k <= g.hi; k++) K.line(ctx, X(k), y - 3, X(k), y + 3, C.muted + '99', 1); K.line(ctx, X(g.lo), y, X(g.hi), y, C.muted + '99', 1.5);
      if (b - a < 7) { x = (a + b) / 2; a = x - 3.5; b = x + 3.5; } H.round(ctx, a - 1, y - 3, b - a + 2, 6, 3, C.you);
      var im = S.shot('things', function () { api.redraw(); }); if (!im) cv.el.waits = true;
      else g.on.map(function (o, n) { return n; }).sort(function (a, b) { return lit[a] - lit[b] || b - a; }).forEach(function (n) {      /* what is lit stands in front */
        var o = g.on[n], x = X(Math.log10(o[0])), v = lit[n], z = r * (0.78 + 0.22 * v), c = y - 6 - z, d = im.height;
        ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(x, c, z + 1.5, 0, 7); ctx.fill(); ctx.restore(); ctx.save(); ctx.globalAlpha *= 0.6 + 0.4 * v;
        R.inside(ctx, { x: x - z, y: c - z, w: 2 * z, h: 2 * z }, function () { ctx.drawImage(im, o[1] * d, 0, d, d, x - z, c - z, 2 * z, 2 * z); }, z); ctx.restore();
        if (v > 0.02) { ctx.save(); ctx.globalAlpha *= v; ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, c, z - 0.5, 0, 7); ctx.stroke(); ctx.restore(); }
      });
      /* the names: first of what is lit, side by side, and then of the others where there is room between them */
      var all = g.on.map(function (o, n) { var s = end[n] && o[3] || o[2]; return { s: s, n: o[0], x: X(Math.log10(o[0])), w: L.wide(ctx, s, one), on: end[n] }; }), list = all.filter(function (o) { return o.on; });
      for (k = 0; k < 12; k++) list.forEach(function (o, n) { o.x = K.clamp(o.x, q.x + o.w / 2, q.x + q.w - o.w / 2); if (n) { var p = list[n - 1], d = (o.w + p.w) / 2 + 7 - (o.x - p.x); if (d > 0) { p.x -= d / 2; o.x += d / 2; } } });
      all.forEach(function (o) { if (!o.on && o.x - o.w / 2 > q.x - 4 && o.x + o.w / 2 < q.x + q.w + 4 && list.every(function (p) { return Math.abs(p.x - o.x) > (p.w + o.w) / 2 + 6; })) list.push(o); });
      list.forEach(function (o) { K.text(ctx, o.s, o.x, y + f * 0.98, o.on ? C.text : C.muted, one, 'center', true); if (t.val) K.text(ctx, o.n >= 1e6 ? K.fmt(o.n / 1e6, 1) + ' מיליון' : K.fmt(o.n, o.n < 0.01 ? 3 : o.n < 0.1 ? 2 : o.n < 2 && o.n !== 1 ? 1 : 0), o.x, y + f * 2.05, C.muted, '500 ' + (f - 1) + F, 'center', true); });
    }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, j = JOBS[sel], t = place(), P = t.P, f = t.f, there; ctx.clearRect(0, 0, w, h); hot = P;
      if (!now || L.STILL) now = goal();
      there = album.draw(ctx, P, j, t.side ? { round: true } : { round: document.documentElement.classList.contains('day'), side: cv.el.parentNode.clientWidth - cv.el.clientWidth > 8 ? 24 : 0, dark: f * 5.5 }) === j;      /* it melts into the night, but on light paper that would be a grey smear: there its corners are round */
      if (there && next !== sel) { next = sel; S.shot('job-' + JOBS[(sel + 1) % JOBS.length].pic, function () {}); }      /* the photograph of the next job comes ahead */
      var big = '700 ' + Math.round(f * 1.25) + F, small = '500 ' + (f - 0.5) + F, see = there ? j.see : '';
      if (t.side) { K.text(ctx, j.n, P.x + P.w, P.y + P.h + f * 1.15, C.text, L.wide(ctx, j.n, big) < P.w ? big : '700 ' + f + F, 'right', true); wrap(ctx, see, P.w, small).forEach(function (s, i) { K.text(ctx, s, P.x + P.w, P.y + P.h + f * (2.45 + 1.15 * i), C.muted, small, 'right', true); }); }
      else { var x = P.w - (w > 700 ? 18 : 10), y = P.h - (Campus.free() ? f * 0.95 : f * 0.7 + 12); R.word(ctx, j.n, x, y - f * 1.35, C.text, big, true, 'right'); if (see) R.word(ctx, see, x, y, C.text, small, true, 'right'); }
      t.rows.forEach(function (q, i) { ruler(ctx, t, q, i, j); });
      out.set('<b>' + j.n + ':</b> ' + j.say);
    });
    /* a line of words, cut into lines that have room */
    function wrap(ctx, s, w, font) { var rows = [], row = ''; s.split(' ').forEach(function (a) { var n = row ? row + ' ' + a : a; if (row && L.wide(ctx, n, font) > w) { rows.push(row); row = a; } else row = n; }); return rows.concat(row || []); }
  });

  /* =====================================================================================
     2. Impulse = thrust x time, and the change of speed it gives a satellite. Three real engines stand on the line of the chosen impulse, each at its own thrust: the weaker the engine, the later it gets there.
     ===================================================================================== */
  /* the name of the engine, its thrust (N), its photograph (campus/assets/ground/engine-…), and the square of it that the round window shows: [left, top, side] in shares of its width */
  var THREE = [['מנוע של חללית מטען', 400, 'draco', [0.43, 0.19, 0.42]], ['מנוע של לוויין', 1, 'mono', [0.12, 0.10, 0.60]], ['מנוע יונים', 0.09, 'ion', [0.27, 0.11, 0.50]]];
  Campus.sim('t1-impulse', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, C = api.colors, cv = L.canvas(api, K.narrow() ? 1 : 0.6), now = null, run = false, pulled = false;
    var f = H.logSlider(api, { label: 'דחף', min: 0.01, max: 1000, value: 400, unit: 'ניוטון', format: function (x) { return H.sig(x).replace(/\.0$/, ''); }, onInput: function () {} });
    /* a hand rounds the time to two digits, and one that the text gives (1,760,000) is written with three */
    var tt = H.logSlider(api, { label: 'זמן פעולה', min: 1, max: 1e7, value: 100, unit: 'שניות', format: function (x) { return x < 10 ? K.fmt(H.tidy2(x), 1).replace(/\.0$/, '') : K.fmt(+x.toPrecision(3), 0); }, onInput: function () {} });
    var ms = api.slider({ label: 'מסת הלוויין', min: 100, max: 5000, step: 100, value: 1000, unit: 'ק"ג', digits: 0 });
    var out = api.readout();
    api.note('המתקף הוא הדחף כפול הזמן. הוא לבדו קובע את שינוי המהירות, כל עוד הדלק שנשרף קל בהרבה מהלוויין. לחיצה על מנוע מראה כמה זמן הוא צריך לפעול כדי לתת אותו מתקף. בשני הצירים כל מספר גדול פי 10 מהקודם. הקווים המקווקווים: שינויי מהירות אחרים, לאותו לוויין.');
    api.onState(function (s) { if (s.f) f.set(s.f); if (s.t) tt.set(s.t); if (s.m) ms.set(s.m); });
    function lg(x) { return Math.log(x) / Math.LN10; }
    function box() { return { x0: 48, x1: cv.w - 10, y0: 24, y1: cv.h - 38, xmin: 1, xmax: 1e7, xlog: true, ymin: 0.01, ymax: 1000, ylog: true }; }
    function rad(o) { return K.clamp(Math.min((o.y1 - o.y0) * 0.08 - 2, (o.x1 - o.x0) * 0.07), 13, 42); }
    /* where engine e stands now, and how much of it is seen: it fades where its time leaves the axis. null when it is gone */
    function spot(e) { var o = box(), t = now ? now[0] + now[1] - lg(e[1]) : lg(f.value * tt.value / e[1]); return t < -0.2 || t > 7 ? null : [o.x0 + (o.x1 - o.x0) * t / 7, H.plot(o).Y(e[1]), Math.min(1, 1 + t / 0.2)]; }
    function is(e) { return Math.abs(Math.log(f.value / e[1])) < 0.015; }
    /* a press on an engine chooses it, and the impulse stays the same; from there, or from the point, the finger moves everywhere. Near the thrust of an engine the point holds on to it. */
    function put(x, y) { var P = H.plot(box()), v = P.YI(y), n = THREE.filter(function (e) { return Math.abs(lg(v / e[1])) < 0.07; })[0]; pulled = true; f.set(n ? n[1] : H.tidy2(v)); tt.set(H.tidy2(P.XI(x))); }
    function rest() { pulled = false; }
    var grips = THREE.map(function (e) {
      return { at: function () { return spot(e); }, get r() { return rad(box()) + 2; }, start: function () { var J = f.value * tt.value; f.set(e[1]); tt.set(K.clamp(J / e[1], 1, 1e7)); }, set: put, end: rest };
    }), dot = { at: function () { var P = H.plot(box()); return [P.X(tt.value), P.Y(f.value)]; }, off: function () { return THREE.some(is); }, set: put, end: rest }, hand = api.grab(cv, grips.concat([dot]), { hint: 'לחצו על מנוע' });
    /* what the reader chose, as powers of ten; the picture glides to it, along the line when the impulse stays the same */
    function goal() { return [lg(tt.value), lg(f.value)]; }
    L.alive(api, function (dt) {
      if (!run || !now) return false; var g = goal(), u = 1 - Math.exp(-dt / 0.14); now = now.map(function (v, k) { return v + (g[k] - v) * u; });
      if (Math.abs(g[0] - now[0]) + Math.abs(g[1] - now[1]) < 0.01) { now = g; run = false; }
    });
    api.onDraw(function () {
      var ctx = cv.ctx, o = box(), W = o.x1 - o.x0, G = o.y1 - o.y0, r = rad(o), g = goal(), I = f.value * tt.value, m = ms.value, dv = I / m, on = THREE.filter(is)[0], F = 'px "Noto Sans Hebrew", sans-serif', k = K.clamp(W / 520, 1, 1.4), small = '600 ' + 12 * k + F, bold = '700 ' + 13 * k + F, big = '700 ' + Math.round(K.clamp(W / 17, 20, 40)) + F;
      run = !!now && !L.STILL && !pulled && (run || Math.abs(g[0] - now[0]) + Math.abs(g[1] - now[1]) > 0.3); if (!run) now = g;
      var J = now[0] + now[1], at = [X(now[0]), Y(now[1])], amber = C.you.slice(0, 7), grey = C.muted.slice(0, 7), e = ends(J); ctx.clearRect(0, 0, cv.w, cv.h);
      function X(a) { return o.x0 + W * a / 7; }                     // a = the power of ten of a time
      function Y(b) { return o.y1 - G * (b + 2) / 5; }               // b = the power of ten of a thrust
      function pow(y) { return (o.y1 - y) / G * 5 - 2; }
      /* the line of one impulse, 10^j, from edge to edge */
      function ends(j) { var a0 = Math.max(0, j - 3), a1 = Math.min(7, j + 2); return a1 - a0 < 0.05 ? null : [[X(a0), Y(j - a0)], [X(a1), Y(j - a1)]]; }
      /* a word whose right end is x; a line that passes behind it leaves a gap there */
      function word(s, x, y, color, font) { var w = L.wide(ctx, s, font); ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(x - w - 3, y - 8 * k, w + 6, 16 * k); ctx.restore(); K.text(ctx, s, x, y, color, font, 'right', true); }
      /* the axes */
      K.line(ctx, o.x0, o.y0, o.x0, o.y1, grey + '88', 1); K.line(ctx, o.x0, o.y1, o.x1, o.y1, grey + '88', 1);
      [[0, '1 ש\''], [lg(60), 'דקה'], [lg(3600), 'שעה'], [lg(86400), 'יום'], [lg(2.63e6), 'חודש']].forEach(function (q) { K.line(ctx, X(q[0]), o.y1, X(q[0]), o.y1 + 4, C.muted, 1); K.text(ctx, q[1], X(q[0]), o.y1 + 14, C.muted, K.NUMS, 'center', true); });
      [0.01, 0.1, 1, 10, 100, 1000].forEach(function (q) { K.line(ctx, o.x0 - 4, Y(lg(q)), o.x0, Y(lg(q)), C.muted, 1); K.text(ctx, K.fmt(q, q < 0.1 ? 2 : q < 1 ? 1 : 0), o.x0 - 7, Y(lg(q)), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'זמן פעולה', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true); K.text(ctx, 'דחף (ניוטון)', 4, o.y0 - 13, C.muted, K.SMALL, 'left', true);
      /* what the reader chose, on both axes */
      K.line(ctx, o.x0, at[1], at[0], at[1], amber + '88', 1.3, [3, 4]); K.line(ctx, at[0], o.y1, at[0], at[1], amber + '88', 1.3, [3, 4]);
      /* two other changes of speed: their lines move with the mass of the satellite, and fade when the chosen line comes near */
      [0.1, 100].forEach(function (v) {
        var j = lg(v * m), q = ends(j), d = (j - J) * W / 7, seen = K.clamp((d > 0 ? d - 64 : -d - 14) / 24, 0, 1), y; if (!q || seen < 0.02) return; ctx.save(); ctx.globalAlpha *= seen;
        L.curve(ctx, q, grey + '88', 1.3, [4, 5]); y = Math.min(o.y1 - 10 * k, q[1][1] + 13); word(K.fmt(v, v < 1 ? 1 : 0) + ' מ\'/ש', Math.min(o.x1 - 4, X(j - pow(y - 8)) - 5), y, C.muted, K.NUMS); ctx.restore();
      });
      /* the chosen impulse, and the change of speed that it gives this satellite */
      if (e) L.curve(ctx, e, C.you, 2.4);
      var v = H.sig(Math.pow(10, J) / m) + ' מ\'/ש', t = 'ללוויין של ' + K.fmt(m) + ' ק"ג', right = o.x1 - 4, wide = Math.max(L.wide(ctx, v, big), L.wide(ctx, t, small)), high = W > 440, y0 = high ? o.y0 + 6 : Y(lg(400)) + 31, step = high ? 27 * k : 24;
      var room = right - wide - X(J - pow(y0 + 2 * step + 6)) - 6; if (high) room = Math.min(room, right - wide - X(J - lg(400)) - r - 20 - L.wide(ctx, THREE[0][0], small)); room = K.clamp(room / 8, 0, 1);
      [[room, right, y0], [1 - room, o.x0 + 14 + wide, Y(0.9)]].forEach(function (q) { if (q[0] < 0.02) return; ctx.save(); ctx.globalAlpha *= q[0]; word('שינוי המהירות', q[1], q[2], C.muted, small); word(v, q[1], q[2] + step, C.you, big); word(t, q[1], q[2] + 2 * step, C.muted, small); ctx.restore(); });
      /* the engines on the line, each in its round window, and how long each one has to work */
      THREE.forEach(function (q, i) {
        var p = spot(q), z = 2 * r / q[3][2], me = on === q, s, w, x, y; if (!p) return;
        ctx.save(); ctx.globalAlpha *= p[2]; ctx.save(); ctx.beginPath(); ctx.rect(0, o.y0 - 3, cv.w, G + 3); ctx.clip();
        R.inside(ctx, { x: p[0] - r, y: p[1] - r, w: 2 * r, h: 2 * r }, function () { L.rect(ctx, p[0] - r, p[1] - r, 2 * r, 2 * r, '#05070d'); R.pic(ctx, 'engine-' + q[2], { x: p[0] - r - q[3][0] * z, y: p[1] - r - q[3][1] * z, w: z, h: z * 0.755 }, api); }, r);
        ctx.strokeStyle = me || hand.hover === grips[i] ? C.you : C.muted; ctx.lineWidth = me ? 3 : 1.6; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.stroke(); ctx.restore();
        s = Campus.one(H.span(Math.pow(10, J) / q[1])); w = Math.max(L.wide(ctx, q[0], small), L.wide(ctx, s, bold)); x = p[0] + r + 7 + w; y = p[1] - 13 * k;
        if (x > cv.w - 2) { x = p[0] - r - 7; y = p[1] - 2; }           // no room above the line: under it
        word(q[0], x, y, C.muted, small); word(s, x, y + 16 * k, me ? C.you : C.text, bold); ctx.restore();
      });
      /* the point, when it stands at no engine */
      if (!on) {
        var near = hand.hover === dot || hand.held === dot; K.dot(ctx, at[0], at[1], 7, C.you); ctx.save(); ctx.strokeStyle = C.you; ctx.globalAlpha *= near ? 0.95 : hand.used ? 0.4 : 0.7; ctx.lineWidth = near ? 2 : 1.4; ctx.setLineDash(near ? [] : [3, 4]); ctx.beginPath(); ctx.arc(at[0], at[1], near ? 17 : 14, 0, 7); ctx.stroke(); ctx.restore();
      }
      out.set('מתקף: <b>' + K.fmt(I, I < 10 ? 1 : 0) + ' ניוטון-שנייה</b>. ' + (dv > 30000 ? 'לוויין של ' + K.fmt(m) + ' ק"ג לא יכול לתת מתקף כזה: גם במנוע החסכוני ביותר, הדלק שלו היה שוקל יותר מהלוויין עצמו.' :
        'ללוויין של ' + K.fmt(m) + ' ק"ג זה שינוי מהירות של <b>' + K.fmt(dv, dv < 1 ? 3 : dv < 10 ? 2 : dv < 100 ? 1 : 0) + ' מ\'/ש</b>, אחרי ' + H.span(tt.value) + ' של דחיפה.'));
    });
  });
})();
