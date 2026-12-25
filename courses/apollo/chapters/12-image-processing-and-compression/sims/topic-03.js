/* Chapter 12, topic 3: noise and neighbourhood filters. Gaussian and salt-and-pepper noise, the window, mean and median, sharpening.
   The clean image here is the landscape as a real camera gives it: slightly soft (H.soft, a 3 x 3 mean). Fine one-pixel texture
   that no filter could keep would otherwise hide the difference between the filters. */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH12, fmt = H.fmt;
  var SIGMA = 20, SALT = 0.10;            // the noise of t3-filters and t3-window: grey levels, and fraction of pixels
  var PX = 94, PY = 69, PN = 13;          // the patch of t3-window: a field edge by the road, 13 x 13 pixels
  function base() { return H.soft(); }
  var ncache = {};
  function noisy(type, amount) { var key = type + amount; return ncache[key] || (ncache[key] = H.addNoise(base(), type, amount, 77)); }
  var fcache = {};
  function filtered(type, filt, s) {
    var key = type + filt + s;
    if (!fcache[key]) { var a = noisy(type, type === 'gauss' ? SIGMA : SALT); fcache[key] = filt === 'mean' ? H.meanFilter(a, H.W, H.H, s) : H.medianFilter(a, H.W, H.H, s); fcache[key + 'e'] = H.rmse(fcache[key], base()); }
    return fcache[key];
  }
  function err(type, filt, s) { filtered(type, filt, s); return fcache[type + filt + s + 'e']; }
  function have(type, filt, s) { return !!fcache[type + filt + s]; }

  /* =====================================================================================
     1. Two kinds of noise, seen along one row of the image.
     ===================================================================================== */
  Campus.sim('t3-noise', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.15 : 0.46), row = 60;
    var type = api.choice({ label: 'סוג הרעש', options: [{ value: 'gauss', label: 'גאוסי' }, { value: 'sp', label: 'מלח ופלפל' }], value: 'gauss', onChange: function () { amt.set(amt.value); } });
    var amt = api.slider({ label: 'עוצמה', min: 0, max: 10, step: 1, value: 5, digits: 0, format: function (v) { return type && type.value === 'sp' ? 2 * v + '%' : 'σ ' + 4 * v; } });
    var out = api.readout();
    api.note('בגאוסי, σ הוא הפיזור: בכמה רמות אפור זז פיקסל טיפוסי. במלח ופלפל, האחוז הוא החלק מהפיקסלים שקפצו ל-0 או ל-255. בגרף: הערכים לאורך השורה המסומנת, בלי רעש (כחול) ועם רעש (צהוב).');
    api.onState(function (s) { if (s.type) type.set(s.type); if (s.a != null) amt.set(s.a); if (s.row != null) row = s.row; });
    api.keeps(function () { return row; }, function (v) { row = v; });
    function lay() {
      var w = cv.w, h = cv.h, I, P;
      if (N) { I = H.fit(8, 6, w - 16, h * 0.5); P = H.axes({ x0: 34, y0: I.y + I.h + 26, x1: w - 12, y1: h - 26 }, [0, H.W], [0, 255]); }
      else { I = H.fit(w * 0.5 + 4, 8, w * 0.5 - 12, h - 16); P = H.axes({ x0: 40, y0: 24, x1: w * 0.5 - 16, y1: h - 30 }, [0, H.W], [0, 255]); }
      return { w: w, h: h, I: I, P: P };
    }
    function img() { var t = type.value, v = amt.value; return v ? noisy(t, t === 'gauss' ? 4 * v : 0.02 * v) : base(); }
    var hand = api.grab(cv, [{ color: C.you, r: 16,
      at: function () { var I = lay().I; return [I.x + I.w * 0.5, I.y + (row + 0.5) * I.s]; },
      hit: function (x, y) { var I = lay().I; return x >= I.x - 10 && x <= I.x + I.w + 10 ? Math.abs(y - (I.y + (row + 0.5) * I.s)) : 1e9; },
      set: function (x, y) { var I = lay().I; row = K.clamp(Math.floor((y - I.y) / I.s), 0, H.H - 1); } }], { hint: 'גררו את קו השורה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), I = g.I, P = g.P, a = img(), b = base(), x;
      ctx.clearRect(0, 0, g.w, g.h);
      H.drawGrey(ctx, a, H.W, H.H, I.x, I.y, I.w, I.h); H.frameImg(ctx, I, C);
      var ry = I.y + (row + 0.5) * I.s;
      K.line(ctx, I.x, ry, I.x + I.w, ry, C.you, 1.5);
      H.frame(ctx, P, C);
      [0, 255].forEach(function (v) { K.text(ctx, String(v), P.b.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      function line(arr, col, wd) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath(); for (x = 0; x < H.W; x++) { var px = P.X(x + 0.5), py = P.Y(arr[row * H.W + x]); if (x) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
      line(a, C.you, 1.3); line(b, C.a, 1.6);
      K.text(ctx, 'הערכים לאורך השורה', P.b.x1, P.b.y0 - 11, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'עמודה', (P.b.x0 + P.b.x1) / 2, P.b.y1 + 14, C.muted, K.SMALL, 'center', true);
      hand.paint(ctx);
      var e = H.rmse(a, b), t = type.value, v = amt.value, n = 0, k;
      if (t === 'sp') for (k = 0; k < H.N; k++) if (a[k] !== b[k]) n++;
      out.set('שורה <b>' + (row + 1) + '</b>. ' + (!v ? 'בלי רעש: שני הקווים זהים.' : t === 'gauss' ?
        'רעש גאוסי בפיזור של <b>' + 4 * v + '</b> רמות: <b>כל</b> פיקסל זז קצת מהערך שלו, למעלה או למטה, והקו רועד לכל אורכו. השגיאה הממוצעת: <b>' + H.sig(e, 2) + '</b> רמות.' :
        'מלח ופלפל: <b>' + H.pct(n / H.N, 1) + '</b> מהפיקסלים קפצו ל-0 או ל-255, וכל השאר מדויקים לגמרי. בגרף: קוצים בודדים עד הרצפה ועד התקרה.'));
    });
  });

  /* =====================================================================================
     2. The window: the values around one pixel, their mean and their median.
     ===================================================================================== */
  Campus.sim('t3-window', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.4 : 0.5), cx = 103, cy = 76;
    var type = api.choice({ label: 'רעש', options: [{ value: 'sp', label: 'מלח ופלפל' }, { value: 'gauss', label: 'גאוסי' }], value: 'sp' });
    var size = api.choice({ label: 'חלון', options: [3, 5, 7].map(function (s) { return { value: s, label: s + '×' + s }; }), value: 3 });
    var out = api.readout();
    api.note('הריבועים: חלקה של 13 על 13 פיקסלים מהתמונה הרועשת, ליד הכביש. הפיקסלים השחורים והלבנים הם הרעש. בגרף: הערכים שבחלון מסודרים מהקטן לגדול; העמודה הירוקה היא החציון, והקו הוורוד הוא הממוצע.');
    api.onState(function (s) { if (s.type) type.set(s.type); if (s.s) size.set(s.s); if (s.x != null) { cx = s.x; cy = s.y; } });
    api.keeps(function () { return [cx, cy]; }, function (v) { cx = v[0]; cy = v[1]; });
    function lay() {
      var w = cv.w, h = cv.h, G, P;
      if (N) { var gs = Math.min(w - 16, h * 0.62); G = { x: (w - gs) / 2, y: 6, s: gs }; P = H.axes({ x0: 34, y0: G.y + gs + 30, x1: w - 12, y1: h - 22 }, [0, 49], [0, 255]); }
      else { var gs2 = Math.min(h - 16, w * 0.48); G = { x: w - 8 - gs2, y: (h - gs2) / 2, s: gs2 }; P = H.axes({ x0: 40, y0: 30, x1: G.x - 40, y1: h - 70 }, [0, 49], [0, 255]); }
      G.c = G.s / PN; return { w: w, h: h, G: G, P: P };
    }
    function win() { var r = (size.value - 1) / 2; return { r: r, x: K.clamp(cx, PX + r, PX + PN - 1 - r), y: K.clamp(cy, PY + r, PY + PN - 1 - r) }; }
    var hand = api.grab(cv, [
      { color: C.you, r: 18,
        at: function () { var G = lay().G, q = win(); return [G.x + (q.x - PX + 0.5) * G.c, G.y + (q.y - PY + 0.5) * G.c]; },
        set: function (x, y) { var G = lay().G, q = win(); cx = K.clamp(PX + Math.floor((x - G.x) / G.c), PX + q.r, PX + PN - 1 - q.r); cy = K.clamp(PY + Math.floor((y - G.y) / G.c), PY + q.r, PY + PN - 1 - q.r); } },
      { color: C.you, r: 14,
        at: function () { var G = lay().G, q = win(); return [G.x + (q.x - PX + q.r + 1) * G.c, G.y + (q.y - PY + q.r + 1) * G.c]; },
        set: function (x, y) { var G = lay().G, q = win(), mx = G.x + (q.x - PX + 0.5) * G.c, my = G.y + (q.y - PY + 0.5) * G.c, d = Math.max(Math.abs(x - mx), Math.abs(y - my)) / G.c;
          var s = K.clamp(2 * Math.round((2 * d - 1) / 2) + 1, 3, 7); if (s !== size.value) size.set(s); } }
    ], { hint: 'גררו את החלון ואת הפינה שלו' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), G = g.G, P = g.P, a = noisy(type.value, type.value === 'gauss' ? SIGMA : SALT), b = base(), q = win(), i, j, vals = [];
      ctx.clearRect(0, 0, g.w, g.h);
      var sub = new Uint8Array(PN * PN);
      for (j = 0; j < PN; j++) for (i = 0; i < PN; i++) sub[j * PN + i] = a[(PY + j) * H.W + PX + i];
      H.drawGrey(ctx, sub, PN, PN, G.x, G.y, G.s, G.s);
      var font = '600 ' + Math.round(Math.min(13, G.c * 0.4)) + 'px "Noto Sans Hebrew", sans-serif';
      for (j = 0; j < PN; j++) for (i = 0; i < PN; i++) {
        var v = sub[j * PN + i], inw = Math.abs(PX + i - q.x) <= q.r && Math.abs(PY + j - q.y) <= q.r;
        if (inw) vals.push(v);
        if (G.c >= 20 && (inw || G.c >= 26)) K.text(ctx, String(v), G.x + (i + 0.5) * G.c, G.y + (j + 0.5) * G.c + 1, v > 120 ? '#111111' : '#f2f2f2', font);
      }
      /* the window, and its centre */
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.5;
      ctx.strokeRect(G.x + (q.x - PX - q.r) * G.c, G.y + (q.y - PY - q.r) * G.c, (2 * q.r + 1) * G.c, (2 * q.r + 1) * G.c);
      ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.strokeRect(G.x + (q.x - PX) * G.c + 2, G.y + (q.y - PY) * G.c + 2, G.c - 4, G.c - 4); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(G.x - 0.5, G.y - 0.5, G.s + 1, G.s + 1); ctx.restore();
      /* the sorted values */
      vals.sort(function (x, y) { return x - y; });
      var n = vals.length, mean = vals.reduce(function (s, v) { return s + v; }, 0) / n, med = vals[(n - 1) / 2], truth = b[q.y * H.W + q.x], noisyC = a[q.y * H.W + q.x];
      var PP = H.axes(P.b, [0, n], [0, 255]), bw = (P.b.x1 - P.b.x0) / n;
      H.frame(ctx, PP, C);
      for (i = 0; i < n; i++) { var hh = vals[i] / 255 * (P.b.y1 - P.b.y0); ctx.save(); ctx.fillStyle = i === (n - 1) / 2 ? C.c : C.a + 'aa'; ctx.fillRect(P.b.x0 + i * bw + (bw > 6 ? 1 : 0.3), P.b.y1 - hh, Math.max(1, bw - (bw > 6 ? 2 : 0.6)), hh); ctx.restore();
        if (n <= 9) K.text(ctx, String(vals[i]), P.b.x0 + (i + 0.5) * bw, P.b.y1 + 11, C.muted, K.NUMS); }
      K.line(ctx, P.b.x0, PP.Y(mean), P.b.x1, PP.Y(mean), C.d, 2, [6, 4]);
      [0, 255].forEach(function (v) { K.text(ctx, String(v), P.b.x0 - 6, PP.Y(v), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'הערכים בחלון, מסודרים', P.b.x1, P.b.y0 - 12, C.muted, K.SMALL, 'right', true);
      if (!N) {
        var two = P.b.x1 - P.b.x0 < 230, ty = P.b.y1 + (two ? 30 : 36);   // in a narrow place the clean value stands under the other two
        K.text(ctx, 'ממוצע ' + H.sig(mean, 3), P.b.x1, ty, C.d, K.LABEL, 'right', true);
        K.text(ctx, 'חציון ' + med, two ? P.b.x0 : (P.b.x0 + P.b.x1) / 2, ty, C.c, K.LABEL, two ? 'left' : 'center', true);
        K.text(ctx, 'בלי רעש ' + truth, two ? P.b.x1 : P.b.x0, ty + (two ? 18 : 0), C.muted, K.LABEL, two ? 'right' : 'left', true);
      }
      hand.paint(ctx);
      var out0 = 0, k; for (k = 0; k < n; k++) if (vals[k] === 0 || vals[k] === 255) out0++;
      out.set('בחלון ' + H.ltr(size.value + '×' + size.value) + ': <b>' + n + '</b> ערכים. ממוצע <span class="c-d"><b>' + H.sig(mean, 3) + '</b></span>, חציון <span class="c-c"><b>' + med + '</b></span>. ' +
        'בפיקסל שבמרכז נמדד <b>' + noisyC + '</b>, ובלי רעש הוא היה <b>' + truth + '</b>. ' +
        (out0 ? 'יש בחלון ' + (out0 === 1 ? 'פיקסל אחד' : out0 + ' פיקסלים') + ' של רעש, 0 או 255. הם מושכים את הממוצע, אבל החציון כמעט לא זז: הם יושבים בקצוות של הרשימה, והחציון לוקח את האמצע.' :
          type.value === 'gauss' ? 'ברעש גאוסי כל הערכים זזו קצת, והממוצע והחציון קרובים זה לזה.' : 'אין בחלון פיקסלים של רעש, והממוצע והחציון קרובים זה לזה.'));
    });
  });

  /* =====================================================================================
     3. Mean filter against median filter, on two kinds of noise, with a growing window. The error is measured against the clean image.
     ===================================================================================== */
  Campus.sim('t3-filters', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.98 : 0.68), queue = null;
    var type = api.choice({ label: 'רעש', options: [{ value: 'sp', label: 'מלח ופלפל' }, { value: 'gauss', label: 'גאוסי' }], value: 'sp' });
    var filt = api.choice({ label: 'מסנן', options: [{ value: 'mean', label: 'ממוצע' }, { value: 'median', label: 'חציון' }], value: 'mean' });
    var size = api.slider({ label: 'גודל החלון', min: 3, max: 9, step: 2, value: 3, digits: 0, format: function (v) { return v + '×' + v; } });
    var out = api.readout();
    api.note('רעש מלח ופלפל: 10% מהפיקסלים. רעש גאוסי: פיזור של 20 רמות. השגיאה: בכמה רמות אפור, בממוצע, התמונה רחוקה מהתמונה הנקייה. בגרף: השגיאה לכל גודל חלון, בשני המסננים, והקו הוורוד המקווקו: השגיאה בלי סינון בכלל.');
    api.onState(function (s) { if (s.type) type.set(s.type); if (s.f) filt.set(s.f); if (s.s) size.set(s.s); });
    function lay() {
      var w = cv.w, h = cv.h, gap = 10, top = 22, iw = (w - 16 - gap) / 2, ih = Math.min(iw * H.H / H.W, h - top - 130);
      if (cv.low) {
        iw = (w - 214 - gap) / 2; ih = iw * H.H / H.W;
        return { w: w, h: h, A: H.fit(w - 6 - iw, 32, iw, ih), B: H.fit(w - 6 - 2 * iw - gap, 32, iw, ih), P: { x0: 46, y0: 32, x1: 194, y1: h - 26 }, low: true };
      }
      var A = H.fit(8, top, iw, ih), B = H.fit(8 + iw + gap, top, iw, ih);
      /* the chart under the pictures, with a row for its legend; on a desktop the drag hint sits at the bottom right, so the chart stops short of it */
      var P = { x0: 44, y0: top + ih + 44, x1: N ? w - 12 : w - 150, y1: h - 22 };
      return { w: w, h: h, A: B, B: A, P: P };    // the noisy picture on the right (read first), the filtered one on the left
    }
    var SX = 80, SY = 60;          // where the sample window is drawn on the filtered picture
    var hand = api.grab(cv, [{ color: C.you, r: 16,
      at: function () { var L = lay().B, r = (size.value - 1) / 2; return [L.x + (SX + r + 1) * L.s, L.y + (SY + r + 1) * L.s]; },
      set: function (x, y) { var L = lay().B, d = Math.max(x - (L.x + (SX + 0.5) * L.s), y - (L.y + (SY + 0.5) * L.s)) / L.s; size.set(K.clamp(2 * Math.round((2 * d - 1) / 2) + 1, 3, 9)); } }],
      { hint: 'גררו את פינת החלון' });
    function fill() {
      /* compute the missing points of the chart one at a time, so a phone never freezes */
      queue = null;
      var t = type.value, todo = [];
      ['mean', 'median'].forEach(function (f) { [3, 5, 7, 9].forEach(function (s) { if (!have(t, f, s)) todo.push([f, s]); }); });
      if (!todo.length) return;
      err(t, todo[0][0], todo[0][1]);
      api.redraw();
    }
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), t = type.value, f = filt.value, s = size.value, a = noisy(t, t === 'gauss' ? SIGMA : SALT), r = filtered(t, f, s), e0 = H.rmse(a, base()), e1 = err(t, f, s);
      ctx.clearRect(0, 0, g.w, g.h);
      H.drawGrey(ctx, a, H.W, H.H, g.A.x, g.A.y, g.A.w, g.A.h); H.frameImg(ctx, g.A, C);
      H.drawGrey(ctx, r, H.W, H.H, g.B.x, g.B.y, g.B.w, g.B.h); H.frameImg(ctx, g.B, C);
      K.text(ctx, 'עם רעש', g.A.x + g.A.w, g.A.y - 11, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'אחרי ' + (f === 'mean' ? 'מסנן ממוצע' : 'מסנן חציוני') + ' ' + s + '×' + s, g.B.x + g.B.w, g.B.y - 11, C.you, K.SMALL, 'right', true);
      var rr = (s - 1) / 2;
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.strokeRect(g.B.x + (SX - rr) * g.B.s, g.B.y + (SY - rr) * g.B.s, s * g.B.s, s * g.B.s); ctx.restore();
      /* the chart: error by window size, both filters */
      var P = H.axes(g.P, [0, 4], [0, Math.max(30, e0 * 1.12)]), b = P.b, gw = (b.x1 - b.x0) / 4, missing = false;
      H.frame(ctx, P, C);
      [3, 5, 7, 9].forEach(function (sz, i) {
        ['mean', 'median'].forEach(function (ff, j) {
          var x = b.x0 + i * gw + gw * (0.18 + j * 0.34), bw = gw * 0.3, on = ff === f && sz === s;
          if (!have(t, ff, sz)) { missing = true; return; }
          var e = err(t, ff, sz), y = P.Y(e);
          ctx.save(); ctx.fillStyle = ff === 'mean' ? C.a : C.c; ctx.globalAlpha = on ? 1 : 0.55; ctx.fillRect(x, y, bw, b.y1 - y);
          if (on) { ctx.globalAlpha = 1; ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.strokeRect(x - 1, y - 1, bw + 2, b.y1 - y + 1); } ctx.restore();
          if (on) K.text(ctx, H.sig(e, 2), x + bw / 2, y - 9, C.you, K.NUMS);
        });
        K.text(ctx, sz + '×' + sz, b.x0 + (i + 0.5) * gw, b.y1 + 11, s === sz ? C.you : C.muted, K.NUMS);
      });
      K.line(ctx, b.x0, P.Y(e0), b.x1, P.Y(e0), C.d, 1.5, [5, 4]);
      K.text(ctx, 'שגיאה', g.low ? b.x1 : b.x0 - 6, g.low ? b.y0 - 12 : (b.y0 + b.y1) / 2, C.muted, K.SMALL, 'right', true);
      ctx.save(); ctx.font = K.SMALL; var lx = g.low ? g.w - 6 : b.x1, ly = g.low ? g.A.y + g.A.h + 30 : b.y0 - 12;
      [[C.a, 'ממוצע'], [C.c, 'חציון'], [C.d, 'בלי סינון']].forEach(function (it, i) {
        if (i === 2) { K.line(ctx, lx - 14, ly, lx, ly, it[0], 1.5, [4, 3]); }
        else { ctx.fillStyle = it[0]; ctx.fillRect(lx - 10, ly - 5, 10, 10); }
        K.text(ctx, it[1], lx - 18, ly, C.muted, K.SMALL, 'right', true);
        lx -= ctx.measureText(it[1]).width + 36;
      }); ctx.restore();
      hand.paint(ctx);
      if (missing && !queue) queue = setTimeout(fill, 20);
      var best = { e: 1e9 };
      ['mean', 'median'].forEach(function (ff) { [3, 5, 7, 9].forEach(function (sz) { if (have(t, ff, sz)) { var e = err(t, ff, sz); if (e < best.e) best = { e: e, f: ff, s: sz }; } }); });
      var note = t === 'sp' ? (f === 'median' ? (s === 3 ? 'הנקודות השחורות והלבנות כמעט נעלמו, והקצוות נשארו חדים: החציון פשוט מתעלם מהן.' : 'החלון גדול מהנדרש: הנקודות כבר נעלמו בחלון קטן, וכאן פרטים קטנים, כמו הבתים, מתחילים להיעלם.') :
        'כל נקודה לבנה או שחורה נמרחה לכתם אפור: הממוצע מכניס את הערכים הקיצוניים לחשבון.') :
        (f === 'mean' ? (s === 3 ? 'הרעש נחלש בהרבה: תשעה ערכים, וכל אחד טועה לכיוון אחר, והטעויות מקזזות זו את זו.' : 'הרעש נעלם, אבל גם הקצוות: השדות, הנהר והבתים נמרחים.') :
          'החציון מוריד גם רעש גאוסי, אבל קצת פחות טוב מהממוצע.');
      out.set('השגיאה מול התמונה הנקייה: עם רעש <b>' + H.sig(e0, 3) + '</b> רמות, אחרי הסינון <b>' + H.sig(e1, 3) + '</b>. ' + note +
        (best.f && !missing ? ' הכי טוב לרעש הזה: ' + (best.f === 'mean' ? 'ממוצע' : 'חציון') + ' ' + H.ltr(best.s + '×' + best.s) + '.' : ''));
    });
  });

  /* =====================================================================================
     4. Sharpening by unsharp masking: g = f + k (f - blur(f)). The edge profile shows the overshoot; noise grows too.
     ===================================================================================== */
  var SR = 106, SX0 = 49, SX1 = 84;         // the profile: row 106, from a dry field across the river to ploughed soil
  Campus.sim('t3-sharpen', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.15 : 0.46), cache = {};
    var amt = api.slider({ label: 'עוצמת החידוד', min: 0, max: 3, step: 0.1, value: 1, digits: 1, format: function (v) { return 'k = ' + v.toFixed(1); } });
    var noise = api.toggle({ label: 'להוסיף רעש', value: false });
    var out = api.readout();
    api.note('בגרף: הערכים לאורך הקו המסומן בתמונה, משדה יבש, דרך הנהר, לאדמה חרושה. באפור לפני החידוד, בצהוב אחריו. הקווים המקווקווים: 0 ו-255; ערך שעובר אותם נחתך בתמונה.');
    api.onState(function (s) { if (s.k != null) amt.set(s.k); if (s.noise != null) noise.set(s.noise); });
    function src() { return noise.value ? (cache.n || (cache.n = H.addNoise(base(), 'gauss', 6, 31))) : base(); }
    function sharp() { var key = (noise.value ? 'n' : 'c') + amt.value.toFixed(1); return cache[key] || (cache[key] = H.sharpen(src(), H.W, H.H, amt.value)); }
    function blur() { var key = noise.value ? 'bn' : 'bc'; return cache[key] || (cache[key] = H.meanFilter(src(), H.W, H.H, 3)); }
    function lay() {
      var w = cv.w, h = cv.h, I, P;
      if (N) { I = H.fit(8, 6, w - 16, h * 0.5); P = H.axes({ x0: 36, y0: I.y + I.h + 26, x1: w - 12, y1: h - 26 }, [SX0, SX1 + 1], [-25, 290]); }
      else { I = H.fit(w * 0.5 + 4, 8, w * 0.5 - 12, h - 16); P = H.axes({ x0: 42, y0: 24, x1: w * 0.5 - 16, y1: h - 30 }, [SX0, SX1 + 1], [-25, 290]); }
      return { w: w, h: h, I: I, P: P };
    }
    /* the handle sits on the pixel of the profile where the image differs most from its blur: the overshoot */
    var hx = (function () { var a = base(), b = H.meanFilter(a, H.W, H.H, 3), best = SX0, bd = 0, x; for (x = SX0; x <= SX1; x++) { var d = Math.abs(a[SR * H.W + x] - b[SR * H.W + x]); if (d > bd) { bd = d; best = x; } } return best; })();
    var hand = api.grab(cv, [{ color: C.you,
      at: function () { var P = lay().P; return [P.X(hx + 0.5), P.Y(sharp().f[SR * H.W + hx])]; },
      set: function (x, y) { var P = lay().P, s = src()[SR * H.W + hx], d = s - blur()[SR * H.W + hx]; if (Math.abs(d) < 1) return; amt.set(K.clamp(Math.round((P.vy(y) - s) / d * 10) / 10, 0, 3)); } }],
      { hint: 'גררו את קצה הקפיצה' });
    function flatNoise(arr) {
      /* spread of the values in a flat patch of green field (rows 46 to 56, columns 2 to 12) */
      var s = 0, s2 = 0, n = 0, x, y, v;
      for (y = 46; y <= 56; y++) for (x = 2; x <= 12; x++) { v = arr[y * H.W + x]; s += v; s2 += v * v; n++; }
      return Math.sqrt(Math.max(0, s2 / n - (s / n) * (s / n)));
    }
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), I = g.I, P = g.P, a = src(), S = sharp(), k = amt.value, x;
      ctx.clearRect(0, 0, g.w, g.h);
      H.drawGrey(ctx, S.b, H.W, H.H, I.x, I.y, I.w, I.h); H.frameImg(ctx, I, C);
      K.line(ctx, I.x + SX0 * I.s, I.y + (SR + 0.5) * I.s, I.x + (SX1 + 1) * I.s, I.y + (SR + 0.5) * I.s, C.you, 1.5);
      H.frame(ctx, P, C);
      [0, 255].forEach(function (v) { K.line(ctx, P.b.x0, P.Y(v), P.b.x1, P.Y(v), C.line, 1, [3, 3]); K.text(ctx, String(v), P.b.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      function line(get, col, wd) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath(); for (x = SX0; x <= SX1; x++) { var px = P.X(x + 0.5), py = P.Y(get(x)); if (x > SX0) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
      line(function (x) { return a[SR * H.W + x]; }, C.muted, 2);
      line(function (x) { return S.f[SR * H.W + x]; }, C.you, 2);
      K.text(ctx, 'שדה יבש, נהר, אדמה חרושה', P.b.x1, P.b.y0 - 11, C.muted, K.SMALL, 'right', true);
      hand.paint(ctx);
      var i = SR * H.W + hx, before = a[i], after = S.f[i], n0 = flatNoise(a), n1 = flatNoise(S.b);
      out.set((k ? 'בכל פיקסל מוסיפים פי <b>' + k.toFixed(1) + '</b> מההפרש בינו לבין הממוצע של שכניו. ' : 'בלי חידוד: הקו הצהוב מכסה את האפור. ') +
        (k ? 'ליד גדת הנהר הערך עבר מ-<b>' + before + '</b> ל-<b>' + Math.round(after) + '</b>: הקצה תלול יותר, ולידו נוצרים פס בהיר ופס כהה שלא היו בנוף' + (after > 255 || after < 0 ? ', וחלק מהם נחתך ב-0 או ב-255' : '') + '. ' : '') +
        (noise.value ? 'ובשדה הירוק, שאמור להיות אחיד, הרעש גדל מ-<b>' + H.sig(n0, 2) + '</b> ל-<b>' + H.sig(n1, 2) + '</b> רמות: החידוד לא יודע להבדיל בין קצה לרעש.' : 'שום פרט חדש לא נוסף: רק קצוות שכבר היו נעשים חדים יותר.'));
    });
  });

  /* ---- glossary visuals ---- */
  function gridOf(ctx, vals, n, x0, y0, c, C) {
    var i, j;
    for (j = 0; j < n; j++) for (i = 0; i < n; i++) {
      var v = vals[j * n + i];
      ctx.save(); ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; ctx.fillRect(x0 + i * c, y0 + j * c, c, c); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.strokeRect(x0 + i * c + 0.5, y0 + j * c + 0.5, c - 1, c - 1); ctx.restore();
      K.text(ctx, String(v), x0 + (i + 0.5) * c, y0 + (j + 0.5) * c + 1, v > 120 ? '#111111' : '#f2f2f2', K.NUMS);
    }
  }
  var G5 = [92, 93, 93, 93, 91, 94, 93, 255, 93, 90, 85, 85, 0, 85, 84, 77, 77, 77, 77, 78, 76, 77, 76, 77, 78];
  Campus.gloss('g-window', function (host, api) {
    var cv = api.canvas(0.5);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, c = Math.min((h - 16) / 5, 40), x0 = w - 12 - 5 * c, y0 = (h - 5 * c) / 2;
      ctx.clearRect(0, 0, w, h);
      gridOf(ctx, G5, 5, x0, y0, c, C);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.5; ctx.strokeRect(x0 + c, y0 + c, 3 * c, 3 * c); ctx.restore();
      var win = [93, 93, 255, 85, 0, 85, 77, 77, 77], mean = win.reduce(function (s, v) { return s + v; }, 0) / 9;
      K.text(ctx, 'ממוצע: ' + H.sig(mean, 3), x0 - 16, h / 2 - 12, C.d, K.LABEL, 'right', true);
      K.text(ctx, 'חציון: 85', x0 - 16, h / 2 + 12, C.c, K.LABEL, 'right', true);
    });
  });
  Campus.gloss('g-median', function (host, api) {
    var cv = api.canvas(0.3);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, v = [0, 77, 77, 77, 85, 85, 93, 93, 255], c = Math.min((w - 24) / 9, 40), x0 = (w - 9 * c) / 2, y0 = 8, i;
      ctx.clearRect(0, 0, w, h);
      for (i = 0; i < 9; i++) {
        ctx.save(); ctx.fillStyle = 'rgb(' + v[i] + ',' + v[i] + ',' + v[i] + ')'; ctx.fillRect(x0 + i * c, y0, c - 2, c - 2); if (i === 4) { ctx.strokeStyle = C.c; ctx.lineWidth = 3; ctx.strokeRect(x0 + i * c - 1, y0 - 1, c, c); } ctx.restore();
        K.text(ctx, String(v[i]), x0 + i * c + (c - 2) / 2, y0 + (c - 2) / 2 + 1, v[i] > 120 ? '#111111' : '#f2f2f2', K.NUMS);
      }
      K.text(ctx, 'האמצעי מבין תשעה: 85', w / 2, y0 + c + 16, C.c, K.SMALL, 'center', true);
    });
  });
  Campus.gloss('g-sharpen', function (host, api) {
    var cv = api.canvas(0.45);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, P = H.axes({ x0: 12, y0: 10, x1: w - 12, y1: h - 12 }, [0, 24], [-40, 300]), x;
      function edge(x) { return 60 + 140 / (1 + Math.exp(-(x - 12) * 1.1)); }
      function blur(x) { return (edge(x - 1) + edge(x) + edge(x + 1)) / 3; }
      function sh(x) { return edge(x) + 1.6 * (edge(x) - blur(x)); }
      ctx.clearRect(0, 0, w, h);
      H.frame(ctx, P, C);
      [[edge, C.muted], [sh, C.you]].forEach(function (d) { ctx.save(); ctx.strokeStyle = d[1]; ctx.lineWidth = 2; ctx.beginPath(); for (x = 0; x <= 24; x += 0.25) { var px = P.X(x), py = P.Y(d[0](x)); if (x) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); });
    });
  });
})();
