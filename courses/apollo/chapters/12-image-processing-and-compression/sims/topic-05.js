/* Chapter 12, topic 5: lossy compression and compression on the satellite. What the eye does not see (colour), the DCT of an
   8 x 8 block, JPEG's quantisation (quality against size), and the data budget of a Sentinel-2-like satellite.
   JPEG here works on the grey (brightness) image only, and its file size is an estimate from the quantised coefficients
   (H.blockBits), not a real Huffman coder. The image is the softened one of topic 3 (a camera's slight blur). */
(function () {
  'use strict';
  var K = window.ApolloKit, H = window.CH12, fmt = H.fmt;
  var SMALLNUM = '600 10px "Noto Sans Hebrew", sans-serif';

  /* ---- colour: RGB to brightness (Y) and two colour differences (Cb, Cr), as JPEG does [f36] ---- */
  var ycc = null;
  function YCC() {
    if (ycc) return ycc;
    var T = H.trueColor(), Y = new Float32Array(H.N), Cb = new Float32Array(H.N), Cr = new Float32Array(H.N), k, r, g, b;
    for (k = 0; k < H.N; k++) {
      r = T.R[k]; g = T.G[k]; b = T.B[k];
      Y[k] = 0.299 * r + 0.587 * g + 0.114 * b;
      Cb[k] = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
      Cr[k] = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
    }
    return (ycc = { Y: Y, Cb: Cb, Cr: Cr });
  }
  /* every f x f square of a channel replaced by its mean: what is kept when the channel is stored f times coarser each way */
  function coarse(a, f) {
    var o = new Float32Array(H.N), x, y, i, j;
    for (y = 0; y < H.H; y += f) for (x = 0; x < H.W; x += f) {
      var s = 0, n = 0;
      for (j = y; j < Math.min(H.H, y + f); j++) for (i = x; i < Math.min(H.W, x + f); i++) { s += a[j * H.W + i]; n++; }
      s /= n;
      for (j = y; j < Math.min(H.H, y + f); j++) for (i = x; i < Math.min(H.W, x + f); i++) o[j * H.W + i] = s;
    }
    return o;
  }
  function toRGB(Y, Cb, Cr) {
    var R = new Uint8Array(H.N), G = new Uint8Array(H.N), B = new Uint8Array(H.N), k, cb, cr;
    for (k = 0; k < H.N; k++) {
      cb = Cb[k] - 128; cr = Cr[k] - 128;
      R[k] = K.clamp(Math.round(Y[k] + 1.402 * cr), 0, 255);
      G[k] = K.clamp(Math.round(Y[k] - 0.344136 * cb - 0.714136 * cr), 0, 255);
      B[k] = K.clamp(Math.round(Y[k] + 1.772 * cb), 0, 255);
    }
    return { R: R, G: G, B: B };
  }
  var ecache = {};
  function eyeImg(which, f) {
    var key = which + f;
    if (ecache[key]) return ecache[key];
    var c = YCC();
    return (ecache[key] = which === 'colour' ? toRGB(c.Y, coarse(c.Cb, f), coarse(c.Cr, f)) : toRGB(coarse(c.Y, f), c.Cb, c.Cr));
  }

  /* =====================================================================================
     1. The same kind of saving, two ways: coarser colour, or coarser brightness.
     ===================================================================================== */
  Campus.sim('t5-eye', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 0.86 : 0.62), split = 0.5;
    var fac = api.choice({ label: 'ריבועים של', options: [2, 4, 8].map(function (f) { return { value: f, label: f + ' על ' + f }; }), value: 4 });
    var orig = api.toggle({ label: 'הציגו את המקור', value: false });
    var out = api.readout();
    api.note('כאן הצבעים הם צבעי הנתונים: התמונה בצבעים אמיתיים. בכל צד, אחד משני החלקים של התמונה נשמר גס יותר: כל ריבוע מקבל ערך אחד, הממוצע שלו. הבהירות היא Y, והצבע הוא שני הפרשי הצבע Cb ו-Cr, כמו ב-JPEG.');
    api.onState(function (s) { if (s.f) fac.set(s.f); if (s.split != null) split = s.split; if (s.orig != null) orig.set(s.orig); });
    api.keeps(function () { return split; }, function (v) { split = v; });
    function lay() { var w = cv.w, h = cv.h; return { w: w, h: h, I: H.fit(8, 26, w - 16, h - 34) }; }
    var hand = api.grab(cv, [{ color: C.you, r: 20,
      at: function () { var I = lay().I; return [I.x + split * I.w, I.y + I.h / 2]; },
      hit: function (x, y) { var I = lay().I; return y >= I.y && y <= I.y + I.h ? Math.abs(x - (I.x + split * I.w)) : 1e9; },
      set: function (x) { var I = lay().I; split = K.clamp((x - I.x) / I.w, 0.05, 0.95); } }], { hint: 'גררו את קו ההפרדה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), I = g.I, f = fac.value, T = H.trueColor(), A = orig.value ? T : eyeImg('colour', f), B = orig.value ? T : eyeImg('bright', f), sx = I.x + split * I.w;
      ctx.clearRect(0, 0, g.w, g.h);
      /* the right part (read first): coarser colour; the left part: coarser brightness */
      ctx.save(); ctx.beginPath(); ctx.rect(sx, I.y, I.x + I.w - sx, I.h); ctx.clip(); H.drawRGB(ctx, A.R, A.G, A.B, H.W, H.H, I.x, I.y, I.w, I.h); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(I.x, I.y, sx - I.x, I.h); ctx.clip(); H.drawRGB(ctx, B.R, B.G, B.B, H.W, H.H, I.x, I.y, I.w, I.h); ctx.restore();
      H.frameImg(ctx, I, C);
      K.line(ctx, sx, I.y - 4, sx, I.y + I.h + 4, C.you, 2.5);
      if (orig.value) K.text(ctx, 'המקור, בשני הצדדים', I.x + I.w / 2, I.y - 13, C.muted, K.SMALL, 'center', true);
      else {
        K.text(ctx, 'צבע גס', I.x + I.w - 2, I.y - 13, C.c, K.SMALL, 'right', true);
        K.text(ctx, 'בהירות גסה', I.x + 2, I.y - 13, C.d, K.SMALL, 'left', true);
      }
      hand.paint(ctx);
      var sq = f * f, pc = (1 + 2 / sq) / 3, pb = (1 / sq + 2) / 3;
      out.set(orig.value ? 'המקור: לכל פיקסל בהירות וצבע מלאים. כבו את המקור והשוו.' :
        'ריבועים של ' + f + ' על ' + f + '. <b>בצד הימני</b> הצבע נשמר גס, והבהירות מלאה: נשארים <b>' + H.pct(pc) + '</b> מהנתונים. <b>בצד השמאלי</b> הבהירות גסה, והצבע מלא: נשארים <b>' + H.pct(pb) + '</b>. ' +
        'בצד הימני נשמרו פחות נתונים, ובכל זאת הוא נראה כמעט כמו המקור: העין רואה פרטים בעיקר דרך הבהירות.');
    });
  });

  /* =====================================================================================
     2. The DCT of one 8 x 8 block: 64 coefficients; keep the first n in zigzag order and rebuild.
     ===================================================================================== */
  Campus.sim('t5-dct', function (host, api) {
    var C = api.colors, cv = api.canvas(K.narrow() ? 1 : 0.76), bx = 16, by = 56, A = H.soft();
    var keep = api.slider({ label: 'מקדמים שנשמרים', min: 1, max: 64, step: 1, value: 6, digits: 0 });
    var out = api.readout();
    api.note('המקדם בפינה השמאלית העליונה הוא הממוצע של הבלוק; ימינה ולמטה, דוגמאות שמשתנות מהר יותר. כחול: מקדם חיובי, ורוד: שלילי, ובהיר יותר: גדול יותר; כשיש מקום, הגודל כתוב במשבצת. המקדמים נשמרים לפי סדר הזיגזג, מהדוגמאות האיטיות למהירות. בגרף: הגודל של 64 המקדמים לפי אותו סדר.');
    api.onState(function (s) { if (s.bx != null) { bx = s.bx; by = s.by; } if (s.n != null) keep.set(s.n); });
    api.keeps(function () { return [bx, by]; }, function (v) { bx = v[0]; by = v[1]; });
    /* The photograph at the right with the two blocks under it, and beside them the 64 coefficients, as large as they can be: from 24 pixels a square its number is written in it.
       The graph lies under both; on a low sheet it stands beside them. */
    function lay() {
      var w = cv.w, h = cv.h, low = h < w * 0.58, y = 22, cs = Math.min(low ? h - y - 8 : (h - y - 56) * 0.76, w * (low ? 0.42 : 0.54)), cr = Math.min((cs - 21) / 1.25, w - 42 - cs), gs = (cr - 12) / 2,
        x = low ? 12 : (w - cr - 18 - cs) / 2, right = w - x, gy = y + cs + 36;
      return {
        w: w, h: h, I: H.fit(right - cr, y, cr, cr * H.H / H.W), Bo: { x: right - gs, y: y + cs - gs, s: gs }, Br: { x: right - cr, y: y + cs - gs, s: gs }, Gc: { x: right - cr - 18 - cs, y: y, s: cs },
        P: low ? { x0: 12, y0: y, x1: right - cr - 38 - cs, y1: y + cs - 14 } : { x0: x, y0: gy, x1: right, y1: Math.min(h - 20, gy + w * 0.4) }
      };
    }
    function coefs() { return H.dct8(H.block(A, H.W, bx, by)); }
    var hand = api.grab(cv, [
      { color: C.you, r: 18,
        at: function () { var I = lay().I; return [I.x + (bx + 4) * I.s, I.y + (by + 4) * I.s]; },
        set: function (x, y) { var I = lay().I; bx = K.clamp(Math.floor((x - I.x) / I.s / 8), 0, H.W / 8 - 1) * 8; by = K.clamp(Math.floor((y - I.y) / I.s / 8), 0, H.H / 8 - 1) * 8; } },
      { color: C.you, r: 16,
        at: function () { var P = lay().P, n = keep.value; return [P.x0 + n / 64 * (P.x1 - P.x0), (P.y0 + P.y1) / 2]; },
        hit: function (x, y) { var P = lay().P; return y >= P.y0 - 8 && y <= P.y1 + 8 ? Math.abs(x - (P.x0 + keep.value / 64 * (P.x1 - P.x0))) : 1e9; },
        set: function (x) { var P = lay().P; keep.set(K.clamp(Math.round((x - P.x0) / (P.x1 - P.x0) * 64), 1, 64)); } }
    ], { hint: 'גררו את הבלוק ואת קו החיתוך' });
    /* a tap on a coefficient keeps everything up to it in zigzag order */
    api.grab(cv, [{ r: 1,
      at: function () { var G = lay().Gc; return [G.x + G.s / 2, G.y + G.s / 2]; },
      hit: function (x, y) { var G = lay().Gc; return x >= G.x && x <= G.x + G.s && y >= G.y && y <= G.y + G.s ? 0 : 1e9; },
      set: function (x, y) { var G = lay().Gc, c = G.s / 8, i = K.clamp(Math.floor((x - G.x) / c), 0, 7), j = K.clamp(Math.floor((y - G.y) / c), 0, 7); keep.set(H.ZZ.indexOf(j * 8 + i) + 1); } }]);
    function bigBlock(ctx, vals, B) {
      var c = B.s / 8, i, j;
      for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) { var v = K.clamp(Math.round(vals[j * 8 + i] + 128), 0, 255); ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; ctx.fillRect(B.x + i * c, B.y + j * c, c + 0.5, c + 0.5); }
      ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(B.x - 0.5, B.y - 0.5, B.s + 1, B.s + 1); ctx.restore();
    }
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), I = g.I, n = keep.value, F = coefs(), f = H.block(A, H.W, bx, by), Gk = new Float64Array(64), k, i, j;
      for (k = 0; k < n; k++) Gk[H.ZZ[k]] = F[H.ZZ[k]];
      var r = H.idct8(Gk), e = 0, mx = 0;
      for (k = 0; k < 64; k++) { var d = r[k] - f[k]; e += d * d; if (Math.abs(d) > mx) mx = Math.abs(d); }
      e = Math.sqrt(e / 64);
      ctx.clearRect(0, 0, g.w, g.h);
      H.drawGrey(ctx, A, H.W, H.H, I.x, I.y, I.w, I.h); H.frameImg(ctx, I, C);
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.strokeRect(I.x + bx * I.s - 1, I.y + by * I.s - 1, 8 * I.s + 2, 8 * I.s + 2); ctx.restore();
      bigBlock(ctx, f, g.Bo); bigBlock(ctx, r, g.Br);
      K.text(ctx, 'הבלוק', g.Bo.x + g.Bo.s, g.Bo.y - 11, C.muted, K.SMALL, 'right', true);
      K.text(ctx, Campus.one('מ-' + n + ' מקדמים'), g.Br.x + g.Br.s, g.Br.y - 11, C.you, K.SMALL, 'right', true);
      /* the 64 coefficients: brighter = larger; the ones not kept are dimmed */
      var G = g.Gc, c = G.s / 8, kept = {};
      for (k = 0; k < n; k++) kept[H.ZZ[k]] = 1;
      for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) {
        var idx = j * 8 + i, a = Math.min(1, Math.log(1 + Math.abs(F[idx])) / Math.log(1 + 400)), x = G.x + i * c, y = G.y + j * c;
        ctx.save(); ctx.fillStyle = (F[idx] < 0 ? C.d : C.a); ctx.globalAlpha = 0.12 + 0.85 * a; ctx.fillRect(x + 1, y + 1, c - 2, c - 2); ctx.restore();
        if (c >= 24) K.text(ctx, String(Math.round(F[idx])), x + c / 2, y + c / 2 + 1, C.text, c < 34 ? SMALLNUM : K.NUMS);
        if (!kept[idx]) { ctx.save(); ctx.fillStyle = 'rgba(5,9,20,0.72)'; ctx.fillRect(x, y, c, c); ctx.restore(); }
      }
      /* the zigzag path through the kept ones */
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 1.5; ctx.beginPath();
      for (k = 0; k < n; k++) { var q = H.ZZ[k], px = G.x + (q % 8 + 0.5) * c, py = G.y + (Math.floor(q / 8) + 0.5) * c; if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
      ctx.stroke(); ctx.restore();
      K.text(ctx, '64 המקדמים', G.x + G.s, G.y - 11, C.muted, K.SMALL, 'right', true);
      /* the sizes in zigzag order */
      var P = H.axes(g.P, [0, 64], [0, 1]), b = P.b, bw = (b.x1 - b.x0) / 64, top = 0;
      for (k = 1; k < 64; k++) top = Math.max(top, Math.abs(F[H.ZZ[k]]));
      H.frame(ctx, P, C);
      for (k = 0; k < 64; k++) {
        var v = Math.abs(F[H.ZZ[k]]), hh = Math.min(1, v / Math.max(8, top)) * (b.y1 - b.y0);
        ctx.save(); ctx.fillStyle = k < n ? C.a : C.muted; ctx.globalAlpha = k < n ? 1 : 0.45; ctx.fillRect(b.x0 + k * bw + 0.5, b.y1 - hh, Math.max(1, bw - 1), hh); ctx.restore();
      }
      var cx = b.x0 + n * bw;
      K.line(ctx, cx, b.y0 - 4, cx, b.y1 + 4, C.you, 2.5);
      K.text(ctx, b.x1 - b.x0 < 150 ? 'הגודל, לפי הזיגזג' : 'גודל המקדמים, לפי הזיגזג', b.x1, b.y0 - 11, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'הממוצע (מחוץ לסקאלה)', b.x0, b.y1 + 12, C.muted, SMALLNUM, 'left', true);
      hand.paint(ctx);
      var small = 0; for (k = 0; k < 64; k++) if (Math.abs(F[k]) < 8) small++;
      out.set('בלוק ' + H.ltr('8 × 8') + ' שמתחיל בעמודה ' + (bx + 1) + ' ובשורה ' + (by + 1) + '. נשמרו <b>' + n + '</b> מתוך 64 מקדמים. השגיאה הממוצעת: <b>' + H.sig(e, 2) + '</b> רמות, הגדולה ביותר: ' + H.sig(mx, 2) + '. ' +
        (n === 64 ? 'עם כל 64 המקדמים הבלוק חוזר <b>בדיוק</b>: ה-DCT רק כותבת את אותו בלוק בשפה אחרת, ולא מאבדת דבר.' :
          e < 5 ? '<b>' + small + '</b> מתוך 64 המקדמים קטנים מ-8: כמעט כל המידע של הבלוק נמצא במקדמים הראשונים.' :
          'השגיאה עדיין גדולה: בבלוק הזה יש קצוות ופרטים, והם נמצאים במקדמים הגבוהים. רק ' + small + ' מתוך 64 קטנים מ-8.'));
    });
  });

  /* =====================================================================================
     3. JPEG on the brightness: quantise the coefficients of every block; quality against size and error.
     ===================================================================================== */
  var QS = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100];
  var jcache = {};
  function jpeg(q) {
    if (jcache[q]) return jcache[q];
    var A = H.soft(), T = H.qtable(q), img = new Uint8Array(H.N), bits = 0, zeros = 0, prev = 0, bx, by, k, i, j;
    for (by = 0; by < H.H; by += 8) for (bx = 0; bx < H.W; bx += 8) {
      var F = H.dct8(H.block(A, H.W, bx, by)), qz = new Int32Array(64), G = new Float64Array(64);
      for (k = 0; k < 64; k++) { qz[k] = Math.round(F[k] / T[k]); if (!qz[k]) zeros++; G[k] = qz[k] * T[k]; }
      bits += H.blockBits(qz, prev); prev = qz[0];
      var r = H.idct8(G);
      for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) img[(by + j) * H.W + bx + i] = K.clamp(Math.round(r[j * 8 + i] + 128), 0, 255);
    }
    return (jcache[q] = { img: img, bpp: bits / H.N, ratio: 8 * H.N / bits, err: H.rmse(img, A), zeros: zeros / H.N });
  }
  Campus.sim('t5-jpeg', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.36 : 0.58), queue = null;
    var qual = api.slider({ label: 'איכות', min: 1, max: 100, step: 1, value: 50, digits: 0 });
    var view = api.choice({ label: 'מה רואים', options: [{ value: 'img', label: 'התמונה אחרי JPEG' }, { value: 'diff', label: 'ההפרש מהמקור' }], value: 'img' });
    var out = api.readout();
    api.note('JPEG כאן פועל על הבהירות בלבד, וגודל הקובץ מוערך ממספר המקדמים שלא התאפסו וגודלם, בלי הקוד המלא. בתמונת ההפרש אפור בינוני הוא 0, וההפרשים מוגדלים פי 4. בגרף: כל נקודה היא איכות אחת; ימינה קובץ גדול יותר, למעלה שגיאה גדולה יותר.');
    api.onState(function (s) { if (s.q != null) qual.set(s.q); if (s.view) view.set(s.view); });
    function lay() {
      var w = cv.w, h = cv.h, I, P;
      if (N) { I = H.fit(8, 6, w - 16, h * 0.5); P = { x0: 40, y0: I.y + I.h + 40, x1: w - 14, y1: h - 30 }; }
      else { I = H.fit(w * 0.52 + 4, 8, w * 0.48 - 12, h - 16); P = { x0: 46, y0: 30, x1: w * 0.52 - 18, y1: h - 40 }; }
      return { w: w, h: h, I: I, P: P };
    }
    var XM = 3.5, YM = 13;
    function axes() { return H.axes(lay().P, [0, XM], [0, YM]); }
    var hand = api.grab(cv, [{ color: C.you, r: 18,
      at: function () { var P = axes(), J = jpeg(qual.value); return [P.X(Math.min(XM, J.bpp)), P.Y(Math.min(YM, J.err))]; },
      set: function (x, y) { var P = axes(), best = qual.value, bd = 1e9; QS.forEach(function (q) { if (!jcache[q]) return; var J = jcache[q], d = Math.hypot(P.X(Math.min(XM, J.bpp)) - x, P.Y(Math.min(YM, J.err)) - y); if (d < bd) { bd = d; best = q; } }); qual.set(best); } }],
      { hint: 'גררו את הנקודה על העקומה' });
    function fill() { queue = null; for (var i = 0; i < QS.length; i++) if (!jcache[QS[i]]) { jpeg(QS[i]); api.redraw(); return; } }
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), I = g.I, q = qual.value, J = jpeg(q), A = H.soft(), k;
      ctx.clearRect(0, 0, g.w, g.h);
      if (view.value === 'diff') {
        var d = new Int16Array(H.N); for (k = 0; k < H.N; k++) d[k] = J.img[k] - A[k];
        H.drawGrey(ctx, d, H.W, H.H, I.x, I.y, I.w, I.h, function (v) { return K.clamp(128 + 4 * v, 0, 255); });
      } else H.drawGrey(ctx, J.img, H.W, H.H, I.x, I.y, I.w, I.h);
      H.frameImg(ctx, I, C);
      /* the curve: size (bits per pixel) against error, one point per quality */
      var P = axes(), b = P.b, missing = false, pts = [];
      H.frame(ctx, P, C);
      [0, 1, 2, 3].forEach(function (v) { K.text(ctx, String(v), P.X(v), b.y1 + 12, C.muted, K.NUMS); });
      [0, 5, 10].forEach(function (v) { K.text(ctx, String(v), b.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'ביטים לפיקסל (המקור: 8)', (b.x0 + b.x1) / 2, b.y1 + 26, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'שגיאה ממוצעת, ברמות', b.x1, b.y0 - 12, C.muted, K.SMALL, 'right', true);
      QS.forEach(function (qq) { if (jcache[qq]) pts.push([qq, jcache[qq]]); else missing = true; });
      ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.beginPath();
      pts.forEach(function (p, i) { if (p[1].bpp > XM) return; var x = P.X(p[1].bpp), y = P.Y(Math.min(YM, p[1].err)); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      ctx.stroke(); ctx.restore();
      pts.forEach(function (p) {
        if (p[1].bpp > XM) return;
        var x = P.X(p[1].bpp), y = P.Y(Math.min(YM, p[1].err));
        K.dot(ctx, x, y, 3, C.a);
        if (p[0] === 10 || p[0] === 50 || p[0] === 90) K.text(ctx, String(p[0]), x + 2, y - 12, C.muted, SMALLNUM);
      });
      if (J.bpp <= XM) K.dot(ctx, P.X(J.bpp), P.Y(Math.min(YM, J.err)), 5.5, C.you);
      hand.paint(ctx);
      if (missing && !queue) queue = setTimeout(fill, 20);
      out.set('איכות <b>' + q + '</b>: ' + H.sig(J.bpp, 2) + ' ביט לפיקסל במקום 8, קובץ קטן פי <b>' + H.sig(J.ratio, 2) + '</b>. השגיאה הממוצעת: <b>' + H.sig(J.err, 2) + '</b> רמות, ו-' + H.pct(J.zeros) + ' מהמקדמים נעשו אפס. ' +
        (q <= 15 ? 'בלוקים של 8 על 8 בולטים לעין: בכל בלוק נשאר כמעט רק הממוצע.' : q >= 95 ? 'כמעט כל המקדמים נשמרו, והקובץ כמעט לא קטן.' : q === 50 ? 'איכות 50 היא לא "חצי": הקובץ קטן פי ' + H.sig(J.ratio, 2) + ', והשגיאה קטנה.' : 'רוב ההפרש נמצא בקצוות ובפרטים הקטנים, שם שהמקדמים הגבוהים נמחקו.'));
    });
  });

  /* =====================================================================================
     4. The data budget of a Sentinel-2-like satellite, per orbit. [f6, f8, f9, f10]
     ===================================================================================== */
  Campus.sim('t5-budget', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.0 : 0.5);
    var img = api.slider({ label: 'זמן צילום בהקפה', min: 0, max: 32, step: 1, value: H.S2_IMG, unit: 'דקות', digits: 0 });
    var ratio = api.slider({ label: 'יחס הדחיסה', min: 1, max: 5, step: 0.1, value: 2.9, digits: 1, format: function (v) { return 'פי ' + v.toFixed(1); } });
    var link = api.slider({ label: 'זמן קשר עם הקרקע בהקפה', min: 0, max: 30, step: 1, value: 15, unit: 'דקות', digits: 0 });
    var out = api.readout();
    api.note('לוויין דמוי Sentinel-2: ‏1.3 גיגה-ביט בשנייה מהמצלמה לפני הדחיסה, הורדה ב-560 מגה-ביט בשנייה, וזיכרון של 2.4 טרה-ביט. בממוצע הוא מצלם כ-17 דקות בכל הקפה של 101 דקות. זמן הקשר בהדמיה הוא הנחה שלכם: כמה דקות בכל הקפה הלוויין מוריד נתונים.');
    api.onState(function (s) { if (s.img != null) img.set(s.img); if (s.r != null) ratio.set(s.r); if (s.link != null) link.set(s.link); });
    function gb(bits) { return fmt(Math.round(bits / 1e9)) + ' גיגה-ביט'; }
    var YMAX = 2800;           // Gbit: a whole 32-minute pass, uncompressed, is 2,496; room above it for its label
    function lay() {
      var w = cv.w, h = cv.h, P = H.axes({ x0: N ? 50 : 70, y0: 30, x1: w - (N ? 16 : 190), y1: h - (N ? 40 : 52) }, [0, 3], [0, YMAX]);
      return { w: w, h: h, P: P };
    }
    function colX(P, i) { var b = P.b, cw = (b.x1 - b.x0) / 3; return { x: b.x0 + cw * (i + 0.2), w: cw * 0.6 }; }
    var hand = api.grab(cv, [
      { color: C.you, r: 18,
        at: function () { var P = lay().P, c = colX(P, 0); return [c.x + c.w / 2, P.Y(H.S2_RAW * 60 * img.value / 1e9)]; },
        set: function (x, y) { var P = lay().P; img.set(K.clamp(Math.round(P.vy(y) * 1e9 / (H.S2_RAW * 60)), 0, 32)); } },
      { color: C.c, r: 16,
        at: function () { var P = lay().P, c = colX(P, 2); return [c.x + c.w / 2, P.Y(Math.min(YMAX, H.S2_DOWN * 60 * link.value / 1e9))]; },
        set: function (x, y) { var P = lay().P; link.set(K.clamp(Math.round(P.vy(y) * 1e9 / (H.S2_DOWN * 60)), 0, 30)); } }
    ], { hint: 'גררו את ראש עמודת הנתונים ואת קו ההורדה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), P = g.P, b = P.b, T = img.value, r = ratio.value, L = link.value;
      var raw = H.S2_RAW * 60 * T, comp = raw / r, cap = H.S2_DOWN * 60 * L;
      ctx.clearRect(0, 0, g.w, g.h);
      H.frame(ctx, P, C);
      [0, 500, 1000, 1500, 2000, 2500].forEach(function (v) { K.line(ctx, b.x0, P.Y(v), b.x1, P.Y(v), C.line, 1, [2, 4]); K.text(ctx, fmt(v), b.x0 - 6, P.Y(v), C.muted, K.NUMS, 'right'); });
      K.text(ctx, 'גיגה-ביט בהקפה', b.x1, b.y0 - 14, C.muted, K.SMALL, 'right', true);
      var cols = [[raw, C.b, 'מהמצלמה'], [comp, C.you, 'אחרי דחיסה'], [cap, C.c, 'אפשר להוריד']];
      cols.forEach(function (cc, i) {
        var c = colX(P, i), y = P.Y(Math.min(YMAX, cc[0] / 1e9));
        ctx.save(); ctx.fillStyle = cc[1]; ctx.globalAlpha = i === 0 ? 0.35 : 0.85; ctx.fillRect(c.x, y, c.w, b.y1 - y); ctx.restore();
        K.text(ctx, cc[2], c.x + c.w / 2, b.y1 + 14, C.muted, K.SMALL, 'center', true);
        K.text(ctx, fmt(Math.round(cc[0] / 1e9)), c.x + c.w / 2, y - (i === 1 ? 10 : 26), cc[1], K.NUMS);
      });
      /* the downlink capacity as a line across, so the compressed column can be compared with it */
      var yc = P.Y(Math.min(YMAX, cap / 1e9));
      K.line(ctx, b.x0, yc, b.x1, yc, C.c, 2, [6, 4]);
      if (!N) {
        var ok = comp <= cap, lx = b.x1 + 16;
        K.text(ctx, ok ? 'נכנס' : 'לא נכנס', lx, b.y0 + 12, ok ? C.c : C.d, K.LABEL, 'left', true);
        K.text(ctx, 'דקות קשר שצריך:', lx, b.y0 + 42, C.muted, K.SMALL, 'left', true);
        K.text(ctx, 'דחוס: ' + H.sig(comp / H.S2_DOWN / 60, 3), lx, b.y0 + 62, C.you, K.SMALL, 'left', true);
        K.text(ctx, 'לא דחוס: ' + H.sig(raw / H.S2_DOWN / 60, 3), lx, b.y0 + 82, C.b, K.SMALL, 'left', true);
      }
      hand.paint(ctx);
      var need = comp / H.S2_DOWN / 60, needRaw = raw / H.S2_DOWN / 60, msg;
      msg = 'ב-<b>' + T + '</b> דקות צילום נאספים <b>' + gb(raw) + '</b>. אחרי דחיסה פי ' + r.toFixed(1) + ' נשארים <b>' + gb(comp) + '</b>, וכדי להוריד אותם צריך <b>' + H.sig(need, 3) + '</b> דקות קשר (בלי דחיסה: ' + H.sig(needRaw, 3) + '). ';
      if (!T) msg = 'בלי צילום אין מה להוריד. גררו את ראש העמודה למעלה. ';
      else if (comp <= cap) msg += 'ב-' + L + ' דקות קשר אפשר להוריד ' + gb(cap) + ': <b>הכול נכנס</b>.';
      else {
        var extra = comp - cap, orbits = H.S2_MEM / extra;
        msg += 'ב-' + L + ' דקות קשר אפשר להוריד רק ' + gb(cap) + '. בכל הקפה נשארים בזיכרון <b>' + gb(extra) + '</b>, והזיכרון, 2.4 טרה-ביט, יתמלא אחרי ' + (orbits < 1 ? 'פחות מהקפה אחת' : 'כ-' + H.sig(orbits, 2) + ' הקפות, כ-' + H.sig(orbits * H.S2_ORBIT / 60, 2) + ' שעות') + '.';
      }
      out.set(msg);
    });
  });

  /* =====================================================================================
     5. The summary's sandbox (t5-plan): a compression method and contact minutes for a Sentinel-2-like satellite,
        checked over three days of orbits against two requirements: nothing is lost, and the error stays below the noise.
     ===================================================================================== */
  /* imaging minutes in each of the 14 orbits of a day: more land under the track, more minutes; mean 17, maximum 32 [f10] */
  var DAY = [6, 14, 24, 32, 20, 9, 0, 12, 18, 28, 30, 22, 13, 10];
  /* typical ratios and errors, for illustration (plan/01-sources.md: lossless 1.5 to 3, near-lossless about 3) */
  var METHODS = {
    lossless: { label: 'משמרת', r: 2, ok: 2, err: 'אפס: כל ביט חוזר' },
    near: { label: 'כמעט משמרת', r: 3, ok: 2, err: 'קטנה מרעש החיישן' },
    tuned: { label: 'מאבדת מכוונת', r: 4, ok: 1, err: 'בערך כמו רעש החיישן' },
    strong: { label: 'מאבדת חזקה', r: 10, ok: 0, err: 'גדולה פי כמה מרעש החיישן' }
  };
  Campus.sim('t5-plan', function (host, api) {
    var C = api.colors, N = K.narrow(), cv = api.canvas(N ? 1.4 : 0.72), m = 'near';
    var mc = api.choice({ label: 'שיטת הדחיסה', options: [{ value: 'lossless', label: 'משמרת' }, { value: 'near', label: 'כמעט משמרת' }, { value: 'tuned', label: 'מאבדת מכוונת' }, { value: 'strong', label: 'מאבדת חזקה' }], value: 'near', onChange: function (v) { m = v; } });
    var link = api.slider({ label: 'זמן קשר עם הקרקע בהקפה', min: 0, max: 30, step: 1, value: 10, unit: 'דקות', digits: 0 });
    var out = api.readout();
    api.note('לוויין דמוי Sentinel-2: ‏1.3 גיגה-ביט בשנייה מהמצלמה, הורדה ב-560 מגה-ביט בשנייה, וזיכרון של 2.4 טרה-ביט. זמן הצילום משתנה מהקפה להקפה, לפי כמה יבשה יש מתחת למסלול: 17 דקות בממוצע, ועד 32. בכל הקפה הלוויין מצלם קודם ומוריד אחר כך. יחסי הדחיסה (פי 2, 3, 4 ו-10) והשגיאות של ארבע השיטות הם ערכים טיפוסיים להמחשה; בכל תמונה הם שונים.');
    api.onState(function (s) { if (s.m != null) mc.set(s.m); if (s.link != null) link.set(s.link); });
    var PER = H.S2_DOWN * 60 / 1e9;          // Gbit downlinked in one minute of contact
    function lay() {
      var w = cv.w, h = cv.h, x0 = N ? 46 : 56, x1 = w - 10, low = cv.low, top = N ? 86 : low ? 46 : 60, mid = N ? h * 0.56 : low ? 106 : h * 0.5;
      var A = H.axes({ x0: x0, y0: top, x1: x1, y1: mid }, [0, 14], [0, 1300]);
      var B = H.axes({ x0: x0, y0: mid + (low ? 38 : 46), x1: x1, y1: h - (N ? 40 : low ? 26 : 52) }, [0, 42], [0, 2700]);
      return { w: w, h: h, A: A, B: B };
    }
    function run(r, L) {
      var mem = 0, lost = 0, pts = [], ends = [], peak = 0, full = -1, i;
      for (i = 0; i < 42; i++) {
        mem += H.S2_RAW * 60 * DAY[i % 14] / r / 1e9;
        if (mem > H.S2_MEM / 1e9) { lost += mem - H.S2_MEM / 1e9; mem = H.S2_MEM / 1e9; if (full < 0) full = i; }
        pts.push([i + 0.5, mem]); peak = Math.max(peak, mem);
        mem -= Math.min(mem, L * PER);
        pts.push([i + 1, mem]);
        if (i % 14 === 13) ends.push(mem);
      }
      return { pts: pts, lost: lost, peak: peak, full: full, grow: ends[2] - ends[1] };
    }
    var hand = api.grab(cv, [{ color: C.c, r: 16,
      at: function () { var A = lay().A; return [A.b.x0 + (A.b.x1 - A.b.x0) * 0.5, A.Y(link.value * PER)]; },
      hit: function (x, y) { var A = lay().A; return x >= A.b.x0 && x <= A.b.x1 ? Math.abs(y - A.Y(link.value * PER)) : 1e9; },
      set: function (x, y) { var A = lay().A; link.set(K.clamp(Math.round(A.vy(y) / PER), 0, 30)); } }], { hint: 'גררו את הקו הירוק של ההורדה' });
    api.onDraw(function () {
      var ctx = cv.ctx, g = lay(), A = g.A, B = g.B, a = A.b, b = B.b, M = METHODS[m], L = link.value, cap = L * PER, R = run(M.r, L), i;
      var avg = H.S2_RAW * 60 * H.S2_IMG / M.r / 1e9, need = avg / PER;
      ctx.clearRect(0, 0, g.w, g.h);
      /* top: one day, what each orbit leaves after compression, against what one contact can take down */
      H.frame(ctx, A, C);
      [0, 500, 1000].forEach(function (v) { K.line(ctx, a.x0, A.Y(v), a.x1, A.Y(v), C.line, 1, [2, 4]); K.text(ctx, fmt(v), a.x0 - 6, A.Y(v), C.muted, K.NUMS, 'right'); });
      var bw = (a.x1 - a.x0) / 14;
      for (i = 0; i < 14; i++) {
        var v = H.S2_RAW * 60 * DAY[i] / M.r / 1e9, y = A.Y(Math.min(1300, v));
        ctx.save(); ctx.fillStyle = v > cap ? C.b : C.you; ctx.globalAlpha = 0.85; ctx.fillRect(a.x0 + i * bw + bw * 0.18, y, bw * 0.64, a.y1 - y); ctx.restore();
      }
      K.line(ctx, a.x0, A.Y(cap), a.x1, A.Y(cap), C.c, 2, [6, 4]);
      K.text(ctx, 'גיגה-ביט בכל הקפה, אחרי הדחיסה (יממה אחת)', a.x1, a.y0 - 12, C.muted, K.SMALL, 'right', true);
      K.tag(ctx, 'אפשר להוריד: ' + fmt(Math.round(cap)), a.x0 + 10, Math.max(a.y0 + 12, A.Y(cap) - 14), C.c, K.SMALL, 'left', true);
      /* bottom: the memory over three days */
      H.frame(ctx, B, C);
      [0, 1000, 2000].forEach(function (v) { K.line(ctx, b.x0, B.Y(v), b.x1, B.Y(v), C.line, 1, [2, 4]); K.text(ctx, fmt(v), b.x0 - 6, B.Y(v), C.muted, K.NUMS, 'right'); });
      K.line(ctx, b.x0, B.Y(2400), b.x1, B.Y(2400), C.d, 2, [6, 4]);
      K.text(ctx, 'הזיכרון בגיגה-ביט, לאורך שלוש יממות', b.x1, b.y0 - 12, C.muted, K.SMALL, 'right', true);
      K.text(ctx, 'מלא: 2,400', b.x0 + 6, B.Y(2400) - 11, C.d, K.SMALL, 'left', true);
      [14, 28].forEach(function (d) { K.line(ctx, B.X(d), b.y0, B.X(d), b.y1, C.line, 1); });
      ['יממה 1', 'יממה 2', 'יממה 3'].forEach(function (t, d) { K.text(ctx, t, B.X(d * 14 + 7), b.y1 + 14, C.muted, K.SMALL, 'center', true); });
      ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(B.X(0), B.Y(0));
      R.pts.forEach(function (p) { ctx.lineTo(B.X(p[0]), B.Y(p[1])); }); ctx.stroke(); ctx.restore();
      if (R.full >= 0) K.dot(ctx, B.X(R.full + 0.5), B.Y(2400), 5, C.d);
      /* the two requirements */
      var ok1 = R.lost < 1 && R.grow < 1, t1 = ok1 ? '✓ שום תמונה לא אובדת' : R.lost >= 1 ? '✗ הזיכרון מתמלא ותמונות אובדות' : '✗ הזיכרון גדל מיממה ליממה';
      var t2 = (M.ok === 2 ? '✓ ' : M.ok === 1 ? '~ ' : '✗ ') + 'השגיאה: ' + M.err.split(':')[0];
      var c2 = M.ok === 2 ? C.ok : M.ok === 1 ? C.b : C.bad;
      /* the requirements over the charts: one row on a wide screen, two on a phone */
      ctx.save(); ctx.font = K.SMALL; var w1 = ctx.measureText(t1).width; ctx.restore();
      K.tag(ctx, t1, g.w - 10, 14, ok1 ? C.ok : C.bad, K.SMALL, 'right', true);
      K.tag(ctx, t2, N ? g.w - 10 : g.w - 10 - w1 - 24, N ? 40 : 14, c2, K.SMALL, 'right', true);
      hand.paint(ctx);
      var msg = 'בשיטה <b>' + M.label + '</b> (בערך פי ' + M.r + ') הקפה ממוצעת משאירה <b>' + fmt(Math.round(avg)) + ' גיגה-ביט</b>, ולהורדה שלהם צריך בממוצע <b>' + H.sig(need, 3) + '</b> דקות קשר בהקפה. ';
      if (R.lost >= 1) msg += 'עם ' + L + ' דקות הזיכרון מתמלא כבר ב<b>יממה ' + (Math.floor(R.full / 14) + 1) + '</b>, ומשם תמונות אובדות. ';
      else if (R.grow >= 1) msg += 'עם ' + L + ' דקות הזיכרון לא מתרוקן: הוא גדל בכ-' + fmt(Math.round(R.grow)) + ' גיגה-ביט ביממה, ובעוד כמה ימים יתמלא. ';
      else msg += 'עם ' + L + ' דקות <b>הכול יורד</b>: בהקפות העמוסות הזיכרון מגיע עד ' + fmt(Math.round(R.peak)) + ' גיגה-ביט (' + H.pct(R.peak / 2400) + ' ממנו), ומתרוקן בהקפות השקטות. ';
      msg += 'השגיאה: ' + M.err + (M.ok === 2 ? '.' : M.ok === 1 ? '. למדד צמחייה ולהשוואה בין שנים זה גבולי.' : '. מדד צמחייה או השוואה בין שנים כבר יראו אותה.');
      out.set(msg);
    });
  });

  /* ---- glossary visual: the first DCT patterns ---- */
  Campus.gloss('g-dct', function (host, api) {
    var cv = api.canvas(0.8);
    api.onDraw(function () {
      var ctx = cv.ctx, w = cv.w, h = cv.h, C = api.colors, n = 4, gap = 6, s = Math.min((w - 24 - (n - 1) * gap) / n, (h - 46 - (n - 1) * gap) / n), x0 = (w - n * s - (n - 1) * gap) / 2, u, v, i, j;
      ctx.clearRect(0, 0, w, h);
      for (v = 0; v < n; v++) for (u = 0; u < n; u++) {
        var F = new Float64Array(64); F[v * 8 + u] = u + v ? 300 : 600;
        var f = H.idct8(F), c = s / 8, X = x0 + u * (s + gap), Y = 4 + v * (s + gap);
        for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) { var val = K.clamp(Math.round(f[j * 8 + i] + (u + v ? 128 : 0)), 0, 255); ctx.fillStyle = 'rgb(' + val + ',' + val + ',' + val + ')'; ctx.fillRect(X + i * c, Y + j * c, c + 0.5, c + 0.5); }
      }
      K.text(ctx, '16 מתוך 64 הדוגמאות.', w / 2, h - 28, C.muted, K.SMALL, 'center', true);
      K.text(ctx, 'ימינה ולמטה: משתנות מהר יותר', w / 2, h - 11, C.muted, K.SMALL, 'center', true);
    });
  });
})();
