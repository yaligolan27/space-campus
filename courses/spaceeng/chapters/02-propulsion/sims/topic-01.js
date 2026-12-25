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
    { n: 'סיבוב הלוויין', s: 'סיבוב הלוויין', v: [0.01, 0.5], f: [0.001, 10], pic: 'turn', at: [0.5, 0.42], see: 'Dragon ליד תחנת החלל, 2023', say: 'זו בקרת המצב: מנועים קטנים מסובבים את הלוויין ועוצרים אותו. המסלול כמעט לא משתנה.' },
    { n: 'פינוי בסוף החיים', s: 'פינוי', v: [10, 200], f: [0.05, 500], pic: 'burn', at: [0.55, 0.6], see: 'Cygnus נשרפת באטמוספרה, 2014', say: 'במסלול נמוך מאטים, והלוויין יורד ונשרף באטמוספרה. ב-GEO מספיקים כ-11 מ/ש כדי לעלות אל מסלול קברות.' }
  ];
  /* a ruler: its name, short and long; its two ends (powers of ten); the unit; what stands on it: how much, which picture of `things`, its name, and its full name for when the job reaches it */
  var SPEED = { t: ['שינוי המהירות', 'שינוי המהירות, לצד מהירויות מוכרות'], lo: -2, hi: 3.99, u: 'מ/ש', on: [[0.1, 0, 'צב'], [1.4, 1, 'הליכה'], [30, 2, 'מכונית'], [250, 3, 'מטוס', 'מטוס נוסעים'], [1600, 4, 'חללית', 'חללית סביב הירח'], [7600, 5, 'לוויין', 'לוויין במסלול']] },
      FORCE = { t: ['הכוח', 'הכוח, לצד משקלים מוכרים'], lo: -3, hi: 7.6, u: 'ניוטון', on: [[0.002, 6, 'דבורה'], [0.05, 7, 'דף נייר'], [1, 8, 'תפוח'], [40, 0, 'צב'], [15000, 2, 'מכונית'], [3.5e6, 3, 'מטוס', 'מטוס ג\'מבו']] };
  Campus.sim('t1-jobs', function (host, api) {
    var S = window.Sat3, L = window.Lab, R = window.Real, C = api.colors, cv = L.canvas(api, K.narrow() ? 0.9 : 0.62), F = 'px "Noto Sans Hebrew", sans-serif', sel = 0, top = -1, from = 0, slot = 0, mix = 1, now = null, hot = null;
    var sl = api.slider({ label: 'העבודה', min: 0, max: JOBS.length - 1, step: 1, value: 0, format: function (v) { return JOBS[Math.round(v)].s; }, onInput: function (v) { sel = Math.round(v); } });
    var out = api.readout();
    api.note('אלה טווחים טיפוסיים. כל קו קטן על הסרגל גדול פי 10 מהקודם. המהירויות בקירוב, במטרים לשנייה: צב 0.1, הליכה 1.4, מכונית 30, מטוס נוסעים 250, חללית סביב הירח 1,600, לוויין במסלול נמוך 7,600. המשקלים בקירוב: דבורה 0.2 גרם, דף נייר 5 גרם, תפוח 100 גרם, צב 4 ק"ג, מכונית 1.5 טון, מטוס ג\'מבו עמוס 350 טון.');
    api.onState(function (s) { if (s.sel != null) sl.set(s.sel); });
    api.keeps(function () { return sel; }, function (v) { sl.set(v); });
    api.drag(cv, { tap: true, start: function (x, y) { if (hot && x >= hot.x && x <= hot.x + hot.w && y <= hot.y + hot.h) sl.set((sel + 1) % JOBS.length); return false; } });
    api.loop(function (dt) {
      if (!now) return; var u = 1 - Math.exp(-Math.min(dt, 0.05) / 0.16), go = false; goal().forEach(function (v, k) { var d = v - now[k]; if (Math.abs(d) > 0.004) { now[k] += d * u; go = true; } else now[k] = v; });
      if (mix < 1) { mix = Math.min(1, mix + dt / 0.35); go = true; } if (go) api.redraw();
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
    function photo(ctx, t, k, s, al) {
      var P = t.P, j = JOBS[k]; ctx.save(); ctx.globalAlpha *= al;
      L.keep(ctx, 'job' + s, P, [k, t.side], function (p) {
        var im = S.shot('job-' + j.pic), q = R.cover(P, im.width / im.height, j.at[0], j.at[1]), free = Campus.free();
        R.inside(p, P, function () {
          p.drawImage(im, q.x, q.y, q.w, q.h); if (t.side) return;
          var d = p.createLinearGradient(0, P.y + P.h - t.f * 5.5, 0, P.y + P.h - t.f); d.addColorStop(0, 'rgba(5,7,13,0)'); d.addColorStop(1, 'rgba(5,7,13,0.78)'); p.fillStyle = d; p.fillRect(P.x, P.y + P.h - t.f * 5.5, P.w, t.f * 5.5);
        }, t.side && !free ? 12 : 0);
        if (!t.side || free) L.fade(p, P, cv.el.parentNode.clientWidth - cv.el.clientWidth > 8 ? 24 : 0, 14);
      }, 'map'); ctx.restore();
    }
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
      var ctx = cv.ctx, w = cv.w, h = cv.h, j = JOBS[sel], t = place(), P = t.P, f = t.f, im = S.shot('job-' + j.pic, function () { api.redraw(); }); ctx.clearRect(0, 0, w, h); cv.el.waits = !im; hot = P;
      if (!now || L.STILL) { now = goal(); mix = 1; }
      if (im && top !== sel && mix >= 1) { if (top >= 0 && !L.STILL) { from = top; slot = 1 - slot; mix = 0; } top = sel; S.shot('job-' + JOBS[(sel + 1) % JOBS.length].pic, function () {}); }
      if (mix < 1) photo(ctx, t, from, 1 - slot, 1); if (top >= 0) photo(ctx, t, top, slot, mix);
      var big = '700 ' + Math.round(f * 1.25) + F, small = '500 ' + (f - 0.5) + F, see = top === sel ? j.see : '';
      if (t.side) { K.text(ctx, j.n, P.x + P.w, P.y + P.h + f * 1.15, C.text, L.wide(ctx, j.n, big) < P.w ? big : '700 ' + f + F, 'right', true); wrap(ctx, see, P.w, small).forEach(function (s, i) { K.text(ctx, s, P.x + P.w, P.y + P.h + f * (2.45 + 1.15 * i), C.muted, small, 'right', true); }); }
      else { var x = P.w - (w > 700 ? 18 : 10), y = P.h - (Campus.free() ? f * 0.95 : f * 0.7 + 12); R.word(ctx, j.n, x, y - f * 1.35, C.text, big, true, 'right'); if (see) R.word(ctx, see, x, y, C.text, small, true, 'right'); }
      t.rows.forEach(function (q, i) { ruler(ctx, t, q, i, j); });
      out.set('<b>' + j.n + ':</b> ' + j.say);
    });
    /* a line of words, cut into lines that have room */
    function wrap(ctx, s, w, font) { var rows = [], row = ''; s.split(' ').forEach(function (a) { var n = row ? row + ' ' + a : a; if (row && L.wide(ctx, n, font) > w) { rows.push(row); row = a; } else row = n; }); return rows.concat(row || []); }
  });

  /* =====================================================================================
     2. Impulse = thrust x time, and the velocity change it gives a satellite.
     ===================================================================================== */
  Campus.sim('t1-impulse', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.6);
    var f = H.logSlider(api, { label: 'דחף', min: 0.01, max: 1000, value: 400, unit: 'ניוטון', format: H.sig, onInput: function () {} });
    var tt = H.logSlider(api, { label: 'זמן פעולה', min: 1, max: 1e7, value: 100, unit: 'שניות', onInput: function () {} });
    var ms = api.slider({ label: 'מסת הלוויין', min: 100, max: 5000, step: 100, value: 1000, unit: 'ק"ג', digits: 0 });
    var out = api.readout();
    api.note('המתקף הוא הדחף כפול הזמן. הוא לבדו קובע את שינוי המהירות, כל עוד מסת הדלק שנשרף קטנה ממסת הלוויין. הקווים האלכסוניים: אותו מתקף.');
    api.onState(function (s) { if (s.f) f.set(s.f); if (s.t) tt.set(s.t); if (s.m) ms.set(s.m); });
    function box() { return { x0: 52, x1: cv.w - 14, y0: 22, y1: cv.h - 40, xmin: 1, xmax: 1e7, xlog: true, ymin: 0.01, ymax: 1000, ylog: true }; }
    var hand = api.grab(cv, [{ at: function () { var P = H.plot(box()); return [P.X(tt.value), P.Y(f.value)]; },
      set: function (x, y) { var P = H.plot(box()); tt.set(H.tidy2(P.XI(x))); f.set(H.tidy2(P.YI(y))); } }], { hint: 'גררו את הנקודה' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, o = box(), P = H.plot(o), I = f.value * tt.value, m = ms.value, dv = I / m;
      ctx.clearRect(0, 0, w, h);
      [10, 1000, 1e5].forEach(function (J) {
        var pts = [], e;
        for (e = 0; e <= 7.001; e += 0.1) { var tq = Math.pow(10, e), fq = J / tq; if (fq >= 0.01 && fq <= 1000) pts.push([P.X(tq), P.Y(fq)]); }
        H.curve(ctx, pts, 'rgba(255,255,255,0.18)', 1.5, [4, 5]);
        var dvJ = J / m, lab = 'Δv ' + (dvJ < 1 ? K.fmt(dvJ, 2) : K.fmt(dvJ, dvJ < 10 ? 1 : 0)) + ' מ/ש';
        if (pts.length) K.text(ctx, lab, pts[pts.length - 1][0] - 4, pts[pts.length - 1][1] - 9, C.muted, K.NUMS, 'right', true);
      });
      H.frame(ctx, o, C);
      [[1, '1 ש\''], [60, 'דקה'], [3600, 'שעה'], [86400, 'יום'], [2.6e6, 'חודש']].forEach(function (q) { K.line(ctx, P.X(q[0]), o.y1, P.X(q[0]), o.y1 + 4, C.muted, 1); K.text(ctx, q[1], P.X(q[0]), o.y1 + 14, C.muted, K.NUMS, 'center', true); });
      [0.01, 0.1, 1, 10, 100, 1000].forEach(function (q) { K.text(ctx, K.fmt(q, q < 1 ? 2 : 0), o.x0 - 6, P.Y(q), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'זמן פעולה', (o.x0 + o.x1) / 2, o.y1 + 29, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'ניוטון', o.x0 - 6, o.y0 - 12, C.muted, K.NUMS, 'right', true);
      /* the rectangle under the point, from the left edge: its "area" in log space is not the impulse, so it is only a guide */
      K.line(ctx, o.x0, P.Y(f.value), P.X(tt.value), P.Y(f.value), C.you + '66', 1.5, [3, 4]);
      K.line(ctx, P.X(tt.value), o.y1, P.X(tt.value), P.Y(f.value), C.you + '66', 1.5, [3, 4]);
      K.dot(ctx, P.X(tt.value), P.Y(f.value), 7, C.you); hand.paint(ctx);
      out.set('מתקף: <b>' + K.fmt(I, I < 10 ? 1 : 0) + ' ניוטון-שנייה</b>. ללוויין של ' + K.fmt(m) + ' ק"ג זה שינוי מהירות של <b>' + K.fmt(dv, dv < 1 ? 3 : dv < 10 ? 2 : 1) + ' מ/ש</b>, אחרי ' + H.span(tt.value) + ' של דחיפה.');
    });
  });
})();
