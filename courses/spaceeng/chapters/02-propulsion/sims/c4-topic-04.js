/* Topic 4 of this chapter with real bodies: a launcher that throws its propellant portion by portion, the tank of a satellite with a layer for every manoeuvre, and what is left of 100 tonnes when the propellant is gone.
   The launcher is put together from rendered parts (c4-launcher.js), the glass tank is in c0-nozzle.js, the numbers come from 00-kit.js. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.HN02, L = window.Lab, R = window.Real, S = window.Sat3, N = window.Nozzle, V = window.Launcher;

  /* ---- a launcher that throws its propellant in equal portions: what does each of them add? ---- */
  Campus.sim('t4-chunks', function (host, api) {
    var C = api.colors, cv = N.sheet(api, 0.92, 0.7, 0.5), t = 0, run = false, gone = null;      // gone: how many portions are burnt; null = before the launch, all the bars are shown
    var sn = api.slider({ label: 'מספר המנות', min: 1, max: 40, step: 1, value: 5, unit: '', digits: 0, onInput: stand });
    var sf = api.slider({ label: 'חלק הדלק במסה', min: 10, max: 95, step: 5, value: 80, unit: '%', digits: 0, onInput: stand });
    var sc = api.slider({ label: 'מהירות הפליטה', min: 1000, max: 4500, step: 100, value: 3000, unit: 'מ\'/ש', digits: 0, onInput: stand });
    api.button('הדלקה', function () { t = 0; gone = H.STILL ? sn.value : 0; run = !H.STILL; api.redraw(); });
    var out = api.readout();
    api.note('הרקטה זורקת את הדלק שלה במנות שוות, כל מנה במהירות הפליטה. כל עמודה: כמה מהירות הוסיפה מנה אחת. הקו המקווקו: הסכום כשהמנות קטנות מאוד, כלומר משוואת הרקטה.');
    function stand() { t = 0; run = false; gone = null; api.redraw(); }
    api.onState(function (s) { if (s.n) sn.set(s.n); if (s.f) sf.set(s.f); if (s.c) sc.set(s.c); stand(); if (s.at) { t = s.at * sn.value * beat(); gone = burnt(); } });      // at: a moment, as a part of the whole burn
    /* one portion: a short burst, then a rest until the next one; all of them take about five seconds */
    function beat() { return K.clamp(5 / sn.value, 0.12, 0.9); }
    function burst() { return Math.min(0.42, beat()); }
    function burnt() { var j = Math.floor(t / beat()), u = Math.min(1, (t - j * beat()) / burst()); return Math.min(sn.value, j + N.smooth(u)); }
    api.loop(function (dt) { if (!run) return; t += Math.min(dt, 0.05); gone = burnt(); if (gone >= sn.value) run = false; api.redraw(); });
    var at = { x: 0, k: 6, yb: 1, top: 0 };      // where the tank stands on the page
    var hand = api.grab(cv, [{ at: function () { return [at.x + V.WINDOW * at.k, at.yb - (at.yb - at.top) * (1 - (gone || 0) / sn.value)]; },
      set: function (x, y) { run = false; t = 0; gone = sn.value * (1 - K.clamp((at.yb - y) / (at.yb - at.top), 0, 1)); api.redraw(); } }], { hint: 'גררו את מפלס הדלק' });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, n = sn.value, f = sf.value / 100, c = sc.value, dm = f / n, m = 1, j, tot = 0, gains = [], ideal = c * Math.log(1 / (1 - f)), q = gone == null ? n : gone, im = V.sheet(api);
      for (j = 0; j < n; j++) { gains.push(c * dm / m); tot += gains[j]; m -= dm; }
      function col(i) { return i === 0 ? C.c : i === n - 1 ? C.you : C.b; }      // the first portion, the last one, and those between them: in the tank as in the bars
      ctx.clearRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high';
      /* the launcher: the higher its tank, the larger the part of the propellant in its mass */
      var k = K.clamp(h * 0.0245, 5.6, 11), x = Math.max(3.4 * k, w * (w < 520 ? 0.11 : 0.12)), y1 = h - 2.9 * k, base = y1 - V.BELLS * k, yb = base - V.FOOT * k, yt = yb - (yb - V.NOSE * k - 10) * f, top = yt + 1.06 * k, left = n - (gone || 0), down = 46 * k * t * t;
      at = { x: x, k: k, yb: yb, top: top };
      if (im) {
        if (down < h) V.put(ctx, im, 'pad', x, y1 + down, k);
        if (t > 0 && gone < n && t - Math.floor(t / beat()) * beat() < burst()) V.fire(ctx, x, y1, 3.1 * k, 9 * k, t, 40000);
        V.put(ctx, im, 'nine', x, base, k); V.put(ctx, im, 'skirt', x, base, k); V.body(ctx, im, 'open', x, yb + 0.3, yt, k);
        for (j = 0; j < n; j++) { var lo = n - 1 - j, up = Math.min(left, lo + 1); if (up > lo) V.liquid(ctx, x, yb - (yb - top) * lo / n, yb - (yb - top) * up / n, k, col(j)); }
        ctx.save(); ctx.beginPath(); ctx.rect(x - V.WINDOW * k, yt - 1, 2 * V.WINDOW * k, yb - yt + 1); ctx.clip(); V.put(ctx, im, 'dome', x, top, k); ctx.restore();
        V.put(ctx, im, 'bay', x, yt + 0.3, k); V.put(ctx, im, 'sat', x, yt - V.FLOOR * k, k);
      }
      /* the bars: every one begins where the one before it ended */
      var o = { x0: x + 2 * k + 26, x1: w - 10, y0: 12, y1: h - 38 }, P = H.plot({ x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, xmin: 0, xmax: n, ymin: 0, ymax: Math.max(ideal, tot) * 1.12 }), sum = 0, bw = (o.x1 - o.x0) / n, pad = Math.min(bw * 0.12, 8);
      K.line(ctx, o.x0, o.y1 + 0.5, o.x1, o.y1 + 0.5, C.line, 1.5);
      for (j = 0; j < n && j < q; j++) {
        var g = gains[j] * Math.min(1, q - j), ya = P.Y(sum), yz = P.Y(sum + g);
        if (n < 13 && j + 1 < q) K.line(ctx, P.X(j + 1) - pad, yz, P.X(j + 1) + pad, yz, C.muted, 1);
        L.round(ctx, P.X(j) + pad, yz, bw - 2 * pad, Math.max(0.5, ya - yz), Math.min(3, (ya - yz) / 2, bw / 4), col(j)); sum += g;
      }
      K.line(ctx, o.x0, P.Y(ideal), o.x1, P.Y(ideal), C.text, 1.5, [5, 4]);
      K.text(ctx, 'משוואת הרקטה: ' + K.fmt(ideal, 0) + ' מ\'/ש', o.x1, P.Y(ideal) - 10, C.text, K.SMALL, 'right', true);
      function plus(v) { return R.lr('+' + K.fmt(v, 0)) + ' מ\'/ש'; }
      K.text(ctx, n > 1 ? 'מנה ראשונה' : 'מנה אחת', o.x0, o.y1 + 14, C.c, K.SMALL, 'left', true); if (q > 0) K.text(ctx, plus(gains[0] * Math.min(1, q)), o.x0, o.y1 + 30, C.c, K.SMALL, 'left', true);
      if (n > 1) { K.text(ctx, 'מנה אחרונה', o.x1, o.y1 + 14, C.you, K.SMALL, 'right', true); if (q > n - 1) K.text(ctx, plus(gains[n - 1] * Math.min(1, q - n + 1)), o.x1, o.y1 + 30, C.you, K.SMALL, 'right', true); }
      hand.paint(ctx);
      out.set('סך הכול <b>' + K.fmt(tot, 0) + ' מ\'/ש</b> ב-' + n + ' מנות' + (n > 1 ? '. המנה הראשונה הוסיפה ' + K.fmt(gains[0], 0) + ' מ\'/ש והאחרונה ' + K.fmt(gains[n - 1], 0) + ', פי ' + K.fmt(gains[n - 1] / gains[0], 1) : '') + '. משוואת הרקטה נותנת ' + K.fmt(ideal, 0) + ' מ\'/ש.');
    });
  });

  /* ---- the tank of a satellite: a layer of propellant for every manoeuvre of its life, the first one on top ---- */
  var MISSION = {
    leo: { name: 'לוויין צילום, 700 ק"מ', items: [['תיקון אחרי ההפרדה', 30, 0], ['שמירה על המסלול', 2, 1], ['התחמקות מפסולת', 1, 1], ['פינוי בסוף החיים', 120, 0]], dry: 400, years: 7 },
    geo: { name: 'לוויין תקשורת גאוסטציונרי', items: [['מ-GTO ל-GEO', 1500, 0], ['תחזוקת עמדה', 50, 1], ['מסלול קברות', 11, 0]], dry: 2000, years: 15 }
  };
  var PROP = [['הידרזין', 220], ['דו-רכיבי', 320], ['חשמלי (הול)', 1600]], FILL = 0.94;      // a little gas stays above the liquid
  Campus.sim('t4-budget', function (host, api) {
    var C = api.colors, cv = N.sheet(api, 0.82, 0.72, 0.46), mis = 'leo', eng = 0, T = N.TANK;
    var pm = api.choice({ label: 'המשימה', options: [{ value: 'leo', label: 'לוויין צילום' }, { value: 'geo', label: 'לוויין תקשורת' }], value: 'leo', onChange: function (v) { mis = v; sd.set(MISSION[v].dry); sy.set(MISSION[v].years); } });
    var pe = api.choice({ label: 'מנוע', options: PROP.map(function (p, k) { return { value: k, label: p[0] }; }), value: 0, onChange: function (v) { eng = v; } });
    var sd = api.slider({ label: 'מסה יבשה', min: 50, max: 4000, step: 50, value: 400, unit: 'ק"ג', digits: 0 });
    var sy = api.slider({ label: 'שנות פעולה', min: 1, max: 20, step: 1, value: 7, unit: 'שנים', digits: 0 });
    var out = api.readout();
    api.note('מחשבים מהסוף להתחלה: בסוף החיים נשארת המסה היבשה. כל תמרון, מהאחרון לראשון, מוסיף את הדלק שלו, וגם את הדלק שנדרש כדי להאיץ את הדלק של התמרונים שאחריו. המספרים טיפוסיים, לא של לוויין מסוים.');
    api.onState(function (s) { if (s.mis) pm.set(s.mis); if (s.e != null) pe.set(s.e); if (s.dry) sd.set(s.dry); if (s.y) sy.set(s.y); });
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, M = MISSION[mis], c = H.cOf(PROP[eng][1]), m = sd.value, parts = [], j, dvTot = 0, COL = [C.b, C.c, C.d, C.e];
      for (j = M.items.length - 1; j >= 0; j--) {
        var it = M.items[j], dv = it[2] ? it[1] * sy.value : it[1], add = m * (Math.exp(dv / c) - 1);
        parts.unshift({ name: it[0], dv: dv, kg: add, after: m - sd.value, col: COL[M.items.length - 1 - j] }); m += add; dvTot += dv;      // after: the propellant of the later manoeuvres, which lies below
      }
      var prop = m - sd.value, im = S.shot('tank-engine', function () { api.redraw(); });
      ctx.clearRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high';
      /* the tank */
      var yz = h - 58, s = Math.min((yz - 4) / T.cut, w * 0.44 / T.w), r = T.r * s, top = (yz + 4 - T.cut * s) / 2, both = Math.min(w - 8, T.w * s + 330), cx = (w - both) / 2 + T.left * s, cy = top + T.mid * s;
      ctx.fillStyle = 'rgba(8,12,22,0.55)'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.fill();
      parts.forEach(function (p, i) { N.liquid(ctx, cx, cy, r, FILL * (p.after + p.kg) / prop, p.col, true, i > 0); });
      if (im) ctx.drawImage(im, 0, 0, im.width, im.height * T.cut / T.h, cx - T.left * s, top, T.w * s, T.cut * s);
      /* the names, each with a line to its layer: the first manoeuvre on top */
      var x1 = (w + both) / 2, big = w >= 520, gap = Math.min(big ? 58 : 44, (yz - 8) / parts.length), ys = parts.map(function (p) { return cy + r * (1 - 2 * N.level(FILL * (p.after + p.kg / 2) / prop)); }), lo = 14, hi = yz - 20;
      for (j = 0; j < ys.length; j++) ys[j] = Math.max(ys[j], j ? ys[j - 1] + gap : lo);
      for (j = ys.length - 1; j >= 0; j--) ys[j] = Math.min(ys[j], j < ys.length - 1 ? ys[j + 1] - gap : hi);
      parts.forEach(function (p, i) {
        var yl = cy + r * (1 - 2 * N.level(FILL * (p.after + p.kg / 2) / prop)), half = Math.sqrt(Math.max(0, r * r - (yl - cy) * (yl - cy))), xa = cx + half * 0.86, xb = cx + T.left * s + 12, y = ys[i];
        ctx.font = K.LABEL; var xt = x1 - ctx.measureText(p.name).width - 8;
        ctx.save(); ctx.strokeStyle = p.col; ctx.fillStyle = p.col; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(xa, yl); ctx.lineTo(Math.min(xb, xt - 6), y); ctx.lineTo(xt, y); ctx.stroke(); ctx.beginPath(); ctx.arc(xa, yl, 2.6, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
        K.text(ctx, p.name, x1, y, C.text, K.LABEL, 'right', true); K.text(ctx, K.fmt(p.dv, 0) + ' מ\'/ש, ' + H.mass(p.kg) + ' דלק', x1, y + 17, C.muted, K.SMALL, 'right', true);
      });
      /* the same propellant beside the satellite itself, on one scale */
      var yb = h - 18, bh = 12, W = w - 8, d = W * sd.value / m, xr = w - 4 - d;
      L.round(ctx, xr, yb, d, bh, 3, C.a); parts.slice().reverse().forEach(function (p) { var pw = W * p.kg / m; if (pw > 0.3) H.rect(ctx, xr - pw, yb, pw + 0.4, bh, p.col); xr -= pw; });
      K.text(ctx, 'הלוויין היבש: ' + H.mass(sd.value), w - 4, yb - 12, C.a, K.SMALL, 'right', true); K.text(ctx, 'כל הדלק: ' + H.mass(prop), 4, yb - 12, C.text, K.SMALL, 'left', true);
      out.set(M.name + ', ' + sy.value + ' שנים, ' + PROP[eng][0] + ': תקציב של <b>' + K.fmt(dvTot, 0) + ' מ\'/ש</b> דורש <b>' + H.mass(prop) + '</b> דלק, ' + K.fmt(prop / m * 100, 0) + '% ממסת השיגור.' + (eng === 2 ? ' מנוע חשמלי צריך גם הספק, ותמרונים גדולים לוקחים איתו חודשים.' : ''));
    });
  });

  /* ---- one stage alone: what is left of 100 tonnes when the propellant is gone ---- */
  Campus.sim('t4-ssto', function (host, api) {
    var C = api.colors, cv = N.sheet(api, 0.9, 0.7, 0.5);
    var sd = api.slider({ label: 'שינוי מהירות נדרש', min: 6000, max: 12000, step: 100, value: 9400, unit: 'מ\'/ש', digits: 0 });
    var si = api.slider({ label: 'דחף סגולי ממוצע', min: 250, max: 470, step: 5, value: 340, unit: 'שניות', digits: 0 });
    var ss = api.slider({ label: 'מבנה: מכלים ומנועים', min: 3, max: 15, step: 1, value: 8, unit: '%', digits: 0 });
    var out = api.readout();
    api.note('המבנה כאן הוא כל מה שאינו דלק ואינו מטען: מכלים, מנועים, צנרת ומחשבים, כאחוז מהדלק והמבנה יחד. גובה המכלים מראה כמה מתוך 100 הטונות הם דלק ומחמצן. מכלי מימן גדולים וכבדים יותר, כי המימן קל ונפחי.');
    api.onState(function (s) { if (s.dv) sd.set(s.dv); if (s.isp) si.set(s.isp); if (s.s) ss.set(s.s); });
    function payload(dv, isp, eps) { var R = H.massRatio(dv, H.cOf(isp)), mp = 1 - 1 / R, ms = eps / (1 - eps) * mp; return { mp: mp, ms: ms, pl: 1 / R - ms }; }
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, r = payload(sd.value, si.value, ss.value / 100), im = V.sheet(api), bad = C.bad || C.d, dim = C.text.slice(0, 7) + '66';
      var k = K.clamp(h * 0.0245, 5.6, 11), x = Math.max(3.4 * k, w * (w < 520 ? 0.12 : 0.15)), y1 = h - 2.9 * k, base = y1 - V.BELLS * k, yb = base - V.FOOT * k, yt = yb - (yb - V.NOSE * k - 10) * r.mp;
      ctx.clearRect(0, 0, w, h); ctx.imageSmoothingQuality = 'high';
      if (im) {
        V.put(ctx, im, 'pad', x, y1, k); V.put(ctx, im, 'nine', x, base, k); V.put(ctx, im, 'skirt', x, base, k); V.tanks(ctx, im, x, yb + 0.3, yt, k, 1, V.low(si.value), C.b, C.a);
        V.put(ctx, im, 'bay', x, yt + 0.3, k); if (r.pl > 0) V.put(ctx, im, 'sat', x, yt - V.FLOOR * k, k);
      }
      /* what the 100 tonnes are made of. The bars grow from the right, both on one scale. */
      var s = K.clamp(h / 250, 0.9, 1.5), x0 = x + 2 * k + 20, x1 = w - 8, W = x1 - x0, left = 100 * (1 - r.mp), dry = 100 * r.ms, full = Math.max(10, 1.12 * Math.max(left, dry)), y = 14 * s, bx = x + 2 * k + 6, ym = 42 * s;
      function ton(v) { return K.fmt(v, 1) + ' טון'; }
      function row(name, value, yy, col) { K.text(ctx, name, x1, yy, C.muted, K.SMALL, 'right', true); K.text(ctx, value, x0, yy, col || C.text, K.LABEL, 'left', true); }
      K.text(ctx, 'מתוך 100 טון בהמראה', x1, y, C.text, K.LABEL, 'right', true);
      ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(bx, yt + 1); ctx.lineTo(bx + 5, yt + 1); ctx.lineTo(bx + 5, yb - 1); ctx.lineTo(bx, yb - 1); ctx.moveTo(bx + 5, Math.max(yt + 1, ym)); ctx.lineTo(x0 - 3, Math.max(yt + 1, ym)); ctx.stroke(); ctx.restore();
      row('דלק ומחמצן', ton(100 * r.mp), ym);
      function bar(yy, a, b, col) { var g = x1 - W * a / full, q = x1 - W * b / full; if (g - q > 0.6) L.round(ctx, q, yy, g - q, 13, 3, col); }
      var ya = 78 * s, yc = 124 * s, m = Math.min(left, dry);
      row('נשאר לכל השאר', ton(left), ya); bar(ya + 11, 0, m, dim); if (r.pl > 0) bar(ya + 11, m, left, C.you);
      row('המכלים והמנועים', ton(dry), yc); bar(yc + 11, 0, m, dim); if (r.pl <= 0) bar(yc + 11, m, dry, bad);
      var xm = x1 - W * m / full; [[ya + 7, yc - 10], [yc + 8, yc + 28]].forEach(function (q) { K.line(ctx, xm, q[0], xm, q[1], C.muted, 1.2, [4, 4]); });      // it leaves the name of the second bar alone
      K.text(ctx, r.pl > 0 ? 'למטען נשארים ' + ton(100 * r.pl) : 'חסרים ' + ton(-100 * r.pl) + ', גם בלי מטען', x1, yc + 46, r.pl > 0 ? C.you : bad, K.LABEL, 'right', true);
      out.set(r.pl > 0 ? 'דלק ' + K.fmt(r.mp * 100, 1) + '%, מבנה ' + K.fmt(r.ms * 100, 1) + '%, ונשארים <b>' + K.fmt(r.pl * 100, 1) + '%</b> למטען.' : 'הדלק והמבנה לבדם כבר כבדים מדי: <b>הרקטה לא מגיעה</b>, גם בלי מטען בכלל. חסרים ' + K.fmt(-r.pl * 100, 1) + '% מהמסה.');
    });
  });
})();
