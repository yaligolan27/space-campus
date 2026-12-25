/* Chapter 12, topic 2: the histogram and contrast. Counting values, a linear stretch with clipping, histogram equalization. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH12, fmt = H.fmt;
  var NAMES = { grey: 'רגילה', dark: 'כהה', bright: 'בהירה', hazy: 'אפורה', gloom: 'כהה עם כפר בהיר' };
  function img(kind) { return kind === 'grey' ? H.scene().grey : H.variant(kind); }
  function hex(c) { var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(c || '#f4c767'); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [244, 199, 103]; }

  /* A grey image with the pixels whose value is in [lo, hi] painted in one colour. */
  var off = null;
  function drawMarked(ctx, a, lo, hi, col, L) {
    if (!off) off = document.createElement('canvas');
    off.width = H.W; off.height = H.H;
    var c = off.getContext('2d'), d = c.createImageData(H.W, H.H), k, v, on;
    for (k = 0; k < H.N; k++) {
      v = a[k]; on = v >= lo && v <= hi;
      d.data[4 * k] = on ? col[0] : v; d.data[4 * k + 1] = on ? col[1] : v; d.data[4 * k + 2] = on ? col[2] : v; d.data[4 * k + 3] = 255;
    }
    c.putImageData(d, 0, 0);
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(off, L.x, L.y, L.w, L.h); ctx.restore();
  }
  /* A histogram plot: frame, bars, the grey ramp under the axis, 0 and 255; optional title, highlight and clipped ends. */
  function histPlot(ctx, P, h, C, o) {
    o = o || {};
    H.frame(ctx, P, C);
    H.bars(ctx, P, h, o.color || C.a, { hl: o.hl, hlColor: C.you });
    if (o.ends) [0, 255].forEach(function (v) {
      if (!h[v]) return; var bw = (P.b.x1 - P.b.x0) / 256, x = P.b.x0 + v * bw, hh = Math.min(1, h[v] / P.yr[1]) * (P.b.y1 - P.b.y0);
      ctx.save(); ctx.fillStyle = C.d; ctx.fillRect(x - (v ? 1 : 0), P.b.y1 - hh, Math.max(2, bw), hh); ctx.restore();
    });
    H.ramp(ctx, P, P.b.y1 + 2, 6);
    K.text(ctx, '0', P.b.x0, P.b.y1 + 17, C.muted, K.NUMS);
    K.text(ctx, '255', P.b.x1, P.b.y1 + 17, C.muted, K.NUMS);
    if (o.title) K.text(ctx, o.title, P.b.x1, P.b.y0 - 10, C.muted, K.SMALL, 'right', true);
  }
  function stats(a, h) {
    var mn = 255, mx = 0, mode = 0, s = 0, k;
    for (k = 0; k < 256; k++) if (h[k]) { if (k < mn) mn = k; if (k > mx) mx = k; if (h[k] > h[mode]) mode = k; }
    for (k = 0; k < a.length; k++) s += a[k];
    return { min: mn, max: mx, mode: mode, mean: s / a.length };
  }
  var hcache = {};
  function histOf(kind) { return hcache[kind] || (hcache[kind] = H.hist(img(kind))); }

  /* =====================================================================================
     1. The histogram: how many pixels have each value. A marker on the axis lights up those pixels in the image.
     ===================================================================================== */
  function histLayout(cv, N) {
    var w = cv.w, h = cv.h, I, P;
    if (N) { I = H.fit(8, 6, w - 16, h * 0.5); P = H.axes({ x0: 16, y0: I.y + I.h + 30, x1: w - 16, y1: h - 30 }, [0, 256], [0, 1]); }
    else { I = H.fit(w * 0.5 + 4, 8, w * 0.5 - 12, h - 16); P = H.axes({ x0: 20, y0: 30, x1: w * 0.5 - 18, y1: h - 30 }, [0, 256], [0, 1]); }
    return { w: w, h: h, I: I, P: P };
  }
  Campus.sim('t2-hist', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.15 : 0.46), val = 50, HW = 4, gold = hex(C.you);
    var kind = api.choice({ label: 'התמונה', options: ['grey', 'dark', 'bright', 'hazy'].map(function (k) { return { value: k, label: NAMES[k] }; }), value: 'grey' });
    var out = api.readout();
    api.note('הציר של ההיסטוגרמה: מ-0, שחור, משמאל, עד 255, לבן, מימין, כמו הפס האפור שמתחתיו. גובה העמודה: כמה פיקסלים יש בערך הזה. הסמן מסמן בצהוב את הפיקסלים שערכם קרוב לערך שלו, עד 4 לכל כיוון.');
    api.onState(function (s) { if (s.img) kind.set(s.img); if (s.v != null) val = s.v; });
    api.keeps(function () { return val; }, function (v) { val = v; });
    var hand = api.grab(cv, [{ color: C.you, r: 16,
      at: function () { var P = histLayout(cv, N).P; return [P.X(val + 0.5), P.b.y1 + 5]; },
      hit: function (x, y) { var P = histLayout(cv, N).P; return y > P.b.y0 - 8 && y < P.b.y1 + 22 ? Math.abs(x - P.X(val + 0.5)) : 1e9; },
      set: function (x) { var P = histLayout(cv, N).P; val = K.clamp(Math.floor(P.vx(x)), 0, 255); } }], { hint: 'גררו את הסמן על ההיסטוגרמה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = histLayout(cv, N), a = img(kind.value), h = histOf(kind.value), st = stats(a, h), lo = Math.max(0, val - HW), hi = Math.min(255, val + HW), k, n = 0;
      ctx.clearRect(0, 0, g.w, g.h);
      drawMarked(ctx, a, lo, hi, gold, g.I); H.frameImg(ctx, g.I, C);
      var P = H.axes(g.P.b, [0, 256], [0, H.hmax(h)]);
      histPlot(ctx, P, h, C, { hl: [lo, hi], title: 'כמה פיקסלים בכל ערך' });
      K.line(ctx, P.X(val + 0.5), P.b.y0, P.X(val + 0.5), P.b.y1, C.you, 1.5);
      K.text(ctx, String(val), K.clamp(P.X(val + 0.5), P.b.x0 + 12, P.b.x1 - 12), P.b.y0 - 10 + (N ? 0 : 0), C.you, K.NUMS);
      hand.paint(ctx);
      /* what the marked pixels are, in the landscape */
      var cnt = {}, top = [];
      for (k = 0; k < H.N; k++) if (a[k] >= lo && a[k] <= hi) { n++; var c = H.classKey(k); cnt[c] = (cnt[c] || 0) + 1; }
      Object.keys(cnt).sort(function (x, y) { return cnt[y] - cnt[x]; }).slice(0, 3).forEach(function (c) { if (cnt[c] >= 0.08 * n) top.push(H.CLS[c].he); });
      var diag = { grey: 'הגבעות פרושות על רוב הטווח: יש כהים, בהירים וביניים.', dark: 'כל הגבעות דחוקות לצד הכהה, משמאל, והצד הבהיר ריק: התמונה כהה.',
        bright: 'הכול דחוק לצד הבהיר, מימין: התמונה בהירה מדי.', hazy: 'גבעה צרה אחת באמצע: כל הפיקסלים כמעט באותו גוון. זו תמונה חסרת ניגודיות, כמו מבעד לאובך.' }[kind.value];
      out.set('בין <b>' + lo + '</b> ל-<b>' + hi + '</b>: <b>' + fmt(n) + '</b> פיקסלים, ' + H.pct(n / H.N, 1) + ' מהתמונה, בצהוב. ' +
        (n ? 'יש שם ' + top.join(', ') + ', מפוזרים בכל התמונה. ' : 'אין בתמונה אף פיקסל בגוונים האלה. ') +
        'הערך השכיח ביותר <b>' + st.mode + '</b>, הכהה ביותר <b>' + st.min + '</b> והבהיר ביותר <b>' + st.max + '</b>. ' + diag);
    });
  });

  /* =====================================================================================
     2. A linear stretch: two limits on the histogram; between them, the values are spread over 0..255, outside they are clipped.
     ===================================================================================== */
  function twoPlots(cv, N) {
    var w = cv.w, h = cv.h, I, P1, P2;
    if (N) {
      I = H.fit(8, 6, w - 16, h * 0.4);
      var y0 = I.y + I.h + 30, ph = (h - y0 - 30 - 42) / 2;
      P1 = { x0: 16, y0: y0, x1: w - 16, y1: y0 + ph }; P2 = { x0: 16, y0: y0 + ph + 42, x1: w - 16, y1: y0 + 2 * ph + 42 };
    } else {
      I = H.fit(w * 0.5 + 4, 8, w * 0.5 - 12, h - 16);
      var ph2 = (h - 30 - 30 - 42) / 2;
      P1 = { x0: 20, y0: 30, x1: w * 0.5 - 18, y1: 30 + ph2 }; P2 = { x0: 20, y0: 30 + ph2 + 42, x1: w * 0.5 - 18, y1: 30 + 2 * ph2 + 42 };
    }
    return { w: w, h: h, I: I, P1: P1, P2: P2 };
  }
  var scache = {};
  function stretched(kind, a, b) {
    var key = kind + ':' + a + ':' + b;
    if (scache[key]) return scache[key];
    var src = img(kind), o = new Uint8Array(H.N), k;
    for (k = 0; k < H.N; k++) o[k] = K.clamp(Math.round(255 * (src[k] - a) / (b - a)), 0, 255);
    var keys = Object.keys(scache); if (keys.length > 40) delete scache[keys[0]];
    return (scache[key] = { img: o, h: H.hist(o) });
  }
  Campus.sim('t2-stretch', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.3 : 0.5), lo, hi;
    var kind = api.choice({ label: 'התמונה', options: ['hazy', 'dark', 'grey'].map(function (k) { return { value: k, label: NAMES[k] }; }), value: 'hazy' });
    lo = api.slider({ label: 'גבול תחתון', min: 0, max: 254, step: 1, value: 0, digits: 0, onInput: function (v) { if (hi && v >= hi.value) hi.set(Math.min(255, v + 1)); } });
    hi = api.slider({ label: 'גבול עליון', min: 1, max: 255, step: 1, value: 255, digits: 0, onInput: function (v) { if (v <= lo.value) lo.set(Math.max(0, v - 1)); } });
    var out = api.readout();
    api.note('הקו הצהוב בגרף העליון הוא המיפוי: איזה ערך חדש מקבל כל ערך ישן, מ-0 עד 255 בציר האנכי. מחוץ לגבולות הקו שטוח: כל מה שמתחת לגבול התחתון נעשה 0, וכל מה שמעל העליון נעשה 255. בגרף התחתון, בוורוד: פיקסלים שנחתכו.');
    api.onState(function (s) { if (s.img) kind.set(s.img); if (s.lo != null) { hi.set(255); lo.set(s.lo); } if (s.hi != null) hi.set(s.hi); });
    function plots() { var g = twoPlots(cv, N); return g; }
    function marker(i) {
      return { color: C.you, r: 16,
        at: function () { var b = plots().P1, P = H.axes(b, [0, 256], [0, 1]), v = i ? hi.value : lo.value; return [P.X(v + 0.5), b.y1 + 5]; },
        hit: function (x, y) { var b = plots().P1, P = H.axes(b, [0, 256], [0, 1]), v = i ? hi.value : lo.value; return y > b.y0 - 8 && y < b.y1 + 22 ? Math.abs(x - P.X(v + 0.5)) : 1e9; },
        set: function (x) { var b = plots().P1, P = H.axes(b, [0, 256], [0, 1]), v = Math.floor(P.vx(x)); if (i) hi.set(K.clamp(v, lo.value + 1, 255)); else lo.set(K.clamp(v, 0, hi.value - 1)); } };
    }
    var hand = api.grab(cv, [marker(0), marker(1)], { hint: 'גררו את שני הגבולות' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = plots(), a = lo.value, b = hi.value, src = img(kind.value), h0 = histOf(kind.value), r = stretched(kind.value, a, b);
      ctx.clearRect(0, 0, g.w, g.h);
      H.drawGrey(ctx, r.img, H.W, H.H, g.I.x, g.I.y, g.I.w, g.I.h); H.frameImg(ctx, g.I, C);
      var P1 = H.axes(g.P1, [0, 256], [0, H.hmax(h0)]), P2 = H.axes(g.P2, [0, 256], [0, H.hmax(r.h)]), M = H.axes(g.P1, [0, 256], [0, 255]);
      /* the clipped zones, then the input histogram and the mapping line */
      ctx.save(); ctx.fillStyle = C.d + '1c';
      ctx.fillRect(P1.b.x0, P1.b.y0, P1.X(a) - P1.b.x0, P1.b.y1 - P1.b.y0); ctx.fillRect(P1.X(b + 1), P1.b.y0, P1.b.x1 - P1.X(b + 1), P1.b.y1 - P1.b.y0); ctx.restore();
      histPlot(ctx, P1, h0, C, { title: 'לפני' });
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(M.X(0), M.Y(0)); ctx.lineTo(M.X(a + 0.5), M.Y(0)); ctx.lineTo(M.X(b + 0.5), M.Y(255)); ctx.lineTo(M.X(256), M.Y(255)); ctx.stroke(); ctx.restore();
      [a, b].forEach(function (v) { K.line(ctx, P1.X(v + 0.5), P1.b.y0, P1.X(v + 0.5), P1.b.y1, C.you, 1.2, [3, 3]); });
      /* the stretch: a then b are carried to 0 and 255 */
      K.line(ctx, P1.X(a + 0.5), P1.b.y1 + 9, P2.X(0), P2.b.y0, C.you + '55', 1, [2, 4]);
      K.line(ctx, P1.X(b + 0.5), P1.b.y1 + 9, P2.X(256), P2.b.y0, C.you + '55', 1, [2, 4]);
      histPlot(ctx, P2, r.h, C, { title: 'אחרי', ends: true });
      hand.paint(ctx);
      var n0 = 0, n1 = 0, k; for (k = 0; k < H.N; k++) { if (src[k] < a) n0++; else if (src[k] > b) n1++; }
      var d0 = H.distinct(src), d1 = H.distinct(r.img), gain = 255 / (b - a);
      out.set('בין <b>' + a + '</b> ל-<b>' + b + '</b> נפרש על כל הטווח, 0 עד 255' + (Math.abs(gain - 1) < 0.01 ? ': פי 1, כלומר התמונה לא השתנתה. ' : ': כל הפרש בין שני גוונים גדל פי <b>' + H.sig(gain, 3) + '</b>. ') +
        (n0 + n1 ? '<span class="c-d">' + H.pct((n0 + n1) / H.N, 1) + '</span> מהפיקסלים מחוץ לגבולות ונחתכו: ' + H.pct(n0 / H.N, 1) + ' לשחור ו-' + H.pct(n1 / H.N, 1) + ' ללבן. ' : 'אף פיקסל לא נחתך. ') +
        'גוונים שונים בתמונה: לפני <b>' + d0 + '</b>, אחרי <b>' + d1 + '</b>.');
    });
  });

  /* =====================================================================================
     3. Histogram equalization: the cumulative histogram is the mapping. A point on the curve: old value, new value.
     ===================================================================================== */
  var ecache = {};
  function equalize(kind) {
    if (ecache[kind]) return ecache[kind];
    var a = img(kind), h = histOf(kind), cdf = new Float64Array(256), T = new Uint8Array(256), s = 0, k, cmin = 0;
    for (k = 0; k < 256; k++) { s += h[k]; cdf[k] = s; }
    for (k = 0; k < 256; k++) if (h[k]) { cmin = cdf[k]; break; }
    for (k = 0; k < 256; k++) T[k] = K.clamp(Math.round(255 * (cdf[k] - cmin) / (H.N - cmin)), 0, 255);
    var o = new Uint8Array(H.N); for (k = 0; k < H.N; k++) o[k] = T[a[k]];
    return (ecache[kind] = { cdf: cdf, T: T, img: o, h: H.hist(o) });
  }
  Campus.sim('t2-equalize', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.3 : 0.5), pv = 20;
    var kind = api.choice({ label: 'התמונה', options: ['gloom', 'hazy', 'grey'].map(function (k) { return { value: k, label: NAMES[k] }; }), value: 'gloom' });
    var show = api.choice({ label: 'בתמונה', options: [{ value: 'before', label: 'לפני' }, { value: 'after', label: 'אחרי השוואה' }], value: 'after' });
    var out = api.readout();
    api.note('הקו הצהוב בגרף העליון הוא ההיסטוגרמה המצטברת: בכל ערך, כמה מהפיקסלים כהים ממנו או שווים לו, מ-0% למטה עד 100% למעלה. ההשוואה משתמשת בה כמיפוי: מי שכהה מ-30% מהפיקסלים מקבל 30% מהדרך ל-255.');
    api.onState(function (s) { if (s.img) kind.set(s.img); if (s.show) show.set(s.show); if (s.v != null) pv = s.v; });
    api.keeps(function () { return pv; }, function (v) { pv = v; });
    var hand = api.grab(cv, [{ color: C.you,
      at: function () { var M = H.axes(twoPlots(cv, N).P1, [0, 256], [0, 255]); return [M.X(pv + 0.5), M.Y(equalize(kind.value).T[pv])]; },
      set: function (x) { var M = H.axes(twoPlots(cv, N).P1, [0, 256], [0, 255]); pv = K.clamp(Math.floor(M.vx(x)), 0, 255); } }], { hint: 'גררו את הנקודה על העקומה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = twoPlots(cv, N), E = equalize(kind.value), h0 = histOf(kind.value), src = img(kind.value), k;
      ctx.clearRect(0, 0, g.w, g.h);
      H.drawGrey(ctx, show.value === 'after' ? E.img : src, H.W, H.H, g.I.x, g.I.y, g.I.w, g.I.h); H.frameImg(ctx, g.I, C);
      var P1 = H.axes(g.P1, [0, 256], [0, H.hmax(h0)]), P2 = H.axes(g.P2, [0, 256], [0, H.hmax(E.h)]), M = H.axes(g.P1, [0, 256], [0, 255]);
      histPlot(ctx, P1, h0, C, { title: 'לפני, והעקומה המצטברת' });
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath();
      for (k = 0; k < 256; k++) { var y = M.Y(E.T[k]); if (!k) ctx.moveTo(M.X(0), y); ctx.lineTo(M.X(k + 0.5), y); }
      ctx.stroke(); ctx.restore();
      var T = E.T[pv], px = M.X(pv + 0.5), py = M.Y(T);
      K.line(ctx, px, P1.b.y1, px, py, C.you + '88', 1, [3, 3]); K.line(ctx, px, py, P1.b.x1, py, C.you + '88', 1, [3, 3]);
      K.dot(ctx, px, py, 4, C.you);
      histPlot(ctx, P2, E.h, C, { title: 'אחרי השוואה', hl: [T, T] });
      K.line(ctx, P2.X(T + 0.5), P2.b.y0, P2.X(T + 0.5), P2.b.y1, C.you, 1.2, [3, 3]);
      hand.paint(ctx);
      var below = E.cdf[pv] / H.N, d0 = H.distinct(src), d1 = H.distinct(E.img);
      /* the slope of the curve around the point: how much a step of one grey level grows */
      var lo2 = Math.max(0, pv - 4), hi2 = Math.min(255, pv + 4), slope = (E.T[hi2] - E.T[lo2]) / Math.max(1, hi2 - lo2);
      out.set('ערך <b>' + pv + '</b> במקור הופך ל-<b>' + T + '</b>: ' + H.pct(below, 0) + ' מהפיקסלים כהים ממנו או שווים לו, ולכן הוא עולה ל-' + H.pct(below, 0) + ' מהדרך ל-255. ' +
        'כאן העקומה ' + (slope > 1.6 ? 'תלולה, פי <b>' + H.sig(slope, 2) + '</b>: יש כאן הרבה פיקסלים, וההבדלים ביניהם נמתחים. ' : slope < 0.6 ? 'כמעט שטוחה: יש כאן מעט פיקסלים, והטווח מתכווץ. ' : 'בשיפוע בינוני, פי <b>' + H.sig(slope, 2) + '</b>. ') +
        'גוונים שונים: לפני <b>' + d0 + '</b>, אחרי <b>' + d1 + '</b>.' + (kind.value === 'gloom' ? ' שימו לב למים ולחורש: הרעש העדין שבהם נמתח גם הוא, והם נעשים מגורענים.' : ''));
    });
  });

  /* ---- glossary visuals ---- */
  Campus.gloss('g-hist', function (host, api) {
    var cv = api.canvas(0.42);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, I = H.fit(8, 8, w * 0.42 - 8, h - 16), a = H.scene().grey, hh = histOf('grey');
      ctx.clearRect(0, 0, w, h);
      H.drawGrey(ctx, a, H.W, H.H, I.x, I.y, I.w, I.h);
      var P = H.axes({ x0: w * 0.46, y0: 12, x1: w - 10, y1: h - 26 }, [0, 256], [0, H.hmax(hh)]);
      histPlot(ctx, P, hh, C, {});
    });
  });
  Campus.gloss('g-stretch', function (host, api) {
    var cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, a = 110, b = 145, r = stretched('hazy', a, b), h0 = histOf('hazy');
      ctx.clearRect(0, 0, w, h);
      var P1 = H.axes({ x0: 12, y0: 10, x1: w - 12, y1: h * 0.5 - 22 }, [0, 256], [0, H.hmax(h0)]), P2 = H.axes({ x0: 12, y0: h * 0.5 + 16, x1: w - 12, y1: h - 22 }, [0, 256], [0, H.hmax(r.h)]);
      histPlot(ctx, P1, h0, C, {});
      [a, b].forEach(function (v) { K.line(ctx, P1.X(v + 0.5), P1.b.y0, P1.X(v + 0.5), P1.b.y1, C.you, 1.2, [3, 3]); });
      K.line(ctx, P1.X(a + 0.5), P1.b.y1 + 9, P2.X(0), P2.b.y0, C.you + '66', 1, [2, 4]); K.line(ctx, P1.X(b + 0.5), P1.b.y1 + 9, P2.X(256), P2.b.y0, C.you + '66', 1, [2, 4]);
      histPlot(ctx, P2, r.h, C, { ends: true });
    });
  });
  Campus.gloss('g-cdf', function (host, api) {
    var cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, E = equalize('gloom'), h0 = histOf('gloom'), k;
      ctx.clearRect(0, 0, w, h);
      var P = H.axes({ x0: 12, y0: 10, x1: w - 12, y1: h - 26 }, [0, 256], [0, H.hmax(h0)]), M = H.axes(P.b, [0, 256], [0, 255]);
      histPlot(ctx, P, h0, C, {});
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath();
      for (k = 0; k < 256; k++) { var y = M.Y(E.T[k]); if (!k) ctx.moveTo(M.X(0), y); ctx.lineTo(M.X(k + 0.5), y); }
      ctx.stroke(); ctx.restore();
    });
  });
})();
